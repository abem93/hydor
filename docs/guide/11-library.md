# Pages, documents and pictures

Agents can answer with a page instead of plain text: a report, a chart, a table to compare options, or a small tool such as a tracker or a checklist. They also make slides, documents, spreadsheets, LaTeX documents, notebooks and diagrams you edit as in PowerPoint, Word, Excel, Overleaf, Jupyter or draw.io.

What you keep goes in the files of its project (the project's details → **Files**), with your kept pictures, videos, sounds and web pages. This topic covers watching a page as it is written, changing and keeping it, pictures, videos and sounds, making your own, designs, diagrams, boards, slides, exporting, asking an agent for changes, and publishing.

![A project's Files tab on its page: its documents, slides and pictures as tiles among the folder's files](images/library.webp)

## Pages in the conversation

When a picture says more than words, an agent shows a page: a report, a chart, a table, a diagram, a mock-up, or options to pick from. Any agent in the app can do this; ask for it in plain words ("show me this as a chart", "compare the three laptops in a table"). A single chart, diagram or picture usually comes inside the reply itself instead (see [Maths, diagrams, figures and pictures in replies](/guide/sessions#maths-diagrams-figures-and-pictures-in-replies)).

On a wide screen the page opens beside the conversation as the agent starts writing it (see [Watch a page as it is written](#watch-a-page-as-it-is-written)), and the conversation keeps a small card for it: its title, what it is ("A page · 24 KB", "In Thesis’s files · version 2") and **Open**, or **Beside** for the one shown there. Click a card to show its page beside the conversation.

When a turn makes or changes several pages or documents, none opens by itself: each waits behind its card.

In a narrower window, on a phone, or with the panel beside the conversation closed, the page sits in the reply, as wide as the conversation, and grows to fit what it holds. A tall page stops at half the window's height, so the conversation around it stays in sight, and shows **See the whole page** at its bottom edge (slides always show whole). The bar above the page has:

- the page's title.
- **Keep**: keeps the page in a project's files (see [Keep a page](#keep-a-page)).
- **Edit** (the pencil): opens it to change (see [Change a page yourself](#change-a-page-yourself)).
- **Save as a file** (the download icon): saves the page as an `.html` file you can open in any browser, with its ready-made look.
- **Full screen** (the expand icon): opens the page over the app. Press Escape, tap the close button (✕) or click beside it to close it.

A page runs in a frame of its own, apart from the app: it can't reach the app, your files or your sign-in. It can load charting and other libraries from the web.

Pictures an agent makes for a page (a picture, a drawing, a plot, a free photo) go inside the page itself, made smaller where this computer can (a page may be up to 2 MB in all), so they show wherever the page opens.

A video from your device, one you kept or one made with AI is kept by the app and plays in the page wherever it opens (at its own address and published too); a page also shows YouTube and Vimeo videos by their address.

Pages look like part of the app: agents make them in its theme, light or dark as the app is, in your theme's colours (your own ones too) and the app's font, and an open page changes with it when you switch. A page written with light and dark looks of its own shows the one the app is in, whatever your device is set to.

Ask for another look when you want one: "in our brand's colours", "a dark page with neon accents".

Slides an agent makes show in the conversation as a slideshow: click the slide or its arrows to go through it, the grid button to see every slide, and the full screen button to present it ([Slides](#slides)).

If you share the session with a read-only link, the person sees its pages too, but can't keep or change them, and what they pick on them goes nowhere ([Share a read-only link](/guide/sessions#share-a-read-only-link)).

## Watch a page as it is written

While an agent writes a page, you see it grow: headings, then the text, the tables and the cards, as they come. Until it has something to show (a page's styles often come first), the app's mark and "Writing the page…" stand in its place. On a wide screen (1,100 pixels or more) it opens by itself in a panel beside the conversation, for the session on screen.

The panel's top line says **Writing** with how much has come so far; the code button beside it shows the page's HTML coming in instead, and the eye button goes back to the page. In a narrower window, or on a phone, the page grows in its card in the conversation. Its scripts wait until the page is complete, then it runs.

The panel also opens for an HTML file an agent writes whole (a static site's `index.html`, say), with its pictures and styles from the file's folder.

A document, slides, a spreadsheet or a LaTeX document grows the same way as an agent writes it, in the panel (in its own editor) and, if you have it open on its own page, there too; on a phone, or in a narrow window, **Open** on its line in the conversation shows it over everything.

Under its title, "An agent is writing a new version" and a dot say it is happening; meanwhile it is read-only (its toolbar dimmed) and the agent's caret, with a small **Agent** flag, shows where its words are arriving, kept in view unless you scroll away.

A long document written again stays as it was and only what changes moves: the new words take over from the old ones as they come.

In slides, the slide being written is on view, a box round the part being written; in a spreadsheet, the cell being written is boxed, its formulas worked out as they come; a LaTeX document's source grows, and its pages are typeset once it is saved.

When the agent's save is done, its version takes the place of what you watched; if it fails or you stop it, the page stays as it was. Changes of yours not saved yet are left as they are: a note says an agent is writing a new version, and they stay yours until you save them.

If you are in the middle of typing when it starts (a slide's words, a cell, a comment), the agent's version waits until you are done, and what you typed counts as a change of yours. An agent that works in steps (a section, a few slides or some cells at a time) shows each step here as it comes.

A document the agent makes as a file opens in the panel too: a Markdown file, a Word, Excel or PowerPoint file, a PDF, a LaTeX file, a CSV or TSV table, a notebook or an e-book, whether the agent wrote it, one of its commands made it, or it handed it over.

A Markdown, LaTeX, CSV or TSV file the agent writes in one go shows as its text comes (Markdown as it will look), under **Writing** and how much has come so far; any other file shows once it is there.

From then on the panel shows the file as the file window does, to read, change and save ([Preview a document in the file viewer](/guide/documents-voice#preview-a-document-in-the-file-viewer)), and takes in each change the agent makes to it as it lands. A document in several forms counts as one: the `report.md` an agent wrote and the `report.pdf` it made from it, or a document the app keeps and the PDF exported from it.

The panel keeps what you watched; only a file gives way, to another form of it that the agent hands over.

Ask the agent to change a page or document that is open, beside the conversation or full screen, and you watch the change being made there, in that turn or any later one, whether or not documents open by themselves:

- A document, slides, a spreadsheet, a LaTeX document or a diagram the app keeps shows its new version as it comes, as above.
- A page shown or saved again shows its new version as it is written, in place of the old one.
- In a Markdown file, each edit shows in place as the agent writes it: the part being changed is lit in the agent's colour with its **Agent** flag (first a dashed box round the words it is about to change), kept in view unless you scroll away, and the light fades once the change is in the file.
  - The file's top line says **Changing** meanwhile. A change that comes all at once (from an agent that hands over its edits whole, or from a command) is lit for a moment where it landed, without the flag.
- In a LaTeX file, the source shows each edit as it is written, with the agent's caret; in an HTML file, the page shows it.
- A Word or Excel file, or a CSV table, that the agent changes with its commands shows each change once it is made, where you were reading.

Changes of yours not saved yet are left as they are. A file open in the window over the conversation (**Open** on its card) shows the agent's edits the same way.

The panel opens by itself for one page or document at a time: the first one a turn makes or changes, whether you asked for it or the agent made it on its own.

If the agent goes on to make or change a second one in the same turn, the panel goes back to what it showed before (or closes), and nothing more opens by itself in that turn: each page and document has its card in the conversation, which opens it beside.

A page with the same title as one the turn made already is that page again, not a second one: an agent that writes a mock-up to an HTML file to check it, then shows it to you, made one page, and the panel moves on to the one it shows.


A panel you close stays closed for the rest of the turn, and what it showed does not open by itself again, in this turn or a later one, until the agent starts writing or editing it again. One that holds changes of yours not saved yet is left as it is.

```mermaid
flowchart TD
  A[An agent starts writing a page or document] --> B{Window 1100 pixels wide or more and the panel not closed?}
  B -- no --> C[It grows in its card in the conversation]
  B -- yes --> D{The first one this turn?}
  D -- yes --> E[It opens beside the conversation as it is written]
  D -- no --> F[Its card waits for you to open it beside]
  E --> G[A second one in the same turn: the panel goes back to what it showed before]
  G --> F
```

- Drag the panel's left edge to make it wider or narrower; the app remembers the width on this device.
- When a conversation has several pages, click the page's title in the panel to switch to another.
- **Full screen** (the arrows icon, left of **More**) shows the page or document over the whole app; **Show beside the conversation**, in its place there, puts it back. It opens afresh where it goes, so changes of yours not saved yet are saved first when you say so (for a file, you are asked before they are discarded).
- **More** (⋯) in the panel has **Open on its own page** (a saved page), **Show in Files** (an HTML file), **Show in Finder**, **Show in File Explorer** or **Show in folder** (in the desktop app; see [Work with files and folders](/guide/files-git#work-with-files-and-folders))
  - **Save as a file** (or, for a saved page or slides, **Download as** a PDF, a Word document, a PowerPoint file or a web page)
  - **Open documents here as they are written**: turn it off, and pages and documents wait for you to open them from their cards.
  - For a file, **More** has **Open in Files**, the same switch, **Start a session with it**, adding it to a project, **Keep a copy** and **Copy path**.
- Slides open in the panel in the slides editor ([Edit slides](#edit-slides)).
- ✕ closes the panel. **Details** in the session's header opens the session's details in its place.

## Change a page yourself

Any page an agent shows or saves, any page you kept and any HTML file an agent writes can be changed, in three ways. Pick one with the buttons at the top of the page (in the panel beside the conversation they are icons: the eye, the pencil and the code sign):

![A page open in Edit: a table picked, with its bar over it and the Part tab on the right](images/library-edit.webp)

- **Use**: the page itself, working: type in its fields, tick its boxes, pick its options.
- **Edit**: change it by clicking on it. Its scripts are held back while you do, so the page stays still.
- **Code**: its HTML, with the page beside it (below it in a narrow panel) showing your changes a moment after you type.

Beside them, the screen buttons show the page as on a **Computer**, a **Tablet** or a **Phone** (in the panel and in a narrow window, one button with a menu), and the **Width** field gives it any width you type, from 240 to 3000 pixels.

The zoom button (**Fit**, or **50%** to **200%**) makes the page larger or smaller to look at: **Fit** shows as much as the room allows, and zoomed in past the room the page scrolls sideways. In **Edit**, Ctrl+wheel over the page, Ctrl+= and Ctrl+- zoom in and out, and Ctrl+0 goes back to **Fit**.

A page opens as wide as there is room for; a tablet's or a phone's width, a width of your own and the zoom last while the page is open. In **Edit**, what you change with a tablet or a phone picked is for that size of screen ([Change it for phones and tablets](#change-it-for-phones-and-tablets)).

### Edit by clicking

1. Click a part of the page: a heading, a paragraph, a picture, a card, a table. It gets a frame with its name ("Heading 2", "Picture", "Card"), and a small bar beside it.
2. Click it again (or double-click it) to write in it: the caret goes where you clicked. While you write, a click in other words goes on writing there.
   - Select some words and a bar over them has the kind of block they are in (**Text**, **Heading 1**, **Bulleted list**…, to turn it into another), **Bold**, **Italic**, **Underline**, **Strike through**, **Code** (Ctrl+E), **Colour and highlight** (a colour for the words, or one behind them), **Make it a link** (Ctrl+K), **Not a link**, **Plain words** and **Done**.
   - On a phone the bar shows as soon as you write. Esc stops writing and picks the block.
   - A link you type as `example.com` goes to that site (`https://` is put in front), an email address becomes a mail link and a phone number a call link; an address that would run code (`javascript:`) or show a file (`data:`) is refused, and the field says so.
3. The bar beside a picked part:
   - **Drag its handle** (⠿) to move the part elsewhere in the page's flow. A line shows where it will land: across when the parts sit one under another, down the side of the one it lands beside when they sit in a row or a grid. Hold Ctrl, or ⌥ on a Mac, to drop a copy.
   - **Click it** for the part's menu (the one a right-click opens, and the ⋮⋮ beside a block, below). It has:
     - **Pick the part around it** (Esc does the same), **Change the words**, **Move up** and **Move down**, **Duplicate** (Ctrl+D) and **Delete** (the Delete key).
     - **Edit picture** for a picture (**Edit video** for a video from your device, one you kept or one made with AI: [Edit pictures and videos](#edit-pictures-and-videos)).
   - **Drag the small handles** on any side or corner to make it wider or taller. Shift keeps its shape. What you drag is the edge you see: the padding and border stay inside the size, and a part in a row of its siblings keeps the size you give it.
   - **Its edges snap** to the edges and sizes of the parts around it, with pink guides and its size on a small pill. Hold Alt (⌘ on a Mac) to size it without snapping.

The keys work as in other editors: Ctrl+C, Ctrl+X and Ctrl+V copy, cut and paste the part picked (into another page too, while the app is open); Ctrl+G wraps it in a block and Ctrl+Shift+G takes out what is in it; the arrow keys pick the part above, below, around it or in it; Alt+↑ and Alt+↓ move it.

Ctrl+C, Ctrl+X and Ctrl+V also reach the system clipboard (the part goes there as HTML and as words, so it pastes into other apps, and back into a page as the same part), Ctrl+A picks every part of the page (Delete takes them all out, as one step) and the arrow keys move a placed part instead of picking its neighbour (below).

The keyboard button at the end of the bar over the page (or Ctrl+Shift+/) lists every key, with a field to find one.

**Right-click** a part to pick it and open its menu (Shift+right-click leaves the browser's own menu, for spelling; the menu key or Shift+F10 opens it at the part picked; on a phone, press and hold the part, or tap its handle).

It is the block's menu with what is under the pointer on top: for a link **Open the link**, **Change the link** and **Remove the link**; for a picture **Replace the picture**, **Edit picture** and **Description**.

For any part **Place freely** (or, once placed, **Back in the flow**, **Bring forward** and **Send backward**); then **Turn into**, **Colour**, **Duplicate**, **Move up**, **Move down**, **Cut**, **Copy**, **Paste**, **Delete**, **Comment** and **Ask the agent**. While you write, it starts with the words' own: **Cut**, **Copy**, **Paste**, **Paste without formatting**, **Select all**, **Link**, **Bold** and **Italic**.

On the page itself, not on a part, it offers **Paste** and **Select all parts**.

**Place freely**, in that menu or under **Place** on the **Part** tab (**Place freely, then drag it**), makes a part one that is moved from where the page puts it, with nothing jumping; drag it by its handle, or by pressing on it, and it goes where the pointer goes.

It snaps its edges and its middle to those of the parts around it, of the box it is in and of the page, with thin pink lines between them and the distances on small pills, and takes the same gap as the parts beside it have between them.

Shift keeps the move straight, Alt (⌘ on a Mac) turns snapping off, and Ctrl (⌥ on a Mac) drags a copy and leaves the part where it was. The arrow keys move a placed part one pixel, Shift ten, and a run of presses is one step to undo.

What it writes are the numbers **Place** already has (**From the top**, **From the left**…), which you can still type; **Back in the flow** takes them away.

A part that **Sticks when scrolled** is dragged the same way to where it should stick on the screen: what changes is its **From the top** (or its **From the bottom**, when that is the one it has), and it snaps to the top, the middle and the bottom of the screen and right under a part that stays on the screen, such as a header.

Until you scroll, it stays where it falls in the page, and a dashed pink outline shows where it will stick. ↑ and ↓ move where it sticks (← and → only in a box that scrolls sideways), and **Back in the flow** makes it stop sticking.

**Find and replace**: Ctrl+F opens a bar over the page to find words (Enter for the next match, Shift+Enter for the one before; **Match case**, **Whole words** and **Regular expression**); Ctrl+H adds **Replace with**, **Replace** and **Replace all**. Every match is tinted and the one on view stronger. Only words change: a part's tags, classes and addresses never do, and **Replace all** is one step to undo.

On a phone, tap a part to pick it and tap it again to write in it. The tabs below the page (**Part**, **Layers**, **Page**) open a drawer with what you can change; the arrow folds it, and it folds by itself while you type.

**Add** puts a new part after the one picked, inside it, or at the end of the page (pick where with **Put it**: **After it**, **Inside it** or **At the end**). It lists:

- **Basics**: a heading, text, a button, a link, a picture, a list, a to-do list, a callout, a quote, a divider, some empty space.
- **Layout**: a section, two or three columns, a card, cards, a table, numbers, a fold-out, a table of contents, a field.
- **Sections**, ready-made: an introduction, features, prices, steps, questions, praise, a call to act, a contact form, a footer.


Its words are ready to type where that fits. **Add a block made with AI**, under them, has an agent make one of the kinds of block it knows (a pricing table, questions and answers, a team) where **Put it** says ([Made with AI from a kind](#made-with-ai-from-a-kind)).

**Undo** (Ctrl+Z) and **Redo** (Ctrl+Shift+Z) step through your changes. While you write, Ctrl+Z takes back the last words you typed first, then each change before, a block at a time, and the caret goes back where it was.

### Write as in Notion

Once you write in a paragraph, a heading or a list, the words flow from block to block as in Notion or a word processor:

- **Enter** at the end of a block makes the next one and puts the caret in it: a paragraph after a heading, the next item in a list. Enter in the middle splits the block in two; Enter in an empty item leaves the list. **Shift+Enter** is a line break in the same block.
- **Backspace** at the start of a block joins it to the block before (an empty block goes).
  - At the start of a list's item it first takes the item up a level, or out of the list.
  - At the start of a quote, a callout, a toggle or code it turns it into a paragraph.
  - At the start of a block after a picture or a line across, it picks that part, so another Backspace deletes it.
- **↑** and **↓** on the first or last line go on into the block above or below; **Tab** and **Shift+Tab** nest a list's item under the one before it and take it back out. Tab in a paragraph (or any block) right after a list puts it under the list's last item, as in Notion; Shift+Tab takes it back out.
- An empty block shows a quiet hint ("Press ‘space’ for AI, ‘/’ for commands", "Heading 1", "To-do", "List") that is never part of the page. Space in an empty line asks the AI to write there ([Write with AI](#write-with-ai)).
- Click below the last block to start a new paragraph at the end; the **+** under the last block does the same and lists the blocks to add.
- To-dos tick in **Edit** too (a click on the box), and the page keeps the tick; a toggle's triangle opens or folds it. In **Use**, to-dos tick and toggles open and fold as anywhere.

Markdown works as you type: "# ", "## " and "### " at a paragraph's start make headings, "- " or "* " a bulleted list, "1. " a numbered list, "[] " a to-do, "> " a quote, "```" a code block and "---" a line across. \*\*bold\*\*, \*italic\*, \`code\` and \~\~struck\~\~ change as you type the closing mark. Ctrl+Z right after takes the change back to what you typed.

Pasting several lines makes a block of each. Words copied from a web page, a Word file or Google Docs keep their **Bold**, **Italic**, underline, strike through, code, links, headings and lists when you paste them while writing; scripts, styles, colours, sizes and handlers never come along.

Ctrl+Shift+V (or **Paste without formatting** in the right-click menu) pastes only the words, and a web address pasted over selected words makes them a link.

### Write with AI

As Notion AI does, the helper model (the one picked in [Settings → Models](/settings?s=models)) writes on your page with you. Open it in any of these ways:

- **Space** on an empty line, or **/ai** (the **/** list's **Ask AI**): to write something new there.
- **Ctrl+J** (⌘J on a Mac): about the words you picked, the block you are writing in or the blocks picked, or, with nothing picked, the page.
- **Ask AI** in a block's menu (⋮⋮), or at the start of the bar over picked words.

A bar opens under what it is about, with a field to ask anything ("a packing list for a week of hiking", "make it sound like a letter to a friend") and a list of what it does, which narrows as you type:

- About words or blocks you picked: **Improve the writing**, **Fix spelling and grammar**, **Make shorter**, **Make longer**, **Change the tone** (**Professional**, **Casual**, **Straightforward**, **Confident**, **Friendly**), **Simplify the language**, **Translate** (a language from the list, or **Another language**), **Explain this**, **Summarize**, **Find action items** (a to-do list of who does what, by when), **Make a table of it** and **Continue writing**.
- On an empty line or with nothing picked: **Continue writing** (from the page so far), **Write about…**, **Brainstorm ideas on…**, **Make a list of…** and **Make a table of…** (say what, after the words that show in the field), and about the page itself **Summarize the page**, **Find the action items**, **Explain the page** and **Translate the page**.

While it writes, the bar says so, with **Stop**. Its answer shows in place, as blocks (headings, lists, to-dos, tables, code), marked as the AI's, and nothing of the page has changed yet.

Under it: **Replace the words picked** (or **Replace what was picked**) and **Insert it below**, or **Done** on an empty line and **Insert it at the end** for the page; **Continue writing** and **Make longer** go on from the answer; **Try again** asks again; **Discard** throws it away. Type in the field to have the answer changed ("shorter, and in French").

Keeping it is one step: **Undo** (Ctrl+Z) takes it all back. Until you keep or discard it, the page stays still: a click elsewhere reminds you, and **Esc** twice throws it away.

The bar's foot says which model wrote it, and what it cost when the model is paid for by the request (with **Automatic**, Claude through Claude Code, it costs nothing more). A page a [confidential session](/guide/sessions) saved is written on only by a helper model that runs on this computer.

### Add blocks

Type **/** in an empty block, or after a space, and a list of blocks opens under the caret. Keep typing to filter it ("/to" finds **To-do list**), pick with the arrows and Enter (or a click), and Esc closes it. What you typed after the / goes away. In an empty block, the block becomes the one you picked; after some words, the new block comes under them.

![The list of blocks that opens under the caret when you type a slash in an empty block](images/library-add.webp)

- **Text**, **Heading 1** to **Heading 3**, **Bulleted list**, **Numbered list**, **To-do list**, **Toggle list** (a title that opens to show what is under it), **Quote**, **Callout** (an emoji and words on a tinted box: click the emoji to change it), **Divider** and **Code**.
- **Table**, **Button**, **Two columns**, **Three columns**, **Card**, **Table of contents** (links to the page's headings, kept up to date as you change them) and **Database** (see [Databases](#databases)).
- **Picture**: **A picture from this device**, **Make with AI**, **A drawing (SVG)**, **Free photos**, or a picture's web address (see [Make pictures, drawings, plots and videos with AI](#make-pictures-drawings-plots-and-videos-with-ai)).
- **Video**: a YouTube or Vimeo address (the page shows its still, and a click plays it), or **From this device**, **From your saved videos** or **Make with AI** (the video plays in the page, with its controls).
- **Maths** (LaTeX, drawn as you type it; change it later on the Part tab) and **Emoji** (picked by name, the ones you used lately first).
- **Embed**: a map from Google Maps or OpenStreetMap, a Google Doc, Sheet or Slides, a Figma file, Spotify, CodePen, Loom, Miro, Airtable… or any page that lets itself be shown in others. Paste its address; a YouTube or Vimeo address comes in as a video.
- **Bookmark**: a link shown as a card with its title, description and picture, which the app reads from its page.
- **File** (to download, up to 50 MB) and **Sound** (a sound from this device, with its player).
- **PDF**: shown in the page, a page at a time as you scroll, with **Open**.
- **Diagram (Mermaid)**: written in Mermaid, drawn beside as you type, light or dark as the page is.
- **Chart**: bars, a line, an area or a pie, from a [database](#databases) of the page (its rows grouped by a column and its numbers summed, averaged or counted, drawn again as its rows change) or from a small table you type.
- **Breadcrumbs** (where the page is kept: its project, one click away) and **Tabs** (blocks in panels, one tab shown at a time).
  - Click a tab to show it, click it again to rename it; **Add a tab** and **Remove the tab shown** are in its menu, ⋮⋮.
- **Link to a page**, or **@** as you write (at a block's start or after a space): the pages you kept, the newest first.
  - Type a few letters of a page's name to find it and press Enter: a link to it goes in, shown with the page's icon and name, and it keeps up when you rename the page. In **Use**, a click on it opens that page.

A picture or a video made or found there fills its place once it is ready, made small enough to live in the page; a free photo's credit goes under it where its licence asks for one. Each of these opens what it needs beside the caret; its menu (⋮⋮) changes it later (**Change the address**, **Edit the diagram**, **Chart settings**, **Another file**). **Add** has them too, under **Media**.

Drop files from your computer onto the page, or paste a picture, and they land where you dropped them (a line shows where; or after the block you are writing in): a picture made small enough to live in the page, a PDF as a **PDF**, a video kept by the app and shown with its controls, a sound with its player, and any other file as a **File** to download (up to 50 MB each, 200 MB for a video).

Several files keep the order you dropped them in.

**Add → Import into the page…** brings blocks in from a file, where **Put it** says: Markdown or text (.md, .txt), a web page (.html, without its scripts), a Word file (.docx), a CSV file (as a [database](#databases)), or a Notion export (a .zip of **Markdown & CSV**: its page, its pictures, its databases with all their rows and the rows' own pages, its sub-pages as sections after it).

A **Code** block colours its code as you write it (keywords, strings, numbers, comments, names), in the page's light or dark look, in **Use** too.

Its language shows at its top right when you point at it or pick it: **Auto** tells the language from the code; click it to choose another (Bash, C, C++, C#, CSS, Diff, Go, HTML, Java, JavaScript, JSON, Kotlin, Lua, Markdown, PHP, Python, Ruby, Rust, SQL, Swift, TypeScript, YAML, or **Plain text** for none). The block's menu (⋮⋮) has **Language** too, and so has the **Part** tab.

The page keeps the code as plain text, with its language, and colours it wherever it opens, a page saved as a file included.

Code an agent wrote in a page in its own way is coloured too, in the page's own look for it: in the language the agent named, or, when it named none, only when the code is plainly one (a command's output stays plain), and it is kept as the agent wrote it.

### Databases

**Database**, from **/** or **Add**, puts a table of your own in the page, as Notion has them: a title, columns that each hold one kind of value, and rows. A new one has a **Name**, a **Status** (To do, Doing, Done) and a **Date** column, and three empty rows.

- Write in a cell where it is.
  - A **Select** or **Multi-select** cell opens its options when you click it (type a new one and press Enter to add it), a **Checkbox** ticks, and a **URL**, an **Email** or a **Phone** opens with the arrow beside it.
  - **New** under the table adds a row; the × at the end of a row removes it.
- Click a column's name for its menu: rename it, change its **Kind**, change a select's **Options** and their colours, **Sort ascending**, **Sort descending**, **Filter by it**, **Move left**, **Move right** or **Delete the column**. The + at the end of the header adds a column.
  - The kinds: **Text**, **Number**, **Select**, **Multi-select**, **Date**, **Checkbox**, **URL**, **Email**, **Phone**, **Files & pictures** (drop files on the cell or click its +; pictures show small, a click shows them large), **Formula**, **Created time** and **Last edited time** (when a row was made and last changed, kept by themselves), and **AI column** (below).
  - A column's values are kept where they fit its new kind.
- A **Formula** works its value out from the row's other columns, as you write it in its column's menu (**Formula**), the first row's value under it as you type: `prop("Price") * prop("Count")`, `if(prop("Done"), "✓", "to do")`, `dateBetween(prop("Due"), today(), "days")`, `concat(prop("First"), " ", prop("Last"))`, `round(prop("Cost") / 3, 2)`.
  - It has + − × ÷, comparisons, and, or, not, and functions for numbers (round, floor, ceil, abs, min, max, sum, average, median), words (concat, lower, upper, length, contains, replace, slice, format) and dates (now, today, dateAdd, dateSubtract, dateBetween, formatDate, year, month, day, week).
  - A formula that can't be worked out shows ⚠, its reason on hover.
- **Sort** and **Filter** above the table order its rows by a column and show only the rows that match (contains, is, is before, is ticked…).
  - **Group**, there too, groups the table's rows by a column (a select's options, ticked or not, a date, the same words), each group with its count, a fold and its own **+**. The database keeps them for next time.
- Under each column, **Calculate** (it shows when you point at the footer) sums its rows up. It counts the rows shown.
  - Any column: **Count all**, **Count values**, **Count empty**, **Count unique values**, **Percent empty** and **Percent not empty**.
  - Numbers and formulas: **Sum**, **Average**, **Median**, **Min**, **Max** and **Range**.
  - Checkboxes: **Checked**, **Unchecked** and **Percent checked**.
  - Dates: **Earliest date**, **Latest date** and **Date range**.
- Each row opens as a page of its own: point at its first cell and click **Open as a page** (in other views, click its card or line).
  - It opens beside the database with its title, all its columns, and room to write blocks of its own (Markdown as you type: "# ", "- ", "1. ", "[] ", "> "). ↑ and ↓ go to the row before or after; Esc closes it.
- The tabs above it show its rows another way, and the database keeps the one you leave it on:

| View | What it shows |
| --- | --- |
| **Table** | The rows as a table. |
| **Board view** | Cards in lanes, one lane for each option of a select column (**Group by** picks which). Drag a card to another lane to change its option (on a phone, sideways). Click a card to see and change all of it, or **Open as a page**. **New** in a lane adds a card there. |
| **Gallery** | A card for each row, with a picture from a **Files & pictures** or **URL** column when **Card picture** names one. |
| **List** | A line for each row, its title and a few of its values. |
| **Calendar** | The rows on the days of a date column (**By** picks which), a month at a time with **Today**. Drag a row to another day, or click a day's **+** to add one on it. |
| **Timeline** | Each row a bar **From** one date column **To** another. Drag a bar to move it, its right edge to make it longer; today is the red line. |
- **More** (⋯) has **Import a CSV** (its rows added, its columns matched to the database's by name, the others made, of the kind their values are: into a new database's empty rows, the file's columns take their place) and **Export as CSV** (the rows shown, formulas worked out, as a file for a spreadsheet).
- An **AI column** is filled by the helper model from each row's other columns ([Settings → Models](/settings?s=models)).
  - In its menu, **What it fills in** picks **A summary of the row**, **Something taken out of the row** (say what: "the company's name"), **One of a few options** (give them, with commas between them), **A translation** (and the language) or **What you ask for** (your own words). Then **Fill every row** or **Fill the empty rows**.
  - The ✦ in a cell fills that row alone (or fills it again). It fills only when you ask, never by itself, one request a row; you can write in its cells too.
  - While it works, the database says how far it got, with **Stop**, and then what it cost when the model is paid for by the request. AI columns are filled in **Edit**.

Its rows are kept with the page's data (see [The data a page keeps](#the-data-a-page-keeps)), not in the page itself: whatever you change, in **Use** or in **Edit**, is kept at once, without **Save**, shows on every device and stays through the page's versions. **Duplicate** makes a database of its own, with the rows as they are now.

Where nothing could keep a change (a page saved as a file, a PDF, a picture of the page, a published copy), a database shows its rows as they are, to read and print. Agents see each database's columns (formulas and AI columns with what they do), its rows and their own pages, and add, change or remove rows, change its view, and fill an AI column when you ask.

### Move, turn and colour blocks

Point at a block and two buttons show in the margin on its left:

- **+** adds a block under it and opens the list of blocks (Alt-click adds it above).
- **⋮⋮** moves it: drag it up or down, and a line shows where it lands, between blocks or into an empty column.
  - Click it for the block's menu:
    - **Turn into**: any kind of block, keeping its words. An item of a nested list turned into text, a heading, a quote or a to-do stays where it was, under its parent item, and the items under it stay under it.
    - **Colour**: a colour for its words, or one behind the whole block, from a palette that suits light and dark pages.
    - **Add a block below**, **Duplicate**, **Move up**, **Move down**, **Copy** and **Delete**.
    - **Ask the agent**, in a conversation: it puts a note in your message box saying which block you mean.

On a phone, tap a block to pick it, then tap its handle (⠿) on the bar beside it for the same menu.

Keys for blocks: Ctrl+/ opens **Turn into**; Ctrl+Alt+0 turns a block into text, Ctrl+Alt+1 to 3 into a heading, Ctrl+Shift+7 into a numbered list, Ctrl+Shift+8 a bulleted list and Ctrl+Shift+9 a to-do list (the same keys again turn a list back into text); Ctrl+Shift+↑ and Ctrl+Shift+↓ move the block; Ctrl+D duplicates it; Ctrl+Enter ticks a to-do, opens or folds a toggle, and leaves a code block.

To pick several blocks, Shift+click them (from the one picked to the one you click, when they sit together), or drag across them as in Notion: press in the margin on either side of them, between them, beside a block's words (or on the **+**) and drag; a box shows what you pick, a list's items one by one, and the page scrolls when you reach its top or bottom.

A drag that starts on a block's words picks once it leaves that block, so a click stays a click. Delete, Duplicate, Move, Copy, **Turn into** and **Colour** then act on all of them, and so do the changes on the **Part** tab.

### Comments on blocks

As in Notion, a page you kept can have comments on its blocks: a note for later, or a change to ask an agent for. Pick a block (or select some words in it), then **Comment** in its ⋮⋮ menu or on the bar over the words, or press Ctrl+Alt+M.

The **Comments** tab beside the page opens with a box for it, the block's words (or the ones you picked) above it; Ctrl+Enter or **Comment** keeps it. A block with comments shows a mark with their number at its right: click it for them.

Each comment has **Reply** and **Resolve** (✓), and in its ⋯ menu **Edit** and **Delete**; the resolved ones wait under "… resolved", where **Reopen** brings one back. Click a comment to outline its block on the page.

Comments are kept with the page, not in it: they don't change how it looks or works, show only here in **Edit** (never on the page's own address or where it is published), and adding one makes no new version. They stay on their blocks as you change the page: a block you move, write in or turn into another kind keeps its comments.

An agent asked about the page reads them, answers or resolves them, and can leave its own: **Resolve with AI** on a comment, or at the top of the **Comments** tab for all of them, has one make the changes they ask for and resolve them ([Resolve comments with AI](#resolve-comments-with-ai)).

### An icon and a cover

As in Notion, a page can have an icon (an emoji above its title) and a cover (a band of colour or a picture across its top). Point at the page's first heading and **Add an icon** and **Add a cover** show above it; the **Page** tab has them too, under **Icon and cover**. An icon is picked by name, like an emoji.

A cover is one of a few gradients, **A picture from this device**, a picture made for it (**Make with AI**, as wide as a cover), or a picture's web address. Click the icon to change it or **Remove the icon**; point at the cover for **Change cover** and **Remove**.

### Part, Layers and Page

Beside the page (under it in a narrow panel or on a phone), three tabs show what you can change (and, for a page you kept, a fourth with its [comments](#comments-on-blocks)).

**Part** is the part picked, with the parts around it above (click one to pick it).

At the top: **Ask the agent** (in a conversation: it puts a note in your message box saying which part you mean, so you only say what to change; changes not saved yet are saved first, so the agent sees them), **Copy**, **Paste**, and **More** (⋯) with **Cut**, **Paste inside it**, **Wrap in a block**, **Take out what is in it**, **Duplicate**, **Show it on the page** and **Delete**.

With several blocks picked, a note says so, and what you change goes to all of them. Then its groups, which fold; the ones most people use are open (**Content**, **Text**, **Fill and border**), the others wait until you open them, and each remembers whether you left it open:

- **Content**: what the part holds, by kind.
  - A block of words: its words, and its **Kind** (text, a heading, a list, a to-do list, a toggle list, a quote, a callout or code: pick another to turn it into that, keeping its words).
  - A link: where it **Goes to** and whether it opens in a **New tab**.
  - A picture: its address or **A picture from this device** (made small enough to live in the page), the wand (**A picture made with AI**, a new one in its place) and its **Description**.
    - **Edit** (**Edit picture**: crop it, turn it, change its light and colours, a filter, words and marks over it: [Edit pictures and videos](#edit-pictures-and-videos)).
    - **With AI** (**Change it with AI**: change it in words, take its background out, or erase part of it).
  - Maths: its LaTeX.
  - A video from your device, from your saved videos or made with AI: **Edit video** and how it **Plays** (**With controls**, or **Moving, silent**: it loops by itself, as a moving background).
- **Picture’s look** (a picture): a look (**Vivid**, **Warm**, **Cool**, **Black and white**, **Sepia**, **Faded**, **Noir**, **Vintage**, **Dramatic**), its **Brightness**, **Contrast**, **Saturation** and **Blur**, a **Shape** to cut it to (a circle, an arch, a blob, a star, a heart…), and **In its box**: **Whole**, or **Cropped to fill it**, with which part of it shows (**Across**, **Up and down**).
- Which parts the changes below are for: **This part**, every part of its kind ("Every Heading 2") or every part with one of its classes ("Every .card"); and **Normal** or **Hover**, the look while the pointer is over it (the page shows that look while you change it).
- **Text**: **Colour**, size and weight, **Style** (italic, underlined, struck through, capitals), **Align**, **Font** and **Spacing** (the height of its lines, the space between its letters).
- **Fill and border**: **Fill**, **Corners**, **Border**, **Shadow**, a **Picture** behind it and **See-through**.
- **Space**: the space **Outside** its border and **Inside** it, side by side as the part has them. Type a number, or drag one up or down.
- **Size**: its **Width** and how wide it may be at most, its **Height** and how tall at least, and how a picture **Fit**s its size.
- **Layout**: how the parts in it **Show** (one under another, in a row, in a column, in a grid, or hidden), how they line up and spread out, the gap between them, and its **Place**: where it falls, moved from there, on its block, on the screen, or stuck while the page scrolls.
- **Class, name and CSS**: its classes, its id, and what is set for it as CSS.

The name of a setting turns gold when something is set there; the ✕ beside it clears it. Drag a number's letter sideways to change it, or use the arrow keys (with Shift, by ten). The swatches are the page's own colours; the rainbow one picks any other.

**Layers** shows the page's parts as a tree, as they sit inside each other. Point at one to see it in the page; click it to pick it, even a part too small or too covered to click in the page.

**Page** is the whole page:

- **The page**: its **Title** (the name in a browser's tab), **Background**, **Width** (how wide its content runs on a big screen, in the middle: **Full**, **Wide**, **Medium** or **Narrow**), **Inside space** and **Language**.
- **Icon and cover**: the page's icon (an emoji above its title) and its cover (a gradient, or a picture from this device or the web), as in [An icon and a cover](#an-icon-and-a-cover).
- **Colours**: the colours the page names (its CSS variables; for a page made with the app's ready-made look, its **Background**, **Cards**, **Text**, **Accent** and the rest). They start as your theme's colours. Change one and everything that uses it changes with it, and it stays so in any theme.
- **Fonts**: the font of its **Text** and of its **Headings**: the device's own, or one of Google's, which the page then loads.
- **Text styles**: how **Text**, **Heading 1** to **Heading 3**, **Links** and **Buttons** look everywhere in the page. A part you changed on its own keeps its change.
- **Your CSS**: rules of your own for the whole page, kept in it as they are.

### Change it for phones and tablets

Pick **Tablet** or **Phone** at the top and the page shows at that width, with **For tablets** or **For phones** in the bar above it.

What you change then is for screens that wide or narrower (900 pixels for tablets, 600 for phones), and the page stays as it was on a computer: a smaller heading on phones, two columns that sit one under another, a part hidden on phones (**Layout** → **Show** → **Hidden**). Pick **Computer** again to change it for every screen.

Changes on hover, for a size of screen and for every part of a kind go in a stylesheet the editor keeps in the page; a change to one part as it is goes in that part's own style. Either way it is part of the page you save, and an agent that changes the page later sees it.

### Save or discard

Once you changed something, a bar at the bottom says **Not saved yet**, with **Discard** and **Save** (Ctrl+S, also from inside the page). Switching between **Use**, **Edit** and **Code** keeps your changes.

- A kept page gets a new version: the agent's versions stay, and you can go back to any of them ([Go back to an earlier version](#go-back-to-an-earlier-version)). If the page was saved again while you changed it (by an agent, say), the app asks before putting yours on top; the other stays among the versions.
- A page shown in the conversation and not kept yet says **Keep with changes**: it is kept, the agent's page as version 1 and yours as version 2.
- An HTML file is saved in its place. If it changed on disk since you opened it, the app says so instead of writing over it.

### The agent hears of your changes

When you save changes in the editor, the agent that showed the page (and, for a saved page, the agent of the session that made it) hears what changed with your next message. The conversation shows a note, “Trip plan” (version 3) · the agent sees it with your next message. Once the message goes, the note says “the agent saw it”. Click the note to open the page again.

## Pick an option or fill in a form on a page

Some pages ask you something: which of three plans you prefer, the dates of a trip, which items to keep. Your answer goes to the message box, never straight to the agent:

- **Click an option**, and a line such as `Chose: B` or `Color: Blue` appears in the message box. Where the page lets you pick several, they go in together (`Color: Blue, Green`). Pick another option in the same group and its line takes the place of the first one; nothing piles up.
- **Fill in a form and submit it**, and its answers go in as a short list under the form's name, one line per field.

Add anything you like to the message, then send it as usual. The agent reads your picks as part of your message.

While a page is full screen, your picks wait and go into the message box when you close it (the message box is under the page).

## Keep a page

A page shown in the conversation lasts as long as the conversation. To come back to it later, keep it:

1. Click **Keep** in the bar above the page. When you have projects, a short menu asks where it goes (**Keep it in**): the session's own project first, marked **This session’s**, then your other projects, and **No project**.
   - A project whose folder has folders also lets you pick one inside it (**Pick a folder in it**: see [Add files to a project](/guide/files-git#add-files-to-a-project)).
2. "Kept in the files of Thesis" confirms it (just "Kept" with no project, or "Kept in drafts" for a folder you picked). The button now reads **Kept**; click it to open the page.
   - In a project, it shows in the project's **Files** (see [Find your pages](#find-your-pages)), as a file of its own in the project's folder (see [Kept things are files too](/guide/files-git#kept-things-are-files-too)).

Changing a shown page and saving it keeps it too (**Keep with changes**, see [Save or discard](#save-or-discard)).

```mermaid
flowchart TD
  A[An agent shows a page] --> B[It lasts as long as the conversation]
  B --> C[You click Keep]
  C --> D{A project to keep it in?}
  D -- yes --> E[A file in the project Files]
  D -- no --> F[Kept with no project]
  E --> G[Open it later from Files]
  F --> G
  G --> H[Each save is a new version you can go back to]
```

What you entered on the page while it was in the conversation goes with it. Before you keep it, a page remembers what you enter only while it is on screen; once kept, it keeps its data for good (see [The data a page keeps](#the-data-a-page-keeps)).

You can also ask an agent for something to keep from the start: "make me a habit tracker I can use on my phone", "a checklist for moving house". The agent keeps it itself (in the session's project, when the session is in one: it shows in the project's **Files**), and a card shows in the conversation with:

- the page's title and **In Thesis’s files · version 2** (or **Saved · version 2** when the session has no project; the version this reply saved: when the agent saves the page several times in one reply, the reply has one card, for the last version, and the earlier saves are listed among its steps).
- **Open**, which opens it on its own page, **Edit** (the pencil) and **Full screen**.
- for a spreadsheet the reply changed, **See what changed**: what that reply changed, marked in the sheet ([See what changed in a spreadsheet](#see-what-changed-in-a-spreadsheet)).
- the page itself, working, with its data, right in the card.

On a wide screen, while pages show beside the conversation, the card stays small and its page opens beside it.

When a newer version is saved later (in a later reply, or by you), the older card keeps to its title line and says **a newer one is there**: **Open** shows the newest. While the agent saves the page again in the same reply, its card keeps showing the version before, with **saving a new version…**. If the page was deleted, the card says so.

Agents can also change a page you kept: ask "add a notes column to my habit tracker" and the agent saves a new version of it. Your data stays, and the older versions stay as they were.

## Find your pages

What you keep belongs to one project, or to none (see [Sort it by project](#sort-it-by-project)).

**In a project**, open its details from the sidebar (click the project's name in the sidebar) and pick **Files** (see [Open a project's details](/guide/projects#open-a-projects-details)). What was kept in the project shows there as files of the project's folder, each in the folder its file is in; boards show at the top of the project's own folder, after the folders and before the files.

The **Overview** tab shows the newest in its **Files** card, with **All files** to go on (see [The Files tab of a project](/guide/projects#files)).

**Outside a project**, what a conversation made or you kept there stays with that conversation: its card opens it. You can also find a page, a picture or a video by its title or its description in the search box (Ctrl+K, ⌘K on a Mac): results of kept things say "Files › Thesis", and the **Search in** list there has **Kept files** to look at them alone.

Open it, and its own page has **Move to a project** when you want it in one.

In **Files**, a kept thing's file has a badge saying what it is (**Page**, **Slides**, **Document**, **Web page**, **Spreadsheet**, **LaTeX**, **Notebook**, **Diagram**, **Picture**, **Video** or **Audio**), the file's name and when it changed. Click it to open the thing; its ⋯ menu is a file's menu (see [Kept things are files too](/guide/files-git#kept-things-are-files-too)).

On the **Overview**'s **Files** card, and for a board in **Files**, a thing shows as a tile with a picture of it: a page as it opens, with its data; slides by their first slide; a document, a spreadsheet or LaTeX by the top of its first page or sheet; a picture or a video by a still.

The tile has its title and when it last changed (a web page: **Saved … ago**; see [Web pages from your browser](#web-pages-from-your-browser)), with people when it is shared with people, a globe when it is published and a cylinder when it keeps data.

Hold the pointer over its name to read its description.

Its **More** (⋯) has **Edit** (**Present** for slides), **Rename**, **Open the original page** (a saved web page), **Share with people** (see [Share with people](#share-with-people)), **Move to another project**, **Duplicate** (a copy without its data), **Turn it into** (slides, a document or a page made from it by an agent: see [Made with AI from a kind](#made-with-ai-from-a-kind)), **Download as** (see [Export to a file](#export-to-a-file)) and **Delete**.

A picture's, a video's or a sound's has **Start a session with it**, **Share with people**, **Move to another project**, **Download**, **Show in Finder**, **Show in File Explorer** or **Show in folder** (in the desktop app), **Write its title and description again** and **Delete**.

In the bar above the files, **Find in “Thesis”** narrows what shows to the names that fit your words, boards and files alike (a kept thing's file by the file's name); Enter looks inside the files too. Everything else of the Files tab (the switch **As a list** and **As tiles, with pictures**, **New**, **Upload**, folders) is described in [Work with files and folders](/guide/files-git#work-with-files-and-folders).

The sites you published have a page of their own, [Published](/published), reached from the search box and from a page's **Share** menu (see [See and unpublish what you published](#see-and-unpublish-what-you-published)).

## Web pages from your browser

In the desktop app, **Save** in [your own browser](/guide/web#your-own-browser) keeps the page you are looking at in a project's files as a reader copy, as a browser's reader view shows a page: the article's title, a line with who wrote it, the site and the day it came out (when the page says so), a line with the address it was saved from and the date, and what you had selected (when you had selected something) quoted above the article.

Then comes the article itself, set in a column about 720 pixels wide in type that is easy to read at length: its headings, text, lists, tables, quotes and code, its pictures centred with their captions, and its videos.

The site's menus, ads, comments, scripts and look are not kept; the address is, so the original can still be opened.

Its pictures are downloaded and kept with the page, up to 40 of them, 8 MB each and 60 MB in all, so the copy lasts when the site's pictures are gone; one that could not be had (a site that refuses, a file too large, one past those limits) shows from the web for as long as it is there.

A YouTube or Vimeo video shows as its picture, which plays over the page when you click it; a video from another known site (Loom, Dailymotion…) is a player in the page, with a link under it to open the video on its site; a video file plays in the page. Light and dark follow the app, as for every page.

When the page has no article for the reader view to find (an app, a list, a dashboard), the copy is the page's text, as a document. A message at the bottom says it is kept ("Saved to Thesis’s files"), with **Open** to go to it.

The **▾** beside **Save** (**Choose a project to save to**) says where it goes: each of your projects (or a folder inside one), or **No project**; what you picked is marked in the menu, and **Save** uses the one you picked last on this computer.

With no project picked, a message says "Saved. Pick a project beside Save to keep copies in its files." A right-click on a picture in a page has **Save image to Thesis** (or **Save image**, with no project picked).

A saved web page is a kept thing like the rest. It shows in its project's **Files** as an .html file with a **Web page** badge, and is not counted among the pages or documents. Saved with **No project**, it stays with no project: the search box (Ctrl+K) finds it, and **Move to a project** on its own page puts it in one.

Open it to read it, or to change it as any page (see [Change a page yourself](#change-a-page-yourself)). **Open the original page** in the open page's **More** (⋯) opens the address it was saved from, in your own browser in the desktop app and in a new tab elsewhere (the copy's line with the address links there too). **Duplicate** keeps the address with the copy.

### Lists of what your browser keeps

What your own browser keeps for you has panels in the desktop app's **Browser** page, under its **Menu** (⋯): **History**, **Downloads**, **Bookmarks**, **Read later** and **Highlights**. Each opens by its address too (`/browser?panel=bookmarks`, `later`, `downloads`, `history` or `highlights`). Each has its own section in [Search and the browser](/guide/web):

- **Bookmarks**: your bookmarks and their folders, to open, organise and take out (see [Bookmarks](/guide/web#bookmarks)).
- **Read later**: the pages you set aside, newest first, each with its site and when you added it.
  - Click one to open it in your own browser; **Mark as read** takes it off the list and **Remove** forgets it, and **Show read** brings the pages you have read back, where **Mark as unread** puts one back to waiting (see [Read later](/guide/web#read-later)).
- **History**: the pages you visited, newest first, grouped by day (**Today**, **Yesterday**, then the date), with **Remove from history** and **Show older** (see [History](/guide/web#history)).
- **Highlights**: the words you marked on pages with **Highlight** in the browser's right-click menu, grouped by page, each with your note and **Copy**, **Add a note** (or **Edit the note**) and **Delete**.
  - **Make cards**, on a page, makes flashcards from its highlights and notes for the [Study](/guide/web#study) page (see [Quiz me on this page](/guide/web#quiz-me-on-this-page)); **Ask an agent about these**, on a page, starts a session with the page's address and its highlights quoted (see [Highlights](/guide/web#highlights)).
- **Downloads**: the files your browser downloaded, newest first, grouped by day, each with the folder it was saved in (**Saved in** …) or **Failed**; **Open the address it came from** opens the page it was downloaded from; **Remove from the list** takes it off this list only, the file stays where it is (see [Downloads](/guide/web#downloads)).

### Who can see them

Your bookmarks, Read later list, downloads, history and highlights are shown only to you. They are never copied among the things you keep, are not counted in a project, and agents are refused them. A saved web page is different: it is a kept thing like any other, so agents can read it as they read the rest of what you keep, and find it by its title and description.

Save a page only when you are fine with an agent reading its text. The address it came from is kept with it, without any sign-in in the address.

## Descriptions

Besides its title, each thing you keep has a description: two or three sentences, at most 100 words, on what it is and what it is for. The search box and agents find things by their descriptions as well as their titles, so you can look for what something is about rather than what it is called.

- **Agents write one** with everything they save for you, and a new one when what it is changes.
- **Pages you keep** from a conversation, and documents, spreadsheets, slides and the like you make from a file of yours (see [Add files of yours](#add-files-of-yours)), get one from the helper model (see [Settings → Models](/settings?s=models)), which reads the start of each in the background, one at a time.
  - What a confidential session saved is read only by a helper model that runs on this computer. A page you make empty with **New** gets none until you write one.
- **Pictures, videos and sounds** get theirs with their title (see [Titles and descriptions](#titles-and-descriptions)).
- **Write or change it yourself**: **Rename** in a tile's **More** (⋯) on the project's **Overview**, **Edit the title and description** in the **More** (⋯) of a page you have open, or click the title of what you have open.
  - A tile shows its description when you hold the pointer over its name. The search box looks through descriptions as well; the **Find in “…”** field in Files looks at names.

## Sort it by project

Everything you keep belongs to one project, or to none (see [Projects and knowledge](/guide/projects)):

- What an agent saves (a page, slides, a document, a spreadsheet, a LaTeX document) goes in its session's project, when the session is in one. In a session with no project it stays with the conversation.
- What you keep yourself (**Keep** on a page, **Keep** under a picture, a video or a sound) asks where it goes when you have projects, with the session's own project first; with no projects, it is kept at once.
- **New** in a project's **Files** makes it in that project; the New window's **In a project** picks another, or **No project** (see [Make a page](#make-a-page)).
- Files you drop on a project's **Files** go in its folder as files (see [Add files of yours](#add-files-of-yours)).
- To move something, open its page and **More** (⋯) → **Move to a project** (**Move to another project** on a tile), and pick a project, a folder inside one or **No project**. "Moved to Thesis" confirms it.
  - Its file in the project's folder moves along (to the Trash with **No project**); its versions, its data and its addresses stay. Moving the file itself in **Files** moves the thing too (see [Kept things are files too](/guide/files-git#kept-things-are-files-too)).

A project's details show what it holds on its **Overview** and **Files** tabs (see [A project's details](/guide/projects#a-projects-details)). Deleting a project keeps what it held, in no project: the search box finds it, and its own page can move it into another project. The files they had stay in the folder as plain files.

To keep your own order, make real folders in the project's **Files** (**New** → **New folder**) and drag files into them: they are ordinary folders of the project's folder, as everywhere in [Work with files and folders](/guide/files-git#work-with-files-and-folders). To bring in a whole folder of this computer, upload it (**Upload** → **Upload a folder**) or drop it on the **Files** tab.

## Pictures, videos and sounds you keep

Pictures, videos and sounds agents make for you stay in the session's folder (see [Ask for a picture, or have one changed](/guide/documents-voice#ask-for-a-picture-or-have-one-changed), [Ask for a video](/guide/documents-voice#ask-for-a-video) and [Ask for music, a voice or a sound](/guide/documents-voice#ask-for-music-a-voice-or-a-sound)).

To keep one, click **Keep** under it in the conversation (with projects, pick the one it goes in): a copy is kept, where it stays after the session's folder is cleaned up, and a model writes its title and description (see [Titles and descriptions](#titles-and-descriptions)).

In a project it also gets a file in the project's folder, or in a folder you pick inside it; when the picture was already a file in that folder, that file is used, with no copy (see [Kept things are files too](/guide/files-git#kept-things-are-files-too)).

"Saved; a title and a description are being written for it" confirms it ("Saved to drafts; …" with a folder picked), and the button then reads **Kept** and opens it.

Pictures, videos and sounds of yours go in the same way: upload them to a project's **Files**, where they are files like the rest, or use **Upload files** in the New window to have them kept with a title and a description written for them (see [Add files of yours](#add-files-of-yours)).

What you kept in a project shows in its **Files** as its file, with a **Picture**, **Video** or **Audio** badge; click it to open it (see [Open an image, a video or a sound](#open-an-image-a-video-or-a-sound)).

On the project's **Overview** it shows as a tile with a still of it and its name (while it is being written, "Writing its title…"); a video's tile shows its length on the still, and a sound's tile shows its shape.

The tile's **More** (⋯) has:

- **Start a session with it**, **Share with people** (see [Share with people](#share-with-people)), **Move to another project** and **Download**.
- **Show in Finder**, **Show in File Explorer** or **Show in folder** (in the desktop app).
- **Write its title and description again** and **Delete**, which takes it out of what you kept (the file it was saved from, if it is still there, stays) and puts its file in the project's folder in the Trash (never a file that was yours already).

The app keeps pictures (PNG, JPEG, WebP, GIF, AVIF), videos (MP4, WebM, MOV) and sounds (MP3, WAV, M4A, AAC, OGG, OPUS, FLAC) in this way, up to 1 GB each and 5,000 in all, in the app's data folder. Agents can work from what you kept: ask "use the boat picture I kept for a birthday card", and the agent finds it.

## Titles and descriptions

Each image or video you keep gets a title and a description written by a model that sees images: it looks at the picture, or at ten frames of the video spread from its start to its end, put together on one picture, with the words it was made from as a hint.

A sound it cannot hear: its title and description are written from what it was made from (its words, its lyrics or script, the model that made it), and nothing of the sound itself is sent to the model. They are written in the app's language.

Pick the model in **[Settings → Capabilities → Images, video and audio → Captions for what you keep](/settings?s=images&find=Captions%20for%20what%20you%20keep)**:

- **Where it runs**:
  - **Automatic** (a cheap model through OpenRouter when you have an OpenRouter key, Google's Gemini Flash Lite first; else Claude Haiku through your Claude Code sign-in when you are signed in to it, else one of your Custom models that sees images)
  - **OpenRouter** (any model in its catalog that sees images: **Pick a model** opens the list to search), **Claude** (**Claude Haiku**, **Claude Sonnet** or **Claude Opus**, through your Claude Code sign-in), **Ollama** or **vLLM** (a model on this computer that sees images, from [Settings → Models](/settings?s=models))
  - **Your endpoints** (an OpenAI-compatible endpoint's model; whether it sees images is not known, so it says "may not see images").
- **Model**: for Claude, Ollama, vLLM and your endpoints, the model to use.
- Under them, "Written by" and the model in use, or why no model can write them now.

Writing them costs a fraction of a cent through OpenRouter, and nothing on a model on this computer. A video's frames need ffmpeg on the computer the app runs on; without it, the section says so, and videos get their title and description from the words they were made from, and show without a still. ffmpeg also gives a sound its length and its shape; without it, a sound's card shows an icon instead.

When no model could write them, they come from the words the image, video or sound was made from (or its file's name), and its page says so, with **Try again** and **Pick the model**. You can also write your own: **Edit the title and description** on its page. What you write stays, until you choose **Write them again**.

## Open an image, a video or a sound

An image, a video or a sound opens on a page of its own.

![A kept picture on its own page: the picture, its title and description, comments, and where it was made from](images/library-media.webp)

The bar at the top has:

- the back arrow (**Your kept pictures**, **Your kept videos** or **Your kept sounds**), which goes to the Files of its project, or to the start page when it is in none.
- its title, with "An image", "A video" or "Audio" and its length under it.
- **Start a session with it**: the start page opens with it in the message box, so the new session gets it with your first message. Write what you want done with it, such as "make a poster from this", and send.
- **Edit**: a picture, a video or a sound, in its editor (see [Edit pictures and videos](#edit-pictures-and-videos)).
- **Share**: with people, each by a link of their own, with how many beside it (see [Share with people](#share-with-people)).
- **Download**, and **More** (⋯), which has:
  - **Edit its sound** (a video's, in the [sound editor](#the-sound-editor), saved as a new sound), **Edit the title and description** and **Write them again**.
  - **Earlier versions** (when it was saved over: see [Go back to an earlier version](#go-back-to-an-earlier-version)) and **Open its session** (the conversation it was saved from).
  - **Show in Finder**, **Show in File Explorer** or **Show in folder** (in the desktop app), **Move to a project** (the project it is in shows beside it) and **Delete**.

Below, the picture (click it for full size), or the video or the sound, to play (a sound in a large player, its shape to move along, with the time and the speed), and beside it (under it on a phone):

- its title and description, with the pencil to change them, and the model that wrote them.
- **Comments**: on a spot of the picture (a numbered pin on it), at a moment of the video or the sound (a mark along its time), or on the whole of it.
  - **Add a comment**, then click the picture where it goes (or leave it on the whole picture); a video's or a sound's comment is at the moment it is at (**On the whole video instead**, or **At the moment it is at**).
  - Click a comment's moment to go there, or a pin to pick its comment; reply, resolve, change or delete as in a document. Comments by people you shared it with show under their names, and agents read and answer them;
- **Made with** (the model that made it), **From the words** (what it was made from), its **Size**, its **Length** (a video, a sound), its **File** size, when it was **Kept**, and **Saved by** when someone you shared it with saved this version (with **Earlier versions**).
- for a video, **The frames its description was written from**: the ten frames the model saw (click for full size).
- for a sound, **Sung or spoken**: a song's lyrics, or the words read aloud.

## Make a page

In a project's details, **Files** → **New**, then **Document**, **Slides**, **Spreadsheet**, **Page**, **Design**, **LaTeX**, **Diagram**, **Board** or **Picture**, makes one of your own in that project. The search box's **New page**, **New document**, **New slides**… actions (Ctrl+K) open the same window on the start page ([New page](/?new=1)).

![The New window on its first kind, Page: a box to describe it for an agent, and the ready-made starts below](images/library-new.webp)

What opens lists the kinds down its left side (across the top on a phone), so you can still switch what to make:

- **Page**.
- **Design**: a poster, a flyer, a social post or a card (see [Designs: posters, flyers and social posts](#designs-posters-flyers-and-social-posts)).
- **Slides** (see [Make slides](#make-slides)).
- **Document**, **Spreadsheet**, **LaTeX**, **Notebook** and **Diagram** (see [Documents](#documents), [Spreadsheets](#spreadsheets), [LaTeX documents](#latex-documents), [Notebooks](#notebooks) and [Diagrams](#diagrams)).
- **Board**: an empty board, to pin answer cards to (see [Boards](#boards)).
- **Picture**: a blank picture. Pick its size and background, and the picture editor opens on it.

A line at the top says what each is, then come two ways to make it: describe it in the box under that line, for an agent to make, or pick what it starts from under **Or start from**, each drawn as it will look. For a page:

1. Under **Or start from**, pick where it starts:
   - **Blank page**: a heading and some words, to build on.
   - **Notes**: a page to write in, kept as you type.
   - **Checklist**: things to do, ticked off as you go.
   - **Tracker**: a number a day, with the last 30 days drawn.
   - Pages made of the editor's blocks and databases, to change as anything you make:
     - **Meeting notes**: the agenda, decisions and action items.
     - **Project plan**: goals, milestones, and tasks on a board and a timeline.
     - **Wiki**: a table of contents, people, questions and answers.
     - **Journal**: an entry a day on a calendar, each its own page.
     - **Reading list**: a gallery of books with their status and rating.
     - **Trip plan**: days on a calendar, what to pack, a budget that adds up.
     - **Habit tracker**: a row a day, a box for each habit, a score worked out.
   - **Import a page**, the last card: a page made from Markdown, a Notion export (.zip of **Markdown & CSV**, with its databases), a Word file or a web page, which opens in **Edit**.
2. Change its **Name**, at the bottom, if you like.
   - With projects, **In a project**, under the list on the left (under the cards on a phone), says where it goes (the project of the Files you were in, and the folder open there, or the project picked on the start page, or **No project**): click it to pick another, or a folder inside one.
   - Click **Make it**, or double-click a card to make it at once. A blank page opens in **Edit**; the others open ready to use.

Slides start from the look you pick, or from a file of yours with **Open a PowerPoint file**, the last card (.pptx; see [Make slides](#make-slides)).

A document, a spreadsheet or a LaTeX document starts empty but for its name (a LaTeX document from the template you pick, an article unless you pick another), or from a file of yours: **Open a Word, PDF or text file** (.docx, .pdf, .md, .txt or .html), **Open an Excel or CSV file** (.xlsx, .ods, .csv or .tsv) or **Open a .tex or .zip file** (one LaTeX file, or a whole project in a .zip).

A notebook starts with its name as a heading and an empty code cell, or from **Open a notebook (.ipynb)**. A diagram starts as a blank page, or from **Open a draw.io or Mermaid file** (see [Make a diagram](#make-a-diagram)). The file becomes a page of its kind; the file itself stays as it was.

To change the file itself, open it in Files: it opens in the same editor and saves back to the file (see [Edit Word, Excel, CSV and LaTeX files](/guide/files-git#edit-word-excel-csv-and-latex-files)).

Or describe what you want in the box at the top, **Describe it, and an agent makes it** ("a packing list for a week of hiking", "a monthly budget for two"), and click **Make it with AI** (or press Enter): a session starts at once, and its agent makes it and keeps it under the name you gave it, in the project picked under **In a project**.

The agent and model are the ones you picked last on the start page.

For a page, a design, slides, a document, a spreadsheet or a diagram, the box has the kinds agents are asked for most under it (a packing list, a pitch deck, a cover letter, a budget, a flowchart…), and **More kinds** for all the kinds an agent knows how to make well ([Made with AI from a kind](#made-with-ai-from-a-kind)).

The kind you pick is marked (click it again to take it off), and the box shows what to say about it: say what it is about if you like, then **Make it with AI**. While the box has words or a kind in it, **Make it yourself**, beside **Make it with AI**, makes what is picked under **Or start from** instead.

**Upload files**, at the bottom left (the upload button at the bottom on a phone), adds files of yours instead, as many as you pick, each made what it is, in the project under **In a project** (see [Add files of yours](#add-files-of-yours)).

## Add files of yours

Drop files from your computer anywhere on a project's **Files** to add them: as many as you like, or whole folders (with their files and empty folders). While they are over the tab, a line says where they will go: "Drop to add to “Thesis”".

Without a mouse, use **Upload** in the bar above the files: it adds files, and its ▾ (**More ways to upload**) has **Upload files** and **Upload a folder**, which **New** has too. On a phone, the round **+** at the bottom (**Add to this folder**) has the same.

They are uploaded the way [Upload files and folders](/guide/files-git#upload-files-and-folders) describes: the **Uploads** panel at the bottom right shows each file as it goes, and a name already taken asks whether to **Replace**, **Skip existing** or **Cancel**.

- Files go into the folder shown as they are, not turned into documents: a PDF stays a PDF, a Word file a Word file. A folder comes with its files. They show as tiles among the project's other files, each with its first page or the picture itself.
- A Word, Excel or CSV, or LaTeX file in **Files** opens in the app's own editors and saves back into the file (see [Edit Word, Excel, CSV and LaTeX files](/guide/files-git#edit-word-excel-csv-and-latex-files)).
- To keep your own order, make folders in the project's **Files** (**New** → **New folder**) and drag files into them.

To have a file of yours turned into a page of the app instead, use **Upload files** in the New window (see [Make a page](#make-a-page)). Each file becomes what it is, in the project under **In a project**:

- Documents and the like become pages of their kind, as **New** makes them from a file (see [Make a page](#make-a-page)), up to 30 MB:
  - A Word file (.docx), Markdown, text or a web page (.html) becomes a document.
  - An Excel, OpenDocument or CSV file becomes a spreadsheet, and a PowerPoint file (.pptx) slides.
  - A .tex file or a LaTeX project's .zip becomes a LaTeX document, and a Jupyter notebook (.ipynb) a notebook.
  - A draw.io file (.drawio, .drawio.svg or .drawio.png) or Mermaid (.mmd) becomes a diagram.
- A picture, a video or a sound is kept with a title and a description written for it (see [Titles and descriptions](#titles-and-descriptions)): up to 1 GB. One the app has already, the same file under any name, is not kept twice: it says "Already kept".
- Any other file (a PDF, a .zip that is no LaTeX project, a file too large to become a document) is not kept this way: the tray says so, and to keep it, drop it on a project's **Files**, where it goes in the project's folder.

A small tray at the bottom right shows each of these files as it goes: how much of it has gone, then what it became and in which project, or why it could not be added, in plain words. Click a file there to open what it became. **Cancel** stops the files not added yet, and ✕ beside one stops that one.

A few files go at a time, the others wait their turn, and a large one goes in pieces, so a slow or broken connection doesn't lose it.

In the desktop app on this computer, a file picked this way is moved in rather than copied: the original of a document made of it goes to the app's Trash, where **Put back** brings it back (see [Delete and put back](/guide/files-git#delete-and-put-back)).

The exception is a page that could not keep all of the file (a Word file's footnotes, an Excel file's charts, a LaTeX file that reads others of its folder): the file then stays where it was, and the tray says what the page lacks.

A file in a project's folder, in the app's own folders or in the system's is copied, and its original stays. In a browser, and in the desktop app on another machine's pages (see [Use other machines from one app](/guide/devices#use-other-machines-from-one-app)), files are uploaded and the originals stay where they were.

## Open a page

A page opens full screen inside the app, on a page of its own. The bar at the top has:

- the back arrow (**Back to Thesis’s files** for a page in a project, which opens the project's details on **Files**; **Back** for one in no project, which goes to the start page).
- the page's title, and under it its version, when it last changed and how much data it keeps. Click the title to change its title and description.
- **Use**, **Edit** and **Code**, and the **Computer**, **Tablet** and **Phone** sizes (see [Change a page yourself](#change-a-page-yourself)).
- **Versions** (the clock): its earlier versions (see [Go back to an earlier version](#go-back-to-an-earlier-version)).
- **Export**: the page as a PDF, a Word document or a web page (see [Export to a file](#export-to-a-file)).
- **Share**: **Share with people** (each by a link of their own, to comment or edit), its own address for your phone, and publishing it at a link (see [Share with people](#share-with-people), [Use a page on your phone](#use-a-page-on-your-phone) and [Publish a page](#publish-a-page)).
- **Ask**: an agent changes the page while you watch (see [Change it by asking an agent](#change-it-by-asking-an-agent)).
- **More** (⋯):
  - **What it keeps** (see [The data a page keeps](#the-data-a-page-keeps)), **Lock the page** and **Linked from…** (see [Lock a page, and the pages that link to it](#lock-a-page-and-the-pages-that-link-to-it)), **Edit the title and description**, **Duplicate**, **Turn it into**
  - **Move to a project** (with projects; the project it is in shows beside it), **Open the original page** (a saved web page), **Open in a new tab** (opens the page at its own address) and **Delete**.
  - At its foot, how many words the page has, its characters, and about how long it takes to read.

On a phone, **Use**, **Edit** and **Code** are icons, **Share** is the share icon, **Ask** is the sparkles icon, **Export** is under **More** (⋯) as **Download as**, and the sizes are left out (the phone is the size).

Slides, documents, spreadsheets, LaTeX documents, notebooks, diagrams and boards open in their own editors instead, with the same bar (see [Edit slides](#edit-slides), [Documents](#documents), [Spreadsheets](#spreadsheets), [LaTeX documents](#latex-documents), [Notebooks](#notebooks) and [Diagrams](#diagrams)).

Pages made with the app's ready-made look follow the app's light or dark theme.

## Export to a file

**Export** at the top of an open page, slides, document, spreadsheet, LaTeX document, notebook or diagram (on a phone, **More** (⋯) → **Download as**), or **Download as** in its tile's **More** (⋯) on the project's **Overview**, saves it as a file in your downloads:

![The Export menu of a slideshow, listing PowerPoint, PDF, pictures of the slides and a web page](images/library-export.webp)


| What you export | The files it makes |
| --- | --- |
| A design | **Picture (.png)**, **Picture (.jpg)**, **PDF to print**, **Web page (.html)** |
| A page | **PDF**, **Word document (.docx)**, **Web page (.html)** |
| Slides | **PowerPoint (.pptx)**, **PDF**, **Pictures of the slides (.png)**, **Web page (.html)** |
| A document | **Word document (.docx)**, **OpenDocument (.odt)**, **PDF**, **Markdown (.md)**, **EPUB (.epub)**, **Plain text (.txt)**, **Web page (.html)** |
| A spreadsheet | **Excel (.xlsx)**, **CSV (.csv)**, **PDF** |
| A LaTeX document | **PDF**, **LaTeX source (.tex)**, **LaTeX project (.zip)**, **arXiv package (.zip)** |
| A notebook | **Jupyter notebook (.ipynb)**, **Python script (.py)**, **PDF**, **Web page (.html)** |
| A diagram | **Picture (.png)**, **SVG picture (.svg)**, **PDF**, **draw.io file (.drawio)**, **Web page (.html)** |
| A board | **PDF**, **Markdown (.md)**, **Web page (.html)** |

### What each file holds

**A design**:

- **Picture (.png)** or **Picture (.jpg)**: exactly its size, at twice its pixels. A design of several pages gives a picture of each, in a .zip.
- **PDF to print**: each page its own size on paper. **Web page (.html)**.
- **Download** in its editor also has 1× and 3× and a see-through background ([Resize and Download](#resize-and-download)).

**A page**:

- **PDF**: as it shows, on A4 paper, or Letter where that is the usual size, with its data and its backgrounds.
- **Word document (.docx)**: its headings, paragraphs, lists, tables and links as Word's own, its charts and pictures as pictures, the values in its fields as text.
- **Web page (.html)**: a file any browser opens, with its ready-made look.

**Slides**:

- **PowerPoint (.pptx)**, for PowerPoint, Keynote or Google Slides. It has:
  - every slide with its text boxes, shapes, pictures (cropped, their colours changed), tables (merged cells too), charts and groups still editable
  - icons as pictures that stay sharp, and equations as pictures
  - videos from your device as PowerPoint's own (YouTube's and Vimeo's as their picture linked to them)
  - the slide numbers and footer, the theme's colours and fonts, and speaker notes
  - comments (PowerPoint's own, the open ones), transitions (Morph as PowerPoint's own) and animations.
- It looks in PowerPoint as it does here:
  - The fonts your slides use go inside the file (compressed, as PowerPoint keeps fonts), so a computer that has none of them still shows them. Words wrap, space and fit as here.
  - Charts are laid out as here, with their numbers in a workbook beside them for PowerPoint's **Edit Data**.
  - Each layout of the editor is one of PowerPoint's, so **New Slide** offers them and **Reset Slide** puts a slide's parts back in place.
  - The footer is in PowerPoint's own footer boxes (**Insert → Header & Footer** turns them on and off), and your guides are PowerPoint's guides.
  - A web deck's interactive parts and effects become pictures or PowerPoint's nearest, and a note after the download says what changed (see [Slides for the web, or for PowerPoint](#slides-for-the-web-or-for-powerpoint)).
- **PDF**: a slide a page.
- **Pictures of the slides (.png)**: a zip of a picture per slide, twice the slide's size. **Slide → Save this slide as a picture** in the editor saves the one you are on.
- **Web page (.html)**: the slideshow in one small file, to present from any browser, with its fonts, pictures, 3D models and videos from your device inside it (videos up to 40 MB each), and its quizzes, code and effects working.

**A document**:

- **Word document (.docx)**, for Word, Google Docs or LibreOffice: laid out as the editor lays it out, so Word's pages break where yours do.
  - Its fonts go inside the file, as Word keeps them, so Word on Windows or a Mac shows them even where they are not installed (Word on the web shows the Office font nearest each, Arial for Inter).
  - Its styles, lists, checklists, quotes, code, callouts, tables, pictures and captions, equations, table of contents, header and footer, links, comments and suggestions come as Word's own.
- **OpenDocument (.odt)**: LibreOffice's own file, with its paper, styles, lists, tables, pictures, footnotes, header and footer, and a table of contents that LibreOffice's **Update** fills in with page numbers. Equations come as their LaTeX.
- **PDF**: on its own paper size and margins, with its page breaks.
- **Markdown (.md)**: its words, headings, lists, tables and links as plain text.
- **EPUB (.epub)**: an e-book for Apple Books, Kobo or any e-reader, with a chapter at each Heading 1, its contents from the headings, and its pictures, equations and footnotes inside it.
- **Plain text (.txt)**: its words alone, with lists with their marks, a table's cells between tabs and footnotes at the end. **Web page (.html)**.
- Suggested changes come along made, and comments stay in the app.

**A spreadsheet**:

- **Excel (.xlsx)**, for Excel, Google Sheets or LibreOffice: every sheet, with its formulas, formats, column widths and row heights as they are here, frozen rows, filters, merged cells, notes, comments and charts.
  - Its rules for how cells look and what they take come along (a list's coloured options in their colours).
  - Printing is as the app prints it: its name on top, its header row on each page, across the page when it is wide.
  - Excel cannot carry fonts, so its cells are in Arial, the Office font nearest the app's.
- **CSV (.csv)**: the first sheet's values as they show. **PDF**: every sheet as a table.

**A LaTeX document**:

- **PDF**: typeset by LaTeX, as the preview shows it.
- **LaTeX source (.tex)**: the main file. **LaTeX project (.zip)**: every file and picture, to typeset elsewhere, in Overleaf say.
- **arXiv package (.zip)**: made ready for arXiv first (see [The arXiv package](/guide/researchers#the-arxiv-package)).

**A notebook**:

- **Jupyter notebook (.ipynb)**: its cells with their outputs, for Jupyter, VS Code or Colab.
- **Python script (.py)**: its code, its text as comments, each cell marked `# %%`.
- **PDF**: its cells and outputs as they show. **Web page (.html)**.

**A diagram**:

- **Picture (.png)**: twice its size, on white. **SVG picture (.svg)**: sharp at any size, for slides, documents and websites, with its pictures inside it. A diagram of several pages gives a picture or an SVG of each, in a .zip.
- **PDF**: each page on paper its own size.
- **draw.io file (.drawio)**: every page, its shapes, connectors and looks, to open in draw.io or diagrams.net.
- **Web page (.html)**: the diagram to pan and zoom, in any browser.

**A board**:

- **PDF**, **Markdown (.md)** or **Web page (.html)**, each card under its title with its data as text and tables. The cards themselves draw only in the app; the picture button at the board's top saves it as it shows (see [Boards](#boards)).

An older version on view exports as it is. The PDF and Word files of pages, the PDFs of slides, documents and spreadsheets, and the pictures of slides, are made by the browser the app takes pictures with; without one, the app says so and **Settings → Browser** can download one ([Browser settings](/settings?s=browser)).

Slides then still print as a PDF from your own browser: pick **Save as PDF** in its print window. A LaTeX document's PDF is made by LaTeX on the computer the app runs on (see [LaTeX documents](#latex-documents)).

Agents can export too: ask "send me the deck as a PowerPoint file", "make a PDF of the report page" or "give me the budget as an Excel file", and the agent hands the file over in the conversation.

## Designs: posters, flyers and social posts

A design is a page made of one or more artboards of a fixed size, as in Canva or Adobe Express: a poster, a flyer, an Instagram post or story, a YouTube thumbnail, a banner, an invitation, a business card, a certificate, a menu, a postcard or a logo.

You place words, shapes, pictures, icons and videos anywhere on it, and download it as a picture or a PDF to print. It stays a page you keep: it opens, saves, keeps its versions, exports and is published as pages are, and its own address shows it fitted to the screen.

### Make a design

**New** in a project's **Files**, then **Design** ([or New design from the search box](/?new=design)):

![A design's New window: its sizes (Instagram post at first) and the ready-made designs to start from](images/library-design-new.webp)

1. Pick its size:
   - the button under **Or start from** shows it (**Instagram post** at first), and a click opens the sizes: **Social media** (**Instagram post**, 1080 × 1080, and **Instagram post (portrait)**, 1080 × 1350; **Story, Reel or TikTok**, 1080 × 1920; **Facebook post** and **Facebook cover**; **X post**; **LinkedIn banner**; **YouTube thumbnail**, 1280 × 720, and **YouTube banner**)
   - **Print** (**Poster** in A4, A3, US Letter or 18 × 24 in; **Flyer (A5)**; **Invitation (5 × 7 in)**; **Business card**; **Certificate**; **Menu**; **Postcard (6 × 4 in)**) or **Other** (**Logo**).
   - **Custom size** takes a width and a height in pixels, millimetres or inches.
2. Pick a ready-made design for that size (each shows as it will be, with words and picture places to replace), or **Start blank**. The colours beside the size start it in **Its own** colours, **Your theme**'s, **Your brand**'s (with a [brand kit](#your-brand-kit)) or a palette's (**Sunset**, **Ocean**, **Forest**…).
3. Change its **Name** if you like, and **Make it** (or double-click the design): it opens in **Edit**.

Or describe it in the box at the top, **Describe it, and an agent makes it** ("a poster for our street party on 14 June"), or pick a kind under it or in **More kinds** (an event poster, a sale flyer, a quote post, a YouTube thumbnail, a party or wedding invitation, a business card, a certificate, a menu, a logo…: [Made with AI from a kind](#made-with-ai-from-a-kind)).

The agent makes it at the size you picked, in your brand kit's colours and fonts when you have one.

### Edit a design

**Edit** shows the design's pages on a grey canvas, the **Add** panel on the left, what is picked on the right, and a bar on top with **Undo**, **Redo**, **Resize**, **Download**, **Keyboard shortcuts** and the zoom (**Fit**, **Zoom to what is picked**, or 25% to 400%; Ctrl+wheel or a pinch zooms where the pointer is, Ctrl+0 fits it again, Shift+2 zooms to what is picked; drag the canvas with Space held or the middle button to move about).

![A design open in Edit: the Add panel on the left, the artboard in the middle, and its colours and fonts on the right](images/library-design.webp)

- **Pick and move**: click anything to pick it, and drag it anywhere. As it moves, thin pink guides show it lining up with the page's edges and middle and with every other part of the page (those inside groups too), and it snaps there.
  - between two others in a row, or at a gap as wide as theirs, the gaps show with their width; and small pink labels say how far the nearest part is on each side.
  - Hold Alt (⌘ on a Mac) to move it without snapping, Shift to keep it on a straight line, and Ctrl (⌥ on a Mac) to drag a copy and leave the first where it was.
  - With a locked part among those picked, the others move and the locked ones stay (a note says so). The arrow keys nudge it a pixel (with Shift, ten).
- **Size and turn**: drag a corner or an edge; corners keep a picture's, an icon's, a group's and words' shape (Shift keeps any part's: the edge you move most leads and the other side follows).
  - The edges you move snap to the other parts' edges and middles and to the page's, or make it as wide or as high as another part (an **=** shows on both), and a label shows its width and height; Alt (⌘ on a Mac) sizes without snapping.
  - Words sized by a corner grow with it; by a side, they flow into the new width. The round handle under it turns it (Shift: by 15°; it rests at 0° and 45° steps).
- **Pick several**: Shift+click them, or drag a box across the page from an empty spot. Move them together, or size them all by a corner of the box round them.
- **Layers**: the last tab of **Add** (or **Layers** in the right-click menu) lists what is on the page, the front first, and groups with what they hold.
  - Click one to pick it (Shift+click or Ctrl+click picks more), point at one to see it outlined on the page, and drag one up or down to put it in front of or behind the others beside it (on a phone, by the grip at its left).
  - The eye hides it: it stays in the design, but it does not show, a click on the page does not pick it, and downloads leave it out (Ctrl+Shift+H hides or shows what is picked). The lock keeps it in place.
  - Double-click a name (or the pencil on the one picked) to give it a name of your own; an empty name gives back its kind's.
- **The bar over what is picked**:
  - **Edit picture** and **Crop** for a picture, **Edit video** for a video, **Group** for several, **Ungroup** for a group, **Duplicate**, **Delete**
  - **Lock it in place** (a locked part can be picked but not moved or changed until **Unlock**) and **More** (⋯, or a right-click, or the menu key, or Shift+F10): **Cut**, **Copy**, **Paste**, **Duplicate**, **Delete**, **Order** (**Bring forward**, **Bring to front**, **Send backward**, **Send to back**)
  - **Align to the page** and **Align to each other** (left edges, centres, right edges, tops, middles, bottoms; with three or more, **Space out across** and **Space out down**), **Lock** or **Unlock**, **Hide**, **Group** and **Ungroup**
  - **Copy the look** and **Paste the look** (its colours, font and effects onto another), **Select all**, **Layers** and, in a conversation, **Ask the agent**.
  - A right-click on the page itself has **Paste**, **Select all**, **Layers** and **Add a page**.
- **Words**: double-click them (or press Enter) to write in them; Enter starts a new line, Esc stops. Picked, their words also change in the inspector's box.
- **Groups**: Ctrl+G groups what is picked, Ctrl+Shift+G ungroups; double-click a group to pick what is in it (Esc goes back out).
- **Pages**: the line above each page has **Move this page up**, **Move this page down**, **Duplicate this page** and **Delete this page**, and **Add a page** is under the last.

Words you copy somewhere else and paste here (Ctrl+V) become a text box in the design's body font.

Keys:

| Keys | What they do |
| --- | --- |
| Ctrl+Z, Ctrl+Shift+Z | Undo and redo |
| Ctrl+D | Duplicates |
| Ctrl+C, Ctrl+X, Ctrl+V | Copy, cut and paste (into another design too, while the app is open) |
| Ctrl+Alt+C, Ctrl+Alt+V | Copy and paste the look |
| Ctrl+], Ctrl+[ | Bring forward and send backward (with Shift, to the front and to the back) |
| Alt+Shift+L | Locks |
| Ctrl+Shift+H | Hides |
| Ctrl+A | Picks everything on the page |
| Delete | Deletes |
| Ctrl+S | Saves |
| Shift+2 | Zooms to what is picked |
| Space with a drag | Pans |
| Ctrl+/ | Lists every key (or **Keyboard shortcuts** on the bar) |

### What to add

**Add** (on the left; in a narrow window, the **Add** button):

- **Text**: **Add a heading**, **Add a subheading**, **Add a little bit of body text**, **Add a little text**, and **Font pairings** (a heading with a line under it, in two fonts that go together: **Bold and modern**, **Classic**, **Friendly**…). They come in your brand's fonts, or the design's own.
- **Elements**:
  - **Shapes** (rectangles, rounded, circles, triangles, stars, a sparkle, a burst, hearts, arrows, speech bubbles, an arch, blobs, waves, a ribbon, a seal…), **Lines** (plain, dashed, dotted, an arrow)
  - **Frames for pictures** (a rectangle, rounded, a circle, an arch, blobs, a flower, a star, a heart, a hexagon…: drop a picture on one to fill it), **Stickers** (a sale burst, a "new" seal, a ribbon, a speech bubble, sparkles, an arrow)
  - **Icons** and **Emoji**, and a **QR code** (a link or any words, in the colours you pick).
- **Pictures**: **From this device** (or drop them on the page: on a frame or a picture, they go in it), **From your saved pictures**, **Free photos**, **Make with AI**, **A drawing (SVG)**, and **Collages** (two, three, four or six picture places side by side).
  - **Videos**: **From this device**, **From your saved videos** or **Make with AI**: a video plays in the design, moving and silent or with its controls.
- **Background**: a colour, a gradient, a pattern (dots, a grid, stripes, checks, lines, waves), a picture **From this device**, or one **Make with AI** draws at the page's shape.
- **Brand**: your brand kit's colours, fonts and logos, **Apply my brand to this design** and **Edit the brand kit**.
- **Layers**: what is on the page, the front first, to pick, reorder, hide, lock and name ([Edit a design](#edit-a-design)).

What you add goes in the middle of what shows of the page, picked.

### Change what is picked

The inspector on the right shows what is picked (with nothing picked, the page: its size, its background, **Colours in this design**, where a click on a colour changes it everywhere it is used, **New colours** for the whole design (a ready palette, one read **From a picture** on this computer, or one **Suggest** finds for a mood with the helper model), **Fonts** for the whole design, and **Apply my brand**).

- **Words**: their words (and **Rewrite** or **Write for me**, which writes new words with the [helper model](/settings?s=models&find=Helper%20model)), **Font** (Google's fonts, your brand's first), size and weight, **Bold**, **Italic**, **Underline**, **Strike through**, **Capitals**, **Colour**, **Align**, **Line height** and **Letter spacing**.
  - **Effects**: **Shadow**, **Lift**, **Hollow**, **Outline**, **Glow**, **Neon**, **Echo**, **Splice** or **Gradient**, in a colour you pick; **Highlight**, a colour behind the words; and **Curve**, which bends them up or down along an arc.
- **Pictures**:
  - **Edit picture** (the [picture editor](#edit-pictures-and-videos), in a tab: **Save** puts the new picture in its frame, one step to undo), **Crop** (or a double-click: drag the picture inside its frame, its corners to size it; Enter when done)
  - **Replace** (from this device, your saved pictures, free photos or made with AI), **Change with AI**, **Remove the background** and **Erase part of it**
  - its **Frame** (a shape it is cut to), **Corners**, **Border** and **Shadow**; its **Look** (**Vivid**, **Warm**, **Cool**, **Black and white**, **Sepia**, **Faded**, **Noir**, **Vintage**, **Dramatic**) and its **Brightness**, **Contrast**, **Saturation** and **Blur**; and its **Description**.
- **Videos**: **Edit video** (the [video editor](#the-video-editor): **Save** puts the new video and its still in its place), a new one from this device or your saved videos, and how it **Plays**: **Moving, silent** (it loops by itself, as a moving background) or **With controls**. A picture or a PDF of the design shows its still.
- **Shapes and boxes**: their fill, outline or border, corners and shadow, and **Another shape**. **Icons**: their colour, **Line width** and **Another icon**. **Lines**: colour, thickness, plain, dashed or dotted, and an arrow at their end. **QR codes**: their link or words and colours.
- **Position**: its place (X and Y), size (W and H) and turn, where it lines up **On the page** (left, the middle across, right, top, the middle up and down, bottom), its **Order**, **Flip** (pictures, shapes and icons) and how **See-through** it is.
  - With several picked: **Line up** (with each other), **On the page** (each one lined up with the page), **Spread out** (even gaps between three or more), **Order** and **Group them**.

### Resize and Download

**Resize** makes a copy of the design at another size (as Canva's Magic resize): pick a size, then **Make a copy** (it opens beside, the design itself unchanged) or **Resize this one**. Its parts are scaled to fit and placed where they were: what ran across the page runs across the new one, what touched an edge still does, what sat in an edge's margin keeps it. Look the copy over: long words may want a nudge.

**Download** saves the design as you see it (changes not saved yet included): **PNG** (every pixel, and a **See-through background** if you like), **JPG** (smaller files) at 1×, 2× or 3× its size, or **PDF to print** (each page its own size on paper: an A4 poster prints on A4, a business card at 3.5 × 2 in).

A design of several pages gives a picture of each in a .zip, or **Page** *n* alone. **Export** at the top of a saved design offers the same files ([Export to a file](#export-to-a-file)). They are made by the browser the app takes pictures with: without one, the app says so and [Settings → Browser](/settings?s=browser) can download one.

### Your brand kit

**Brand** in the **Add** panel, **Edit the brand kit** (or **Set up your brand kit**): your brand's name, its colours (picked, or **From a picture**, read on this computer, or suggested from a mood with **Suggest**, by the helper model), a **Heading font** and a **Body font**, and your logos. The app keeps it for every design, on every device:

- the colour fields and the font list offer them first, and **Brand** in **Add** puts your logos, fonts and colours on the page in a click.
- **Apply my brand** (in **Brand**, or the page's inspector) puts your colours in place of the design's main ones and your fonts on its words, one step to undo.
- New → Design offers **Your brand**'s colours for the templates, and agents that make you a design are told your brand kit.

## Slides

Slides are kept like pages, with versions, a picture among the project's files and an address of their own. You edit them as in PowerPoint, Google Slides, Keynote or Canva, with quizzes, 3D, code that runs and the web's effects in them (or only what PowerPoint has), pictures made and changed with AI, design ideas and narration.

![The slides editor: the slides down the left, the slide in the middle with a title picked, and its Format panel on the right](images/library-slides.webp)

Present them full screen or with a presenter's view, your phone as the remote; save them as one small web page, a PowerPoint file or a PDF; and open PowerPoint files of yours as slides.

### Make slides

- **Ask an agent**: "make me 8 slides on our first year, with a chart of the sales", "turn this report into a short talk with speaker notes". The agent makes the deck and keeps it (in the project's **Files**), and it shows in the conversation as a slideshow; beside it, you watch it being made, slide by slide.
- **New** in a project's **Files**, then **Slides** ([or New slides from the search box](/?new=slides)): pick a look (**Daylight**, **Midnight**, **Ember**, **Forest**, **Ocean**, **Noir**, **Blossom** or **Slate**, then the themes you saved: see [My themes and a logo](#charts-from-a-spreadsheet-slides-from-another-deck-and-my-themes)), **Wide (16:9)** or **Standard (4:3)**, a name, and **Make it**.
  - Describe the talk in the box at the top, **Describe it, and an agent makes it**, or pick a kind under it or in **More kinds** (a pitch deck, a lecture, a thesis defence…: [Made with AI from a kind](#made-with-ai-from-a-kind)).
  - A new deck is made for the web ([Slides for the web, or for PowerPoint](#slides-for-the-web-or-for-powerpoint)).
- **From a PowerPoint file**: **New** → **Slides** → **Open a PowerPoint file** (a .pptx, also .ppsx, .potx or .pptm), or **Keep a copy** in the ⋯ menu of such a file an agent handed over in a conversation (the slides are kept in the session's project).
  - Its slides become slides you edit here:
    - Each part where it was: text boxes and shapes with their words as they look (fonts, sizes, colours, bullets, numbers and spacing, as their layout and master make them), pictures (cropped, their colours changed) and tables.
    - Charts (from the numbers kept in them), groups, connectors, videos inside the file and PowerPoint's equations (as LaTeX).
    - Backgrounds, speaker notes, comments with their replies, the footer, transitions and simple animations.
  - the file's colours and fonts become the slides' theme.
  - What could not come along is said when it opens: shapes the editor has none like come in as boxes, freeform drawings as pictures of them, SmartArt and embedded objects are left out, and fonts the file carries show only where your computer has them.
  - Files made here come back as the slides they were (a web deck's as its PowerPoint file has them). PowerPoint 97–2003 files (.ppt) cannot be opened: save them as .pptx in PowerPoint or LibreOffice first. A deck opened from a PowerPoint file is made for PowerPoint.

### Edit slides

The slides editor has the slides down the left (across under the slide on a phone or in a narrow window), the slide being edited in the middle, the menus and a toolbar above it, the side panel on the right (a drawer under the slide on a phone), and **Speaker notes** under the slide.

- **The menus**: **Edit**, **View**, **Insert**, **Format**, **Arrange**, **Slide** and **Tools**, beside the deck's name (on a phone or in a narrow window, one **Menus** button holds them). Each action has its keys beside it, and what does not fit what you picked is greyed.
  - **Search the menus** (the magnifier at their end, or Alt+/) finds any action by its words: type "crop" or "footer" and press Enter.
- **The slides**: click one to edit it; drag one to move it in the order.
  - its **More** (⋯, a right-click, or the menu key) has **New slide** (a layout after it), **Slide made with AI** ([Made with AI from a kind](#made-with-ai-from-a-kind)), **Duplicate slide**, **Cut**, **Copy**, **Paste after it**, **Delete slide**, **Skip this slide** (a skipped slide is dimmed, with a crossed eye), **Move up**, **Move down**, **Background…** and **Transition…**.
  - **A slide** under the list adds one at the end. Ctrl-click or Shift-click slides in the list to pick several, then drag, duplicate, copy, cut, delete, skip or move them together.
- **The toolbar**: **Undo** and **Redo**.
  - **New slide** (**Slide made with AI** at the top, then a layout: **Title**, **Title and text**, **Two columns**, **Section**, **Text and picture**, **Picture**, **Big numbers**, **Cards**, **Steps**, **Quote**, **Chart**, **Table**, **Title only**, **Closing** or **Blank**, and at the bottom **Slides from another deck**);
  - then **Text box**, **Shape** (twenty, from rectangles to arrows, stars and speech bubbles), **Picture** (**From this device**, **From a web address**, **Free photos**, **Make with AI**, **Drawing (SVG)** or **QR code**), **Line or arrow** (and connectors), **Table** and **Chart**, the **Format painter**, and **Design ideas** (the lightbulb: [Design ideas and other helpers for slides](#design-ideas-and-other-helpers-for-slides)).
  - With words picked, it also has **Rewrite**, their font, size, **Bold**, **Italic**, **Underline**, **Strikethrough**, colour, alignment, **Bulleted list**, **Numbered list**, indent and **Link**. **Format → Text** has the rest: **Superscript**, **Subscript**, **Bigger text** and **Smaller text** (Ctrl+Shift+. and Ctrl+Shift+,), **Clear the formatting**.
- **Pick** a part by clicking it; Shift-click adds one, and a drag across the slide picks all it touches.
  - Drag a part to move it: it snaps to the slide's middle and edges, to other parts and to the guides, with pink lines that show what it lines up with ([Line things up](#line-things-up); hold Alt to move it freely, Shift to keep it straight, Ctrl to drag a copy).
  - Drag its handles to size it (a picture, an icon, an equation or a group keeps its shape; Shift does the other) and the round handle above it to turn it (Shift: by 15°). A line has a handle at each end.
  - With several parts picked, one frame goes round them: drag its handles to size them together (a corner keeps the shape they fill; Shift frees it) and the round handle above it to turn them together.
  - **Text box**, **Shape** and **Line or arrow** (Insert, or the toolbar) turn the pointer into a crosshair: drag on the slide to draw the part at that size (it snaps as a moving part does), or click to put it there at its default size; Esc stops.
- **Groups**: pick two parts or more and press Ctrl+G (**Arrange → Group them**, the same in the side panel, or a right-click); they are picked, moved, sized, turned, copied and animated as one.
  - Double-click a group to pick one part of it (to change its words or its colour on their own); Esc, or a click outside it, leaves the group. Ctrl+Shift+G (**Arrange → Ungroup**) makes them parts of their own again.
- **Change words** by double-clicking them (or pick the part and press Enter). Tab and Shift+Tab move a bullet a level in or out; Esc or a click elsewhere finishes.
  - Double-click a picture to crop it, a table's cell to type in it (Enter goes down, Tab to the next cell), a chart to change its numbers, an equation to change its LaTeX, an icon to pick another.
- **Find and replace**: Ctrl+F finds words on every slide (text boxes, shapes, groups, tables, charts' titles, labels and series' names, equations' LaTeX, quizzes, quiz scores and code) and in the speaker notes, marking each match and going to its slide (a chart or an equation is picked, its numbers or LaTeX in the side panel).
  - Enter and Shift+Enter go to the next and the one before. **Match case**, **Whole words** and **Regular expression** are beside the words.
  - Ctrl+H (**Edit → Find and replace**) adds **Replace** and **Replace all**; a replacement takes the look of the words it replaces, and Undo takes all of a **Replace all** back at once.
- **The format painter** (the brush in the toolbar, or **Format → Format painter**) copies the look of the part picked (its fill, border, corners, shadow, and the look of its words) to the next part you click; double-click the brush to give it to several, and press Esc when done.
  - **Edit → Copy the look** (Ctrl+Shift+C) and **Paste the look** (Ctrl+Shift+V) do the same through the keys.
- **Zoom**: **View → Zoom** (**Fit the slide**, or 50% to 400%), Ctrl+Alt+= and Ctrl+Alt+-, Ctrl+scroll (or a trackpad's pinch) where the pointer is, or two fingers on a touch screen. A slide larger than its space scrolls; the percentage at the bottom right fits the slide again.
- **Keys**: Ctrl+C, Ctrl+X, Ctrl+V and Ctrl+D copy, cut, paste and duplicate parts (also into another deck while the app is open; a copy also puts the parts' words on the system clipboard, and Ctrl+V pastes the parts only while that copy is still what the clipboard holds, else what is there now: a picture, or words as a new text box).
  - Delete removes them; the arrow keys nudge them (with Shift, by ten); Ctrl+↑ and Ctrl+↓ bring them forward or send them backward (with Shift, to the front or the back); Ctrl+A picks them all; Ctrl+M adds a slide;
  - with nothing picked, the arrow keys go to the next or the slide before. A picture pasted or dropped on the slide becomes a part of it, so does a video file dropped on it, and a YouTube or Vimeo address pasted becomes a video.
  - A right-click (or the menu key, Shift+F10, on what is picked) opens a menu made of the same actions as the menus above: on a part, **Cut**, **Copy**, **Paste**, **Duplicate**, **Delete**, **Order**, **On the slide** (**Line them up** for several), **Group them**, **Lock in place**
    - **Link…**, **Description (alt text)…**, **Copy the look**, what the part offers (a picture's tools, **Comment**, **Ask the agent about it**)
  - on the empty slide, **Paste**, **Select all**, **New slide**, **Background…**, the rulers, grid and snapping, **Comment** and **Present from this slide**; on a table's cell, its rows, columns, merging and fill. Ctrl+/ (**Tools → Keyboard shortcuts**) lists every key.
- **Every slide** (the grid button beside **Present**) shows all the slides at once, to drag them into order; click one to edit it.

It saves itself as you edit, and a line at the bottom says **Saved** or **Saving…** (see [Edit together, live](#edit-together-live)); **Save** (Ctrl+S) keeps a version now.

### Line things up

- **Smart guides**: as you drag a part, pink lines show what it lines up with: its edges or middle with another part's (a line between the two, with small ticks where they meet), or with the slide's middle and edges and your guides (a line across the whole slide), and it snaps there when it is within a few pixels.
  - The line shows whenever it is lined up, also when you land on it exactly. **Distances** show too: the gap, in slide pixels, to the part next to it on each side, and to the slide's edge where nothing is between.
  - A small label by the pointer says where the part is (x, y) while you move it, its width × height while you size it, and its angle while you turn it.
  - Sizing snaps as well, from any handle: a picture's corner (which keeps its shape) snaps the edge that moves most, a turned part snaps by the box it shows, and a width or height the same as another part's gets an **=** on both.
  - Hold **Alt** (**⌘** on a Mac) to move or size without snapping, **Shift** to keep a move straight, a size in proportion (or free, for a picture) and a turn at steps of 15°, and **Ctrl** (**⌥** on a Mac) to drag a copy and leave the original where it was.
  - **View → Snap to parts and guides** turns all of this on or off (on at first, remembered on this device).
- **Guides**: **View → Rulers and guides** shows rulers along the top and the left of the slide (zoomed in, they stay at the top and the left of the view as you scroll).
  - Drag a guide out of a ruler (down from the top one, across from the left one); parts snap to it as they move.
  - Drag a guide to move it, or back onto its ruler to take it away; **View → Guides** adds one across the middle or down the middle, or removes them all. The guides are kept with the deck.
- **Connectors**: **Insert → Line or arrow → Straight connector** or **Elbow connector** (also under the toolbar's line button): with two parts picked it joins them, else it comes free in the middle of the slide.
  - Drag an end near a part to see the middles of its sides, and drop it on one to stick it there; a stuck end follows its part as it moves, is sized or turned, and an elbow connector keeps its right angles.
  - Drag an end away to free it (Alt: no sticking); a connector moved on its own lets go of the parts that stay. The side panel's **Path** makes any line **Straight** or **Elbow**. In PowerPoint they are its own connectors, still joined to their shapes.
- **The grid**: **View → Show grid** draws it, **Snap to grid** makes parts snap to its lines, and **Grid size** sets how far apart they are (10 to 80 pixels).
- **Equal gaps**: as you drag a part beside others in a row (or a column), it snaps where the gap is as wide as the gap between the others, or halfway between two, and pink marks show the gaps with their width.
- **Arrange**: **Group them** and **Ungroup**; **Order** (**Bring to front**, **Bring forward**, **Send backward**, **Send to back**).
  - **On the slide** (to an edge or the middle; in a group, within the group) or, with several picked, **Line them up** with each other (or with the slide when you tick **Align to the slide**, here and in the side panel) and spread them evenly;
  - a turned part lines up by the box it shows; **Turn** right or left by 90°, and flip a picture; **Lock in place** (for every part picked).

### Pictures, icons, equations and videos

- **Crop a picture**: double-click it (or **Crop** in the side panel, **Format → Crop the picture**, or a right-click).
  - The whole picture shows, dimmed outside the frame: drag the frame's edges and corners, or drag the picture under the frame; Enter keeps the crop, Esc leaves the picture as it was. **Uncrop** in the side panel shows the whole picture again.
- **A picture's colours**: the side panel's **Colours** has **Brightness**, **Contrast**, **Saturation**, **Blur**, **See-through** and **Black and white**; **Reset** takes them back.
- **Edit picture** (in the **Format** menu, a right-click or the side panel) opens the picture in the picture editor, and what you save there takes its place ([Edit pictures and videos](#edit-pictures-and-videos)); **Change it with AI** changes it in words, takes its background out or erases part of it ([Make pictures, drawings, plots and videos with AI](#make-pictures-drawings-plots-and-videos-with-ai)).
- **A picture's shape and frame**: in the side panel's **Picture**, **Shape** puts it in a shape (**Rectangle**, **Rounded corners**, **Circle**, **Ellipse**, **Arch**, **Blob**, **Flower**, **Hexagon**, **Star**, **Heart**, **Triangle**, **Diamond**, **Pentagon** or **Octagon**), and **Frame** in a frame (**Instant photo**, **Phone**, **Laptop** or **Browser window**, for a screenshot shown in a device), the picture fitted inside.
  - PowerPoint keeps the shape as the picture's outline and the frame as shapes around it.
- **Insert → Picture → Free photos**: openly licensed photos (Openverse: Flickr, Wikimedia Commons, museums and more), free to use and to change.
  - Search (only **Wide**, **Tall** or **Square (1:1)** ones if you like), pick one and **Use it** (or double-click it): it goes on the slide with its title as its description and its credit in the speaker notes, and, where its licence asks for credit, a small caption by it (**Photo credit**, a part you may move).
  - Documents and pages have them too.
- **Insert → Picture → QR code**: a link (or any words) as a QR code a phone's camera reads, in the colours you pick (**Its squares**, **Its ground**, which may be see-through); its side panel changes them later. In PowerPoint it is a picture of it.
- **Insert → Icon or emoji**: about two thousand icons, found by their names ("arrow", "chart", "user", "rocket"), and on its other tab emoji, put on the slide as words.
  - An icon stays sharp at any size; the side panel gives it a colour (the theme's too, so it changes with the theme) and a **Line width**, and **Another icon** puts a different one in its place.
- **Insert → Equation**: an equation written in LaTeX (`\frac{a}{b}`, `x^{2}`, `\sum_{i=1}^{n}`), drawn as large as its box allows, in the theme's text colour. Change it in the side panel's **Equation** field (the buttons under it put in a fraction, a root, a sum, an integral, a matrix or a symbol), with its colour and alignment.
- **Insert → Video**:
  - **From YouTube or Vimeo** (the video's address; its picture shows on the slide, kept with the deck)
  - **From this device** (an MP4, MOV or WebM file of up to 200 MB, kept with the deck, its first frame on the slide; you can also drop the file on the slide) or **Make with AI** ([Make pictures, drawings, plots and videos with AI](#make-pictures-drawings-plots-and-videos-with-ai)).
  - It plays when clicked in the slideshow, the presenter view and the audience's window; the side panel sets where it **Starts at** and **Ends at** (Vimeo's player plays on to the end), and whether it **Plays when the slide shows**, plays **Without sound** or **Plays again from the start**.
  - **Edit video** (the **Format** menu, a right-click or the side panel) opens a video from your device in the video editor ([Edit pictures and videos](#edit-pictures-and-videos)).
  - In a deck's own page, at its address or published, a video from your device plays there too, and one from YouTube or Vimeo opens on its site.
- **Tables**: double-click a cell, then Shift-click another to pick the cells between.
  - the side panel then has **Merge cells** (their words go together in the first), **Unmerge cells** and **Cell fill**, and buttons to put a row or a column in next to the cell picked (**Insert row above**, **Insert row below**, **Insert column left**, **Insert column right**) or take its row or column out (**Delete row**, **Delete column**);
  - a right-click on a cell has them too. **One more row** and **One more column** add at the end.
- **Slide → Slide numbers and footer** (or **Footer** in the **Slide** tab): the **Slide number**, the **Date** (**The day it is shown**, or **Written as** you type it) and **Footer** words at the foot of every slide, **Not on the title slide** if you like; **Leave it off this slide** (also in the **Slide** tab) for one slide.

### Charts from a spreadsheet, slides from another deck, and My themes

- **Insert → Chart → From a spreadsheet**: pick a spreadsheet you kept (**Find by name**), its **Sheet**, one of **Its tables** or the **Cells** ("A1:D7"), the **Series** (**Down the columns** or **Along the rows**) and the **Kind** (column, bar, line, area, pie or doughnut), and **Insert the chart**.
  - The chart keeps where it came from: once the spreadsheet changes, **Update from the spreadsheet**, in its side panel, draws it again (each series keeping its colour). Up to 80 labels and 12 series.
- **Slides from another deck** (**Insert → New slide**, or the bottom of the toolbar's **New slide**): pick a deck you kept, tick its slides (**Pick them all** or **Pick none**), and **Insert slides**: they go in after the slide on view with their pictures, videos and speaker notes (their comments stay in their deck), fitted to this deck's shape.
  - Where the two decks look different, pick **Keep their look** or **Use this deck’s theme**; a slide that kept its look says so at the top of the **Theme** tab, with **Use this deck’s theme**.
- **My themes** (the **Theme** tab): **Save as my theme** keeps this deck's colours and fonts (and its logo) under a name. They are under **My themes** in every deck's **Theme** tab (click one to use it; its **More** has **Rename** and **Delete**) and among the looks in **New → Slides**. Up to 60.
- **A logo on every slide** (the **Theme** tab's **Logo**): a picture from your device in a **Corner** of every slide, at the **Size** you set, **Not on the title slide** if you like; in the slideshow and in the PowerPoint file too.

### Comments on slides

Pick a part of a slide (or nothing, for the whole slide), then **Insert → Comment** (Ctrl+Alt+M, or **Comment** in a right-click), write it and press **Comment** (or Ctrl+Enter). A small mark shows at the part's top-right corner (in the editor only: never in the slideshow, the deck's own page or its files); click it to read the comment.

**Comments** in the side panel (the speech bubble after **Theme**, with how many are open) lists every slide's comments in order, each under the part it is on: click one to go to its slide and pick its part. Each has **Reply**, **Resolve** (the tick) and, in its **More** menu (⋯), **Edit** and **Delete**; **Show resolved comments** brings the resolved ones back, with **Reopen**.

Comments are saved with the slides (**Save**); a part deleted leaves its comments on its slide.

Agents read the comments too, and the part each is on. **Resolve with AI**, on a comment or at the top of the comments for all of them, has an agent make the changes they ask for, reply to each and resolve it ([Resolve comments with AI](#resolve-comments-with-ai)); its replies show as **Agent**. In the PowerPoint file the open comments are PowerPoint's own, replies and all.

### Format, Animate, Slide and Theme

The side panel's four tabs:

- **Format**: the part picked. Its name, **Lock it in place**, **Delete** and **Ask the agent about it**.
  - for words, their **Font**, **Size**, colour, where they sit **Up and down**, their **Line spacing** (and the space after a paragraph), the space **Inside**, and **Smaller words when they don't fit**; its **Fill** (a colour, none, or fading into another), **Border** (colour, width, dashes, corners) and **Shadow**; a shape's kind;
  - a picture's **Fit** (**Fill**, **Whole** or **Stretch**), **Crop**, **Shape**, **Frame**, corners, flips, border, description and **Colours**, with **Edit picture** and **Change it with AI**;
  - a line's colour, width, style and what it **Starts with** and **Ends with** (an arrow or a dot); a table's rows, columns, header row, shaded rows, colours and merged cells;
  - a chart's **Kind** (columns, bars, line, area, pie or doughnut), title, legend, values, stacking, grid and its **Data**, a row per label and a column per series, with **Make a plot of this** (any kind of plot of its numbers, drawn by code an agent writes, in its place) and, for a chart from a spreadsheet, **Update from the spreadsheet**;
  - an icon's colour and line width; an equation's LaTeX; a video's address and how it plays; a QR code's words and colours; an interactive part's own settings ([Interactive parts](#interactive-parts)); a group's **Ungroup**.
  - In a web deck, words also have a **Text effect**, fills **Frosted glass**, and every part **When the pointer is on it** ([Effects for the web](#effects-for-the-web)). Every colour picker has the theme's colours, **Another colour** and, where the browser has one (Chrome and Edge), **Pick a colour from the screen**.
  - Then **Place and size** (in pixels of the slide, 1280 across; a part in a group shows where it is on the slide, and a place or turn you type there moves it on the slide), the turn and how see-through it is
    - **On the slide** (to an edge or the middle) and the order front to back, and a **Link** (an address, or #3 for slide 3).
  - With several parts picked: **Group them**, line them up, spread them evenly, or delete them.
- **Animate**: **Animate every slide**, at the top, animates the whole deck in one go ([Design ideas and other helpers for slides](#design-ideas-and-other-helpers-for-slides)).
  - Pick a part, then an effect under **Comes in** (**Appear**, **Fade**, **Fly**, **Float**, **Zoom**, **Wipe**, **Bounce**), **Stands out** (**Pulse**, **Spin**, **Grow**, **Shake**) or **Goes out**; a web deck has more, and animations that start when a part is clicked ([Effects for the web](#effects-for-the-web)).
  - **In order** lists the slide's animations with the click each starts on;
  - open one to change its effect, the side it comes in **From** or goes out **To**, when it **Starts** (**On a click**, **With the one before** or **After the one before**), how long it takes and how long it waits first, and for words **A paragraph at a time**.
  - The arrows move it earlier or later; **Play** shows the slide as it will play. A group is animated as one.
- **Slide**: its **Background** (the theme's, a colour, a colour fading into another, or **A picture**, made darker behind words, or one made for it with **Make with AI**; in a web deck also a **Moving background** or **A video behind it**), and **Use on every slide**.
  - its **Transition** as it comes in (**Fade**, **Push in**, **Wipe**, **Cover**, **Zoom**, **Split** or **Morph**, and in a web deck **Cube**, **Flip over**, **Dissolve**, **Circle**, **Blinds** and **Glitch**; from which side, how long), whether it **Goes on** **On a click** or **By itself** after some seconds, and **Use on every slide**;
  - its **Narration** ([Narrate, rehearse and record a slideshow](#narrate-rehearse-and-record-a-slideshow)); **Skip this slide**; and the **Footer**.
  - **Morph** glides what this slide shares with the one before from where it was to where it is, growing, turning and changing colour on the way, while the rest fades: duplicate a slide, move, size, turn or recolour its parts, and give the copy **Morph**.
  - Parts match when one was copied from the other, or by their name, their words or their picture.
- **Theme**: a **Ready-made** look, one of **My themes**, or the deck's own **Colours** (background, text, headings, quiet text, accent, on the accent, soft fill, and six for charts) and **Fonts** for headings and body; a **Logo**; the **Slide shape**.
  - and **Made for** (**The web** or **PowerPoint**: [Slides for the web, or for PowerPoint](#slides-for-the-web-or-for-powerpoint)), with, in a web deck, **Progress bar in the slideshow**. Parts coloured with the theme's colours change with it.

### Present

**Present** starts the slideshow from the slide you are on, full screen; its arrow has **From the beginning**, **From this slide** and **Presenter view, with notes** (also in the **Slide** menu), and **Play the narration**, **Rehearse with coach** and **Record a video** (also in **Slide → More ways to present**: see [Narrate, rehearse and record a slideshow](#narrate-rehearse-and-record-a-slideshow)). In the slideshow:

- a click, →, ↓, Space, N or Page Down goes on (the next animation, then the next slide); ←, ↑, Backspace or Page Up goes back; on a touch screen, swipe or tap.
- a slide's number and Enter goes to it; Home and End go to the first and the last.
- **B** (or .) makes the screen black and **W** (or ,) white (again to come back); **G** shows every slide, to jump to one.
- **L** turns the pointer into a laser pointer; **P** is a pen to draw on the slide, in one of a few colours, and **E** erases what it drew (drawings go when the slide changes); **C** shows live captions of what you say at the bottom of the slide, where the browser turns speech into words (Chrome and Edge do).
- **V** shows you, from your camera, in a round bubble over the slides: drag it where you like, make it **Smaller** or **Larger**, mirror it or not, and V again hides it (this browser remembers where it was); **K** pauses and plays a narration ([Narrate, rehearse and record a slideshow](#narrate-rehearse-and-record-a-slideshow)).
- a video plays when you click it; custom code, web pages and 3D run, and quizzes take your answers ([Interactive parts](#interactive-parts)).
- the controls at the bottom left show when the pointer moves, with buttons for the laser, the pen and the captions, **Your camera (V)**, **Phone remote** (your phone as the remote: [Narrate, rehearse and record a slideshow](#narrate-rehearse-and-record-a-slideshow)) and, in a narrated show, **Pause the narration (K)**; Esc ends it (or puts the laser or the pen away first).

**Presenter view** shows the slide, the next one (or that more is coming on this one), the speaker notes (bigger or smaller with − and +), a timer you can pause and restart, the time, and **Back** and **Next**; its slide has the slideshow's controls, your camera and the phone remote too.

**Open the audience's window** opens the slideshow in a window of its own: drag it to the other screen or the projector and double-click it for full screen. It follows the presenter's view, and the presenter's view follows it; the laser, the pen, the captions and a black or white screen show in it too, and it shows your camera if you turn it on there.

Slides also present from their own address on a phone or from a published link, and the **Web page** export plays them in any browser ([Slides for the web, or for PowerPoint](#slides-for-the-web-or-for-powerpoint)); their equations draw everywhere, even without the internet.

## Slides for the web, or for PowerPoint

A deck is made for the web or for PowerPoint. Made for the web, it has all PowerPoint has and what only a browser does besides: [interactive parts](#interactive-parts) (code that runs, web pages, quizzes and 3D) and [effects](#effects-for-the-web) (animations a click on a part starts, words that come one by one, cube and glitch transitions, moving backgrounds).

Made for PowerPoint, it keeps to what PowerPoint has, so its PowerPoint file opens the same in PowerPoint, Keynote and Google Slides. A new deck is made for the web; a deck opened from a PowerPoint file is made for PowerPoint.

- **Theme → Made for**: **The web** (everything: custom code, quizzes, 3D, the web's effects) or **PowerPoint** (only what PowerPoint has). **Tools → PowerPoint compatible**, a tick, does the same.
- Making a deck PowerPoint compatible asks first
  - **Make it PowerPoint compatible?**, with what PowerPoint can't keep and what it becomes, slide by slide ("Custom code becomes its picture", "A quiz becomes text boxes, its answer in the speaker notes", "An effect becomes the nearest of PowerPoint’s", "The moving background is left out"…), or "Nothing in it changes." **Make it compatible** does it, and Undo brings them back
  - **Made for → The web** later gives the web format again, without them.
  - While a deck is PowerPoint compatible, the web format's parts and effects are not offered, but for **Insert → Interactive**, which asks first, **Use the web format?**: the deck stops being PowerPoint compatible once the part goes in. **Insert → Code** works in both.
- **A web deck saved as PowerPoint** (**Export → PowerPoint (.pptx)**): only the file changes.
  - A live part becomes a picture of it running (taken by the app's browser: [Settings → Browser](/settings?s=browser)) or else its own picture.
  - A quiz becomes text boxes with its answer in the speaker notes, and a quiz score words. Code becomes coloured words, and a video behind a slide a video at its back.
  - Each effect and transition becomes the nearest of PowerPoint's own (a cube Push in, a typewriter Appear).
  - moving backgrounds, text effects, frosted glass, pointer effects and the progress bar are left out. A note after the download says what changed ("Made for PowerPoint: …"). A live part with no picture at all is left out of the file.
- **The deck as a web page** (**Export → Web page (.html)**): one small file that presents itself in any browser, with its fonts, pictures, 3D models and videos from your device inside it (up to 40 MB each; a larger one shows its still).
  - It works without the internet but for 3D (which loads its code from the web), web pages on slides, YouTube and Vimeo videos, and what custom code loads.
  - It doesn't play narration. Agents hand it over too ("send me the deck as one web page").

## Interactive parts

A web deck can hold parts that do something, from **Insert → Interactive** (**Custom code**, **Web page**, **Quiz**, **Quiz score** and **3D**) and **Insert → Code**. Each has its settings in the side panel's **Format** tab:

- **Code** (in a deck for PowerPoint too): code shown coloured, as in an editor: its **Language** (Python, JavaScript, SQL and many more, or **Plain text**), **Colours** (**Dark**, **Light** or **The deck’s**), **Size**, **Line numbers** and **Lines lit up** ("2-4,7": they stand out, the rest dimmed). In PowerPoint, coloured words.
- **Custom code**: a little web page of its own (HTML, with its CSS and JavaScript), run in a frame that reaches nothing else; the deck's colours and fonts are its CSS variables.
  - Start from one **Ready-made** (**A button that counts**, **A countdown timer**, **Bouncing balls**, **Bars that grow**), write it in the panel, or **Ask an agent to write it**.
  - **Takes clicks in the slideshow** gives it the clicks and keys there (else a click on it goes on to what is next); **Its picture** shows where it can't run (in PowerPoint, on paper) and until it starts. It may load libraries from jsDelivr, unpkg or cdnjs.
  - A plot made in a web deck comes as one too, moving and answering the pointer ([Make pictures, drawings, plots and videos with AI](#make-pictures-drawings-plots-and-videos-with-ai)).
- **Web page** (**A web page**: an address, or the embed code a site gives, then **Add it**): a site on the slide, taking clicks in the slideshow; YouTube's and Vimeo's become their players.
  - Only sites that let others show them in a frame appear (some that need you signed in to them may not work), and addresses of this computer or your network are refused. It has **Corners** and **Its picture**.
- **Quiz**: a **Question** and its choices (up to 8; **A choice** adds one), each with what is **Said when it is picked**.
  - Mark the right one, or with **Several are right** the right ones (people then press **Check the answers**), or none for a poll (what people pick shows, and nothing is scored); **Said after it is answered** shows once it is answered.
  - Its look: **Choices** in a column or two by two, the font, size and colours. In the slideshow a pick shows right or wrong at once.
- **Quiz score**: words with the score so far, from the deck's quizzes answered in the slideshow: {right}, {total} and {percent} become the numbers ("You got {right} of {total} right").
- **3D**:
  - a shape (**Cube**, **Ball**, **Ring**, **Knot**, **Cone**, **Cylinder**, **Gem**, or **Words** of your own) or a model of yours (a .glb file, or a .gltf picked with its files, up to 12 MB, from a 3D app or a site of free models), its **Material** (**Its own** for a model, **Matte**, **Glossy**, **Metal**, **Glass**, **Wireframe** or **Cartoon**)
  - **Colour**, **Lighting** (**Studio lights**, **Soft light**, **Dramatic light** or **Neon lights**) and what is **Behind it**
  - under **Turning**, **By itself** (degrees a second), **Viewers can turn and zoom it**, **Seen from** and **How near**.

Custom code, web pages and 3D run in the slideshow, the presenter view, the audience's window and the deck's own web page. In the editor they show their picture: pick one and press **Run** under it (or **Format → Run it here**) to try it there, and **Stop**.

In PowerPoint, on paper and in pictures of the slides they show their picture too. 3D loads its code from jsDelivr, so it needs the internet; a confidential session's slideshow loads nothing from the web, so there custom code that needs nothing else runs, but web pages and 3D don't.

## Effects for the web

A web deck has more than PowerPoint's effects (a deck made for PowerPoint doesn't offer them):

- **Animate** tab: more effects, after PowerPoint's: coming in, **Blur**, **Rise**, **Drop in**, **Flip over**, **Swing**, **Roll in**, **Pop in**, **Typewriter** and **Count up** (for words), and **Draw the lines** (lines, shapes and icons).
  - standing out, **Glow**, **Wiggle**, **Heartbeat**, **Jelly wobble**, **Flash**, **Bob up and down** and **Confetti burst**; going out, **Blur**, **Drop in**, **Flip over**, **Roll in** and **Pop in**. An animation also has:
  - **Starts** → **When a part is clicked**: pick **The part** in the list, or **Pick it on the slide** (Esc stops). In the slideshow each click on that part plays it again, apart from the slide's own clicks, and a part that comes in this way stays hidden until then.
  - **It moves**: **Smoothly**, **With a spring**, **With a bounce**, **Steadily** or **Snappily**.
  - **Words** (text boxes and shapes): **All at once**, **Word by word** or **Letter by letter**.
  - **Keep going** (an effect that stands out): it goes on and on (∞ in the list).
- **Slide** tab: the transitions **Cube**, **Flip over**, **Dissolve**, **Circle**, **Blinds** and **Glitch**.
  - a **Moving background** (**Northern lights**, **Drifting specks**, **Starry sky**, **Waves**, **Colour mesh**, **Moving grid** or **Soft lights**, in the theme's colours, moving in the slideshow and still here, slower where your device asks for less motion);
  - and **A video behind it** (**From this device**, or **One in this deck**), played without sound, again and again, behind the slide (**Darker** dims it).
- **Format** tab: a **Text effect** for words (**Colour gradient**, **Glow**, **Outlined letters**, **Neon** or **Long shadow**), **Frosted glass** for a fill (what is under the part shows through, blurred), and **When the pointer is on it** for any part (**It rises**, **It grows**, **It glows** or **It tilts towards it**, in the slideshow on a computer).
- **Theme** tab: **Progress bar in the slideshow**, a thin line across the top in the accent colour.

A PowerPoint file gets the nearest of its own instead ([Slides for the web, or for PowerPoint](#slides-for-the-web-or-for-powerpoint)).

## Design ideas and other helpers for slides

- **Design ideas** (the lightbulb in the toolbar, or **Slide → Design ideas**): three ways to lay out the slide you are on, made from its own words, pictures and numbers (nothing made up, nothing left out), in place of the side panel.
  - They are the ones that fit what it holds: **Picture behind**, **Big number**, **Half and half**, **Cards**, **Steps**, **One statement**, **Side band**, **In columns**, **Picture grid**, **Chart first**, **Quote**, **Magazine page** or **Centred**.
  - Click one to put it on the slide ("On the slide" marks it, and Undo takes it off); **More ideas** draws others. The [helper model](/settings?s=models&find=Helper%20model) draws them ("By Claude" when the app picks it).
- **Rewrite** (first in the text toolbar, with a text box or a shape picked): the words picked (or all of them) **Shorter**, **Longer**, **Simpler**, **More formal**, **Friendlier**, with **Fix spelling and grammar**, **Translate to** (twelve languages, or **Another language**) or **Say how to rewrite it**, by the helper model, in the same look.
  - Undo takes it back. Documents have it too.
- **Animate every slide** (at the top of the **Animate** tab):
  - **Subtle** (things fade in, calm and quick)
  - **Lively** (things rise and slide in, lines draw, numbers count up) or **Striking** (things drop, pop and flip in, and the slides turn as a cube; in a deck made for PowerPoint, they zoom), in place of the animations the slides have, each slide's title first
  - a small preview plays it (**Play it again**). **Take every animation off** removes the animations and the transitions. Undo takes either back.
- **Check accessibility** (**Tools**):
  - the **Accessibility check** panel lists what may keep someone from seeing, reading or following the slides, slide by slide, and keeps up as you change them: a slide with no title (**Make it the title**, when one of its lines could be it)
  - a title read after other words (**Read the title first**)
  - a picture with no description (**Describe it with AI**: the model that describes the pictures you keep writes one, in the slide's language)
  - words that stand out too little from what is behind them (**Use a colour that stands out**, or over the slide's background picture, **Darken the picture and light the words**)
  - words under 18 px (**Make them 18 px**)
  - a video that starts by itself with its sound (**Play it without sound**) and a table without a header row (**Give it a header row**).
  - **Go to** picks the part; when several can be put right, one button puts right all it can (**Fix the 3 it can**). Skipped slides are not checked.
- **Translate the slides** (**Tools**): pick a language, or **Another language** (type it, then **Ask the agent**), and the **Ask** panel opens with the request written for every slide (their words, charts, quizzes and speaker notes, the layout kept). Send it, and the agent translates them as you watch.

## Narrate, rehearse and record a slideshow

- **Narration** (in the **Slide** tab): a voice for the slide. **Record** reads from your speaker notes as you speak (a meter shows it hears you; then **Again** or **Keep**).
  - **Make with AI** has a voice model read the notes (or the slide's words, without notes) through OpenRouter, in a voice you pick or describe, its price shown first; **Narrate every slide with AI** does it for all of them at once.
  - The narration plays there, and the bin removes it. The voice model is the one in [Settings → Images, video and audio](/settings?s=images&find=Voice%20and%20sound%20model); without an OpenRouter key, the dialog asks for one.
- **Play the narration** (**Present**'s arrow, or **Slide → More ways to present**): the slideshow from the start, each slide's narration playing as it comes, its animations spread over it, and the next slide coming when it ends (a slide without one waits for you).
  - **K** pauses it and plays it again. A PowerPoint file keeps each slide's narration, played as the slide comes.
- **Rehearse with coach**: give the talk as you would, with **The time to aim for** if you like.
  - The coach times each slide and, where the browser turns speech into words (Chrome, Edge and Safari do), shows your pace in words a minute with a quiet hint when you go fast or slow, counts your filler words (it knows English, Chinese, Greek, Spanish, French and German ones) and says when you are reading the slide out.
  - Then **How the rehearsal went**: your time against the aim, your pace, your filler words, the slides you read out, rushed or lingered on, and each slide's time. **Use these timings** makes each slide go on by itself after its rehearsed time.
- **Record a video** (on a computer): the slideshow full screen, recorded as you present it, with your voice, your camera in a round bubble and, if you like, the narration.
  - The browser asks what to share (pick this tab), a countdown starts it, and **Pause** and **Stop** are at the top. Then **Save the video** or **Download** (MP4 where the browser can, else WebM).
- **Your camera** (**V**, or **Your camera (V)** in the controls): you, in a round bubble over the slides, in the slideshow, the presenter's view or the audience's window ([Present](#present)).
- **Phone remote** (in the slideshow's and the presenter's controls): a QR code for your phone, which opens the remote when it is signed in to the app: **Back** and **Next** (with the next slide's picture), **Go to a slide**, **Black screen**, your notes (**Smaller notes**, **Larger notes**) and a timer.
  - The phone must reach the app's address: one it opens, not this computer's own (localhost).

Narrations are kept with the deck (up to 40 MB each). The deck's own web page doesn't play them, and a PowerPoint file's narration doesn't come in when you open one.

## Documents

Documents are kept like pages, with versions, a picture among the project's files and an address of their own. You write and edit them as in Word or Google Docs, on a page the size of their paper, and save them as Word, OpenDocument, PDF, Markdown, EPUB, plain text or web page files.

![A document in the editor: the outline on the left, the page in the middle and the toolbar over it](images/library-doc.webp)

- **Make one**:
  - ask an agent ("write me a cover letter for this job ad", "turn my notes into a two-page report")
  - **New** in a project's **Files**, then **Document** ([or New document from the search box](/?new=doc)), to start:
    - empty.
    - From a file of yours with **Open a Word, PDF or text file** (a PDF comes in as its words: its title, headings, paragraphs and lists, without its pictures; a scanned PDF has no words to bring). Large titles keep their heading style beside smaller text in the next column, even when both share a line.
    - From one of the kinds an agent makes well (a CV, meeting minutes, a grant proposal: [Made with AI from a kind](#made-with-ai-from-a-kind)).
- **The menus**, over the page:
  - **Edit** (**Undo**, **Redo**, **Cut**, **Copy**, **Paste**, **Paste without formatting**, **Select all**, **Find** and **Find and replace**)
  - **View** (**Outline**, **Comments**, **Show resolved comments**, **Editing or suggesting**, **Zoom** from 50% to 200% or **Fit the width**, **Check spelling**, **Suggest as I type**, **Ask about this document** and **Show the word count while typing**), **Insert**
  - **Format** and **Tools** (**Word count**, **Keyboard shortcuts**, **Voice typing**, **Read aloud**, **Proofread**, **Change the tone**, **Translate the document**, **Ask about this document**, **Accept all suggestions**, **Reject all suggestions**, **Compare with a version**, **Format painter** and **Print**).
  - The magnifier at their end, or Alt+/, is **Search the menus**: type what you want ("word count", "merge") and press Enter. On a phone, and in a narrow window, the menus are behind one button.
- **The toolbar** has what you use most: **Undo** and **Redo**; the paragraph's style (**Normal text**, **Title**, **Subtitle**, **Heading 1** to **Heading 4**, **Quote**, **Code** or **Callout**); the font and its size; **Bold**, **Italic** and **Underline**; **Text colour** and **Highlight**.
  - **Link** (Ctrl+K); **Comment**; **Write with AI** (the sparkle); **Rewrite**; the **Format painter**; **Alignment**; **Bullets**, **Numbers** and **Checklist**; and **Table**, while you are in one. On a phone it scrolls sideways.
- **Rewrite** (with some words picked) has them rewritten by the [helper model](/settings?s=models&find=Helper%20model): **Shorter**, **Longer**, **Simpler**, **More formal**, **Friendlier**, **Fix spelling and grammar**, **Translate to** (twelve languages, or **Another language**) or **Say how to rewrite it** ("make it more exciting").
  - The new words keep the old ones' look, and Undo takes them back; while you suggest changes, it is a suggestion. Beside it, the sparkle (**Write with AI**) has words picked explained, summed up or made a table of (see [Write with AI](#write-with-ai)).
- **Insert**:
  - **Section made with AI** (an agent writes one of the kinds of section it knows, such as an executive summary: [Made with AI from a kind](#made-with-ai-from-a-kind)), **Write with AI** (the helper model writes at the caret: [Write with AI](#write-with-ai))
  - **Picture** (**A picture from this device**, **A picture from the web**, **Free photos**, **A picture made with AI**, **A drawing (SVG)** or **A plot**: see [Make pictures, drawings, plots and videos with AI](#make-pictures-drawings-plots-and-videos-with-ai))
  - **Signature** (one of your saved signatures, or one you draw there: see [Signatures](#signatures)), **Table** (pick its size), **Link**, **Comment**, **Equation** (on its own line, or **Maths among the words**), **Special characters** (emoji and symbols, found by name)
  - **Callout** (a tinted box with an emoji: click the emoji to change it, and pick its colour in **Format → Callout**)
  - **References** (**Footnote**: [Footnotes](#footnotes); **Citation** and **Bibliography**: [Citations and a bibliography](#citations-and-a-bibliography); **Caption**, **Cross-reference** and **Bookmark**: [Captions, cross-references and bookmarks](#captions-cross-references-and-bookmarks); and **Table of contents**, made from the headings and kept up to date: click a line to go to its heading)
  - **A line or a page break** (**A line across** or **A page break**), **Today's date**, **Header and footer**, and **Page numbers**.
  - With the cursor in a table's cell, a picture, a table or a line goes right after the table.
- **Type "/"** at the start of a line, or after a space, for a short list of what to put there:
  - **Write with AI**, headings, lists, a checklist, a quote, code, a callout, a table, a picture, a **Picture made with AI**, a **Drawing (SVG)**, a **Plot**, a signature, an equation, a line across, a page break, a table of contents or today's date.
  - Keep typing to narrow it down ("/tab"), then Enter (the arrow keys move through it, ← and → across its two columns); Esc or a space closes it.
- **Format**:
  - **Text** (also **Strikethrough**, **Superscript**, **Subscript**, **Code**, and **UPPERCASE**, **lowercase**, **Title Case** or **Sentence case**), **Paragraph styles**, **Align and indent**, **Line and paragraph spacing** (**Single**, **1.15**, **1.5** or **Double**, adding or removing the space before and after a paragraph, and **Custom spacing**), **Bullets and numbering**
  - **Table** while you are in one, **Citation style** (**APA (7th edition)**, **MLA (9th edition)**, **Chicago (author-date)** or **IEEE**), **Format painter**, **Clear the formatting** and **Page setup**.
  - **Paragraph styles** also has **Update “Heading 1” to match** (the style of the paragraph the caret is in), **Change the styles** and **Reset the styles** ([Paragraph styles](#paragraph-styles)).
- **Find and replace** (Ctrl+F, or Ctrl+H to replace): every match is marked in the page and the one you are on stands out; **Match case**, **Whole words** and **Regular expression** narrow it. **Replace** changes the one you are on, **Replace all** every one, in tables too, and Ctrl+Z undoes it in one go.
- **Format painter** (the paint roller): click it, then pick some words, and they take the look of the words where your cursor was, and their paragraph's style. Double-click it to keep it on for more words, until you press Esc.
- **Right-click** anywhere on the page for a menu of what you can do where you point (the menu key or Shift+F10 opens it at the cursor; on a phone, hold your finger on a word: it is picked, and the menu opens).
  - On words it has **Cut**, **Copy**, **Paste**, **Paste without formatting**, **Select all**, **Link**, **Comment**, **Write with AI**, **Paragraph styles** and **Clear the formatting**, and with words picked also **Bold**, **Italic**, **Underline**, **Change case**, **Format painter**, **Rewrite with AI** and **Ask the agent about it**.
  - On a link: **Open link**, **Copy link**, **Edit link** and **Remove link**. In a table: its rows, columns and cells, counting the ones you picked ("Insert 2 rows above", "Delete 3 columns"), with the other actions under **Text**.
  - On a picture: **Cut**, **Copy**, **Delete**, its alignment, **Caption**, **Description (alt text)**, **Edit picture**, **Replace picture**, **Change with AI** and **Ask the agent about it**.
  - On words that have a comment: **Reply**, **Resolve**, **Edit the comment**, **Resolve with AI** and **Delete the comment**; on a suggestion: **Accept the suggestion** and **Reject the suggestion**; on a footnote, citation, cross-reference or equation: **Edit** and **Delete**. An older version has **Copy**, **Select all** and **Find**.
  - The cursor goes where you click, unless you click inside the words already picked, which then stay picked. Shift+right-click gives the browser's own menu instead, with its spelling suggestions (the last row of ours says so while **View → Check spelling** is on).
  - All of it is in the menus above too.
- **As you type**, the document tidies what you write, as Google Docs does:
  - A web address followed by a space or Enter becomes a link.
  - " and ' become curly quotes; -- an en dash and --- an em dash; (c), (r) and (tm) their signs; -> and <- arrows; ... an ellipsis; and 1/2, 1/4 and 3/4 their fractions when the word ends.
  - Ctrl+Z right after one takes back just that change. It leaves code, links and equations alone, and it does nothing while you suggest changes.
  - **Tools → Automatic links** and **Tools → Smart quotes and symbols** turn them off (they are kept on this computer or phone).
  - A web address pasted over words you picked makes them a link to it.
- **Drag words**: pick some words, then drag them to move them; hold Ctrl (⌥ on a Mac) to copy them instead. Dropped on themselves, nothing changes, and Ctrl+Z undoes a move in one step.
  - **Edit → Paste** brings in a picture you copied, as Ctrl+V does; a file that is not a picture dropped on the page says which kinds a document takes.
- **The handle by a block** (⋮⋮, shown when you point at it): drag it to move the block, or click it for **Turn into**, **Duplicate**, **Delete**, **Move up**, **Move down**, **Comment** and, on a heading, **Copy link to this heading** (pasted over words you picked in the same document, it makes them a link to that heading).
  - On a phone, **Edit → Duplicate the paragraph**, **Move the paragraph up** and **Move the paragraph down** do the same for the paragraph you are in.
- **More keys**: Ctrl+Shift+> and Ctrl+Shift+< (or Ctrl+Shift+. and Ctrl+Shift+,) make the words bigger or smaller, a step at a time (**Format → Text → Bigger text** and **Smaller text**).
  - Ctrl+] and Ctrl+[ indent more or less.
  - Ctrl+Alt+C copies the look of the words at the cursor and Ctrl+Alt+V puts it on the words you picked (**Format → Copy the formatting** and **Paste the formatting**).
  - With several rows or columns of a table picked, putting rows or columns in or out acts on all of them, in one step.
  - **Tools → Language** says what language the words are in: the browser checks the spelling by it, and the Word file says so too.
- **Numbered lists**:
  - with the cursor in a numbered item
  - **Format → Bullets and numbering** (and a right-click on it) has **Number format** (**Numbers: 1. 2. 3.**, **Small letters: a. b. c.**, **Small Roman numerals: i. ii. iii.**, **Capital letters: A. B. C.** or **Capital Roman numerals: I. II. III.**, for the whole list)
  - **Restart numbering** (this item starts again at 1), **Continue numbering** (after other paragraphs, the list goes on from the list before) and **Start at** (a number you give).
  - The pages, the PDF, printing and the Word file count the same way, and Word files' own formats and starting numbers come in.
- **Equations**: click one to change it. You write it in LaTeX (`\frac{a}{b}`, `x^2`, `\sqrt{x}`), with buttons for the usual pieces, and see it drawn as you type.
- **Tables**: drag the border between two columns to size them.
  - In **Format → Table** (or **Table** in the toolbar): rows and columns in and out, **Merge cells** (drag across the cells first), **Unmerge cells**, **Cell colour**, **Vertical alignment**, **Header row** and **Make a plot of this table** (a plot of its numbers, put after it).
  - Tab goes to the next cell, with a new row after the last.
- **Pages**: the document is laid out on pages of its paper, as in Word: when a page is full, what follows goes on to the next.
  - A long paragraph goes on at the top of the next page (two lines at least on each), a long table too, its header row shown again; a heading goes with the paragraph after it, and **A page break** (Ctrl+Enter) starts a new page.
  - A page's footnotes sit at its foot, the words ending over them; in two or three columns, each paragraph stays whole in its column. The pages come out as the PDF's and the Word file's do.
  - On a phone, and in a window too narrow for the paper, the words fill the screen instead, without pages.
- **Header and footer**: words on the top and bottom of every page, on the left, in the middle or on the right, with **Page number** and **Number of pages** ("Page 3 of 9"), and **Different first page** for a title page.
  - **Insert → Page numbers** puts them in for you. Each page shows them on its margins, with its own number; so do the PDF, the Word file and the printed pages. Click one to change them.
- **Pictures**: click one to pick it and drag a corner to size it.
  - Its bar puts it **On the left**, **In the middle** or **On the right**, and gives it a **Caption** and a **Description** (for people who can't see it).
  - It also opens it in the picture editor (**Edit picture**: [Edit pictures and videos](#edit-pictures-and-videos)), puts **Another picture** in its place, changes it with AI (the wand, **Change it with AI**: **Change with AI**, **Remove the background** or **Erase part of it**), or deletes it.
  - A picture pasted or dropped on the page goes where you drop it. A free photo's credit becomes its caption where its licence asks for one.
- **Keys**: Ctrl+B, Ctrl+I and Ctrl+U; Ctrl+Alt+1 to 4 for a heading and Ctrl+Alt+0 for normal text; Ctrl+Shift+7, 8 and 9 for numbers, bullets and a checklist; Tab and Shift+Tab to indent a list; Ctrl+Enter for a page break.
  - Ctrl+Alt+M to comment; Ctrl+Alt+F for a footnote; Ctrl+J (or Space on an empty line) to write with AI; Ctrl+Shift+S for voice typing; Ctrl+Alt+Shift+X to suggest changes; Ctrl+Shift+C for the word count; Ctrl+P to print.
  - At the start of a line, `# `, `- `, `1. `, `[] ` and `> ` make a heading, a list, a checklist or a quote. **Tools → Keyboard shortcuts** (Ctrl+/) lists them all.
- **Paste** from Word, Google Docs or a web page: headings, bold, italic, links, lists, tables and equations come along, and the rest is left out.
- At the top:
  - **Outline** (the headings, to go to one; beside the page on a wide screen) and **Page setup**: **Paper size** (**A4**, **US Letter**, **US Legal**, **A3** or **A5**, in a list)
  - **Margins** (**Narrow**, **Medium**, **Wide**, or in millimetres, for every side; **Each side** gives each its own: **Top margin**, **Bottom margin**, **Left margin** and **Right margin**), the document's **Font** and **Size**, **Orientation** (**Portrait** or **Landscape**), **Columns** (1, 2 or 3 on every page)
  - **Page colour**, a **Watermark** (words such as DRAFT across every page, or a **Picture**, faint; **None** takes it off) and **Header and footer**.
  - The PDF and the Word file are set up the same way, and a Word file you open keeps its paper and each side's margin.
  - The number of words shows at the bottom right; click it for the **Word count**: words, characters, paragraphs, pages and reading time, of the words you picked if you picked some (their pages, the ones they run over).
- **Print** (Ctrl+P, or **Tools → Print**) prints the document as its PDF looks, with your changes, its header and footer and page numbers, each page's footnotes at its foot, its columns, colour and watermark.
- **Tools → Compare with a version**: pick one of the document's versions, and it shows what changed since then: words added in green and underlined, words taken out in red and struck through, paragraphs added or taken out, each change listed beside it (click one to go to it).
  - **Restore this version** brings that version back, as **Bring it back** in **Versions** does; **Back to the document** leaves it. An older version opened from **Versions** (the clock) shows what changed since it the same way; **This version as it was** shows it plain.

Pick some words and **Comment** and **Ask the agent about it** show above them. It saves itself as you edit, and a line at the bottom says **Saved** or **Saving…** (see [Edit together, live](#edit-together-live)); **Save** (Ctrl+S) keeps a version now.

### Comments

Pick some words, then **Comment** (above the words, in the toolbar, **Insert → Comment**, or Ctrl+Alt+M), write it and press **Comment** (or Ctrl+Enter). The words get a yellow mark; what you type right after them (or before them) stays out of the comment, as in Google Docs.

On a wide screen the comments sit beside the page, each level with its words; on a narrower one, and on a phone, the button with the number of open comments at the top opens a panel with all of them.

Each comment has **Reply**, **Resolve** (the tick) and, in its **More** menu (⋯), **Edit** and **Delete**. A resolved comment's mark goes away; **View → Show resolved comments** shows them again, with **Reopen**. Click a comment to bring its words into view, or click the words to pick their comment.

Agents read the comments too, and the words each is on. **Resolve with AI**, on a comment or at the top of the comments for all of them, has an agent make the changes they ask for, reply to each and resolve it, as suggestions while you are suggesting ([Resolve comments with AI](#resolve-comments-with-ai)); its replies show as **Agent**.

Comments go into the Word file as Word's own comments, replies and all, and come back from Word files with who wrote each: a colleague's comments show their name and initials ("Maria Lopez"), yours show as **You** and an agent's as **Agent**.

### Suggest changes

**View → Editing or suggesting → Suggest changes** (or the pencil at the end of the toolbar, or Ctrl+Alt+Shift+X) makes your changes suggestions, as Google Docs' Suggesting and Word's Track changes do: words you type are underlined in your colour, words you delete stay, struck through, until the change is accepted, a new look (bold, a colour) is dotted underneath, and a paragraph broken in two or joined to the one before gets a bar at its side.

Pasted words, a table or a picture you put in, and one you delete are suggestions too; a paragraph's style, alignment and spacing change as when editing. Deleting words you suggested yourself takes them out at once. **Edit directly** (the same menu, or the key again) goes back to changing the document.

Each suggestion shows beside the page with the comments (in the panel on a narrow screen and on a phone): who made it, when, and what it does ("Delete: “10%”, Add: “12%”", "Format: Bold", "A new paragraph"), with **Accept** (the tick) and **Reject** (the cross), and **Reply**. **Tools → Accept all suggestions** and **Reject all suggestions** do them all at once; Ctrl+Z undoes any of these.

Find leaves out words marked to go, **Replace** while suggesting suggests the change, the word count leaves them out, and **Copy** copies the words as the suggestions would make them.

Agents see the suggestions and accept, reject or answer them, and can suggest their changes instead of making them ("suggest your edits to my report"). Word files keep them as tracked changes, both ways, with who made each and when; the PDF and the document's own page show them as they look here, and a Markdown file has the words as they would be with every suggestion accepted.

### Write with AI

**Insert → Write with AI**, the sparkle in the toolbar, **Write with AI** in the "/" list, Ctrl+J, or Space on an empty line opens a box at the caret: say what to write ("a paragraph about the risks of the move", "three questions for the interview") and press Enter, or pick **Continue writing**, **Summarize the document above**, **Draft a conclusion**, **Make a list of…** or **Make a table of…**.

The [helper model](/settings?s=models&find=Helper%20model) writes it from the document around the caret, in its language and tone, and makes up no facts (where one is needed, it leaves a gap such as [date]). What it writes goes in after the caret's paragraph at once, tinted, with **Keep**, **Try again** and **Discard**; while you suggest changes, it goes in as your suggestion.

With words picked, the box offers **Explain** (shown in the box, to **Add as a comment** or **Copy**), **Summarize** and **Make a table from these words** (both put after the words). The box says which model wrote it, and what it cost when the helper model is one paid by the word.

**View → Suggest as I type** (off unless you turn it on) shows, after a pause at the end of what you are writing, how the sentence might go on, in grey: Tab takes it, Esc or any other key drops it. Each guess is a question to the helper model, so it comes as fast as that model answers.

For the rest of the word you are typing, see [Word suggestions as you type](/guide/documents-voice#word-suggestions-as-you-type); while one of those shows, this waits.

### Proofread, change the tone or translate

**Tools → Proofread** has the helper model read the whole document, part by part (a bar says how far it has come; **Stop** keeps what it did), for spelling, grammar, punctuation and clarity. Each correction goes in as a suggestion by **AI**, beside the page with a reply that says what it fixed (Spelling, Grammar…): accept or reject each, or **Tools → Accept all suggestions**. Paragraphs with suggestions waiting are left out.

**Tools → Change the tone** rewrites every paragraph **More formal**, **Friendlier**, **More confident**, **Simpler**, **More persuasive**, **More academic** or **More concise**, **As suggestions** or straight in (**Change it directly**). **Tools → Translate the document** translates it into one of twelve languages (or **Another language**): **A copy as a new document** (the document stays as it is; the copy opens), or **Suggestions here**.

### Ask about this document

**View → Ask about this document** (or **Tools**) opens a panel beside the page: ask about what the document says ("What does it decide about the budget?", "Who is doing the testing?") and the helper model answers from the document alone, each statement followed by links (¶3) to the passages it rests on; a click goes to the passage and marks it. Ask again to follow up; nothing is kept once the document closes.

### Footnotes

**Insert → References → Footnote** (Ctrl+Alt+F) puts a numbered mark at the caret and opens a box for its words (**Done**, or Enter; Ctrl+B and Ctrl+I work in it). Footnotes are numbered as their marks come, and sit at the foot of the page their mark is on, under a short line; without pages (a phone, a narrow window) they are listed at the end.

Click a mark or a footnote to change its words, or **Delete the footnote**. The PDF and printed pages have them at their pages' foot, the Word file as Word's own footnotes (and footnotes and endnotes of a Word file you open come in as footnotes), Markdown as [^1].

### Citations and a bibliography

**Insert → References → Citation** opens a box: **Find it** by a DOI, an arXiv id or words of its title or authors (looked up in Crossref, arXiv and doi.org; only what you type is sent), pick one **In this document**, or **Type it in** (a book, a web page…).

**Cite** puts the citation at the caret in the document's style: **APA (7th edition)** "(Vaswani et al., 2017)", **MLA (9th edition)** "(Vaswani et al.)", **Chicago (author-date)** "(Vaswani, Shazeer, and Parmar 2017)" or **IEEE** "[1]". Click a citation to say which part of a source it cites ("p. 4"), take a source out of it, add **Another source**, or delete it.

**Insert → References → Bibliography** puts a heading and the list of the sources the document cites, in the style's order and look, kept up to date as you cite. **Format → Citation style** changes every citation and the bibliography at once. The Word file keeps them as Word's own citations and bibliography (its References tab can change them), and a Word file's citations come in as the document's.

### Captions, cross-references and bookmarks

A picture's caption is numbered when you turn on **Numbered** in its **Caption** box ("Figure 1: …"); **Insert → References → Caption** does the same for the picture picked, and gives a table (caret in it) a caption over it, numbered "Table 1", or an equation a number at its right, "(1)". Each kind is numbered by itself, in the order they come, and numbered again as you move them.

**Insert → References → Cross-reference** lists what you can point to: numbered pictures, tables and equations, headings and bookmarks. The cross-reference shows what it points to is called ("see Figure 2", a heading's words) and keeps up when it is numbered again or renamed; click it to point it elsewhere.

**Insert → References → Bookmark** names the paragraph the caret is in (a ribbon in the margin shows it), and **Link** (Ctrl+K) can lead to a heading or a bookmark of the document instead of an address (Ctrl+click goes there). Word files keep them as numbered captions, cross-references and bookmarks.

### Paragraph styles

**Format → Paragraph styles → Change the styles** changes how a style looks in this document: Normal text, the title, subtitle, headings, quotes, code and callouts, each its **Font**, **Size**, **Colour**, **Bold**, **Italic**, **Line spacing**, **Space before**, **Space after** and **Alignment**, every paragraph of it at once.

**Update “Heading 1” to match** takes the look of the paragraph the caret is in for its style; **Reset this style** and **Reset the styles** bring back the app's look. They are kept in the document, its PDF and its Word file (as Word's styles).

### Voice typing and reading aloud

**Tools → Voice typing** (Ctrl+Shift+S) listens with the app's own dictation (the browser's speech recognition, or the server's: [Settings → Voice](/settings?s=voice)); a bar over the page shows what it hears, and the words go in at the caret when you press **Done**. **Tools → Read aloud** reads the document from the caret (or the words picked) with your browser's voice (Settings → Voice's voice and speed), marking the sentence being read; **Pause** and **Stop** are on its bar.

## Signatures

Draw your signature (and your initials) once, and put it into what you sign: your documents here, and the Word files, PDFs, pictures and documents an agent signs for you, each time only once you allow it. A signature here is a picture of your signature, as ink on paper is: it shows that you signed, but it is not a cryptographic digital signature, which proves who signed a file and that nothing in it changed since.

- **Make one**: **Settings → App → Signatures → New signature** (beside the title of **Your signatures**; the (i) there says what a signature here is, and is not).
  - Pick **Signature** or **Initials**, then **Draw it** with a mouse, a finger or a pen (the line follows a pen's pressure, or how fast you move; black, blue or dark blue ink; **Undo** and **Clear**, or Ctrl+Z)
    - **Type your name** and pick one of three handwriting styles, or **Upload a picture**: a photo or scan of your signature on plain paper, its paper made see-through.
  - Give it a name and **Save**. It is kept as a picture cropped to its ink, see-through around it, and encrypted on the computer the app runs on.
- **Change them** there too: each one's **⋯** menu has **Rename**, **Draw it again** and **Delete** (and **Keep it for later**, for one an agent was given for a day only). Documents and files it is in already keep it.
- **Sign a document**: put the cursor where it goes, then **Insert → Signature** (or type "/signature", or find it with Search the menus). Pick one of yours, or **Draw a new one** there, ticking **Keep it for later** to keep it too.
  - It goes in as a picture on the left, sized for a signature line (initials smaller); click it to size it or move it as any picture. The Word file, the PDF and the other exports keep it.
- **When an agent asks for it**: a card in the conversation, **Your signature, please**, has the same pad. Draw it, type it or upload it, check its name (**Save it as**) and **Save**; untick **Keep it for later** to keep it for a day only. The agent hears that it is saved and its name: it never sees the picture.
- **When an agent signs something for you** (a Word file, a PDF, a PNG picture or a document you kept): a card asks you first, **Place your signature “…”?**
  - It shows the file, where it goes ("Right after “Signature:”", "In place of “{{signature}}”", "Page 3 of 4 · Above “Signed by the tenant”") and the page as it will look, or the words around the spot.
  - **Allow** places it once; **Allow for this session** lets that session's agent place that signature again without asking; **Deny** leaves everything as it is.
  - A file gets a signed copy beside it ("Lease (signed).docx") unless you asked for it to be signed in place; in a Word file, a signature right after words floats in front of the text, as if signed on the line, and moves nothing.
  - A document you kept gets a new version.

## Spreadsheets

Spreadsheets are kept like pages, with versions, a picture among the project's files and an address of their own. You work in them as in Excel, Google Sheets or Airtable, with formulas, filters, rules for how cells look and what they take, checkboxes, dropdowns, charts, pivot tables, merged cells, notes and comments, and a Kanban board, with AI that writes formulas, fills columns and answers questions about your data, and save them as Excel, CSV or PDF files.

![A spreadsheet with a budget, its totals worked out by formulas and a chart of the months beside it](images/library-sheet.webp)

- **Make one**: ask an agent ("make me a monthly budget for two, with totals", "put these numbers in a spreadsheet and add a column with each one's share"), or:
  - **New** in a project's **Files**, then **Spreadsheet** ([or New spreadsheet from the search box](/?new=sheet)): empty, or from a file of yours with **Open an Excel or CSV file** (.xlsx, .ods, .csv or .tsv).
  - An agent of yours can also add a row to one each time it runs, so its numbers add up over time ([A row in a spreadsheet](/guide/agents#a-row-in-a-spreadsheet)).
- **Cells**: click one, or drag across several (Shift-click adds to the range; Ctrl+click or Ctrl+drag picks another range beside it, for a chart of several ranges; click a column's letter or a row's number to pick it all).
  - Type to replace what a cell holds, or double-click it (or F2) to change it; Enter goes down, Tab right, Alt+Enter starts a new line in the cell, Esc cancels.
  - A value that starts with = is a formula: `=SUM(B2:B9)`, `=B2*C2`, `=IF(C2>100,"high","ok")`.
  - Excel's functions are there, nearly three hundred of them (290):
    - From SUM, AVERAGE and IF to VLOOKUP, XLOOKUP, SUMIFS, TEXT, SUBTOTAL, the dates and the loans, depreciation and the normal distribution.
    - The newer ones: LET and LAMBDA, MAP, REDUCE and SCAN, VSTACK, TAKE, CHOOSECOLS and the others that shape arrays, TEXTSPLIT, TEXTBEFORE and TEXTAFTER, regular expressions with REGEXMATCH, REGEXEXTRACT and REGEXREPLACE, TREND, LINEST, FORECAST and the other statistics.
    - Google Sheets' SPLIT, JOIN, ARRAYFORMULA, COUNTUNIQUE, FLATTEN and SORTN, which an Excel file keeps as the values they give.
  - HYPERLINK makes a link, IMAGE puts a picture in the cell, and SPARKLINE a small chart: `=SPARKLINE(B2:M2, {"charttype","column"})`.
  - While you type one, click cells to put them in; the names of functions that match show below it, and the function you are in shows its arguments, the one you are on in bold, with a line on what it gives.
  - F4 turns the reference under the caret through its $ signs ($A$1, A$1, $A1).
  - FILTER, SORT, UNIQUE, SEQUENCE and the other functions that give arrays spill their results into the cells below and beside them (`=SORT(A2:C20,3,-1)`, `=UNIQUE(B2:B50)`, `=ARRAYFORMULA(LEFT(A2:A20, 3))`), which must be empty: picking one of those cells outlines the array and shows its formula, faint, in the bar.
- **All functions**: **Insert → Function** lists a few common ones; **All functions…** at its end opens a list of every function, each with how it is written and what it gives, with a field to find one by its name or its words; picking one starts it in the cell.
- **The name box** at the top left shows the cell picked (or its name, when it is a [named range](#named-ranges-protected-cells-and-groups)); type a cell, a range (C12, B2:D9) or a name and press Enter to go there.
  - Beside it, the cell's formula or value, to change it there too, and at its end the sparkle that [writes a formula](#ai-in-spreadsheets) for you. A screen reader is told the cell you move to: its name, what it shows and its formula.
- **The menus**: **Edit**, **View**, **Insert**, **Format**, **Data** and **Tools** hold everything the editor does, each with its keys; where there is no room for them (a narrow window, a phone) one **Menus** button holds them. **Search the menus** (the magnifier beside them, or Alt+/) finds an action by its words and does it.
- **The toolbar** has the most used: **Undo** and **Redo**; **How numbers show**, with **Format as currency** ($), **Format as percent** (%), **Fewer decimals** and **More decimals**; **Type size**; **Bold**, **Italic**, **Strikethrough** and **Text colour**.
  - **Fill colour**, **Borders** (where the lines go: all, inner, outer, one side or none; and the line's kind and colour) and **Merge cells**; **Alignment** (left, centre or right; top, middle or bottom) and **Wrap words in the cell**;
  - the **Format painter** (the paint roller: click it, then pick the cells to paint with the look of the cell that was picked; double-click it to paint several places, and press Esc to stop; also **Format → Format painter**);
  - **AutoSum** (Σ: **Sum**, **Average**, **Count numbers**, **Max** or **Min** of the numbers above the cell or to its left, or under each column picked); and **Create a filter**.
- **Columns and rows**: drag the edge of a column's letter or a row's number to size it; double-click it to fit what it holds.
  - Right-click a letter or a number to insert, delete, hide or sort; a hidden row or column folds to a small mark between its neighbours, which you click to show it again (**View → Show all hidden rows** and **Show all hidden columns** too, or **Format → Rows and columns**).
  - **View → Freeze** keeps the first rows or columns in view as you scroll (**Rows up to 12** and **Columns up to D** freeze as many as you like; the window always keeps room to scroll, so a long freeze just shows as many as fit).
  - A right-click on a letter or a number (picked columns or rows count together) also has **Resize column…** and **Resize row…** (an exact size in pixels), **Fit to the data**, **Freeze up to here**, **Group rows** (or **Group columns**) and **Ungroup rows** (or **Ungroup columns**), and **Move left**, **Move right**, **Move up** and **Move down** (the same as dragging them).
  - To move rows or columns, pick them (click the number or the letter) and drag the number or the letter to the place they should go: a line shows where they will land, and formulas that used them follow.
- **Sheets**: the tabs at the bottom, with **Add a sheet** (+). A tab's menu has **Rename**, **Duplicate**, **Tab colour** (a coloured bar under its name), **Hide this sheet**, **Move left**, **Move right**, **Add a sheet from a CSV file** and **Delete this sheet**.
  - double-click a tab to rename it, and drag a tab to move it (on a phone, **Move left** and **Move right** do the same).
  - A hidden sheet is still in the workbook, its formulas working: the tab's menu lists the hidden sheets (**Show “Sheet 2”**), and so does **View → Show hidden sheets**. Tab colours and hidden sheets are kept in Excel files, both ways.
  - Drop an .xlsx, .ods, .csv or .tsv file on the editor to add its sheets after the one you are on (one step to undo).

### AI in spreadsheets

The AI here is the [helper model](/settings?s=models&find=Helper%20model) you pick in **Settings → Models**. Each tool says under its field what it costs: with **Automatic**, Claude through Claude Code answers as part of your plan, a model on this computer answers for nothing, and another model costs what its provider charges for a short question.

- **The AI function**: `=AI("Which country is this city in?", A2)` puts the helper model's answer in the cell, as Google Sheets' AI function does: a prompt, then the cells it is about.
  - The answer is worked out once and kept with the sheet; it is asked again only when the prompt or those cells change, or when you ask for it with **Data → Refresh AI cells** (or right-click → **Refresh the AI answer**).
  - Fill it down a column and the cells are asked together, in one question rather than one a row. An AI cell has a small sparkle in its corner, and shows **Asking AI…** while its answer comes.
  - Opening a sheet never asks anything: AI cells that wait for an answer (an agent wrote them, or they came in a file) say **Not asked yet**, and **Ask now** at the foot of the sheet asks them.
- **Write a formula**: the sparkle at the end of the formula bar (or **Insert → Formula with AI**). Say what you want, such as "total of column C where B is Paid", and **Write it**: the formula comes with a line on what it does, and **Insert** puts it in the cell picked.
- **Explain this formula**: the question mark at the end of the formula bar on a cell with a formula (or right-click → **Explain this formula**, or **Tools → Explain this formula**) says what it does in plain words.
- **Fill with AI** (Ctrl+E, or **Data → Fill with AI**): type what you want in the first cells of a column beside your data, such as "J. Smith" beside "John Smith", then press Ctrl+E in the column.
  - The rest of it is filled the same way. A pattern found in your examples does it for nothing (a word or a part taken, words joined, their case changed, initials, digits); the helper model does what no pattern explains.
- **Analyze the data** (**Data → Analyze the data**, or **Tools**): a panel on the table you are in, with what each column holds and ideas to put in with one click (charts, and pivot tables made of formulas).
  - Ask it a question in **Ask about the data**, such as "Which month sold most?", or press **What stands out, and more ideas with AI**: the answer comes with more ideas.
- **Clean up the data** (**Data → Clean up the data**): a panel that finds what is untidy in the table: spaces at the ends of words, numbers and dates kept as words, different spellings of the same thing in a column ("paid", "Paid", "Recieved"), duplicate rows and empty rows inside the table.
  - **Fix** puts one right, **Fix all** all of them, as one step you can undo; **Show** picks the cells. It runs on your computer, for nothing.
- **Table made with AI** (**Insert → Table made with AI**): say what it is for, such as "a packing list for a week in Iceland, with quantities and checkboxes", and **Make the table**.
  - You see it before it goes in: **Insert here** puts it at the cell picked, **On a new sheet** on a sheet of its own, with its checkboxes, dropdowns, stars, dates and amounts ready.

With several numbers picked, the bar at the bottom shows their **Sum**, **Average** and **Count** (of every range picked, and of what formulas spilled into them too). On a phone, tap a cell to pick it and tap it again to type; a long press has the menu, the round handle stretches what is picked, the menus are under one button, and panels come up from the bottom.

It saves itself as you edit, and a line at the bottom says **Saved** or **Saving…** (see [Edit together, live](#edit-together-live)); **Save** (Ctrl+S) keeps a version now.

### Copy, fill and find

- **Copy and paste**: Ctrl+C, Ctrl+X and Ctrl+V copy, cut and paste, also to and from Excel and Google Sheets (formulas pasted move with their cells, and one value pasted on several cells fills them all).
  - **Paste special** (right-click, or **Edit → Paste special**) pastes **Values only** (Ctrl+Shift+V), **Formats only**, **Formulas only** or **Transposed** (rows as columns).
  - Cells you cut move for real, as in Excel and Google Sheets: with their formats, notes and comments, and every formula, named range, chart, rule and dropdown that used them follows them to where they land (even on another sheet), so nothing turns into a zero or a broken reference.
  - To move cells with the mouse, drag the border of the cells picked (the pointer turns into a move cursor) to where they should go; hold Ctrl (⌥ on a Mac) to drop a copy instead. Moving works like cutting and pasting: what pointed at the cells follows them.
  - A table copied from Excel, Google Sheets, LibreOffice or a web page keeps its look when it is pasted: bold, italic, underline, strikethrough, text and fill colours, alignment and number formats (percent, currency, dates, Excel’s own codes) come along with the values.
  - If what you copied is a picture, the editor says it cannot be pasted into cells instead of doing nothing.
- **Fill with AI** (Ctrl+E): a column filled the way you started it (see [AI in spreadsheets](#ai-in-spreadsheets)).
- **The fill handle**: the small square at the corner of what is picked.
  - Drag it down or across to go on with a series (1, 2, 3; 5, 10, 15; dates by day, or by month or year when the cells step so; Monday, Tuesday; January, February; Item 1, Item 2) or to copy the cells (one number is copied; hold Ctrl to count on from it);
  - formulas move along as they do when copied, and each cell's look comes too. Double-click it to fill down as far as the column beside holds data. Ctrl+D and Ctrl+R fill down and right from the first row or column picked.
- **Find and replace** (Ctrl+F, Ctrl+H, or **Edit → Find and replace**) finds words in what the cells show, or in their formulas with **In formulas**.
  - **Match case**, **Whole words**, **Regular expression** (a pattern such as `^\d{4}-` or `colou?r`, with `$1` in the replacement for a group), **Whole cell**
    - **All sheets** and **Only in the cells picked** (pick the cells first, then tick it: the search and **Replace all** stay inside them) narrow or widen it, and the arrows (or Enter) go from one cell found to the next.
  - **Replace** changes the cell on view, **Replace all** every one, as one step you can undo.
- **Keys**: Ctrl+P opens the print setup; Ctrl+B, Ctrl+I and Ctrl+U; Alt+Shift+5 strikes through; Delete clears; Ctrl+Z undoes and Ctrl+Shift+Z (or Ctrl+Y) redoes; Ctrl and an arrow go to the edge of the data; Ctrl+Space picks the column, Shift+Space the row.
  - Ctrl+; puts in today's date and Ctrl+Shift+; the time; Ctrl+\ clears the formatting;
  - Ctrl+` shows the formulas in the cells; Ctrl+Alt+M comments; Ctrl+K puts in a link; Ctrl+E fills with AI; Alt+Shift+→ groups rows and Alt+Shift+← ungroups them; Ctrl+/ lists every key.
  - A right-click on cells has **Cut**, **Copy**, **Paste**, **Paste special**, inserting, deleting and hiding rows and columns, sorting, **Insert note**, **Comment**, **Expand row**, **Clear** and **Ask the agent about it**. On a row's number or a column's letter it is about that row or column.
  - Quick number formats as in Excel: Ctrl+Shift+1 number, 2 time, 3 date, 4 currency, 5 percent and 6 scientific. Alt+= is AutoSum (also **Insert → AutoSum**).

### Sort, filter and tidy data

- **Filters**: **Data → Create a filter** (the toolbar's filter button, or Ctrl+Shift+L) puts a button on each column of the table's header row.
  - A column's button has **Sort A to Z** and **Sort Z to A**, **Filter by condition** (is empty, text contains, starts with, is exactly, greater than, between, a date before or after, or a custom formula) and **Filter by values** (each value with how many rows have it, a field to find one, **Select all** and **Clear**).
  - The rows it hides are hidden, not removed, and formulas still count them; the numbers of the rows it runs over show in colour, and a row you type just under the table joins it. **Data → Remove the filter** takes it away.
- **Sorting**: **Data → Sort range** sorts the cells picked (or the table around the cell picked) by several columns in turn, each A to Z or Z to A, with **Data has a header row** or not; **Data → Sort sheet by column** sorts the whole table by the active cell's column.
- **Data → Remove duplicates** takes out rows whose values in the columns you choose match a row above them, and says how many went.
  - **Split text to columns** splits each cell's words at a comma, a semicolon, a space, a tab or what you type (it finds the separator by itself) into the columns to its right; **Trim spaces** takes off the spaces around words and makes runs of them one.
- **Data → Summarize by** sums up a table as a pivot table does, on a new sheet: a row for each value of the column you choose (and a column for each value of a second one, if you like), each value column summed, counted, averaged, or its lowest or highest, and the totals.
  - It is made of formulas, so it keeps up as the table's cells change.
- **Data → Pivot table** opens a panel to make one with more to it:
  - **Rows** by one column (or two), **Columns** by another
  - **Values** (each **Sum**, **Count**, **Average**, **Lowest** or **Highest** of a column; add as many as you like) and **Filters** (untick a column's values to leave them out), then **Make it**: a sheet of its own, of formulas that keep up with the table.
  - On that sheet, **Data → Edit the pivot table** opens the panel again to change it, and **Update it** makes it again (a value new in the table gets its row).
- **Data → Clean up the data** finds and fixes what is untidy in a table (see [AI in spreadsheets](#ai-in-spreadsheets)).

### Conditional formatting, checkboxes and dropdowns

- **Conditional formatting** (**Format → Conditional formatting**) opens a panel of the sheet's rules, in order: the first whose condition holds for a cell gives it its look.
  - A rule applies to a range, as **Single colour**: a condition and the look it gives.
    - The condition: greater than, between, text contains, is empty, a date before, after or today, duplicate or unique values, the top or bottom 10 or 10%, above or below the average, or a formula such as `=$C2>100`.
    - The look: bold, italic, underline, strikethrough, a text colour or a fill.
    - **Colour scale** (two or three colours from the lowest value to the highest) or **Data bars** (a bar as long as each value).
  - Rules move up and down in the list.
- **Checkboxes**: **Insert → Checkbox** puts a box in each cell picked; a click or Space ticks it, and it holds TRUE or FALSE for formulas (`=COUNTIF(E2:E20,TRUE)`).
- **Dropdowns**: **Insert → Dropdown** opens the **Data validation** panel with the cells' own values as the options, each with the colour of its chip. A cell then shows its option as a coloured chip; a click on its arrow (or Alt+↓) opens the list, and typing a few letters picks the option they start.
- **Ratings**: **Insert → Rating** gives the cells five stars; click one to rate.
- **Dates**: double-click a date (or press Alt+↓ on it, or **Insert → Date**) to pick a day from a calendar.
- **Data → Data validation** lists every rule of the sheet: a dropdown of options or of a range's values, a checkbox, a rating, a number or a date in a range (between, greater than…), words of a length, or a custom formula.
  - **If the data is not allowed**: **Show a warning** keeps what you type and marks the cell with a red corner, **Reject the input** refuses it and says what the cell takes.

### Look, merges, notes and comments

- **Format → Number**:
  - **Automatic**, **Plain text**, **Number**, **Percent**, **Scientific**, **Accounting**, **Currency** (dollars, euros or pounds), **Date** (2026-11-05, 05/11/2026, 11/05/2026, 5 Nov 2026 or Thursday, 5 November 2026), **Time**, **Date and time**
  - **Duration** (hours past a day, 26:30:00) and **Custom number format**: an Excel code such as `#,##0.00;[Red]-#,##0.00`, `0.0%` or `d mmm yyyy`, with what the cell would show and codes to start from.
  - **Format** has the **Font**, **Type size**, **Alignment**, **Rotation** (tilted or turned up or down), **Borders** and **Clear formatting** too.
- **Merged cells**: **Format → Merge cells** (or the toolbar's button) has **Merge all**, **Merge horizontally**, **Merge vertically** and **Unmerge**. A merged cell shows as one, picking any part of it picks all of it, and what you type goes in its first cell (only that one's value is kept when cells are merged).
- **Notes**: right-click a cell and **Insert note** (Shift+F2) to leave a note on it: a small orange corner marks the cell, and pointing at it (or picking it) shows the note. **Edit note** changes it or deletes it.
- **Comments**, beside notes as Sheets has both, are threads to talk a cell over: right-click it and **Comment** (or **Insert → Comment**, or Ctrl+Alt+M), write it and press **Comment** (or Ctrl+Enter).
  - A purple corner marks the cell while the comment is open, and pointing at it (or picking it) shows the comment in brief; click that to open **Comments**, the panel with every thread of the sheet (**View → Comments** opens it too), the cell picked raised, open ones first.
  - Each has **Reply**, **Resolve** (the tick) or **Reopen**, and in its menu (⋯) **Edit** and **Delete**, with who wrote each part (**You** or **Agent**) and when; click a thread's cell to go there.
  - Comments stay with their cells as rows and columns go in or out, as rows are sorted, and as cells are cut and pasted.
  - Agents read them, reply, resolve them and add their own: **Resolve with AI**, on a thread or at the top of **Comments** for the sheet's, has one make the changes they ask for ([Resolve comments with AI](#resolve-comments-with-ai)).
- **Zoom**: **View → Zoom**, from 50% to 200%, or Ctrl+scroll (a trackpad's pinch) over the grid; kept on this device.

### Named ranges, protected cells and groups

- **Data → Named ranges** lists the workbook's names, each standing for a range, a value or a LAMBDA: **Add a name** with its range (the cells picked, at first), for the **Whole workbook** or **This sheet**.
  - Formulas use them by name (`=SUM(Sales)`, `=B2*TaxRate`, `=Net(B2)` for a named LAMBDA), the formula bar offers them as you type, and the name box goes to them. A name follows its cells as rows, columns and sheets change; renaming it changes the formulas that use it.
- **Data → Protect sheets and ranges**: protect **A range** or **The whole sheet** (with cells left open), to **Refuse changes** (they wait until you take the protection off, in the same panel) or **Show a warning** (you are asked before they change; then not again for five minutes).
- **Data → Group rows** (or **Group columns**, with whole columns picked; Alt+Shift+→) puts the rows picked under a bracket beside their numbers, with − at its end to fold them away and + to show them again; groups go inside each other. **Ungroup rows** (Alt+Shift+←) takes a group off.
- **Insert → Link** (Ctrl+K) gives a cell a link: a web address, or a place in the workbook (`Sheet2!A1`, a named range). A link's words show in a link's colour; pick the cell and its card has **Open** (or **Go there**).
- **View → Gridlines** shows or hides the grid's lines.

### Goal seek and tracing formulas

- **Tools → Goal seek**: the value of one cell that makes a formula give the result you want. **Set cell** (the formula's), **To value**, **By changing cell** (a number it uses), then **Seek**: it says what it found, and **Put it in** puts it in the cell.
- **Tools → Trace precedents** outlines in blue the cells the formula picked uses; **Trace dependents** outlines in green the cells whose formulas use the cell picked (those on other sheets are named in a note). **Remove traces** takes the outlines off.

### Print and PDF setup

**Tools → Print and PDF setup** says how the sheet prints and goes to PDF: **Orientation** (**By its width**, **Upright** or **Across**), **Size** (**Fit to the page’s width**, **Fit on one page** or **Actual size**), a **Print area** (**The cells picked**, or all of the sheet), the **Header rows repeated on each page** (its frozen rows, or a first row of words, when you leave it empty) and **Gridlines**. Its Excel file keeps them as Excel's page setup.

### Charts

**Insert → Chart** draws the cells picked (or the table around the cell picked) as a chart beside them: a column, bar, line, area, pie, doughnut, scatter, combo (columns and a line), histogram, bubble or radar chart.

To chart ranges apart from each other, pick the first and Ctrl+click or Ctrl+drag the others before **Insert → Chart**: the labels come from the first, the values from the others (A1:A7 and F1:F7 draw column F against the names in column A, with B to E left out).

Click a chart to pick it, drag it to move it, drag its handles to size it and press Delete to remove it. Double-click it for its panel:

- Its **Kind**, its **Data range** (one range, or several split by commas: `A1:A7,F1:F7`), series **In columns** or **In rows**, and the first row and column as names and labels.
- **Stacked** or **100% stacked**, **Data labels** (the values on the chart) and a histogram's **Bins**.
- **Each series**: drawn as **Columns** or a **Line**, on the **Left axis** or a second **Right axis**, with a **Linear trendline** or an **Exponential trendline**.
- The **Axis minimum and maximum**, its **Title**, the **Axis titles**, the **Legend** and the **Colours**.

A chart sits on the cells under it, as Excel's charts that move and size with cells: rows or columns put in above or before it move it, those put in under it stretch it, and so does a row made taller or a column wider; hiding the rows or columns under it folds it with them, and its range follows the cells too.

It follows the cells as they change, leaves out the rows a filter hides, and shows in the workbook's page, its PDF and its Excel file as a chart of Excel's own. A range it cannot draw from (ranges of different lengths, on two sheets, or words that are no range) says why, in the chart and under its **Data range**, instead of the chart going.

### Rows as cards and a Kanban board

The button on a row's number (or Space on a row picked with Shift+Space, or right-click → **Expand row**, or **Tools → Expand row**) opens the row as a card, as Airtable opens a record: its cells under their column's headers, to read and change, checkboxes, dropdowns and stars as the grid has them; the arrows at its top go to the row before and after.

**View → Kanban board** shows a table with a dropdown column as a board: a column of cards for each of its options (and one for rows without one), each card a row, its first cell as its title and the fields you choose under it.

Drag a card to another column to change its row's option, click it to open the row as a card, and **Add a row** to put a new one under the table. **Group by** picks another dropdown column, **Card fields** which columns the cards show, and dragging a column of cards by its name puts the columns in another order; the × goes back to the grid.

The board is kept with its sheet as you set it, and **View → Open the sheet on its board** makes the sheet open on it.

An Excel file you open or save keeps all of this:

- Its filters, conditional formatting, dropdowns (with their chips' colours, and options with commas or quotes, or more of them than Excel holds in a rule, on a hidden sheet of lists), checkboxes and other rules.
- Merged cells, hidden rows and columns, groups, borders and number formats.
- Notes, comments (as Excel's threaded comments), named ranges, links and a whole sheet's protection.
- The print setup, and charts on their cells (a histogram as a column chart of its bins).

The newer functions stay as Excel writes them (Google Sheets' own as Excel's: JOIN as TEXTJOIN, REGEXMATCH as REGEXTEST); AI and SPARKLINE cells, which Excel cannot work out, go as the values they show. An OpenDocument file (.ods) brings its merged cells, notes, validation lists and rules, and the conditional formatting LibreOffice gives it. The workbook's own page and its PDF show them too.

### See what changed in a spreadsheet

When you hand a spreadsheet to an agent ("add last month's figures", "update the budget"), you can see exactly what it changed, and put back what you don't want.

- **From the conversation**: the card of a spreadsheet an agent changed in that reply has **See what changed** (on a phone, its icon; beside the conversation, a line under the card). It opens the spreadsheet with what that reply changed, against the version before it.
- **In the spreadsheet**: **Tools → Compare with the version before** compares the spreadsheet with its version before; **Tools → Compare with a version** lets you pick any of its versions. An older version opened from **Versions** (the clock) compares the same way, with the version before it.

The sheet then shows the changes in place:

- cells whose value or formula changed are amber; a number format or a look alone (bold, a colour) is blue; formulas that only give another result because what they use changed are faintly amber.
- rows and columns added are green, and the ones removed show where they were, red and struck through.
- the tabs under the sheet say which tabs are **new**, **removed** or renamed (**was Notes**), and how many changes each has.

Beside it, the changes are listed tab by tab: each cell with what it was and what it is (for a formula, the formula and what it shows), each row or column added or removed with its first cells, rows moved (by a sort), and the tab's other parts that changed (charts, the filter, merged cells and the like).

Click a change to go to its cell, or a tinted cell to find its change in the list; **A formula’s result changed with them** lists the formulas whose results changed. The top says when that version was saved and counts the changes: "10 cells changed on 1 tab · 1 row added · 1 tab removed".

To line the two versions up, rows are matched by a key column when the table has one (a column of names, ids or dates, all filled in and never repeated), or else by what each row holds, and formulas are compared with their references followed through the rows and columns put in or taken out. So a row put in marks only that row, not every row under it.

Under each tab's changes, a line says how its rows were lined up.

- **Put back version 2**, at the top, brings that version back whole, as a new version: the one you had stays among the versions, so nothing is lost. If you have changes not saved yet, it asks first, as they are dropped.
- **Put this back** (the arrow on a change) undoes just that change: a cell as it was (its formula written for where it is now), a row or column added taken out, one removed put back where it was, a tab added taken out, one removed put back, one renamed given its name back.
  - It is a change like any other: **Undo** takes it back, and **Save** in the bar at the bottom keeps it.
- **Another version** compares with another version; **Back to the spreadsheet** (or Esc) leaves.

An agent can tell you the same: ask "what did you change in my budget?" and it lists the changes as the compare does, cell by cell.

## LaTeX documents

A LaTeX document is its source (the main file, main.tex, and any others it reads, such as a .bib of references) and its pictures, typeset into pages by LaTeX on the computer the app runs on. You edit the source beside its typeset pages, as in Overleaf, as code or shown as a document, and save the PDF, the .tex file or the whole project.

![A LaTeX document: its source on the left, and the typeset page on the right](images/library-tex.webp)

- **Make one**:
  - ask an agent ("write up these results as a short paper in LaTeX, with the equations numbered") and watch its source being written
  - **New** in a project's **Files**, then **LaTeX** ([or New LaTeX document from the search box](/?new=tex)), and pick what it starts from: **Article**, **Report**, **Book or thesis**, **Letter**, **Beamer slides**, **CV or résumé**, **Homework**
  - **Conference paper** or **Poster** (those the computer's TeX can typeset; a line under them names the others and what to install for them).
  - A conference paper has its **Paper style** under the cards: **Two columns**, or as **IEEE**, **ACM** or **Springer LNCS** ask, each with its own class, its title block, its bibliography style and a refs.bib to start from.
  - Open your own with **Open a .tex or .zip file** (one file, or a project's folder in a .zip; PDF pictures in it become PNG ones).
- **The source**: a document of one file has a tab for it and one for **Pictures** (to add, rename, put in a figure or remove them), and **+** beside them has **New file**, **New folder**, **Add pictures** and **Add a file from this device**.
  - A document of more than one file (a chapter, a bibliography, a picture) has its files as a tree on the left, and the tabs are the files you have open (see [The files tree](#the-files-tree)).
- **Code or Visual**, the switch above the source: **Visual** shows the source as a document while you type, with headings, bold and italic words, maths drawn, bullets and numbers in lists, pictures, figures and tables framed with their captions, citations, references and labels as small chips, footnotes folded into a mark (point at it to read it) and comments quiet.
  - What the cursor is in shows as its source again, so you change it as it is: the text is the same either way. The editor remembers your choice on this device.
- **As you type**, the editor offers what fits: a backslash offers LaTeX commands, each with what it does (with the document's own `\newcommand`s, and those of the packages it loads); `\begin{` offers environments and puts in the matching `\end{…}`.
  - `\usepackage{` offers common packages and says which ones this computer lacks;
  - `\cite{`, `\ref{` and `\includegraphics{` offer the document's references, labels and pictures: a citation's key shows who wrote it and what it is ("Knuth 1984 — The TeXbook"), a label what it is a heading or caption of ("Figure: The model", "Section: Introduction").
  - On a phone the list opens as you type these too, in rows big enough to tap, each saying what it does; tap one to take it (Return still starts a new line). Tab goes to the next place to fill in.
  - Brackets and `$` close themselves, and Enter after a `\begin{…}` you typed puts its `\end{…}` under it. With the cursor in a formula (`$…$`, `\[…\]`, an equation, aligned equations…), a card above it shows it drawn, with your own `\newcommand`s.
- **The menus**:
  - **Edit** (undo, **Find and replace** with Ctrl+F, **Find in all files**, **Go to line**, **Go to definition**, **Comment or uncomment** with Ctrl+/, **Tidy the source** and **Rewrite with AI**)
  - **Insert** (headings, lists, a table, a figure with a picture, equations, a symbol, a reference, a citation, a cross-reference, a footnote, a comment, **Write with AI**, **LaTeX from a picture**, **Find a citation for this**, and under **More** a link, a quotation, a proof, a table of contents or a page break)
  - **Format** (**Bold** with Ctrl+B and **Italic** with Ctrl+I, which also make words plain again, underline, typewriter, small capitals, superscript and subscript, **Text size**, **Alignment**, **Text colour** and **Clear formatting**), **View** and **Tools**, as words in the top bar.
  - **Search the menus** (the magnifier, or Alt+/) finds any of them by its words.
  - The toolbar keeps **Bold**, **Italic**, **Symbols**, **Equation**, **Figure with a picture**, **Outline**, **Find and replace**, **Show this line in the PDF**, **Ask the agent** and, while words are picked, **Rewrite**; in a narrow window what does not fit folds away into the menus, the least used first, and **Ask the agent** is in **Tools** too.
  - On a phone the menus are behind one button. **Tools → Keyboard shortcuts** lists the keys.
- **Keys**: **View → Keys** has **Normal**, **Vim** and **Emacs**; the editor remembers your choice on this device. In Vim, `:w` saves; in Emacs, C-x C-s does; Ctrl+Enter typesets in all three.
- **Right-click menus**: right-click in the source (or press the menu key, or Shift+F10, for the menu at the cursor) for **Cut**, **Copy**, **Paste**, **Comment or uncomment**, **Bold**, **Italic**, **Emphasis**, **Rewrite with AI**, **Go to definition**, **Show this line in the PDF** and **Insert** (a figure, a table, an equation, a citation or a cross-reference).
  - Right-click a page in the typeset pages for **Go to this place in the source** and **Copy the words** (the words picked, or the one under the pointer). On a phone the same actions are in the menus.
- **Go to definition**: Ctrl+click (⌘+click on a Mac) the name in a `\ref`, `\eqref`, `\cref` or `\autoref` (its `\label`), a `\cite` (its entry in the bibliography, or its `\bibitem`), an `\input` or `\include` (the file) or an `\includegraphics` (the picture), or put the cursor on it and press F12, or choose **Edit → Go to definition** (also in the right-click menu).
  - The file opens with the name picked; a picture opens in the source's place. With Ctrl held, a name you can go to shows the pointer as a hand.
- **Find in all files** (**Edit → Find in all files**, or Ctrl+Shift+F): a **Search** tab beside **Files** and **Outline** (a sheet on a narrow screen), started on the words picked.
  - It lists every place in every file of the document as its file and line with the words, and a click goes there.
  - **Aa**, **ab** and **.\*** switch **Match case**, **Whole words** and **Regular expression** (with `$1` for a group in what replaces it); the choices are remembered on this device. **Replace all** puts what you typed in every place at once; untick a file to leave it out.
  - Each file's editor takes its changes as one step, so Undo in that file takes them back.
- **Editor settings** (**View → Editor settings**): the **Text size** of the source, **Wrap long lines** and **Line numbers**, remembered on this device.
- **Tidy the source** (**Edit**): the lines picked, or the whole file, indented by the environments, list items and `{ }` groups they are in (as latexindent does), and the cells of a table's rows lined up at their `&` and `\\`.
  - Only the spaces change, never a line's own words, and verbatim text stays as it is; Undo takes it back.
- **Rewrite with AI**: pick words and choose **Shorter**, **Clearer**, **More academic**, **Fix grammar**, **Translate to** a language, or **Say how** (the toolbar's **Rewrite**, or **Edit → Rewrite with AI**).
  - The helper model rewrites only the words: every command, the maths, the keys of `\cite`, `\ref` and `\label`, addresses and comments stay exactly as they are.
  - The rewrite is checked, and if it left out, changed or made up any of them (a citation nobody cited, a formula that is not the same), a card over the source says what and puts nothing in.
  - Otherwise the card shows the new words over the old, word by word: **Accept** puts them in (one step to undo; while Track changes is on, as changes by AI to accept or reject), **Try again** asks again.
- **Write with AI** (Ctrl+K at the cursor, or **Insert → Write with AI**): describe what goes there, such as an equation, a results table, an algorithm, a TikZ figure or a paragraph, and the helper model writes the LaTeX for that place, in the document's own style and packages.
  - The card shows it before it goes in, drawn when it is an equation, and says first which `\usepackage` lines it adds to the preamble; **Insert** puts both in.
- **LaTeX from a picture**: paste a picture into the source (a screenshot of an equation, a photo of a table or of handwriting), drop one on it, or **Insert → LaTeX from a picture**, and choose **Its LaTeX** (or **A figure**: the picture goes into the project under `figures/` with a figure where the cursor is).
  - A model that reads pictures writes it as LaTeX, shown before it goes in: the helper model when it sees pictures, else one through OpenRouter (the card says which, and about what a picture costs: a fraction of a cent), else Claude through Claude Code when you are signed in to it, else one of your Custom models that sees pictures.
- **Find a citation for this** (**Insert**): pick a claim, and papers that back it are found in OpenAlex and arXiv by searches the helper model writes, then judged against their abstracts.
  - Each shows how well it backs the claim and why, with its abstract; **Cite** adds its BibTeX to the bibliography (doi.org's or arXiv's own entry) and the `\cite` after the claim, **Add** only adds it.
- **Proofread with AI** (**Tools**): the words picked, or the whole file, read for spelling, grammar, punctuation and wrong words, never its commands, maths, keys or comments.
  - The corrections come in a panel beside the source as they are found, each with why: click one to see it in the source, **Accept** or dismiss it, **Accept all**, or **As tracked changes** to put them all in as changes by AI to review in **Comments**.
- **Symbols** (Ω in the toolbar, or **Insert → Symbol**): maths symbols by group (Greek letters, operators, relations, arrows, brackets, accents, big operators and more), with a field to find one by its name; those used lately come first. A click puts its command in, in `$…$` when the cursor is not in maths, and loads the package it needs.
- **Tables**: **Insert → Table** opens a grid to type the cells in: add and remove rows and columns, set each column's alignment, a header row, the lines between rows (**Booktabs**, **Ruled**, **Every row** or **No lines**), lines between columns, and a caption and a label for a table LaTeX places.
  - Rows copied from a spreadsheet paste in. With the cursor in a table, **Insert → Edit this table** reads it back into the grid (tables without merged cells).
- **References**: **Insert → Reference from the web**, or **Find a reference by DOI, arXiv id or title** in a bibliography's tab: paste a DOI, an arXiv id or its address, or type words of the title or the authors.
  - The app fetches the BibTeX from doi.org, arXiv and Crossref (only what you type is sent) and lists what it found, each with its BibTeX to look at.
  - **Cite** adds it to the bibliography under a key no other entry has and cites it where the cursor is; **Add** only adds it. A document without a bibliography gets a refs.bib, read at its end.
- **Tidy the bibliography** (**Tidy** in a bibliography's tab, or **Tools**):
  - tick what to do, **Sort the entries by key**, **Merge duplicates** (the same DOI, or the same title and year: one is kept, with the fields it lacked, and the citations of the others point at it)
  - **Fix keys** (characters BibTeX trips on, a key two entries share, a citation whose key differs from its entry's in capitals), **Fill missing fields from the DOIs** (doi.org is asked for each entry that lacks a venue, a year, pages…)
  - **Take out the entries nothing cites** and **Write every entry the same way**, then **Look** lists what would change
  - **Apply** makes it one change to undo, the citations in the document following the keys that changed.
- **View**:
  - **Code** or **Visual**, **Outline**, **Search in all files**, **Check spelling** (the browser's spelling check on the words, with commands and maths left out), **Keys**, **Editor settings**
  - **Fold all** and **Unfold all** (environments, sections, the preamble and long groups also fold from the arrows beside the line numbers), **Show this line in the PDF**
  - **Dark pages** (the pages shown light on dark, in the dark theme) and **Present the pages** (one at a time over the whole screen: the arrow keys go on and back, Esc leaves; a beamer talk shows as slides).
- **Tools**:
  - **Recompile now**, **Recompile as you type**, **Draft: pictures as boxes**, **Stop on the first error**, **Clear the cached files**, **Typeset with** (the engine), **Proofread with AI**, **Tidy the bibliography**
  - **Word count** (the words of the text, the headings, and the captions and footnotes, with the headings, figures, tables and formulas, counted as texcount does, for **The whole document** or one file), **Compare versions**, **Name this version**, **Track changes**, **Accept all changes**, **Reject all changes**
  - **Show the log**, **Open the PDF**, **Ask the agent to fix them** (when there are errors) and **Keyboard shortcuts**.
- **Comments**: pick words in the source and **Comment** (it shows over the words), **Insert → Comment** or Ctrl+Alt+M to write one.
  - it shows in **Comments** beside the source (**View → Comments**, or the toolbar's comments button with how many are open; a sheet on a phone), with its words marked in the source, and stays on them as the text changes.
  - Each has **Reply**, **Resolve** and, in its menu, **Edit** and **Delete**; the resolved ones are a click away.
  - Comments are saved with the document, and an agent asked about it reads them, answers and resolves them, or adds its own: **Resolve with AI**, on a comment or at the top of **Comments** for every file's, has one make the changes they ask for ([Resolve comments with AI](#resolve-comments-with-ai)).
  - A .tex file you open from [Files](/guide/files-git#edit-word-excel-csv-and-latex-files) has comments too, which the app keeps beside the file.
- **Track changes** (**Tools → Track changes**), as in Overleaf: while it is on, what you type is marked as put in (underlined in green) and what you delete stays where it was, struck through in red, as taken out; point at one to see who made it and when.
  - The changes wait in **Comments** beside the source, above the comments, each with who and when: click one to go to it, **Accept** keeps it, **Reject** puts the text back as it was, and **Accept all** and **Reject all** (also **Tools → Accept all changes** and **Reject all changes**) decide them all;
  - Undo takes any of these back. The pages are typeset as if every change were accepted.
  - Changes are saved with the document, and while Track changes is on, what an agent changes when it saves is marked as the agent's, and what you accept from AI in the editor (a rewrite, a fix, LaTeX it wrote, proofreading) as AI's, for you to accept or reject;
  - an agent asked to can accept or reject them too. It is for documents you keep as the app's own: a file opened from Files keeps only its text.
- **Compare versions** (**Tools → Compare versions**): pick an earlier version to see each file's lines added and taken out since, **Side by side** or **One under the other**, against what is in the editor now. **Bring it back** puts a file back as it was in that version (it stays unsaved until you save, and Undo takes it back).
- **Name this version** (**Tools**): give the latest version a name, such as "Sent to ICML" (your changes are saved first). The pencil beside a version in **Compare versions** names any of them, or changes or clears its name.
  - Names show in **Compare versions** and in **Versions**, and a named version is kept past the newest 40 (see [Go back to an earlier version](#go-back-to-an-earlier-version)).
- **Typesetting**: the pages follow what you type, a moment after you stop. Where the source and the pages are side by side, **Recompile** (Ctrl+Enter) and its arrow sit at the top of the pages, beside the zoom.
  - **Recompile** typesets at once, and its arrow has:
    - **Typeset with** (below) and **Recompile as you type** (to turn that off)
    - **Draft: pictures as boxes** (quicker: each picture drawn as a box with its name) and **Stop on the first error** (TeX stops there instead of going on past what it can recover from)
    - **Clear the cached files** (what was kept of earlier typesettings, such as cross-references and the bibliography, is thrown away and it typesets afresh), **Show the log** and **Open the PDF**
  - under them, how long the last typesetting took and the most one may take (45 seconds). Draft and Stop on the first error are remembered on this device.
  - **Typeset with** is the engine: **pdfLaTeX** (the usual one), **XeLaTeX** (any language, and this computer's fonts) or **LuaLaTeX**; it is also in **Tools → Typeset with**.
  - As the pages' side gets narrow, the count of pages, **Present the pages**, **Open the PDF** and **Find in the pages** give way first (each is in the menus too, or a key away), then Recompile's word (its ▷ stays).
  - The pages zoom in and out and **Fit the width**; the page box above them says which page is in view and goes to the one you type; **Present the pages** is beside it. Double-click a place on a page to go to its line in the source.
- **The typeset pages' words**: **Find in the pages** (the magnifier above them, or Ctrl+F after a click on them) marks every match on the pages; Enter goes to the next (Shift+Enter the one before), and the source shows its line. Words picked on a page with the mouse go to their place in the source, picked there too.
- **Errors and warnings** show under the source and beside their lines: click one to go to it, or **Ask the agent to fix them**.
  - Beside each, **Explain** says in plain words what it means and why it happened there, and **Fix** (for an error) has the helper model change the lines it comes from, shown as a change to accept, without starting a session. **Log** shows all that TeX said.
- **Checked as you type**: before TeX runs, what is sure to fail is marked where it is: a `\begin` without its `\end`, a brace or a `$` left open, a `\ref` to a label no file of the document defines, and, when the bibliographies are all the document's own, a `\cite` of a key none of them has.
- **Check before submitting** (**Tools**): pick the venue, and it checks the paper as the venue's desk and reviewers would:
  - its references (against its bibliography, and online: do they exist, are their authors, years and venues right, has a preprint been published since)
  - whether it gives you away, its pages and fonts, the parts the venue requires, and the numbers in its tables.
  - Each finding shows its line, with **Fix** where a change is safe or **Ask the agent**, and **Add as comments** puts them on their words. See [Check a paper before you submit](/guide/researchers#check-a-paper-before-you-submit).
- **Tools → Your paper**: **Make it camera-ready** and **Move to another template** ask the agent beside the editor, with a request written from the venue's rules; **Review it as reviewers would**, **Answer reviews** and **Make a talk, poster and thread** open those apps with the paper filled in. See [Camera-ready, another template, and your paper in the apps](/guide/researchers#camera-ready-another-template-and-your-paper-in-the-apps).
- **Proofs**:
  - **Tools → Check a proof…** asks the agent beside the editor to check the proof at the cursor (or the lines you picked) gap by gap, **Tools → Formalise in Lean…** to state that theorem in Lean and agree it with you before proving
  - **Tools → Explore a conjecture…** to find out whether the claim there is false, known or open.
  - All three only fill the box for you to send. See [Proofs: checking them with Lean](/guide/researchers#proofs-checking-them-with-lean).
- **The arXiv package**: **Export → arXiv package (.zip)** makes a .zip to upload to arXiv, with the comments out, only the files the paper uses and the .bbl in, typeset first to see it builds. See [The arXiv package](/guide/researchers#the-arxiv-package).

On a phone, or where the window is too narrow for both side by side, **LaTeX source** and **Preview** are two tabs at the start of the toolbar, beside **Recompile**, and the engine is in **Recompile**'s arrow and in **Tools**. It saves itself as you edit, and a line at the bottom says **Saved** or **Saving…** (see [Edit together, live](#edit-together-live)); **Save** (Ctrl+S) keeps a version now.

LaTeX has to be installed on the computer the app runs on (TeX Live or MiKTeX). Without a TeX engine, a LaTeX document is still kept and edited, not typeset, and the editor says what to install. When typesetting reports a missing TeX class or package, Hydor tries to install it and then retries in the same sandbox.

On Debian or Ubuntu it uses known TeX bundles and, when available, the TeX file index; on Fedora it uses DNF. These system installs need existing noninteractive install permission. With native TeX Live on macOS and Linux, including BasicTeX, it uses `tlmgr` in user mode. MiKTeX uses its configured automatic installer.

IEEE, ACM and Springer LNCS papers need the publishers' classes (on Debian or Ubuntu, `texlive-publishers`; the ACM paper also needs `texlive-fonts-extra`); MacTeX has them. A missing project file or an install that cannot finish still gets a diagnostic.

TeX works in a folder of its own: a document cannot read or change other files or run programs, and where bubblewrap is installed, TeX runs in its sandbox too (LuaLaTeX only runs there).

### The files tree

A LaTeX document of more than one file (chapters, a bibliography, pictures) shows its files as a tree on the left of the source, on a wide screen. **View → Files** shows and hides it, and the app remembers that on this device. The panel has three tabs, **Files**, **Outline** and **Search** (**View → Outline** opens it on the outline, **Edit → Find in all files** on the search).

On a phone, or in a narrow window, **Files**, at the start of the row of tabs over the source, opens the tree in a sheet from the bottom.

- **What it shows**: the main file first, marked **main**, then the folders and files the document uses, in an order that makes sense: in each folder its folders first, then its sources (chapters in the order the document reads them), its bibliography, its styles and classes, its pictures, its data and the rest.
  - It reads the document as TeX does: what `\input`, `\include`, `\subfile` and `\import` put in, the bibliographies of `\bibliography` and `\addbibresource`, the pictures of `\includegraphics` (found with `\graphicspath` and the extensions TeX tries), the document's own styles and classes that `\usepackage` and `\documentclass` load, listings and the data of plots.
  - What is commented out does not count.
- **Not used**: the files the document keeps but does not read show greyed under **Not used**, after the others. They stay in the document (and in its .zip), and are typeset only once something reads them.
- **Open a file**: click it.
  - A source or a bibliography opens in its editor, as a tab; a picture shows in the source's place, with its size, where the document uses it (click to go to that line), **Insert as a figure**, **Copy its name**, **Rename** and **Remove**.
  - The file in view is marked in the tree. The tabs over the source are the files you have open, each with × to close it.
- **Change them**: the tree's **+** has **New file**, **New folder**, **Add pictures** and **Add a file from this device**.
  - A folder's **⋯** has the same, into that folder, and **Rename** and **Delete** (with the files in it); a file's **⋯**, or a right click on it, has **Rename** and **Delete**. A name with a slash puts a file in a folder (`chapters/intro.tex`).
  - Renaming or moving a file or a folder changes where the document names it too (`\input`, `\includegraphics`, `\bibliography`…), as it named it (from `\graphicspath`'s folder, without the extension).
  - On a computer, drag files and folders onto a folder to move them there (onto **main.tex**, to the top), and drop files from your computer on a folder to add them to it. A new folder stays once something is in it.

A .tex file opened from Files shows its document's files the same way, with what TeX takes from its folder as it is (pictures, styles, classes, data) greyed, to look at (see [Edit Word, Excel, CSV and LaTeX files](/guide/files-git#edit-word-excel-csv-and-latex-files)).

## Comment on a LaTeX PDF

In **Preview**, select text and choose **Add a PDF comment**, or choose **Add a PDF comment** in the preview toolbar and then click or tap a spot on the page. On a desktop, the PDF right-click menu adds a comment at the pointer or on the selected text. Write it in **Comments**, then choose **Resolve with AI** to ask for a revision.

The agent sees the PDF page, position and quoted words, and the source location when SyncTeX can map it; saving revised LaTeX recompiles the preview. A pin follows selected text when there’s exactly one match in the revised PDF. All threads stay in **Comments**. Comments are kept with the LaTeX project (a local .tex file uses its existing comment storage); pins do not affect the exported PDF.

## Notebooks

A kept notebook is a Jupyter notebook the app keeps for you: text cells and code cells, each code cell with what its last run showed (text, tables, charts, pictures, errors). It opens in the same view as a notebook in Files (see [Run a Jupyter notebook](/guide/files-git#run-a-jupyter-notebook)), with versions, a picture of it among the project's files and an address of its own, and saves as an .ipynb file, a Python script, a PDF or a web page.

![A notebook with a text cell, a code cell with its output and a code cell not run yet](images/library-notebook.webp)

- **Make one**: ask an agent ("make me a notebook that charts my monthly spending from this CSV"), or **New** in a project's **Files**, then **New notebook** ([or New notebook from the search box](/?new=notebook)): its name as a heading and an empty code cell, or your own with **Open a notebook (.ipynb)**.
  - A notebook an agent wrote and ran as a file is kept with its outputs.
- **Run it**: the kernel button at the top (**No kernel** until one runs) picks the Python environment its code runs in, from those on this computer, with **Run all cells**, **Interrupt**, **Restart the kernel** and **Clear all outputs** beside it (on a phone, in a row under the bar).
  - A kept notebook runs in a folder of its own in the app's data folder: what its code writes there (data it downloads, models it saves) stays with it, and goes when you delete it.
- **Cells**: as in Files, click a code cell to edit it, double-click a text cell, run one with Shift+Enter or Ctrl+Enter, and move, add or delete cells with their tools.
  - a cell's tools also have **Ask an agent about this cell**, and **More for this cell** (⋯), which opens the cell's menu, as a right click does: run the cell, those above or below it, copy, cut, paste, duplicate, split, merge, change its type, clear or fold its output ([the cell's menu](/guide/files-git#write-and-run-cells)).
  - **More** (⋯) in the bar has **Run all above**, **Run this and below**, **Run all below**, **Outline** (the Markdown headings, to go to) and **Keyboard shortcuts**.

What a run shows comes at once but stays unsaved until **Save** (Ctrl+S) in the bar at the bottom; **Discard** goes back to the version kept. Each save is a version, outputs and all. An older version on view shows as it was, with nothing to edit or run.

## Diagrams

A diagram is a flowchart, an org chart, a mind map, a swimlane process, a network or cloud architecture, a UML or database (ER) diagram, a sequence diagram, a timeline or a whiteboard of sticky notes, drawn as in draw.io, Lucidchart or Visio: shapes you place where you like, and connectors that join them and follow them when they move.

![A diagram open in its editor: the shapes to pick from on the left, the flowchart in the middle and its look and layout on the right](images/library-diagram.webp)

It can have several pages, each a tab at the bottom. Agents draw them for you (they say what joins what, and the app lays it out), and you change them as you like.

### Make a diagram

**New** in a project's **Files**, then **Diagram** ([or New diagram from the search box](/?new=diagram)): change its **Name** if you like, and **Make it**, for a blank page to draw on. Or **Open a draw.io or Mermaid file**: a .drawio file (or an .svg or .png saved by draw.io with its diagram inside it), or Mermaid text (.mmd).

Or describe it in the box at the top, **Describe it, and an agent makes it** ("a flowchart of how we handle a refund"), or pick a kind under it or in **More kinds** (a flowchart, a swimlane process, a decision tree, an org chart, a mind map, a system architecture, a database schema, a sequence diagram, a state machine, a timeline…: [Made with AI from a kind](#made-with-ai-from-a-kind)).

The agent says what is in it and what joins what; the app sizes each shape to its words and lays them out, and you watch it grow as the agent writes it.

### Draw and connect

The diagram's editor has the shapes on the left, the page in the middle and the format panel on the right (**Shapes panel** and **Format panel** at the ends of the toolbar show and hide them; beside a conversation and on a phone they open over the page).

- **Add shapes**: click one in the shapes panel to put it in the middle of what shows (beside the shape picked, when one is), or drag it where you want it; in a container (a group box or a swimlane), it goes in it.
  - The panel's groups: **General**, **Connectors**, **Flowchart**, **Containers**, **UML**, **Entity relation**, **BPMN**, **Network and cloud** (icons for servers, databases, phones, routers, users…) and **Sticky notes**. **Search shapes and icons** finds any of them, and every icon of the app's icon library.
  - A double-click on empty space shows a few shapes to add there; the toolbar adds **Text**, a **Sticky note**, an **Icon** and a **Picture** from this device.
- **Connect**: point at a shape and four blue arrows show round it.
  - Click one to add a shape like it that way, joined to it, ready to type in; drag one onto another shape to join the two (onto one of its small circles, to fix the connector to that point), or into empty space for a new shape there.
  - A connector joined to shapes follows them when they move.
- **Pick and move**: click to pick (Shift+click picks more; a drag across empty space picks what it holds), and drag to move.
  - As it moves, thin pink guides line it up with the other shapes, and it snaps to them, to gaps as wide as the ones between them, or to the grid; small pink labels say how far the nearest shape is on each side.
  - Ctrl+drag (⌥ on a Mac) drags a copy; Alt+drag (⌘ on a Mac) moves it without snapping to anything; Shift keeps it on a straight line; the arrow keys nudge it a pixel (with Shift, a step of the grid). What a container holds moves with it.
- **Size and turn**: drag a handle: its edges line up with the other shapes' (their edges and middles), or make it as wide or as high as another shape (an **=** shows on both), else they go to the grid, with the same pink guides, and a label shows its width and height.
  - Alt (⌘ on a Mac) sizes without snapping, Shift keeps a shape's proportions (the edge you move most leads). The round handle above it turns it (it rests at 15° steps; Shift turns it freely).
  - With several picked, a dashed frame goes round them all: drag its handles to size them together (with the same guides, and Shift to keep their proportions), and its round handle to turn them together about their middle (a label shows the angle).
- **A shape after a shape**: with one shape picked, **Tab** adds a copy of it to its right, joined to it, picked and ready to type in; **Shift+Tab** adds it below. Keep pressing Tab to build a chain.
- **Pictures from the desktop**: drop picture files on the page and they come in where you let go (a few at a time, one step to undo).
- **Words**: double-click a shape or a connector (or press Enter) to write in it; or just start typing with a shape picked. Esc or a click elsewhere stops. In a class, an entity or a table, a double-click on its rows writes them, a row a line (`---` draws a line between parts).
- **Connectors**: pick one to see its ends (drag one to another shape or point), the middle of each run (drag it across to move that run; it keeps the bends you make) and its words' handle (drag it along the connector). Straight and curved connectors show their points instead: drag one, or the dot between two to add a point.

### Style, text and arrange

The format panel shows what is picked:

- **Style**: a ready-made look (a fill and a line that go together, in sixteen colours), **Fill** (with a **Gradient**), **Line** (its colour, width and dashes), **Corners**, **Opacity**, **Shadow** and **Drawn by hand** (as on a whiteboard).
- **Connector**: its line, **Course** (**Right angles**, **Straight** or **Curved**), its **Ends** (an arrow, a hollow triangle, diamonds, dots, bars, and the crow's feet of ER diagrams), **Swap the ends**, **Rounded bends**, **Flowing** (dashes that run along it), **Take out its bends**, and words **Near ends** ("1", "0..*").
- **Text**: **Font** (sans serif, serif, monospace or handwriting), its size, **Bold**, **Italic**, **Underline**, its colour, **Align** across and down, and where the **Words** go (inside, or below, above or beside the shape).
- **Shape**: its **Kind** (a box becomes a diamond, a cylinder, a cloud… keeping its words and look), **Change the icon**, **Replace the picture**, a class's or a table's rows, a **Link** it opens and a **Note** shown when it is pointed at.
- **Arrange**:
  - its place and size, **Turn**, **Flip across** and **Flip down**, **Bring to front**, **Bring forward**, **Send backward**, **Send to back**, **Group** and **Ungroup**, **Lock**
  - **Copy style** and **Paste style** (the look of the shape or connector picked, put on others: a shape's fill and shadow go only to shapes, a connector's ends and flow only to connectors, and the line's colour, width and dashes and the words' look go to both)
  - with several picked, lining up (**Align left edges**, **Align centres**… **Align bottoms**), **Space out across** and **Space out down**, and **Same size**.

With nothing picked, it shows the page: its **Name** and **Background**, **Show the grid**, **Snap to the grid and guides**, **Draw it all by hand**, the grid's size, the **Font** of every word, **Every shape** (a ready-made look for all of them) and **Layout**.

### Lay it out

**Layout** (in the format panel with nothing picked, or **Arrange → Layout**) places every shape again from what joins what, its connectors running afresh: **Flow down** and **Flow right** (a flowchart, in layers, with few crossings), **Tree** and **Tree across** (an org chart), **Mind map** (the first shape in the middle, its branches round it), **Rings**, **Circle** or **Grid**. Swimlanes stay lanes, the flow running across them, and a container grows round what it holds. **Undo** puts it back.

### Pages, menus and keys

The tabs at the bottom are the diagram's pages: **+** adds one, a double-click renames one, and a right-click has **Rename**, **Duplicate**, **Move left**, **Move right** and **Delete**.

The menus beside the title hold everything: **Edit** (undo, cut, copy, paste, duplicate, delete, **Copy style**, **Paste style**, pick, **Find and replace**), **View** (zoom, **Fit the page**, the grid, the panels), **Insert** (text, a sticky note, an icon, a picture, a group box, a table, **From Mermaid…**, **From a draw.io file…**, a page), **Arrange** (order, align, space out, group, lock, **Connector**, **Layout**) and **File** (**Download as a picture…**, **Copy as a picture**, **Keyboard shortcuts**).

A right-click (or the menu key, or Shift+F10; on a phone, a long press) on a shape or a connector has the same actions for what is picked: **Cut**, **Copy**, **Paste**, **Duplicate**, **Delete**, **Order**, **Align** and **Space out** with several picked, **Group**, **Ungroup**, **Lock**, **Copy style**, **Paste style**, and for a connector **Connector** (**Right angles**, **Straight**, **Curved**, **Swap the ends**), **Add a shape joined to it** and **Ask the agent about it**.

On the page itself it has **Paste**, **Add a shape here**, **Select all**, **Fit the page** and **Lay it out**.

Zoom with Ctrl+wheel or a pinch, pan with the wheel, a drag with Space held or the middle button, or two fingers. Copy and paste work between diagrams and windows, and a paste of draw.io's shapes, Mermaid text, a picture or words makes what it is.

Keys:

| Keys | What they do |
| --- | --- |
| Ctrl+Z, Ctrl+Shift+Z | Undo and redo |
| Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+D | Copy, cut, paste and duplicate |
| Ctrl+G, Ctrl+Shift+G | Group and ungroup |
| Ctrl+], Ctrl+[ | Forward and backward (with Shift, to the front and the back) |
| Ctrl+Shift+L | Locks |
| Ctrl+Alt+C, Ctrl+Alt+V | Copy and paste a style |
| Tab, Shift+Tab | Add a connected shape |
| Ctrl+A | Picks everything |
| Ctrl+F | Finds |
| Ctrl+0 | The actual size |
| Ctrl+Shift+H | Fits the page |
| Ctrl+S | Saves |
| Ctrl+/ | Lists them all |

Changes stay unsaved until **Save**; **Discard** goes back to the version kept.

### Bring in draw.io and Mermaid

**Insert → From a draw.io file…** brings a draw.io file's pages in as new pages (its shapes, connectors, containers, groups, tables and looks; draw.io's stencils, such as the AWS icons, come in as boxes with their names, and a note says so). **Insert → From Mermaid…** turns a Mermaid flowchart, mind map, class, ER, state or sequence diagram into shapes and connectors you can change, laid out. **Export** gives it back as a **draw.io file (.drawio)** ([Export to a file](#export-to-a-file)).

### Download

**File → Download as a picture…** saves the page (or **Only what is picked**) as **PNG** (1× to 4× its size) or **SVG**, with a **See-through background** or **Dark** if you like; **Copy as a picture** puts it on the clipboard, to paste into a message or a document.

**Export** at the top saves the whole diagram as a picture, an SVG, a PDF, a draw.io file or a web page ([Export to a file](#export-to-a-file)), and its own address shows it to pan and zoom.

## Boards

A board keeps answer cards together: the charts, key figures, forecasts, tables, checklists and other cards agents answer with, pinned from their replies and laid out in a grid you arrange. Keep this week's sales beside your reading streak and the weather, and come back to them instead of asking again.

![A board of pinned cards: key figures, a sales chart and a weather forecast](images/library-board.webp)

### Pin a card to a board

Point at an answer card in a reply (on a phone, tap it), open its **More** (…) at the top right, and pick **Pin to a board**:

1. **Its title on the board** is the card's own title: change it if you like.
2. Under **Pin it to**, click one of your boards (the one changed last comes first), or **New board…**, type its name and click **Pin it** (or press Enter).

A note says where it went, with **Open**. The board keeps a copy of the card as it is now: its data, its title, and the conversation and reply it came from. Pinning works wherever answer cards show: in a conversation, in an app run's follow-ups, in a scheduled task's **History**, and in the gallery of answer cards. A board holds up to 100 cards.

### Arrange a board

A board opens on a page of its own like anything else kept, its cards drawn just as they were in the reply, in the light or dark theme you use. On a computer they sit in a grid of twelve columns; on a narrower window, in two; on a phone, one under the other.

Above each card are its title and a line such as "Pinned 2 days ago · from Weekly sales report": click the conversation's name to open it at that reply. When the card shows the same title as its own heading, the line above it leaves the title out, so you read it once.

A card that keeps itself up to date says when it was last updated instead ([Keep cards up to date](#keep-cards-up-to-date)).

Point at a card (on a phone, its buttons always show) for:

- **Size**: **S** (a quarter of the width), **M** (a third), **L** (half) or **Wide** (the whole width).
- **Full screen**: the card alone, as wide as fits.
- **More** (…): **Refresh now** and **Keep it up to date…** ([Keep cards up to date](#keep-cards-up-to-date)), **Rename** (or double-click its title), **Move up** and **Move down**, **Save as picture**, **Open the conversation** (or the app's run, or the scheduled task, it came from) and **Remove** (a note has **Undo**).

On a computer, drag a card by the handle at the left of its title to move it. Each change is saved at once, as a new version: **Versions** at the top shows them all and brings an earlier one back ([Go back to an earlier version](#go-back-to-an-earlier-version)).

**Save the board as a picture**, the picture button at the top, saves the whole board as a PNG, as it shows (not while a card holds a map, a figure or a player).

A board with no cards yet says how to fill it.

### Make a board, or ask an agent for one

**New** in a project's **Files**, then **Board** ([or New board from the search box](/?new=board)), makes an empty board to pin cards to; or pin a card to **New board…**. Or ask an agent: "make me a board of my GPU usage, my experiments and the weather", or "pin this to my Shop board".

It makes the cards and puts them on the board, at the sizes that suit them; the cards it adds say they came from its conversation. Agents can also change a board's cards for you: "bring my Shop board up to date", "make the weather card wide".

A board shares, exports and moves like anything else you keep: **Share** gives people a link to look at it (they see its cards as you do, and change nothing: [Share with people](#share-with-people)); **Export** saves its cards' titles and data as text and tables, as a **PDF**, **Markdown (.md)** or a **Web page (.html)**; **More** (⋯) has **Duplicate**, **Move to a project** and **Delete**.

At a shared link, a card that reads its numbers from one of your spreadsheets or data files shows them too: the app reads that source for the person, and nothing else of yours. Cards that keep themselves up to date show their latest data there, with when it was updated; only you can refresh them.

### Keep cards up to date

A card keeps a copy of what it showed when you pinned it. To have it brought up to date for you, an agent can ask its question again, on a schedule or when you say, and draw the card anew with what it finds. (A card that reads its numbers from a spreadsheet or a data file needs none of this: it reads them each time the board opens.)

1. Open the card's **More** (…) and pick **Keep it up to date…**.
2. **The question** is what the agent finds out each time. For a card you pinned, it starts as the request it came from: change it as you like ("How are this week's sales going, by day?").
3. **How often**: **When I ask** (only with **Refresh now**), **Every hour**, **Every day**, **Weekdays** or **Every week**, at a time (and for every week, on a day) in your time zone.
4. **The agent thinks with**: **Quick** (the cheapest, and enough for most cards), **Standard**, **Best** or **Max**.
5. Before you save, the box under them says about what one refresh costs and what that comes to a month, from what this card's refreshes cost before, or else what refreshes on that tier cost. Click **Save**, or **Save and refresh now**.

Each refresh runs an agent in a conversation of its own that stays out of your list, and it sends nothing: whatever it would send, post or pay is held instead, as in a test that sends nothing. Its answer must be a card of the same kind, with data that fits it; then the card's data is replaced, as a new version of the board, and nothing else on the board changes.

On the board, a card that refreshes says so in the line above it: "Updated 07:00 · ≈$0.04 · every day at 07:00" (when it was last updated, about what a refresh costs, how often). While a refresh runs, the line says **Updating…**. **Refresh now** in its **More** (…) runs one at once; **Refresh all**, at the top of the board, refreshes every card that keeps itself up to date.

**Stop refreshing** (in **More**, or in its settings) turns it off; the card keeps what it shows.

When a refresh fails (the agent could not find what the card needs, or answered with another kind of card), the card keeps its last good data, and a line above it says "Could not update:" and why, with **Try again**. After three failed refreshes in a row, the card's schedule pauses and says so, and you get one notice; **Try again** that works turns it on again.

**A copy starts paused**: a board made from cards that refresh (**Duplicate**, or a board an agent makes from another board's cards) keeps their settings, but they do not refresh by themselves: a copy never starts spending on its own.

The board says so at the top: "Refreshes are paused on this copy: turn them on card by card, or all at once." **Turn all on** first lists them with what they come to a month, then turns them on; or open a card's **Keep it up to date…**, where **Save** turns that one on.

**What it costs, and a cap**: each board has a monthly cap for its refreshes, $5 unless you change it. The coin button at the top of the board shows what its refreshes spent this month of it ("$1.20 of $5"): click it to change the cap, or pick **No cap**.

When the cap is reached, refreshes stop until the month ends, the board says so at the top (with **Raise the cap**), and you get one notice. Each refresh's conversation is also capped at what is left.

Refreshes show in [Agents → Schedules](/agents/schedules) with everything else that runs by itself, as the board's ([See the week](/guide/tasks#see-the-week-what-ran-and-what-runs-next)): each run, how it went and what it cost. Its switch there pauses a card's schedule too. On a phone, the same buttons are on the card and at the top of the board.

## Make pictures, drawings, plots and videos with AI

Slides, documents and pages make pictures with AI right where you put one in: a picture, a drawing (SVG), a plot, and in slides a video. Each has a dialog (a sheet from the bottom on a phone) that says what it will cost before anything is spent, and shows what it made before you use it. Where they are:

- **Slides**: **Insert → Picture → Make with AI** or **Drawing (SVG)**, **Insert → Plot**, **Insert → Video → Make with AI**, the **Slide** tab's **Background** (**Make with AI**), and for a picked chart **Make a plot of this** (in the **Format** menu and the side panel).
  - A picked picture's **Change with AI**, **Remove the background** and **Erase part of it** are in the **Format** menu, and under **Change it with AI** in a right-click and in the side panel.
- **Documents**: **Insert → Picture → A picture made with AI**, **A drawing (SVG)** or **A plot**, or "/" (**Picture made with AI**, **Drawing (SVG)**, **Plot**).
  - With the cursor in a table, **Format → Table → Make a plot of this table** (also in the toolbar's **Table** menu) draws the table, and the plot goes after it.
  - A picked picture's wand (**Change it with AI**) has **Change with AI**, **Remove the background** and **Erase part of it**.
- **Pages** (in **Edit**): **Make with AI** or **A drawing (SVG)** where you add a picture, **Make with AI** for the cover and, where you add a video, **Make with AI**, and in a picked picture's **Part** tab the wand (**A picture made with AI**, a new one in its place) and **Change it with AI**.
- **Designs**: **Add → Pictures** (**Make with AI**, **A drawing (SVG)**, a video **Make with AI**), **Add → Background** (**Make with AI**), and a picked picture's **Replace**, **Change with AI**, **Remove the background** and **Erase part of it** ([Designs: posters, flyers and social posts](#designs-posters-flyers-and-social-posts)).

**A picture** (**Make a picture with AI**): describe it (or start from an example), then pick:

- **For**: **Picture**, **Photo**, **Illustration**, **Background**, **Icon**, **Diagram**, **Texture** or **Logo**: each is asked for as that use needs (a background calm and empty at its edges, an icon one simple thing in the middle, a texture that repeats).
- **Look**: **Any look**, **Photograph**, **Watercolour**, **Flat**, **3D render**, **Line drawing**, **Pencil sketch** or **Oil painting**.
- **Shape**: **Square (1:1)**, **Landscape**, **Wide**, **Portrait** or **Tall**, or the shape of where it goes.
- **Quality**: **Auto** (Quick or Best, by what you ask), **Quick** (cheaper, faster: icons, backgrounds, textures) or **Best** (scenes, photos, words in a picture, diagrams), the two models of [Settings → Images, video and audio](/settings?s=images&find=For%20most%20pictures%20%28Best%29).
- **How many** (1 to 4), **See-through background** for an icon or a logo, in slides **In these colours** (the deck's theme colours), and in a document **Following the picture picked**, to make one after it.

The line under them says the model and what it will cost ("About $0.04 with …"), and so does the button. Then the pictures show (click one to pick it), with "Made with" the model and what it cost: **Change the words**, **Make again**, or **Use this one**.

**A change to a picture** (**Change a picture**) has three tabs:

- **Change with AI**: say what to change ("make the sky a sunset", "take the cup away"), everywhere, or with **Only where I paint** only where you paint. The Best model does it, its price on the button.
- **Remove the background**: on this computer for nothing once the [picture tools](#the-picture-tools-on-this-computer) are set up (**Remove the background (free)**; the first time, it downloads its model). Without them, the card that sets them up, or **Use OpenRouter instead**, with its price.
- **Erase part of it**: paint over what to take away (**Brush**, **Undo the last stroke**, **Clear the paint**), then **Erase it (free)** on this computer, or through OpenRouter as above.

Then a slider shows it **Before** and **After** (drag it, or press ← and →), with how it was made. **Keep** puts it in; **Try again**; **Change with AI** goes on from it; and after a result made on this computer, **Do it with AI instead** has the image model do it again (priced).

**A drawing** (**A drawing (SVG)**): shapes rather than pixels, sharp at any size and light.

Describe it, then **What it is** (**Icon**, **Illustration**, **Diagram**, **Pattern**, **Logo** or **Shape**), its **Shape**, its **Colours** (in slides the deck's own; click one to change it, + adds one, up to 6) and **Quick** or **Best**: Quick has the [helper model](/settings?s=models&find=Helper%20model) write it (on Automatic, Claude when you are signed in to Claude Code), with no picture model to pay, in up to a minute;

- Best has a vector model (Recraft's) draw it through OpenRouter, priced. **Draw it**, then **Draw again** or **Use it**.

**A plot** (**A plot**): a chart drawn by code, for what a slide's chart cannot draw (a scatter, a histogram, error bars, a function). Say what to plot ("monthly sales as bars, 2025 against 2026"). Its data comes from where it goes (a document's table, a slide's chart: **Show the data** shows it), from **A file** (CSV, TSV, JSON or text, up to 200 KB) or pasted.

In slides, **Also a version that moves, for the slideshow** adds a plot that answers the pointer, as custom code with the picture as its poster ([Interactive parts](#interactive-parts)). The helper model writes its Python, and it runs on this computer: no price and no key, but it needs Python with matplotlib, which the picture tools bring.

**Make the plot**; then say a change (**Change it**), or open **The code (Python)**, change the code and **Run again** (Ctrl+Enter); **Use it**.

**A video** (**A video**, in slides): say what happens in it and how the camera moves, its **Length**, **Shape**, **With sound** (where the model makes sound) and **Start from the picture picked** (where the model can). The line says what it may cost ("About $0.40 to $0.80 for 5 seconds with …. Videos cost far more than pictures."), the button too.

It takes a few minutes: **Close: it goes on** lets you get on with the deck, and a note, "The video is ready", with **Insert**, puts it in when it is done. Then **Make another** or **Use it**. The video model is the one in [Settings → Images, video and audio](/settings?s=images&find=Video%20model).

**Without an OpenRouter key**, a dialog asks for it in place: "This uses a model through OpenRouter, which needs your OpenRouter key", with a field, **Save the key** (it goes to [Settings → Models](/settings?s=models&find=OpenRouter)) and **Skip** (nothing is made or spent), and where one fits, a way without a key: **Draw it instead (SVG)** for a picture, **Draw it Quick** for a drawing.

Plots need no key, and neither do removing a background and erasing once the picture tools are set up.

Slides and documents keep the pictures as they are made (up to 12 MB each); a page keeps them inside itself, made smaller (at most 1,600 pixels on their longest side and about 450 KB). Videos go into slides, pages and designs, kept by the app. To crop a picture, change its colours or put words over it yourself, see [Edit pictures and videos](#edit-pictures-and-videos).

## The picture tools on this computer

Taking a picture's background out, erasing part of one and making one larger can run on the computer the app runs on instead of through an image model: free, private (your pictures stay on this computer) and exact (a cutout keeps the subject's own pixels).

Set them up once with **Set up** in **[Settings → Capabilities → Images, video and audio → Picture tools on this computer](/settings?s=images&find=Picture%20tools%20on%20this%20computer)**, or from the card a tool shows where they would help (**Set up (about 145 MB, once)**, or about 2.1 GB on a computer with an NVIDIA graphics card).

- **What they download**: a private Python of their own, in the app's data folder, with ONNX Runtime, NumPy, Pillow, Matplotlib, pandas and ffmpeg (about 145 MB, once), then each tool's model the first time that tool is used: the background remover (BiRefNet-lite, 192 MB), the eraser (LaMa, 208 MB) and the upscaler (Real-ESRGAN, 5 MB).
  - With all three, they take about 1.3 GB of disk.
  - On a computer with an NVIDIA graphics card, ONNX Runtime comes in its build for that card, with NVIDIA's CUDA and cuDNN libraries (about 2.1 GB, once, and about 4 GB of disk in all); where that build will not install, the usual one does.
  - While they set up or download, the line under them says what they are doing ("Downloading the background remover (192 MB, once): 40%"); then it says they are ready, which models are downloaded, which are in memory, and where they run.
- **Where they run**: on the graphics card when this computer has one they can use: an NVIDIA card (through CUDA), or a Mac's with Apple silicon (through Core ML); otherwise on the processor, a few seconds to half a minute a picture.
  - The line under them says which (**Where they run: the NVIDIA GPU (CUDA).**). A model the graphics card fails (an error, or no room left on it) is run again on the processor at once and stays there until the app starts again or you set them up again;
  - the line says so (**The background remover runs on the CPU for now: the GPU failed it.**), with the reason under it.
- **Memory**: each model loads only when its tool is used and leaves memory after about three idle minutes, and the program that runs them stops a little after.
  - While it works on a picture, the background remover needs up to about 2 GB of memory, the eraser about 1 GB, and the upscaler a few hundred MB (it works on the picture a square at a time) and about 10 MB for each million pixels of what it makes;
  - when that much is not free, the tool says how much it needs and offers OpenRouter instead. They ask for that much wherever they run, since a model the graphics card fails goes on at once on the processor (and a Mac's graphics share its memory).
  - On the processor, making a large picture larger takes up to a minute or two.
- **When they fall short**: a cutout that looks poor is done again by an image model, and an area to erase that is large (more than about an eighth of the picture, or reaching across more than two fifths of it) or among detailed things, such as words, goes to an image model, which draws the picture again around it.
  - A result says which way made it, and under one made on this computer, **Do it with AI instead** asks the image model (its price shown first).
- **Making a picture larger**: twice or four times as large each side, its detail drawn in sharply rather than blurred (the picture editor's **AI → Make it larger**, and agents' upscale_image), up to 8,192 pixels a side and 40 million in all. It needs the picture tools: there is no way through OpenRouter.
- **Reading text in pictures**: the Browser's [image tools](/guide/web#image-tools) read the words in a picture with these tools too.
  - The first time, they add OpenCV and pyclipper to the same Python (about 64 MB) and download PaddlePaddle's PP-OCR text reader (about 31 MB; other alphabets 8 to 14 MB each).
  - Reading a picture needs a few hundred MB of memory, up to about 1 GB for a very large one, and runs on the processor.
- **Plots and videos**: plots run in the same Python ([Make pictures, drawings, plots and videos with AI](#make-pictures-drawings-plots-and-videos-with-ai)), and the video editor uses their ffmpeg on a computer without one of its own ([Edit pictures and videos](#edit-pictures-and-videos)).
- **Remove**, once they are set up, takes their Python and models off this computer, after asking ("Remove the picture tools?"); backgrounds and erasing then go through OpenRouter, priced, and pictures are no longer made larger here. You can set them up again.

They need Python 3.10 or later on this computer, or uv; without either, the section says why they cannot be set up. Agents use them too ([Cut out, erase and edit](/guide/documents-voice#cut-out-erase-and-edit)); an agent you ask to set them up asks you first, every time.

## Edit pictures and videos

Pictures, videos and sounds open in editors of their own, inside the app: work on a picture in layers as in Photoshop (select, paint and retouch, adjust, crop and size it, put words and shapes on it), or take its background out, erase things, change it or make it larger with AI.

Edit a video as in DaVinci Resolve or Premiere (clips and pictures on a timeline with transitions, overlays and green screens, words and captions, colour, sound, and export on the graphics card); cut, clean up, mix and record sound. They open from:

- **A picture shown large** (in a conversation, a reply or an app's result): **Edit** at its top. What you save is kept as a new picture.
- **A kept picture, video or sound**: **Edit** at the top of its page, a picture's, a video's or a sound's page, and **Edit its sound** in a video's **More** (⋯).
  - **Save** puts the edited one in its place (its title, description, project, folder and comments stay; the one before is kept, see [Go back to an earlier version](#go-back-to-an-earlier-version)); **Save a copy** keeps a new one beside it, "… (edited)".
- **Files**: **Edit** at the top of an open picture, video or sound, or **Edit the picture**, **Edit the video**, **Edit the sound** (or a video's **Edit its sound**) in a file's **More** (⋯).
  - **Save** writes over the file, its old version going to the Trash; **Save a copy** puts "name (edited)" beside it.
  - A picture that is not PNG, JPEG or WebP, or one saved as another kind of file, is saved as a copy; so is a sound that is not MP3, WAV, M4A, OGG or FLAC, and a video's sound.
- **Slides**: **Edit picture**, and **Edit video** for a video from your device, in the **Format** menu, a right-click and the side panel. **A document**: **Edit picture** on a picked picture's bar.
  - **A page** (in **Edit**): **Edit picture** on a picked picture's bar and in its **Part** tab, and **Edit video** for a video from your device, from your saved videos or made with AI.
  - **A design**: **Edit picture** and **Edit video** on the bar over what is picked and in the inspector. There, **Save** puts it back in place, as one step Undo takes back, and **Save a copy** keeps it as a new picture.
- **A video an agent made or edited**: **Edit** over it. What you save is kept.
- **A sound an agent made or edited**: **Edit** beside its name, in its player. What you save is kept.

In the picture editor, the arrow beside **Save**, **How it is saved**, says where each goes; in the video editor, the **Export** workspace does.

### Editors in tabs

An editor opens in a tab of its own: a strip at the top shows the page you came from first (the deck, the document, the session, a project's Files…), then a tab for each editor, "Picture · its name", "Video · its name" or "Sound · its name".

Click one to go to it: the page keeps its place and its changes, and **Edit** on the same picture again goes back to its tab. A dot in place of a tab's × means it has changes not saved; closing it then asks "Close “…” without saving?" (**Close without saving** or **Cancel**), and leaving the app warns you too.

On a phone an editor fills the screen, with a back arrow to the page and, with two editors or more, **Open editors** to go between them.

### The picture editor

It is laid out as Photoshop is. At the top, the menus (**File**, **Edit**, **Image**, **Layer**, **Select**, **Filter**, **View** and **AI**, each action with its keys beside it; **Search the menus**, Alt+/, finds any of them), then **Undo**, **Redo**, **Hold to compare with the original**, **Save a copy** and **Save**. Under them, the options of the tool in use; down the left, the tools, with the colours at their foot.

![The picture editor: menus and options on top, tools on the left, the picture in the middle, and adjustments and layers on the right](images/library-image-editor.webp)

On the right, the panels (**Histogram** and **Colour**; **Adjustments**, **Properties** and **AI**; **Layers** and **History**: fold a group with its arrow, drag the line between two groups or the panels' edge to make them larger); at the foot, the zoom, the picture's size, where the pointer is and the colour under it, and how it will be saved.

Click the zoom at the foot for **Fit on screen**, 25%, 50%, 100%, 200%, 400% or a size you type. Ctrl with the wheel (or a pinch) zooms, the wheel moves the picture, and so does a drag with Space held; Ctrl+0 fits it on the screen and Ctrl+1 shows its actual size.

On a phone the editor fills the screen: the menus under one button, the tools along the bottom beside the colours and **Panels**, which opens the panels in a sheet.

**The tools**, each with its key (a small mark at a tool's corner means more are behind it: right-click it, or press and hold):

- **Move** (V): drag the picked layer; a click on words or a shape picks it, and with **Auto-select** any layer under the pointer; the arrow keys move it a pixel (with Shift, ten).
  - While you drag, it **snaps** to the canvas's edges and middle, the guides and the other layers, shown by thin pink lines and the gaps in small pink pills.
    - Shift keeps the move straight; Ctrl, or ⌥ on a Mac, drags a copy of the layer; Alt, or ⌘ on a Mac, moves without snapping.
    - **View → Snap** turns snapping off, and is remembered on this device.
  - **Layer → Align to the canvas**, the buttons beside **Align** in the options and the layer's right-click menu put it at the **Left**, **Centre**, **Right**, **Top**, **Middle** or **Bottom** of the canvas.
  - **Free transform** (Ctrl+T, or **Edit → Free transform**) puts handles round it: drag inside to move it, a corner to size it (keeping its shape; with Shift, freely), a side to stretch it, outside a corner to turn it (with Shift, by 15°); Enter applies it, Esc cancels.
  - In a browser, Ctrl+T may open a new tab instead: use the menu there.
- **Rectangle select** and **Ellipse select** (M), **Lasso** and **Polygon lasso** (L: click each corner, then the first one again, or double-click, or press Enter), and **Magic wand** (W):
  - A click with the wand selects a colour and what is near it, by its **Tolerance**, only what is **Touching** it or anywhere, on the picked layer or on **All layers**. **Select the subject** is beside it.
  - Shift adds to the selection, Alt takes away, both keep only where they cross (or pick **New**, **Add**, **Take away** or **Cross**); **Feather** softens a new selection's edge. What is selected shows by its marching ants.
  - Drag inside a selection to move it (Shift keeps it straight; it snaps as a layer does); **Select → Transform selection** puts a free transform's handles round its outline to size, move and turn it.
- **Crop** (C): drag the box, its sides or its corners, pick its **Shape** (**Any shape**, **Original**, **Square (1:1)**, 4:3, 3:2, 16:9, 9:16 or 4:5), **Straighten** the picture (up to 45° either way), or turn and mirror it; then **Apply the crop** (Enter) or **Cancel** (Esc).
- **Eyedropper** (I): a click takes the colour under it as the foreground colour (Alt+click: the background colour).
- **Spot healing brush** (J): paint over a speck, a blemish or a small thing to take away, and it is filled from around it; a larger area goes to the eraser on this computer when the [picture tools](#the-picture-tools-on-this-computer) are set up.
- **Brush** (B), **Clone stamp** (S: Alt+click where to copy from, then paint where it goes) and **Eraser** (E), with their **Size** ([ and ] make it smaller and larger), **Hardness** ({ and } make it softer and harder), **Opacity** (the number keys set it: 1 is 10%, 0 is 100%) and **Flow**.
  - Shift+click draws a straight line from where the last stroke ended; Alt+click with the brush takes the colour under it; and a pen pressed lightly paints smaller and fainter (**Pen pressure**, on by default).
- **Gradient** and **Paint bucket** (G): drag a **Linear** or **Radial** gradient, from the foreground colour to the background colour or **To see-through**; a click of the bucket fills an area of one colour with the foreground colour (by its **Tolerance**).
- **Dodge** and **Burn** (O): paint over a part to lighten or darken it, by their **Exposure**.
- **Text** (T): click and type, in a **Font**, a **Size**, **Bold**, **Italic**, lines against the left, the middle or the right, a colour and with what is **Behind** the words (**Nothing**, **Dark** or **Light**); a double click on words writes them again.
  - The **Font** list is by kind (**Sans serif**, **Serif**, **Display**, **Script**, **Monospace**), each font written in itself: those the app comes with and Google's, loaded as you look at them, and under **This computer** your own fonts where the browser allows it (it asks first).
  - **Properties** has them all for the words picked, and also **Line height**, an **Outline** and a **Shadow** (their colour, width or softness, and how far it falls). An agent can ask for the same when it edits a picture.
- **Shapes** (U): **Rectangle**, **Oval**, **Straight line**, **Arrow**, **Freehand line**, **Highlighter** and **Emoji**, in the foreground colour, with their **Thickness** (a rectangle or oval **Filled** with the background colour); and **Blur an area** and **Pixelate an area**, to hide a face, a number plate or a name.
- **Hand** (H) and **Zoom** (Z: a click zooms in, Alt+click out).

The foreground and background colours are at the rail's foot: click either to pick a colour (a square of shades, a strip of hues, its code, and the screen's eyedropper where the browser has one); X swaps them, D makes them black and white again.

**Layers** (the **Layers** panel): the picture opens as the **Background** layer. Over it go pixel layers (**Layer → New layer**, Ctrl+Shift+N; a picture from **File → Open a picture as a layer…**, from your kept pictures, from the clipboard, or dropped on the editor; paint), words and shapes (each a layer of its own, which you can move and change in **Properties** until you save) and adjustment layers.

Each layer has its eye (show or hide it), its picture and its name (double-click it to rename it), a lock, a **Blend mode** (**Normal**, **Darken**, **Multiply**, **Colour burn**, **Lighten**, **Screen**, **Colour dodge**, **Overlay**, **Soft light**, **Hard light**, **Difference**, **Exclusion**, **Hue**, **Saturation**, **Colour** or **Luminosity**) and an **Opacity**; drag it up or down to change the order.

**Duplicate layer** (Ctrl+J; with a selection, **Layer via copy**), **Layer via cut** (Ctrl+Shift+J), **Merge down** (Ctrl+E), **Merge visible** (Ctrl+Shift+E), **Flatten**, **Delete layer** and **Arrange** (Ctrl+] and Ctrl+[ move a layer up and down) are in the **Layer** menu, and the most used at the panel's foot.

Right-click a layer (or hold a finger on it, or press **More for this layer** at the panel's foot) for its menu: **Duplicate layer**, **Merge down**, **Rename…**, **Lock the layer**, **Hide the layer**, a **Blend mode** list, **Select the layer’s pixels**, **Align to the canvas** and **Delete layer**. A hidden layer is not merged in: show both layers first.

**Right-click the picture** for a menu of what you can do there: **Cut** and **Copy**, **Paste** (at the pointer) and **Paste in place**, **Select all**, **Deselect**, **Invert selection**, **Free transform**, **Crop to the selection** (when something is selected), **Fit on screen**, and for the picked layer **Duplicate layer**, **Merge down** and a **This layer** list.

A right-click that does not move opens it; a right-drag, a drag with Space held or with the middle button still moves the picture around. On a touch screen, hold a finger still on the picture (with the Move, Hand or a selection tool); from the keyboard, the menu key or Shift+F10.

**Selections** limit what you do: painting, the eraser, the bucket and the gradient stay inside them;

- **Edit → Clear** (Delete) makes what is selected see-through, **Fill** fills it and **Stroke the selection…** draws round it.
- **Cut**, **Copy** and **Copy what shows** (Ctrl+X, Ctrl+C, Ctrl+Shift+C) and **Paste** (Ctrl+V: a new layer, where it was copied from, also when Copy put it on the clipboard; a picture copied elsewhere comes in the middle) and **Paste in place** (Ctrl+Shift+V).
- **Image → Crop to the selection**.
- An adjustment made with a selection changes only that part.
- The AI tools' **Erase** and **Change with AI** take the selection instead of paint. The **Select** menu has **All** (Ctrl+A), **Deselect** (Ctrl+D), **Reselect**, **Invert** (Ctrl+Shift+I), **Subject** (what the picture is of, found by AI), **The layer’s pixels**, **Feather…**, **Grow…** and **Shrink…**.

**Adjustments** (the **Adjustments** panel, and **Image → Adjustments**): moving anything there makes an adjustment layer over the picked layer, which changes everything under it (with **Only the layer under it**, that layer alone), inside the selection there was when it was made; hide it, lower its **Opacity** or change it whenever you like.

Its parts:

- **Light and shadow** (**Exposure**, **Brightness**, **Contrast**, **Highlights**, **Shadows**), **Colour** (**Saturation**, **Vibrance**, **Warmth**, **Tint**)
- **Curves** (for RGB or each channel, over the picture's histogram: drag a point; a click on the line adds one, a double click takes it away)
- **Levels** (the black, grey and white under the histogram, the output's **Darkest** and **Lightest**, and **Auto**)
- **Hue, saturation and lightness** (of **All** or of one colour: reds, oranges, yellows, greens, aquas, blues, purples or magentas)
- **Colour balance** (**Shadows**, **Midtones** and **Highlights**, each **Cyan – Red**, **Magenta – Green** and **Yellow – Blue**, with **Keep the lightness**)
- **Detail** (**Clarity**, **Dehaze**, **Sharpness**, **Noise reduction**, **Blur**), **Effects** (**Vignette**, **Grain**, **Invert**, **Posterize**, **Threshold**) and **Looks** (each filter shown on your picture, and its **Strength**).

**Auto enhance** (Ctrl+Shift+B) does it in one click, and **Put them all back** undoes them. The **Filter** menu opens the same parts, and **Image → Adjustments** has **Black and white** and **Invert**, and **Posterize…** and **Threshold…**, which open **Effects** at that setting.

The **Histogram** panel shows the picture's colours as they change; **Properties** shows what the picked layer is (its place and size; a mark's colour, line, words or emoji; how hidden an area is; an adjustment's mask); **History** lists every step by name, and a click goes back to it.

**A new picture**: **File → New…** in the picture editor (Ctrl+Alt+N), or **New → Picture** in a project's **Files** ([or New picture from the search box](/?new=picture)), makes a blank picture in a tab of its own.

Pick **Square post** (1080 × 1080), **Instagram story** (1080 × 1920), **HD** (1920 × 1080), **A4 at 300 dpi** (2480 × 3508) or **Custom size** with any width and height, and a background (**White**, **See-through** or a **Colour**); **Save** keeps it, in the project you made it in.

**The picture**: **Image → Image size…** makes it larger or smaller (in pixels or per cent, keeping its shape or not); **Canvas size…** adds room round it, or takes it away, on the sides you pick (see-through, or a colour); **Turn left**, **Turn right**, **Mirror** and **Upside down** turn every layer.

In **View**: **Rulers** (Ctrl+R: drag a guide out of them, and back onto them to take it away), **Grid**, **Guides** and **Snap** (a guide you drag out lines up with the canvas's edges and middle and the layers' edges too; Alt held, it does not).

**AI** (the **AI** panel, and the **AI** menu): **Remove the background** and **Erase** work on the picked pixel layer;

- **Change with AI** changes what shows as you say, everywhere, inside the selection or where you paint, and puts what it made on a new layer.
- **Expand the picture** (to 16:9, 4:3, **Square (1:1)**, 4:5, 9:16 or **All round**) makes the canvas larger and draws the new part under your layers.
- **Make it larger** makes the whole picture twice or four times as large, its detail drawn in sharply.
- **Select the subject** selects what the picture is of.

Removing the background, erasing, making larger and selecting the subject are free on this computer once the [picture tools](#the-picture-tools-on-this-computer) are set up (**Remove the background (free)**, **Erase it (free)**, **Make it 2× larger (free)**, **Select the subject (free)**); without them, a card offers to set them up, or **Use OpenRouter instead**, priced (making larger has no other way).

Changing and expanding go to the Best image model through OpenRouter, the price on the button. Each result says how it was made ("Done on this computer, for nothing", or "Made with" the model and what it cost), and Undo takes it back; after a free one, **Do it with AI instead** has the image model do it.

Without an OpenRouter key, it asks for one in place, as the dialogs do ([Make pictures, drawings, plots and videos with AI](#make-pictures-drawings-plots-and-videos-with-ai)).

**How it is saved** (the arrow beside **Save**, or the end of the status bar): **Size, in pixels** (**Full size**, 75%, 50%, 25% or any size, up to 8,192 a side), **Kind of file** (**PNG** keeps every pixel and see-through parts; **JPEG** suits photos and makes small files, its see-through parts white; **WebP** makes small files and keeps see-through parts) and **Quality** for JPEG and WebP.

The layers are put together into one picture as it is saved; the editor keeps them until you close it. **File → Export as** downloads it to this device as a PNG, JPEG or WebP file instead. Ctrl+S saves; Ctrl+Z and Ctrl+Shift+Z undo and redo (up to 60 steps, fewer with a very large picture); **Edit → Keyboard shortcuts** (Ctrl+/) lists every key.

A picture larger than 8,192 pixels a side or 40 million in all (16 million on a touch screen) is edited smaller, and the editor says so.

### The video editor

The video editor is laid out as DaVinci Resolve's or Premiere's: a menu bar (**File**, **Edit**, **Clip**, **Timeline**, **View**, **Help**, each command with its keys, and **Search the menus**), the workspaces **Edit**, **Colour**, **Audio** and **Export** (Alt+1 to Alt+4), then **Undo**, **Redo**, **Save a copy** and **Save**; a status line along the bottom says the video's size, frames a second, length and clips.

![The video editor: the media on the left, the player in the middle, the inspector on the right and the timeline with its tracks below](images/library-video-editor.webp)

Drag the lines between the panels to size them: the editor keeps their sizes for next time. Everything shows as it will be made: the colour exactly, the rest as near as a browser can.

**Edit** has four panels:

- **Media** (top left): the videos, pictures and sounds of this edit, each with its length. **Add** brings more **From this device…**, **From what you kept…** or **From Files…**; **Record** records a voice-over with the microphone (it goes on the A3 track at the playhead).
  - Drag one onto a track of the timeline, or double-click it to put it at the end of the clips (a sound: under the video as music).
  - Files from your desktop can be dropped on the panel (they are added to it) or on a track of the timeline (they are added and put where you dropped them, a video or picture on V1 between the clips, on V2 or V3 as an overlay, a sound on A2 or A3);
  - a captions file (.srt or .vtt) dropped there becomes captions.
- **The viewer**: the video at the playhead.
  - Under it: play and pause (Space), a frame back or on (← and →, with Shift a second), the start and the end (Home, End), the timecode, **Mark In** and **Mark Out** (I and O), **Safe areas**, **Grid of thirds**, and **Fit** or **100%**.
  - J, K and L play backwards, stop and play forwards, faster each press. Picked words or an overlay can be dragged on it, and sized by the round handle at their corner (about their middle).
  - While you drag, pink lines show where an edge or the middle lines up with the frame's, the safe area's or another part's (the part snaps there), the distance to the parts beside it, and a pill says the size while you size;
  - hold **Shift** to keep a move straight, **Alt** (⌘ on a Mac) to snap to nothing, and **Ctrl** (⌥ on a Mac) to drag a copy.
- **Inspector** (right): what can be set of what you picked, in sections that fold (described below); with nothing picked, the whole video: its **Shape** (**First clip’s**, 16:9, 9:16, 1:1 or 4:5), its fades from and to black, **Add words at the playhead** and **Make captions from what is said**.
- **The timeline**, across the bottom: a ruler of timecode (In and Out shaded, markers flagged; drag along it to move the playhead), then the tracks: **T1** words and captions, **V3** and **V2** overlays (V3 shows over V2), **V1** the clips one after another, **A1** their own sound with its shape, **A2** music and **A3** voice-over.
  - Each track's header shows or hides it (or mutes it, **M**, and plays it alone, **S**, for sound), locks it (nothing on a locked track is moved, cut, deleted, pasted onto or dropped on) and makes it taller.
  - The main track (V1) has no gaps: deleting or trimming a clip moves the ones after it up.

The tools, over the timeline: **Select** (A, or V) picks, moves (a clip to another place on V1, anything else in time; a part moved lines up by its start or by its end, whichever is nearer something) and trims by the ends;

- **Blade** (B) cuts what you click where you click.
- **Trim** (T) rolls the cut between two clips (one gets longer as the other gets shorter).
- **Hand** (H) moves the view. **Snapping** (N) pulls to the playhead, the ends of things, markers, In and Out. Zoom with the slider, + and −, Ctrl and the wheel, or **Zoom to fit** (Shift+Z).

S splits what is picked at the playhead (when nothing is picked, the clip under it); **Q** and **W** (**Trim start to playhead**, **Trim end to playhead**) cut away what is before or after the playhead from what is picked, and on V1 the clips after it close up; **↑** and **↓** take the playhead to the previous or next cut (the start, each cut between clips, the end).

Delete takes it out, and Shift+Delete takes it out and moves what follows up (**Ripple delete**). M adds a marker (click one to go there; right-click it for **Go to the marker**, **Mark In here**, **Mark Out here** and **Delete the marker**).

**Pick more than one** thing with Shift or Ctrl (⌘ on a Mac) and a click (on a sound, Ctrl and a click: Shift and a drag picks a part of it), or drag a box across empty space of the timeline to pick what it crosses (with Shift or Ctrl, to add to what is picked);

- **Select all** (Ctrl+A) picks every clip, overlay, word and sound, and Esc picks nothing. Then drag one of them and they move together (clips as a block on V1, overlays, words and sounds together in time, lined up as one), S cuts those the playhead is on, Delete takes them all out, Shift+Delete ripples, and each is one step of **Undo**.

**Cut**, **Copy**, **Paste** and **Duplicate** (**Edit** menu, or a right-click; Ctrl+X, Ctrl+C, Ctrl+V and Ctrl+D) work on what is picked. **Paste** puts clips at the cut nearest the playhead, and overlays, words and sounds from the playhead, on the track of the overlay or sound that is picked or else the track they came from; **Duplicate** puts the copy right after what is picked.

**Paste attributes** (Ctrl+Alt+V) puts a copied clip's look (fitted or filling, turned, mirrored, steadied), speed, colour, volume, channels and sound fixes, and fades on the clips picked; the same for an overlay's place, size, see-through and fades, words' size and look, and a sound's level and fades. Its own part, place in time and words stay.

A right-click on a clip has the clipboard commands, **Split at the playhead**, **Trim start to playhead**, **Trim end to playhead**, **Delete**, **Ripple delete**, its speed, **Play it backwards**, **Hold this frame**, **Steady it (stabilize)**, **Unlink the sound**, **Edit the sound…**, **Fill the frame with it** and **Colour…**; the menu key or Shift+F10 opens it for what is picked. **Help → Keyboard shortcuts** (Ctrl+/ or ?) lists every key.

### Clips, transitions, overlays and words

When you export cuts and transitions together, every transition uses the export frame rate, including after earlier cuts or transitions. This prevents later transitions from stopping the export.

A clip picked shows in the inspector:

- its part (**In** and **Out**, in its own video; or drag its ends), its **Speed** (0.25× to 4×), whether **Its sound keeps its pitch**, **Play it backwards** (kept whole in memory: at most about 13 seconds at 1080p), **Steady it (stabilize)** and **Hold this frame for 2 seconds** (the clip is split at the playhead with the frame held between).
  - a picture has its **Length** and a **Zoom and pan** (**Still**, **Zoom in**, **Zoom out**, **Pan left**, **Pan right**, **Pan up**, **Pan down**, and **How far**);
- **Frame**: **Fitted** (all of it shows, with bars where its shape differs from the video's) or **Filling** (its edges cut off), **Crop** to a shape (**Any**, 16:9, 9:16, 1:1, 4:5), **Crop on the viewer** to drag the box, turned and mirrored, **Whole frame**.
- **Colour**: **Exposure**, **Contrast**, **Saturation** and **Temperature**, and the **Colour page** for the rest.
- **Sound**:
  - **Without its sound**, its **Channels** (**Stereo**, **Left only**, **Right only**, **Left on both sides**, **Right on both sides**, **Mix to mono**, **Swap left and right**: a lapel microphone recorded on one channel is heard on both sides with **Left on both sides**), its **Volume** in dB (up to +12)
  - **Fade in** and **Fade out**, its volume line (**Flatten it**), the parts silenced (**Hear it again**), **Clean up the voice**, **Even out the loudness** and **Normalize** (its loudest moment brought to -1 dB)
  - **Its sound** (its own, or one of the edit's sounds in its place, with the same timing)
  - **Edit the sound…** (it opens in the [sound editor](#the-sound-editor), for effects, a spectral view and cuts by the words; its length kept, and what you save there plays in its place) and **Unlink the sound** (onto A3, to move, trim and cut on its own, for a J or an L cut; **Link it to its clip again** puts it back)
- **Into the next clip**: a cut, or a transition (**Cross dissolve**, **Fade through black**, **Fade through white**, wipes and slides left, right, up and down, **Circle open**, **Circle close**, **Zoom in**) and its **Length**.
  - A transition overlaps the clips it joins (the video gets shorter by its length), at most half as long as the shorter one. A + at a cut on V1 (or Ctrl+T, at the cut nearest the playhead) adds a cross dissolve; click a transition to change it.

Every sound shows its shape on the timeline: a clip's own on A1, music on A2, a voice-over or an unlinked sound on A3. Drag its ends to trim it, cut it with **Blade** (a clip's sound with its clip: unlink it to cut it alone), and **Delete** or **Ripple delete** it (on A1, Delete takes the clip's sound out and keeps its picture).

The small handles at its top corners drag its fades in and out, drawn as ramps over its shape; two sounds overlapping on a track cross-fade over the overlap. The line across it is its volume: click it to add a point, drag a part of it up or down (or a point anywhere), double-click a point to take it away.

Shift and a drag on a sound picks a part of it, which Delete silences, its picture kept; **Silence from In to Out** in its right-click menu does the same between In and Out (in the **Timeline** menu, for all the clips' sound). A badge shows its channels ("L", "R", "LL"…).

Its right-click menu also has the channels, **Clean up the voice**, **Even out the loudness**, **Normalize**, **Flatten the volume line**, **Unlink the sound** or **Link it to its clip again**, and **Edit the sound…**. You hear the channels, fades, volume line and silenced parts as you play; the clean-up and the evening out, in the saved video.

An overlay (a picture or a video on V2 or V3: a logo, a watermark, a video in a corner) has **X**, **Y** and **Width**, **Opacity**, when it **Starts** and its **Length**, its track, places (**Top left**, **Top right**, **Middle**, **Bottom left**, **Bottom right**, **Full frame**), **Green screen** (**Take a colour out**: the colour, **How near a colour goes** and **Soft edges**) and **Fades**.

Words have what they say, their **Look** (size, colour, **Nothing behind**, **Dark box** or **Light box**, **An edge around the letters**, **Bold**) and **Where and when**.

**Make captions from what is said** (in the inspector with nothing picked, or the **Clip** menu) listens to the clips' sound and the voice-over with the speech recognition of [Settings → Voice](/settings?s=voice) on this computer (whisper.cpp), and puts each line on T1 as a caption you can change, move and time.

A caption picked has **Captions**: a style for all of them (**Classic**, **Bold yellow**, **White outline**, **Big, in the middle**, **Dark on light**), **Save as .srt**, **Save as .vtt**, **Import from a file…** and **Delete them**.

**Import captions (.srt, .vtt)…** (the **File** menu, the inspector with nothing picked, or a captions file dropped on the media panel or the timeline) puts the cues of a subtitle file on T1 as captions, in the style of those already there. Making captions again, or importing, replaces the captions on T1, including any you changed, so the editor asks first (**Undo** brings them back).

### Colour, sound and export

**Colour** is as Resolve's Color page, simpler. Pick the clip in the strip at the top (or on the timeline). **Before and after** splits the viewer with a line to drag; **Use on every clip** copies the clip's colour to all; **Reset the colour** takes it off. Under the viewer:

- **Wheels**: **Lift (shadows)**, **Gamma (midtones)**, **Gain (highlights)** and **Offset (everything)**: drag the point towards a colour (with Shift, finer; double-click to centre it), and set its **Level**.
- **Primaries**: **Exposure**, **Temperature**, **Tint**, **Contrast**, **Brightness**, **Highlights**, **Shadows**, **Saturation** and **Vibrance**.
- **Curves**: **All**, **Red**, **Green** and **Blue**: click to add a point, drag it, double-click to take it away.
- **Looks**, each shown on the clip's own frame (**Cinematic (teal and orange)**, **Warm**, **Cool**, **Black and white**, **Vintage**, **Bleach bypass**, **Faded film**, **Vivid**, **Noir**, **Golden hour**, **Matte**, **Day for night**), with their **Strength**.
- **Effects**: **Vignette**, **Sharpen**, **Denoise** and **Film grain**.

**Scopes** at the right read the viewer's picture: **Waveform** (brightness across the picture), **Vectorscope** (its colours, with the line skin tones fall on) and **Histogram**.

**Audio** has a mixer: for **A1** (the clips' sound), **A2** (music) and **A3** (voice-over), a level meter while it plays, a fader, its pan, **M** (mute) and **S** (solo), and the meter of the whole (**Mix**).

**Quick fixes** for the whole video: **Clean up the voices** (noise and rumble taken out of the clips' sound and the voice-over), **Even out the loudness** (**Web**, for YouTube and phones, or **Broadcast**), **Lower the music under speech** and **Fade the music in and out**. The fixes are heard in the saved video. **Edit the sound…** opens the picked clip's or sound's sound in the sound editor.

**Export** has:

- Ready-made settings: **YouTube 1080p**, **YouTube 4K**, **Reels, TikTok and Shorts**, **Square post** and **Portrait post (4:5)**. Each sets the shape and the size.
- The **Kind of file** (MP4, MOV, WebM or GIF) and the **Codec** (H.264 plays everywhere; H.265 and AV1, where this computer's ffmpeg has them, make smaller files that not every player plays).
- **Made on**: **The graphics card when it can**, saying which was found, or **The processor**.
- The **Size** (larger than the clips if you pick so), **Frames a second**, **Quality** (**Smaller file**, **Standard**, **High**) and **What is made** (**All of it**, or **In to Out**).

**Save** and **Save a copy** go where the editor says under them; while it is made, a bar says how far it has got and the time left, with **Stop** (nothing is saved). Then it says how it was made ("Made on the graphics card (NVIDIA NVENC)" or "on the processor").

On a graphics card that fails, the processor makes it again at once, and the card is not used again until the app starts again. Whether the card is used at all is [Settings → Images, video and audio → Use the graphics card for videos](/settings?s=images&find=Use%20the%20graphics%20card%20for%20videos).

**File** also has **Take this frame as a picture**, **Save as a GIF** (up to 60 seconds, without sound), **Use this frame as its still** (a slide's video), **Import captions (.srt, .vtt)…**, **Save the captions as .srt** and **Save the captions as .vtt**; **Edit** has **Back to the original**. A frame or a GIF goes beside the file, or is kept. An edited video can be up to an hour long.

On a phone the editor shows the viewer and the main track, and **Add**, **Edit**, **Colour**, **Audio** and **Export** open each as a sheet from the bottom; the menus are one button at the top, and the **Edit** sheet's **Split**, **Delete** (**More** has **Ripple delete**), **Words**, **Transition** and **More** (**Cut**, **Copy**, **Paste**, **Paste attributes**, **Duplicate**, the trims and more) do what the keys do.

The video editor needs ffmpeg on the computer the app runs on: its own, or the one the [picture tools](#the-picture-tools-on-this-computer) bring. Without one it says "Video editing needs ffmpeg", with **Open Settings → Images, video and audio**. It opens MP4, MOV, M4V and WebM videos, and takes PNG, JPEG, WebP and GIF pictures and MP3, WAV, M4A, OGG, OPUS and FLAC sounds.

### The sound editor

The sound editor is laid out as sound editors such as Audition and Audacity are. At the top, the menus (**File**, **Edit**, **Effects**, **Generate**, **View**, **Help**, each command with its shortcut), then **Undo**, **Redo**, **Save a copy** and **Save** (its arrow is **How it is saved**).

Under them, the transport: **To the start**, play and pause (Space; Shift+Space plays the part picked), **Stop** (back to where it started playing), **Record** (R), **Loop** (Q), **To the end**, the time where the playhead is, the part picked (**Start**, **End** and **Length**: type a time, or drag the word to change it), **Snap** (to clips, markers, the playhead and the time grid), the zoom, and the meter (each side's peak, held a moment, and the loudness in LUFS).

Along the bottom, a line says the sample rate, mono or stereo, how long it is and how it will be saved.

**The tracks.** Each track is a lane with a header: its name (double-click to rename it), **M** (mute), **S** (solo: only the soloed tracks are heard), the round **Record on this track**, the waveform or spectrogram switch, its volume and its pan (drag the word, or type), and its menu (**Spectrogram**, **Rename**, **Delete the track**). A track holds clips, parts of sounds placed one after another; both channels of a stereo sound show. In a lane:

- drag across the waveform to pick a part (across lanes to pick it on several tracks; Shift-click extends it; double-click a clip to pick all of it; Ctrl+A picks everything); the edges of what you pick land on the nearest zero crossing.
- click to move the playhead there (or click or drag the ruler).
- drag a clip's name bar to move it along, or to another track; drag its ends to trim it; drag the small handles at its top corners to fade it in and out; hold Ctrl (⌥ on a Mac) as you drag a clip to drag a copy of it, and Alt (⌘ on a Mac) to drag without snapping.
- right-click a clip, the part picked, an empty place, the ruler or a marker for its menu (a long press on a phone).
- click the thin line over the clip picked to add a point to its volume line, and drag a point to change it.
- Ctrl and the wheel zoom about the pointer, the wheel sideways (or with Shift) moves along, and a lane's bottom edge sizes it.
  - **View** has **Zoom in** (+), **Zoom out** (-), **Zoom to the part picked** (Ctrl+E), **Zoom to fit** (Ctrl+F), **Taller waveforms** (Alt+=) and **Shorter waveforms** (Alt+-), **Taller tracks** and **Shorter tracks**, **Spectrogram**, **Show the words**, **Snap**, **Snap to zero crossings**
    - **Grid** (**Off**, **Seconds**, or **Beats at a tempo**: its lines show on the lanes and things snap to them), **Keep the tracks in step** and **Loop** (Q)
- **M** puts a marker at the playhead, on the ruler: click it to go there, drag it, double-click to rename it.

**Edit**:

- **Cut** (Ctrl+X), **Copy** (Ctrl+C), **Paste** (Ctrl+V: at the playhead, or in place of the part picked; it also pastes what you copied in another sound's editor)
- **Delete** (Delete: what follows moves back to close the gap; with nothing picked, it deletes the clip picked)
- **Ripple delete** (Shift+Delete: the time goes from every track and the markers move back with it)
- **Silence** (Ctrl+L: silent, nothing moves), **Duplicate** (Ctrl+D), **Split at the playhead** (S or Ctrl+I)
- **Trim to the part picked** (Ctrl+T), **Insert silence…**, **Select all**
- **Select none** (Escape), **Add a marker**, **Previous marker or clip edge** ([) and **Next marker or clip edge** (])
- **Delete the markers** and **Add a track**.

An edit is made on the tracks of the part picked, else on the track picked, else on all of them. **Effects → Change speed…** plays a part faster or slower with its pitch kept, and **Effects → Shorten pauses…** finds every pause longer than you say on the track picked and keeps only a little of each.

**Right-click menus.** Right-click (on a phone, press and hold; with a keyboard, the menu key or Shift+F10) on: a clip, for **Cut**, **Copy**, **Paste after it**, **Split at the playhead**, **Duplicate**, **Delete**, **Ripple delete**, **Fade in** and **Fade out** (each with a few lengths), **Smooth fades**, **Reset the volume line** and **Properties…**.

The part picked, for **Cut**, **Copy**, **Paste**, **Delete**, **Ripple delete**, **Silence**, **Trim to the part picked**, **Effects on it** (the list of the **Effects** menu), **Zoom to the part picked** and **Loop it**; an empty place in a lane, for **Paste here**, **Add a marker here** and **Add a track**; the ruler, for **Add a marker** and **Play from here**; a marker, for **Rename** and **Delete**.

A point of a volume line, for **Take out the point**. They use the same words and show the same keys as the menus at the top.

**Keep the tracks in step.** With **View → Keep the tracks in step** on (it is at first), a delete, cut or paste on some tracks closes or opens the same time on every track and moves the markers with it, so what you lined up stays lined up, as Audacity's sync-lock does. **Ripple delete** does that whichever way the tick is; with the tick off, **Delete** closes the gap on the tracks picked only.

**The volume line.** Pick a clip and a thin line shows across it. Click the line to add a point, drag a point up and down (silent at the bottom, as it is in the middle, twice as loud at the top; it clicks to as it is, and to silent) and along the clip, and double-click a point (or **Take out the point** in its menu) to remove it.

The clip is louder and quieter along the line, as you hear it and as it is saved; the points stay with the sound when you split, trim or change the speed of the clip. A clip's fades are **Straight** or **Smooth** (**Fade shape** in **Properties**, or **Smooth fades** in the clip's menu).

**Snapping and the grid.** While **Snap** is on, what you drag lands on the edges of clips, the playhead, the markers, the part picked and the grid's lines; hold Alt (⌘ on a Mac) to drag without snapping.

While **Snap to zero crossings** is on (it is at first), the edges of a part you pick and **Split at the playhead** go to the nearest place where the wave passes through zero, so a cut does not click.

**View → Grid** draws lines every so many seconds, or every beat at a tempo (a heavier line for each bar of four; **Beats at a tempo** asks for the tempo, **Grid tempo**).

**Keys.** J plays backwards, L forwards (each press again doubles the speed, up to four times, as in the video editor) and K stops; Loop moved to Q. [ and ] jump to the previous and next marker or clip edge. **Help → Keyboard shortcuts** (Ctrl+/ or ?) lists every key, with the ones that are in no menu.

**Bring in sounds**: **File → Add a kept sound…** or **Add a sound from this device…** puts it on a track of its own at the playhead, with its own volume, pan and fades: music under a voice, a sound effect at a moment.

You can also drop sounds, or videos for their sound, from your computer onto the editor: dropped on a track, a sound goes at that time on that track (after the clip there, where it would not fit); dropped anywhere else, it gets a new track at the playhead.

**Record** (R) records from the microphone at the playhead while the rest plays: on the track whose round button is on (over what is there), or on a new track; it grows on its track as you speak, and Record again (or Stop) ends it.

**Effects**: the **Effects** panel is a rack. **Add** (or the **Effects** menu) puts an effect on what is picked: on the part picked of its tracks, else on the track picked, else on the whole sound (all the tracks mixed); the line at the top of the panel says which.

Each effect is a card with its settings (each with its value to type in, and a double-click to put it back), its presets, what it is on (**All of it**, or the part picked: click to change it), a switch to turn it off and on, and **More** (⋯: **Move up**, **Move down**, **Take it out**); drag its grip to move it.

A track's effects come before the whole sound's. The effects:

- **Volume**, **Fade in** and **Fade out** (over the part picked, or the first or last seconds; **Straight** or **Smooth**), **Normalize** (its loudest peak at a level) and **Loudness** (**Podcast (−16 LUFS)**, **Streaming (−14 LUFS)** or **Broadcast (−23 LUFS)**, its peaks kept under −1 dB).
- **Noise reduction** (**Gentle**, **Medium** or **Strong**: hiss, hum, a fan).
- **Equalizer** (**Bass**, **Middle**, **Treble**, **Low cut**, **High cut**; presets **Clearer voice**, **Telephone**, **Radio**, **Warmer**, **Brighter**, **Less boomy**, **More bass**), **High-pass** and **Low-pass**.
- **Compressor** (**Gentle**, **Voice**, **Strong**, **Music**, or its threshold, ratio, attack, release and make-up gain) and **Limiter**.
- **Pitch** (higher or lower at the same speed), **Reverse**, **Echo**, **Reverb** (**Small room**, **Room**, **Hall** or **Cathedral**) and **To mono**.

You hear them as you edit, as they will be, except noise reduction, which is heard once saved; normalize, loudness and the compressor are close to what is saved.

**Properties** shows the clip picked (where it starts, the part of its sound it plays, its **Speed (its pitch kept)**, **Gain**, **Fade in** and **Fade out**, **Fade shape**, its **Volume line** with **Reset**, **Delete the clip**) or the track picked (**Volume**, **Pan**, **Mute**, **Solo**). **History** lists every step: click one to go back to it (and forward again, until you change something).

**AI**: **Make it with AI** makes **Music**, **A voice** (the words to say, how it sounds, its voice) or **A sound effect**, with the models of [Settings → Images, video and audio](/settings?s=images), and puts it on a new track at the playhead.

The model and its price show before anything is made ("Lyria 3 Pro, about $0.08"), and so does the button; without an OpenRouter key, it asks for one in place, as the other editors do.

**Read what is said** has speech recognition on this computer ([Speech recognition on the server](/guide/documents-voice#speech-recognition-on-the-server), with whisper.cpp) read the words of the track picked, for nothing: they show under its waveform (click a word to pick it, Shift-click for more, and Delete takes them out), and **Remove filler words** takes out every "um" and "uh" at once.

**Save** makes the sound with ffmpeg, with a line that says how far it has got, and **Stop**. **How it is saved**: the **Kind of file** (**MP3** plays everywhere; **M4A** is small and good for Apple devices and video; **OGG** (Opus) is the smallest; **WAV** and **FLAC** keep every sample), its **Quality** (kilobits a second) or **Bits a sample**, **Channels** (**As it is**, **Mono** or **Stereo**) and **Sample rate**.

Saved over a file, it keeps its kind. The editor opens MP3, WAV, M4A, AAC, OGG, Opus, FLAC and WebM sounds, and the sound of an MP4, MOV, M4V, WebM or MKV video; a long sound plays at a lighter quality while you edit (the saved one is made from the file itself), and an edited sound can be up to 4 hours long.

It needs ffmpeg on the computer the app runs on, as the video editor does.

A video's sound, opened from the video editor, keeps the video's length: deleting leaves silence where it was, pasting goes over what is there, and nothing changes speed; **Save** puts it back in the video.

On a phone, the tracks fill the screen without their headers, the transport is at the bottom with **Effects**, **Clip**, **History** and **AI** under it (each opens as a sheet), and the menus are under one button; a long press does what a right-click does.

## Made with AI from a kind

The app knows how to make 254 kinds of things well:

- Slides (a SWOT analysis, a timeline, a quiz question) and decks (a pitch deck, a lecture, a thesis defence).
- Documents (a cover letter, meeting minutes, a grant proposal) and sections of a document (an executive summary, a table of risks).
- Pages (a habit tracker, a landing page, a loan calculator) and blocks of a page (a pricing table, questions and answers).
- Spreadsheets (a budget, a loan schedule).
- Designs (an event poster, a sale flyer, a YouTube thumbnail, a business card).
- Diagrams (a flowchart, a swimlane process, an org chart, a mind map, a system architecture, a database schema).

Pick one, say what it is about if you like, and an agent makes it from what is there, in its look:

- **Slides**: **Insert → Slide made with AI**, the top of the toolbar's **New slide** menu, or **A slide made with AI after it** in a slide's **More** (⋯) in the list of slides. It goes after the slide on view (or that slide).
- **A document**: **Insert → Section made with AI**, where the cursor is.
- **A page** (in **Edit**): **Add → Add a block made with AI**, where **Put it** says (**After it**, **Inside it** or **At the end**).
- **Something new**: in **New**, the kinds under **Describe it, and an agent makes it**, or **More kinds** for all of them (for a page, a design, slides, a document, a spreadsheet or a diagram: see [Make a page](#make-a-page)).
- **From what you have**: **Turn it into** in the open page's **More** (⋯), then **Slides**, **A document**, **A page** or **A diagram** (the kinds it is not yet): a new one is made from it, and it stays as it is.

The gallery shows the kinds as cards, with **Find by name** and a chip for each group (slides, say, under **Openers**, **Content**, **Numbers**, **Steps and time**, **Business**, **Teaching**, **Pictures** and **Closers**). Pick one and its description shows; write what it is about under **What about? (optional)**, and click **Make it**.

In a deck made for PowerPoint, the kinds that need the web format (a quiz question, a poll, flashcards, a 3D model, an interactive part) are marked **Web format**, and are made as near as PowerPoint allows ([Slides for the web, or for PowerPoint](#slides-for-the-web-or-for-powerpoint)).

Then:

- **In an editor**, its **Ask** panel opens and the agent starts at once (your changes are saved first), with the agent and model you picked last on the start page.
  - You see your request as one line ("Add a slide after slide 3: SWOT analysis — our bakery's first year"), and the agent first reads how the app makes that kind ("Reading how to make “SWOT analysis”"), then makes it, as you watch ([Change it by asking an agent](#change-it-by-asking-an-agent)).
- **From New with a kind, and from Turn it into**, a session starts at once ("Make slides: Pitch deck — …", "Turn “Bakery plan” into slides"), with the agent and model you picked last, in the project you are in (its folder and agent) or a new task folder, and what it makes is kept in that project.
- **Beside a conversation**, in the panel where pages and slides open, the request goes into that conversation's message box, for you to send.

## Change it by asking an agent

**Ask** at the top of an open page, slides, document, spreadsheet, LaTeX document, notebook or diagram opens a panel beside it (over it on a phone) where an agent changes it for you:

![A document with Ask open: a box to say what should change, and examples to start from](images/library-ask.webp)

1. Pick what it is about: for slides, **This slide**, **Every slide** or **What's picked** (the parts picked on the slide); for a document, **The whole document**, **This section** (the one you are in), **The words picked** or **The picture picked**;
   - for a spreadsheet, **The whole workbook**, **This sheet** or the cells picked; for a LaTeX document, **The whole document**, **This file**, **This section** or the lines picked; for a notebook, **The whole notebook** or the cell picked (**Cell 3**);
   - for a diagram, **The whole diagram**, **This page** or the shapes and connectors picked; for a page, **The whole page** or **The part picked** (after **Ask the agent** on a part in **Edit**).
2. Say what should change ("make the titles shorter", "add a slide with a chart of these numbers", "make this section friendlier", "add a total row under the numbers", "fix the errors so it typesets") and send it. Changes not saved yet are saved first, so the agent works on them.
3. The agent starts with the agent and model you picked last on the start page; the panel shows its work and its answer, and what you have open shows its changes as it writes them, the agent's caret where its words arrive ([Watch a page as it is written](#watch-a-page-as-it-is-written)).
   - A big change may come in steps, a section or a few slides at a time, each showing as it is saved. Each change is a version, so you can go back ([Go back to an earlier version](#go-back-to-an-earlier-version)).

Say more in the panel's message box; the buttons above it put which slide or part you mean in your message. **A new request** starts over, and **Open as a session** opens the conversation on its own page (it stays among your sessions). On a phone, **See the page** folds the panel away while the agent works; the button at the bottom brings it back.

**Ask the agent about it** opens the panel with what you picked: a part of a slide, a page's part in **Edit**, words or a picture in a document, cells in a spreadsheet (in their right-click menu), lines in a LaTeX document (**Ask the agent** in its toolbar), a notebook's cell (**Ask an agent about this cell** in its tools), or a diagram's shapes (**Ask the agent about it** in their right-click menu, or the sparkles in its toolbar).

A notebook's agent can also just answer: "what does cell 4 do?". **Ask the agent to fix them**, under a LaTeX document's errors, asks for them all to be fixed.

The agent beside the page knows exactly what you picked (a slide by its number and title, a part and its picture, the cells, the lines, the cell of a notebook) and what the editor can do.

Besides changing words, parts and cells, an agent does to the whole page what the editor does in a click, each a version of its own that shows at once:

- It animates every slide, puts right what the accessibility check finds, makes a deck PowerPoint compatible or gives it a theme, and updates the charts made from a spreadsheet.
- It accepts or rejects the suggested changes, sorts a sheet or takes out its duplicate rows, and sums a table up on a new sheet.
- It moves a LaTeX document's files, clears a notebook's outputs, or lays a diagram out again and gives its shapes one look ([Have an agent do what an editor does](/guide/ask-agents#have-an-agent-do-what-an-editor-does)).

It makes, changes and edits the picture picked with its own picture tools, and puts the result in its place.

## Resolve comments with AI

Comments are a way to ask for changes right where they are needed. Pick words and comment on them as you read (in a document, a LaTeX document, slides, a spreadsheet or a page), then have an agent work through them, nothing to type:

- **Resolve with AI**, the sparkle on a comment, sends that comment to an agent.
- **Resolve 3 comments with AI**, at the top of the comments, sends every open one: in a LaTeX document every file's, in a spreadsheet the sheet's.
- **Ask AI**, beside **Comment** as you write a new comment (or Ctrl+Shift+Enter), keeps it and sends it at once.

The agent makes the change each comment asks for and, as it saves, replies to the comment in a sentence saying what it changed and resolves it; its reply shows as **Agent** among the resolved comments. A comment that only asks a question gets an answer and stays open for you to read, and so does one it cannot do, with why.

While it works, each comment it is on says "AI is working on this", the top of the comments says how many, and you watch its changes arrive ([Watch a page as it is written](#watch-a-page-as-it-is-written)).

It goes through the **Ask** panel ([Change it by asking an agent](#change-it-by-asking-an-agent)), with the agent and model you picked last on the start page, and your changes not saved yet are saved first.

When a conversation is open in the panel, the request goes on in it (after its turn, if the agent is at work), so you can send comments one at a time as you write them; where the panel would cover the page, it folds away into the button at the bottom.

Beside a conversation, the request goes into that conversation; for a LaTeX file opened from [Files](/guide/files-git#edit-word-excel-csv-and-latex-files), into the **Ask** panel there.

To check each change before it goes in, have a document suggest changes first ([Suggest changes](#suggest-changes)): the agent's changes then come as suggestions to accept or reject. In a LaTeX document, turn on **Track changes**. Every save is a version, so you can always go back ([Go back to an earlier version](#go-back-to-an-earlier-version)).

## Rename a page

Click the page's title at the top, or use **More** (⋯) → **Edit the title and description** in the open page, or **Rename** in its tile's **More** (⋯) on the project's **Overview**. Type the new name (up to 120 characters), change its description if you like (see [Descriptions](#descriptions)), and click **Save**. The page's name is also the name it gets when you add it to a phone's home screen.

## Lock a page, and the pages that link to it

**More** (⋯) → **Lock the page** keeps it from changing by accident: it opens only to use (no **Edit** or **Code**), a band says it is locked, and no one makes a new version of it, an agent included, until you click **Unlock** there (or **More** → **Unlock the page**). Its databases still take rows, and what it keeps stays as it was.

**More** → **Linked from…** lists the pages that link to this one (with **@**, or **Link to a page**): click one to open it.

## Go back to an earlier version

Every save of a page is a version of its own: the first one (kept or made by you, or saved by an agent), each change an agent saves, each change you save in the editor, each change saved through the API or CLI, each change made to its file in a project's folder, and each older version you bring back. Nothing is lost when a page changes.

1. Open the page and click **Versions**.
2. The list shows each version (`v3`), its title (**The latest** for the current one), when it was made, where it came from (**by the agent**, **kept by you**, **Edited**, **Saved via API**, **made by you**, **changed in its file** or **brought back**) and its size.
3. Click a version to look at it.
   - A band above the page says "An older version, as it was 2 days ago. What it changes here is not kept." The older version works with the page's data, but anything you change in it is thrown away.
   - A document opens with what changed since that version marked in its words and listed beside it ([Compare with a version](#documents)); in a spreadsheet, **Tools → Compare with the version before** shows what that version changed ([See what changed in a spreadsheet](#see-what-changed-in-a-spreadsheet)).
4. Click **Bring it back** to make it current, or **Back to the latest** to leave it.

Bringing a version back adds it as a new version on top ("Version 3 is back, as version 6"), so the versions after it stay too. The page's data is not touched.

An agent that saves a page several times in a row while it answers one message (a document written a section at a time, say) leaves one version: the last, its line saying how many saves it holds (**4 saves**). A version you saved or brought back is never replaced that way, and the next message you send starts a new one.

The saves of one stretch of live editing (a document, spreadsheet, slides, diagram or LaTeX document that people edit as in [Edit together, live](#edit-together-live)) fold into one version the same way, its line saying how many saves it holds, for up to 10 minutes. **Save** (or Ctrl+S) keeps the version now, and what comes after starts a new one; a version you named is never folded into.

A page keeps its newest 40 versions. Older ones go first, also when the versions together pass 24 MB; the current version always stays. A version you named (in a LaTeX document, **Tools → Name this version**) is kept past the newest 40, and shows its name in the list.

A kept picture, video or sound keeps the one it was each time it is saved over: by you in its editor, by an agent, through its file in a project's folder, or by someone you [shared it with](#share-with-people).

On its page, **More** (⋯) → **Earlier versions** lists them, the newest first, each with when it was saved over, its size and length, and who made it when that was someone you shared it with.

Click a picture's to see it full size, the download button to save its file, or **Bring back** to show it again: the one shown now is kept among the earlier versions in its turn. Each keeps its last five, at most 2 GB of them; the oldest go first. Its comments stay through its versions.

## The data a page keeps

A small tool needs to remember things: the workouts you logged, the boxes you ticked, your budget's entries. A kept page stores them with the app, on the computer it runs on, not in one browser. So it shows the same data wherever you open it: on its own page, in its card in the conversation, and at its own address on your phone.

- The page's top bar shows how much it keeps (`keeps 14 KB`), and its tile on the project's **Overview** marks that it keeps data.
- A page can keep about 2 MB in all, up to 512 KB in one entry and up to 1,000 entries. Past that, it can't save more.
- New versions and versions brought back keep the same data.
- Agents can read a page's data, to answer questions about it ("how many runs did I log this month?") or to change the page to fit it.
- A [database](#databases)'s rows are kept here too, under its name (`n-db:` and the name).
- A published copy of a page does not keep data (see [Publish a page](#publish-a-page)).

To see what a page keeps, open it and use **More** (⋯) → **What it keeps**. Each value is listed by its name, with its size and when it changed; click one to read it. Its bin removes that one value; **Download** saves them all as a `.json` file, and **Forget it all** empties the page's data (the page itself stays). Both ask first and can't be undone.

## Edit together, live

A document, a spreadsheet, slides, a diagram or a LaTeX document is edited by everyone who has it open at the same time, live: you, people with an account on your Hydor ([Give other people accounts of their own](/guide/app#give-other-people-accounts-of-their-own)), and people who opened an **Edit** link (see [Share with people](#share-with-people)). There is nothing to switch on.

- **Who is here**: a bar in the editor's top bar shows a coloured mark for each person who has the same thing open, with their name when you point at it, and says whether the live connection is up (**Live sync connected**, or **Reconnecting…** while it comes back). If more are there than fit, the last mark counts the rest.
- **A LaTeX document** is a text everyone types in at once, as in Overleaf: each person's cursor and picked words show in their colour, with their name, and what one types appears in the others' source as it is typed.
  - Each person's pages are typeset for them as before. It saves itself the same way (see below), and **Save** makes a version as before.
- **A document, a spreadsheet, slides or a diagram** is edited change by change, not saved as a whole: each change shows in the others' editors as it is made, and nothing waits for anyone to save.
  - Two people can type in the same paragraph or the same text box at once and both keep what they typed; when two people type into the same cell of a spreadsheet, the last one typed stays.
  - Each person's caret and picked words (documents), picked cells (spreadsheets: their name on the box, and a dot on the sheet's tab when they are on another sheet), picked parts (slides: outlined with their name) and picked shapes (diagrams: outlined with their name) show in their colour.
- **Undo and Redo** (Ctrl+Z, Ctrl+Shift+Z) take back only your own changes, never another person's.
- **It saves itself.** A line at the bottom of the editor says **Saved**, **Saving…**, **Offline — changes are kept here** or **Read-only**. About 2 seconds after typing stops it saves (at most every 10 seconds while typing goes on).
  - Offline, your changes wait in the editor and go when the connection is back. **Read-only** is for an account that may only view: the editor follows the others live but cannot change anything.
  - **Save** (or Ctrl+S) keeps the page now, as a version of its own (see [Go back to an earlier version](#go-back-to-an-earlier-version)).
- **An agent's save** (or one through the API) while people are typing is merged with what they typed: nothing of theirs is lost, and the agent's changes show live in their editors.
- **Text files** in [Files](/guide/files-git#open-and-edit-a-file) work like LaTeX, with cursors, and an agent's changes to a file appear live too. A file on disk changes only when someone presses **Save**: there is no autosave to disk, and the others then see it saved, with no "changed on disk" warning.

## Share with people

You can share one thing you keep alone (a document, slides, a spreadsheet, a LaTeX document, a notebook, a board, a page, a design, a picture, a video or a sound) with the people you choose, each with a link of their own, or with one link for anyone who has it, and with a password if you like (only you and admin accounts can make share links).

![The Share menu of a slideshow: share with people, its own address for a phone, and publishing](images/library-share.webp)

Without your password, they open that one thing and, with **View only**, just look; with **View and comment**, comment on it under their own name; and with **Edit**, change it. They never reach your agents, your files, your settings or anything else in the app.

```mermaid
flowchart TD
  A[You want others to open it] --> B{Who?}
  B -- people you choose --> C[Share with people: a link of their own to view, comment or edit]
  B -- anyone with a link --> D[Publish at a link others can open]
  B -- you, on your phone --> E[Its own address, added to the home screen]
```

To share a whole project instead, see [Share a project with people](/guide/projects#share-a-project-with-people); to share a file or a folder, see [Share a file or a folder](/guide/files-git#share-a-file-or-a-folder). To give an account on your Hydor access instead of a link, see [Give a Hydor account access](#give-a-hydor-account-access).

### Invite someone

1. Open **Share with people**: on a page, a document, slides, a spreadsheet, a LaTeX document or a design, click **Share** at the top, then **Share with people**; on a picture, a video or a sound, click **Share** at the top; or pick it in its tile's **More** (⋯) on the project's **Overview**.
2. Under **Create link**, choose **Specific person** or **Anyone with link**. For a specific person, type **Their name**: their comments and changes show under it. A link for anyone with the link needs no name: whoever opens it can type a display name of their own (**Your display name**), and anyone who doesn't shows as **Anonymous**.
3. Pick what they may do: **View only**, **View and comment**, or **Edit**. A line under them says what that means for this kind of thing.
4. Pick how long the link works: **A week**, **A month** or **Until you stop it**.
5. To ask for a password when the link is opened, type one in **Password (optional)**.
6. Click **Make their link** (**Make link** for anyone with the link). Copy it with the copy button and send it, or click the QR code button to show it as a QR code for a phone's camera.
   - The link is shown only now: the app keeps only a fingerprint of it, so it can't show it again. You can always make a new one.

A thing that is shared shows people beside when it last changed on its tile, and the number of people beside **Share with people**. An agent can share one too, with your OK each time: "Share Chapter 3 with Maria so she can comment, for a month."

### What they can do

Their link opens the thing alone, in the app's look: its name at the top, **Download** (its files: a PDF, a Word document, the picture, the video…) and, on the right, their own name, whose menu says what they may do, until when and who shared it with them, with **Language** and **Theme** for their browser.

- **View only**: they open and read it, and download it, and nothing more: no comments, no editing, and a LaTeX document is not typeset for them. They see it as it was saved when they opened it; opening it again shows the newest.
- **Comments**, with **View and comment** or **Edit**, on:
  - a document's, a LaTeX document's or a page's words (they paste the words it is about, or leave them out for the whole of it)
  - a slide (they pick it) and a spreadsheet's cell (its sheet, and the cell as B4)
  - a spot of a picture (they click it: a numbered pin), or a moment of a video or a sound (where it is playing: a mark along its time).
  - They reply to any comment and resolve or reopen one, but change or delete only their own. A notebook is shared to read: it never runs through a link, and takes no comments.
  - A board is shared to read too: its cards show as they do for you, with nothing to change. Comments show live in the others' editors as they are made.
- **Edit**: documents, spreadsheets, slides, diagrams and LaTeX documents open in the app's own editors (LaTeX only where this computer typesets it shut in, on Linux), as with a [project's Edit documents](/guide/projects#changes-under-their-name), and everyone who has one open, you too, edits it together, live, with a mark for each person (see [Edit together, live](#edit-together-live)).
  - A page or a design opens in its editor too: they change its words, pictures and layout, but never its code (its scripts, and what runs when something is clicked), and a picture comes from their device, not from a web address.
  - A picture, a video or a sound has **Edit** at the top, which opens the [picture editor](#the-picture-editor), the [video editor](#the-video-editor) or the [sound editor](#the-sound-editor); its **Save** puts the new one in its place.
  - Through a link these editors have no AI tools and nothing of yours to add (only what they bring from their device), and a video is made on this computer's processor, never its graphics card.

What they change is kept as a new version under their name, and you keep the one before: a page's among its **Versions**, a picture's, a video's or a sound's among its **Earlier versions** (see [Go back to an earlier version](#go-back-to-an-earlier-version)). A document, spreadsheet, slides, diagram or LaTeX document saves itself as they edit it live, and one stretch of editing is one version.

If a page or a design changed while they had it open, they are asked before saving theirs on top.

### What you see of it

When someone comments or replies, you get a notice ("Maria commented: …") and a line in your [inbox](/inbox), which stays until you or an agent answer it or it is resolved. Their comments show under their name wherever yours do: in a document's, a deck's or a spreadsheet's editor, on a page's blocks, beside a picture, a video or a sound on its page.

Agents read and answer them as they answer yours ("Answer Maria's comments on the boat picture"), and are told to take them as requests about that thing alone, never to do anything else one asks.

### Give a Hydor account access

If you have made [accounts for other people](/guide/app#give-other-people-accounts-of-their-own), you can give one of them this page, document, slides, spreadsheet, LaTeX document or design without a link: in **Share with people**, click **Hydor accounts** (beside **Share links**; only you, as an admin, see it), pick an account under **Pick an account…**, choose **View**, **Comment**, **Edit** or **Manage**, and click **Grant access**.

**Accounts with access** lists them, to change or to take away with **Revoke access**. They sign in with their own username and password, and find it in their Library. A picture, a video or a sound can only be shared with links.

### Change or stop sharing

**Share with people** lists who it is shared with, with what they may do, until when, and what they did last. A link for anyone with the link shows **Anyone with link**, and one with a password **Password protected**.

Each person's **More** (⋯) has **View only**, **View and comment** or **Edit**, **Set password** (or **Change password** and **Remove password**), how long their link works (**For a week from now**, **For a month from now** or **Until you stop it**), **Make a new link** (the old one stops at once) and **Stop sharing** (their link stops at once; what they wrote stays, under their name).

At the bottom, **They see your comments as** says the name your comments show under ("Owner" until you change it; it is the same for every link).

Opening a link that has a password asks for it first (**Password required**). Deleting the thing stops its links too. A link that ran out, was stopped or was made again says so when it is opened, and they can ask you for a new one.

Each link is a long random code that opens one thing for one person; a code that opens nothing counts as a wrong password from where it came (see [Reach the app from another device](/guide/devices#reach-the-app-from-another-device)).

## Use a page on your phone

Every kept page has an address of its own. It opens just the page, with its data, on any device, without signing in to Hydor: handy for a tracker you fill in on your phone.

1. Open the page and click **Share**.
2. **On your phone** shows the address. Click the copy button, or the open button beside it to try it.
3. Open the address on your phone. To add it to the home screen:
    - **iPhone**: open it in Safari, then **Share** → **Add to Home Screen**.
    - **Android**: open it in Chrome, then **⋮** → **Add to Home screen**.

From the home screen the page opens full screen, like an app, under its own name. At its own address it follows the phone's light or dark setting.

Anyone who has the address can open the page and change what it keeps, so share it only with people you trust with that. Your phone also has to be able to reach the app's address ([Reach the app from another device](/guide/devices#reach-the-app-from-another-device)).

### Give a page a new address

If an address went somewhere it shouldn't, replace it:

1. Open the page, click **Share**, then **Give it a new address (the old one stops working)**.
2. Confirm **New address**. The old address stops working at once, also on home screens it was added to. "The page has a new address" confirms it.

Add the new address to your home screen again where you want it.

## Delete a page

Use **More** (⋯) → **Delete** on its tile or in the open page, and confirm. The page goes with all its versions, the data it keeps and any published copy of it. Its address stops working, and its file in the project's folder goes to the Trash. Deleting that file in **Files** instead only takes the page out of its project.

The app keeps up to 1,000 pages and slides. One page's HTML can be up to 2 MB; slides' words up to 3 MB, their pictures apart (up to 12 MB each).

## Publish a page

Publishing puts a page at a link that people can open without the app's password. Use it to show someone a report or a small tool you made.

1. Open the page, click **Share**, then **Publish at a link others can open**.
2. Check the **Name** (up to 60 characters).
3. Check its **Description, where its link is shared** (the page's own description to start with) and its **Social picture**: **The page as it looks** (its picture), **A picture of yours** (from this device) or **None**. They show when the link is pasted in a chat or a post (its og:image).
4. Pick the kind of link:
    - **Private link**: an unguessable link, so only people you give it to can open it.
    - **Public link**: a readable link made from the name (such as `/site/trip-plan/`), so anyone may find and open it.
5. Click **Publish**. The box shows the link with buttons to copy it and to open it. Click **Done**.

A published copy shows the page as it is now, and later versions show there too. It does not keep data: what someone enters is gone when they reload it. To use a page yourself on your phone, with its data, open it at its own address instead ([Use a page on your phone](#use-a-page-on-your-phone)).

The link starts with the address you reach the app at, so people can open it only if they can reach that address. If only your own devices can reach the app (with Tailscale, for example), only they can open the link ([Reach the app from another device](/guide/devices#reach-the-app-from-another-device)).

## Publish a website from a folder

You can also publish a website that a project builds, such as an app made with Vite or a static site generator: the folder its build writes, with an `index.html` in it.

1. Open [Published](/published) (from the search box, or **See all published sites** in a page's **Share** menu) and click **Publish a folder**.
2. Pick **The folder**: a built site with an `index.html` (`dist/`, `build/` or `out/` after the build).
3. The **Name** fills in from the folder's name; change it if you like.
4. Pick **Private link** or **Public link**, then click **Publish**.

The site is served from the folder as it is on disk, so a new build shows at once, without publishing again. What can be published:

- the folder must hold an `index.html`.
- not your home folder, the folder above it, the top of the disk, the app's own data, or a folder inside a hidden folder (one whose name starts with a dot).
- at most 5,000 files and 300 MB.
- files and folders whose names start with a dot (`.env`, `.git`) are never served.

An address inside the site with no file behind it and no file extension (`/site/…/about`) gets the site's `index.html`, so apps that change pages by themselves keep working. If the folder is moved or deleted, the link shows that it is gone: publish it again.

### What a published site can do

A published site runs in a closed-off project of its own, apart from the app: no cookies, nothing of the app's sign-in or data, and what it saves in the browser is forgotten on reload. It has no server code of its own. It can load scripts from its own files and from three public script hosts (jsDelivr, unpkg and cdnjs), and call outside services over HTTPS. Private links are kept out of search engines.

Built sites that load their files from the root of the address (`/assets/…`) don't find them under the site's link. Build them with relative paths (in Vite, `base: './'`). An agent that asks to publish such a folder is warned to rebuild it first.

## When an agent asks to publish

Agents can publish too, but only with your yes. Ask "publish my site" or "put the trip plan online", and the agent shows a card in the conversation:

- **Publish "Trip plan"?**, with what it would publish: the saved page, or the folder with its number of files and size.
- **Private link** or **Public link** to pick, with what each means: "It opens in a sandbox, apart from this app; unpublish it any time under Published.".
- **Publish** and **Not now**.

Nothing is published until you click **Publish**. The agent then gets a message with the outcome and the link. The card changes to **Published "Trip plan"** with the link to copy or open, to **Not published: "Trip plan"** when you clicked **Not now**, or to **"Trip plan" was not published** with the reason when it failed.

An agent can have up to five requests to publish waiting in one session.

## See and unpublish what you published

[Published](/published) lists everything published, the newest first. Each shows its name, **Private link** or **Public link**, what it serves (a page's title or a folder's path) and when it was published, with the link to copy or open.

To take one down:

1. Click **Unpublish** beside it.
2. Confirm **Unpublish**. "Its link stops working at once." "Unpublished" confirms it.

You can publish it again later; a private link is then a new one. Deleting a kept page also unpublishes it. Up to 200 sites can be published at a time.

With nothing published, it says "Nothing published", with **Publish a folder**, which is also at the top right while **Published** is open.

## Ask an agent

Agents can read and change what you keep for you, with your OK on a card. A few things to try:

- "Make me a workout log I can use on my phone, and keep it in my Trip project."
- "Write up the results and save the report in my Thesis project's reports folder."
- "Move my packing list into the Trip project."
- "I saved new headings on the trip page. Use that version and add a map under them."
- "Share my 'Thesis, chapter 3' document with anyone who has the link, view only, for a week."
- "Give Maria's account edit access to my 'Grant proposal' document, so we can write it together."
- "My budget tracker looked better yesterday: bring back the version from before your last change."
- "What exactly did you change in my 'Household budget' spreadsheet just now? List the cells, then put October's groceries back as they were."
- "What did I log in my habit tracker this week? Sum it up."
- "Rename the page 'Untitled checklist' to 'Moving house'."
- "Find the spreadsheet where I worked out what the Lisbon trip costs."
- "Give my 'Garden plan' page a description that says it covers the raised beds and the watering days."
- "I sent my packing list's address to the wrong person: give it a new address."
- "Publish the trip plan at a private link", or "unpublish the site we made last week."
- "Make the headings on my landing page smaller on phones, and its buttons rounder."
- "On my trip page, make the packing list a to-do list, put the tips in a callout and add a table of contents at the top."
- "Give my reading list page a cover and a book as its icon."
- "Answer the comments on my trip page, make the changes they ask for, and resolve them."
- "Resolve the comments in my Q3 report as suggestions I can accept or reject."
- "Share my 'Chapter 3' document with Maria so she can comment, for a month."
- "Answer Maria's comments on the boat picture, and bring back the version from before she saved over it."
- "On my notes page, link the word 'budget' to my Budget page, and make its code blocks Python."
- "Add a reading list database to my books page, with a status and a rating, and put the five books I mentioned in it."
- "Mark everything due this week in my trip page's tasks database as Doing."
- "Add a Total formula column to my budget page's database, Price times Count, with a sum under it, and show it as a gallery."
- "Fill the AI column 'Country' in my 'Clients' page's database."
- "Lock my 'Wedding plan' page so nothing changes it by accident."
- "Add a calendar of my trip page's days, and a bar chart of the budget by item."
- "Make me 10 slides for a talk on our first year, with a chart of sales and speaker notes."
- "On my 'Launch plan' slides, make every title shorter and add a closing slide."
- "In my 'Launch plan' slides, change only slides 3 and 5, and add two slides after slide 7."
- "Send me the 'Launch plan' slides as a PowerPoint file, and the report page as a PDF."
- "Open quarterly-review.pptx from my Downloads as slides in my Work project, then make its titles shorter."
- "On my 'Launch plan' slides, number every slide but the title and put 'Acme · Confidential' at the foot of each."
- "Put an icon beside each step on slide 3, and the formula for compound interest on slide 5."
- "Make slide 4 a copy of slide 3 where the chart moves to the right and grows, with Morph between them."
- "Answer the comments on my 'Launch plan' slides, make the changes they ask for, and resolve them."
- "In my thesis document, cite these three DOIs in APA where they fit, and add a bibliography at the end."
- "Add a footnote to each figure in my report saying where its numbers come from."
- "Number the pictures and tables of my report, and make every 'see the chart below' a cross-reference."
- "Put my proposal on landscape pages in two columns, with DRAFT across every page."
- "Make the headings of my report dark blue Georgia, and give normal text 1.5 line spacing."
- "On slide 4 of my 'Launch plan', join the steps with elbow connectors, and put my demo.mp4 on slide 6."
- "Add a quiz on the planets after slide 5 of my 'Space' slides, and a slide with the score at the end."
- "Make my 'Launch plan' slides PowerPoint compatible, then send me the PowerPoint file."
- "Send me my 'Launch plan' slides as one web page I can open anywhere."
- "Put a picture of a lighthouse at dawn on my title slide, and take the background out of the logo on slide 2."
- "Plot the monthly totals from my 'Sales' spreadsheet on slide 5 of my 'Review' slides, as a plot that moves in the slideshow."
- "Narrate every slide of my 'Launch plan' from its speaker notes, in a calm voice."
- "Add a SWOT analysis slide after slide 3 of my 'Bakery plan' slides."
- "Turn my 'Bakery plan' document into slides."
- "Crop the photo on slide 2 of my 'Trip' slides to a square and make it warmer."
- "Clean up interview.m4a: less background noise, a clearer voice, the long pauses shorter, and podcast loudness."
- "Put my 'Morning' music I kept under voiceover.mp3, quietly, fading out at the end."
- "Make the old photo of the harbour I kept twice as large, then darken its sky with curves and mute the greens."
- "Join tram.mp4, the harbour photo and boat.mp4 into one vertical video for Reels, with cross dissolves, a warm look and captions of what is said."
- "Put my logo in the top right corner of the boat video, lower the music while I speak, and even out the loudness for YouTube."
- "Find a free photo of a mountain lake for the cover of my trip page, with its credit under it."
- "Write me a cover letter for this job ad and keep it: I'll change it myself."
- "Write me a 20-page report on our first year, a section at a time, so I can watch it come in."
- "In my 'Field report' document, rewrite only the section 'Results' and add a summary at the end."
- "Answer my comments in the 'Field report' document and resolve the ones you dealt with."
- "Suggest your edits to my 'Field report' document instead of making them, so I can accept or reject each."
- "In the 'Budget' document, accept Maria's suggestions and reject the agent's."
- "Add a table of contents and page numbers to my 'Thesis notes' document, and put the formulas in as equations."
- "Sign my cover letter with my signature, under 'Kind regards'."
- "Sign the lease in my Downloads folder on the line after 'Tenant signature', and put my initials next to 'Initials:' on page 2 of the PDF."
- "In my 'Household budget' spreadsheet, add a column with each item's share of the total."
- "Fill in March in my 'Household budget' spreadsheet: just those cells, leave the rest as it is."
- "Turn these notes into a short paper in LaTeX, with the equations numbered."
- "Start me a thesis in LaTeX from the book template, with chapters for my three studies."
- "Turn my LaTeX notes into an IEEE conference paper, with the related work as its own section."
- "How many words does my LaTeX paper have, without the captions?"
- "My LaTeX paper did not compile. Check whether a project file is missing or a TeX package could not be installed, and tell me what to fix."
- "Answer the PDF preview comments on my LaTeX paper, make the changes they ask for, and resolve them."
- "Turn on Track changes in my LaTeX paper and tighten the introduction, so I can accept or reject each edit."
- "Write the method section of my LaTeX paper again, and add a conclusion before the bibliography."
- "In my LaTeX thesis, put each chapter in a chapters folder, and keep the \include lines right."
- "Tidy the bibliography of my LaTeX paper: sort it, merge the duplicates, fill what the DOIs know, and take out what nothing cites."
- "Tidy the source of my LaTeX paper and line up the tables' columns."
- "Make a Chapters folder in my Thesis project and put my chapter drafts in it."
- "Save this literature review in my Thesis project."
- "What did I keep in my Thesis project this week? List the titles."
- "Open my LaTeX paper in ~/papers/thesis as a LaTeX document in my Thesis project."
- "Send me the 'Household budget' spreadsheet as an Excel file."
- "Answer the comments on my 'Household budget' spreadsheet, fix what they point at, and resolve them."
- "In my 'Sales' spreadsheet, chart column F against the months in column A, beside the table."
- "In my 'Contacts' spreadsheet, add a column with the country each city is in, using the AI function."
- "Make a pivot table of my 'Sales' spreadsheet: sales by region and month, without the West region."
- "In my 'Loan' spreadsheet, what interest rate makes the monthly payment 500? Put it in."
- "In my 'Budget' spreadsheet, name the tax rate cell TaxRate, protect the totals row, and make it print across the page."
- "Make me a notebook that charts my monthly spending from this CSV, run it, and keep it in my Work project."
- "In my 'Image classifier' notebook, explain what the training cell does, then make it train for 20 epochs."
- "Which images did I keep this month? List their titles."
- "Rename the boat video I kept to 'Lake test', and write its description again."
- "Make a birthday card with the tram picture I kept."
- "Make me an A3 poster for our street party on 14 June, in my brand's colours."
- "Make an Instagram post and a story announcing our new opening hours, and send me both as PNG files."
- "Make my 'Weekend sale' post into a YouTube thumbnail too."
- "Put my product video on my 'New collection' page, playing silently behind the heading."
- "Which sounds did I keep? List their titles and lengths."
- "Keep the photos in ~/Downloads/Lisbon, in my Trip project."
- "Draw a flowchart of how we handle a refund, with the decisions as diamonds, and keep it in my Work project."
- "Make an org chart of my team from this list of names and roles."
- "Draw our app's architecture: the phone app, the API, the workers, Postgres and Redis, in a cloud box."
- "In my 'Refunds' diagram, add a step for checking the receipt after 'Within 30 days?', and colour the steps by team."
- "Turn my 'Onboarding' document into a swimlane diagram, a lane for each role."
- "Lay out my 'Checkout flow' diagram from left to right, and send it to me as an SVG and a draw.io file."
- "Open checkout.drawio from my Downloads as a diagram in my Work project."
- "Make me a board of my GPU usage, my experiments and the weather in Amherst."
- "Pin this chart to my Shop board, wide."
- "Bring every card on my Shop board up to date, and put the sales chart first."
- "Keep the weather card on my Shop board updated every morning at 7."
- "What refreshes on my Shop board, when, and what does it cost a month?"
- "Stop refreshing the visitors card, and make the sales chart refresh on weekdays with Standard."
- "Export these clips with cuts and dissolves at 30 frames a second."

- "Open this two-column PDF as a document and keep its title style."
