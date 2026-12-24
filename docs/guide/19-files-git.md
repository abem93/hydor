# Files, Git, Terminal and Preview

From **Files**, **Git** and **System** on the rail, you can browse, find, open and edit the files on this computer, add them to projects and to new sessions, search inside them, run Jupyter notebooks, commit and push with Git, open pull requests and review what a branch changes.

Terminals, previews of the web apps running here, before and after screenshots of an agent's changes to one, and a live view of how the computer is doing (Monitor) are here too, so you can check and finish an agent's work without leaving the app.

![The Git page: a repository’s changes beside one file’s diff, the commit box, and Sync](images/files-git.webp)

In Tauri, dropping files into an upload area copies them. Your originals stay where they are.

Flat file drops keep the supplied contents, including files created in memory. Folder drops keep nested paths and empty folders.

## Open System

Click **System** on the rail, or go to [System](/system). A row of tabs under its title takes you to each part, and each keeps its own address:

- **Overview** ([open it](/system)) shows resource use, active sessions, terminals and previews. See [The overview](#the-overview).
- **Terminal** ([open it](/terminal)): shells on this computer (see [Use the terminal](#use-the-terminal)).
- **Preview** ([open it](/preview)): the web apps running here (see [Look at a dev server with Preview](#look-at-a-dev-server-with-preview)). It shows only on this machine's own pages, not while you look at another machine.
- **Monitor** ([open it](/system/monitor)) has detailed charts and shows how much CPU and memory sessions and processes use. See [Watch this computer in Monitor](#watch-this-computer-in-monitor).

On a phone the title names the part you are in (**System / Monitor**): tap it for all of System's parts, four to a row, and tap one to go there. A tab's own buttons (such as Preview's refresh) sit at the right of the title.

Open **Files** or **Git** on the rail. On a phone, both are in the drawer. You can also go to [Files](/files) (see [Open the Files page](#open-the-files-page)) or [Git](/git) (see [See your repositories on the Git page](#see-your-repositories-on-the-git-page)). Experiments has an icon of its own too (see [Experiments](/guide/experiments)).

## The overview

**Overview** shows the computer's name, operating system and how long it has been running.

Check **Processor** (CPU) and **Memory** use, incoming and outgoing **Network** traffic and, when available, **Graphics** use. Small charts show recent changes. The **Disk** gauge shows how full the main disk is and how much space is free. Click a reading to go straight to that resource in **Monitor**.

![System overview with recent resource trends, CPU and memory use by session, running terminals and web app previews](images/files-git-overview.webp)

Filter the lists of sessions, terminals and previews by name, folder or port. Click a list's heading to open its full view.

- When available, **Sessions** shows live CPU and memory use for each active session. Click a session to open it.
- Click a terminal to return to its shell or choose **New terminal** to start another.
- **Preview** lists web apps running here and their ports. Click an app to preview it. **Preview** is hidden when you switch to a remote computer.

## Open the Files page

On a computer, open [Files](/files) on the rail, just below **Sessions**. On a phone, open it from the drawer. It opens where you left it. On a computer you can keep several folders and files open at once.

- On the left, **Places** lists recent files, folders and the trash (see [Places](/guide/files-git#places)).
- The folder tab shows the current folder and its contents (see [Browse a folder](/guide/files-git#browse-a-folder)). Press **+** to open another tab at the same place. Each folder tab keeps its own history, filter, selection and scroll position while the app is open.

![The Files page with Places beside the open folder](images/files-git-files.webp)

The buttons at the ends of the tab bar show or hide **Places** on the left and the inspector on the right. In a narrow window they open over the folder.

On a phone the folder fills the screen. Its name at the top right opens the places, from the bottom of the screen; **‹** with the folder above's name, under the title, goes up a folder, and your phone's Back goes to the folder you were in before. A file opens on a page of its own, with **Back**.

Other ways in:

- Click the folder under a session's title, or use the session's menu (⋯) → **Folder and code** → **Browse the folder**: Files opens at that folder.
- A file an agent changed or handed you, or a link to a file in its reply, opens in a window over the conversation, so you keep your place.
  - **Open in Files** moves it to the Files page.
  - **Full screen** (the arrows icon) makes the window fill the whole app, and **Close full screen** brings it back (the next file opens the way you left the last one, in this browser).
  - ✕ or Esc closes it (if you changed it without saving, it asks "Discard your changes?" first).
  - The file's path shows above it as on the Files page. A folder in it opens in the same window, with the file picked there (it asks first about changes not saved), and **‹** at the window's top goes back to the file.
  - See [Documents it made or changed](/guide/documents-voice#documents-it-made-or-changed-and-file-names-in-its-reply).
- A project's **Files** tab shows the project's own folders (see [Projects and knowledge](/guide/projects)).

## Places

- **Go to a folder**: find a folder by its name, or type its path (`~/code/shop`); the projects and pinned folders come first. Tab, or the arrow at a row's end, lists the folders inside one.
- **Recent files**: the files you opened lately in this browser, the last first, each with its folder. Those no longer there say so; **Clear those gone** takes them off the list.
- **Home folder**: your own folder, where your files are. The folder new sessions start in shows below it when it isn't your home folder.
- **Pinned**: folders you pinned, the same on every device. To pin one, use its menu or the folder's ⋯ → **Pin to Places**; to unpin it, point at it and click ✕, or use **Unpin from Places**.
- **Projects**: each project's own folder.
- **Sessions worked in**: the folders sessions worked in lately.
- **Trash**: what you deleted (see [Delete and put back](/guide/files-git#delete-and-put-back)).

Expand a folder in **Places** with its arrow. Ctrl+click (⌘+click on a Mac) or middle-click to open it in a new tab. Drop files on a folder here or on its tab.

## Browse a folder

Use **Back** and **Forward** to retrace your steps in the current tab. The folder bar also has these controls.

- **The folder above** (the up arrow).
- The folder's path, in steps: a house for your home folder, then **code › shop**; a folder outside your home folder starts from **Computer** (`/`).
  - Click a step to go there, or drop rows on it to move them there.
  - A long path folds its middle into **…**, which lists the folders between.
  - Click the last folder or the pencil to type a path such as `~/code` or `../notes`, then press Enter. The little arrow opens **Go to a folder**.
- **Filter** narrows the list by name as you type. Press Enter to search names and contents in subfolders too (see [Search files](/guide/files-git#search-files)).
- **Upload files** adds files to this folder (see [Upload files and folders](#upload-files-and-folders)). The arrow beside **New folder** opens **New**.
- **New**: **New folder**, **New file**, **New notebook**, **Upload files** and **Upload a folder**. In a project's **Files** tab it also makes what the app makes, in the project (see [Files](/guide/projects#files)).
- Switch between **As a list** and **As tiles, with pictures**. On a computer, the Files page starts with a list. The browser remembers your choice.
- **More** (⋯): **Sort by** (**Name**, **Date changed**, **Size** or **Kind**, and **The other way round**), **Show hidden files**, **Pin to Places**, **New session in this folder**, **Open a terminal here**, **Copy path**, **Show in Finder**, **Show in File Explorer** or **Show in folder** (in the desktop app; see [Work with files and folders](/guide/files-git#work-with-files-and-folders)), **Download as .zip** and **Refresh**.

![A folder as a list, with the bar above it, two folders opened in place, and the letters git puts beside files: U for a new file, M for a changed one](images/files-git-folder.webp)

**Tiles** show the name, a picture and, for some files, a badge such as PDF or CSV. Point to a tile for its ⋯ menu. The picture depends on the file.

- for pictures, the picture itself; for videos, a frame;
- for PDFs, the first page; for Word, PowerPoint, Excel and OpenDocument files, their first page, slide or cells (or the picture the file carries);
- for HTML files and Jupyter notebooks, how they look when opened;
- for text, Markdown, code, CSV and JSON files, their first lines on a paper-like tile;
- for anything else, the icon of its kind.

The app draws these pictures on this computer with what it has: ffmpeg for videos and pictures, poppler for PDFs, its own browser for documents and pages, and Quick Look on a Mac.

A file it cannot draw (a kind it does not know, no tool for it here, a file that is too big, or one that failed) shows its kind's icon, or its first lines. The pictures are kept for 30 days in the app's data folder, so a folder you come back to shows them at once; a file that changed gets a new one.

**The list** puts folders first. In it, pictures show a small thumbnail in place of their icon. For each thing it shows its name, when it changed ("just now", "5 min ago", the time for today, "Yesterday", or the date) and its size. Click a column's title to sort by it, and again for the other way round.

On the Files page, click once to select a file or folder. The inspector shows a preview and details. For a saved page, it also links to the original session if available.

- Double-click or press Enter to open. On a touchscreen, tap once. In a project's Files tab, a single click opens the item too. A folder's arrow expands it in place.
- Press Space for a read-only **Quick Look**. Use the arrow keys to browse, Enter to open and Esc to close. It lists up to 400 entries in a folder, shows text or code under 1 MB and plays audio or video. Other files may show only a thumbnail or icon.
- The bottom bar shows the item count and the size of selected files.
- The list refreshes every 5 seconds while you look at it, so files the agents make appear on their own.

On a phone each row shows the size and date under the name; the search button opens the field, **More** holds **As a list**, **As tiles, with pictures** and **Pick several** too, and the **+** button at the bottom right adds a folder, a file or uploads.

Each folder has an address of its own, so the browser's Back goes to the folder you were in. The folder shown is also the one other parts of the app mean by "the folder open in Files". It is kept in this browser, separately for each machine you use (see [Other machines](/guide/devices#use-other-machines-from-one-app)).

### What the letters beside files mean

Inside a git repository (a folder whose history git keeps), files with changes since the last commit carry a letter and a colour:

- **M**: changed.
- **A**: new, and already added to git.
- **U**: new, and not yet in git.
- **D**: deleted.
- **R**: renamed.
- **C**: a conflict to resolve.
- **•** on a folder: something inside it changed.

## Work with files and folders

Every row has a menu. Point at the row and click **More** (⋯) at its end, or right-click it; on a phone, tap its ⋯. It holds:

- **Open**. For a folder, you can also choose **Open in new tab** on a computer.
- **Edit the picture** or **Edit the video** (a picture or a video): it opens in the picture or video editor, where **Save** writes over the file (its old version goes to the Trash) and **Save a copy** puts "name (edited)" beside it (see [Edit pictures and videos](/guide/library#edit-pictures-and-videos)).
- **Start a session with it** (a file; see [Start a session with files](/guide/files-git#start-a-session-with-files)), or **New session in this folder** (a folder: the start page, with that folder picked).
- **Add to a project** (see [Add files to a project](/guide/files-git#add-files-to-a-project)).
- **Pin to Places** or **Unpin from Places** (a folder).
- **Rename** (F2), **Duplicate**, **Move to** and **Copy to**.
- **Open a terminal here** (a folder): a new shell in that folder, in the bottom panel on a computer or on the Terminal page on a phone.
- **Copy path**: the full path, to paste anywhere.
- **Show in Finder** (Mac), **Show in File Explorer** (Windows) or **Show in folder** (Linux): in the desktop app, for a file or folder on this computer, it opens the system's own file manager with the item selected. Its name tells which one your system has. It is not in the web app, and not for the files of another machine.
- **Download**, or **Download as .zip** for a folder.
- **Delete** (the Delete key).

### Pick several

To act on several things at once, pick them:

- On a computer, click the box at the start of a row (it shows when you point at the row), Ctrl+click (⌘+click on a Mac) to add one, Shift+click to pick everything from the last one picked, or press Ctrl+A for all.
- On a phone, press and hold a row, then tap the others; or **More** → **Pick several**.

The bar shows how many items you picked. Use ⋯ for actions such as moving, copying or deleting the items together. On a phone the actions are above the list. ✕ clears your selection.

### Use the keyboard

First click in the list or grid on the Files page. On a Mac, use ⌘ for Ctrl and Option for Alt.

| Keys | What they do |
| --- | --- |
| ↑ ↓ | Move to the row above or below (Shift picks as it goes) |
| → ← | Open or close a folder in place; in tiles, the tile beside |
| Enter | Open |
| Space | **Quick Look** |
| Alt+← / Alt+→ | **Back** / **Forward** |
| Ctrl+F / Ctrl+L | **Filter** / Edit the folder path |
| Ctrl+Shift+N | **New folder** |
| Ctrl+X / Ctrl+C / Ctrl+V | **Cut** / **Copy** / **Paste** |
| Shift+F10 | Open the item's menu |
| Backspace / Alt+↑ | Go up a folder |
| Delete | Delete |
| F2 | Rename |
| Ctrl+A | Pick all |
| Esc | Clear the file clipboard, then the selection, then the filter |

Typing a letter starts filtering. If your browser takes Ctrl+L, use the pencil beside the path.

### Make a file or folder

1. Click **New** → **New folder**, **New file** or **New notebook** (on a phone, the **+** button).
2. Type the name in the field that appears in the list and press Enter. Esc cancels.

A new file is empty and opens in the editor at once. A new notebook is called `Untitled.ipynb` (`Untitled 2.ipynb` when that is taken) until you type another name; it starts with one empty code cell and opens as a notebook. A new file whose name ends in `.ipynb` starts as an empty notebook too. If the name is taken, the app says so and makes nothing.

### Rename or move

- **Rename** turns the name into a field. Enter keeps the new name, Esc leaves it as it was.
- **Move to** lists your projects and pinned folders first, then the folders used lately, with a field to find any folder by name or type its path. Pick one, and the file or folder moves there. A message says where it went, with **Undo**.
- On a computer, drag rows onto a folder (in the list, a step of the path or among the places) to move them there; files picked together move together. Hold Alt (Option on a Mac) as you drop to copy instead.

A folder can't go into itself, and moving replaces nothing: if the place already has something with that name, the move stops.

### Duplicate and copy

- **Duplicate** makes a copy beside it, named with "copy" after the name (`report copy.pdf`, then `report copy 2.pdf`).
- **Copy to** copies into another folder, picked as for **Move to**. If the name is taken there, the copy is named the same way. **Show** on the message opens that folder.

On the Files page, choose **Cut** or **Copy**, open the destination folder and choose **Paste**. This works across tabs in the same Hydor window and leaves the system clipboard alone. Save edits before moving a file. A cut takes effect only when you paste.

### Delete and put back

**Delete** moves the file, or the folder with everything in it, to the trash at once, and a message says so with **Undo**. Nothing is lost until you empty the trash.

**Trash**, among the places, lists what you deleted, the last first: each with where it was, when it went and its size.

- **Put back** returns it to where it was. If something else took its place since, it comes back beside it with "copy" after its name. Things deleted before the app kept where they came from ask for a folder instead.
- Its **More** (⋯) has **Put it in another folder** and **Delete for good**.
- **Empty the trash** deletes everything in it for good, once you say so.

The trash is a folder in the app's data folder (for example `~/.hydor/trash`); its page says where. Your home folder and the top folder (`/`) can't be deleted. Something on another disk than the app's data folder can't go to the trash: the app asks "Delete … for good?" first.

### Download

A file downloads as itself. A folder, or several things picked together, download as one .zip file, made as it downloads. A .zip leaves out `.git` and `node_modules` folders, and holds up to 4 GB and 65,000 files.

## Add files to a project

A project keeps a project's files in its folder, and can work with other folders of yours where they are (see [Projects and knowledge](/guide/projects)). To add to one:

1. Open the menu of a file or folder (or pick several), and click **Add to a project**.
2. Pick the project, or **New project** to make one for them first.

A file is copied to the top of the project's folder, or into a folder you pick inside it. A folder isn't copied: it joins the folders the project works with, where it is. A message says what was added, with **Show**, which opens the project's **Files** tab. Something already in the project stays as it is.

**Add to a project** is also in a file's **More** (⋯) in the editor, in the window a file opens in over a session, on the cards of files an agent handed you, and on pictures an agent made.

Sessions you start in the project then find the files there: each is told what the project's folder holds and which other folders it works with.

**Pick a folder inside the project.** Clicking a project puts the thing at the top of its folder.

A project whose folder has folders also shows a folder button at the end of its row (**Pick a folder in it**). It lists those folders:

- Click one to put the thing there, or its › (**Show the folders in it**) to go inside.
- The first row, **Top of** *the project* (**This folder** once you are inside one), picks the folder you are in, and the row above goes back up.

You find the same choice in **Keep** (its **Keep it in** menu), **Keep a copy**, **Move to a project** and **Move to another project**, the Browser's **Save** menu (▾) and the **New** window's project. Picking a folder in the project a thing is already in moves its file there. The message then names the folder ("Added notes.pdf to drafts", "Moved to drafts").

## Kept things are files too

What you or an agent keep in a project (see [Keep a page](/guide/library#keep-a-page)) also has a file of its own in the project's folder, named after its title. So it shows in **Files**, in Finder or File Explorer, and to agents working in that folder. Hydor writes the file again after each save, yours or an agent's.

- A document is a Word file (.docx), a spreadsheet an Excel file (.xlsx), a notebook an .ipynb file and a diagram a draw.io file (.drawio).
- Slides made for the web, the usual kind, are a web page (.html); slides made PowerPoint compatible are a PowerPoint file (.pptx).
- A page, a design or a saved web page is an .html file.
- A LaTeX document is a .tex file, or a folder named after it when it has pictures or other files.
- A picture, a video or a sound is a file of its own kind.

This covers what agents save in a project's sessions too. Boards have no file, as their cards are live, and nothing a session marked **Confidential** kept goes into the folder.

Things you kept in a project before Hydor did this get their files shortly after it starts. An agent can name the folder inside the project that a file goes in, and one working in such a folder saves there. Agents are told to change a kept thing with the tools that save it rather than by editing its file.

**Open one.** In **Files** and in a project's **Files** tab, the file has a badge saying what it is (**Document**, **Slides**, **Picture**…).

- Open it in Hydor's editor or on the picture, video or sound page to see versions, comments and sharing.
- Its ⋯ menu is a file's menu (see [Work with files and folders](/guide/files-git#work-with-files-and-folders)); what belongs to the thing itself, such as sharing it, exporting it or moving it to **No project**, is on the page that opens.
- For a folder marked **LaTeX**, open the folder, then main.tex to edit the document.

**Changes made outside Hydor.** When you, another program (such as Word) or an agent's script change the file, the change comes back in as a new version, which the thing's versions show as **changed in its file**. A picture, a video or a sound keeps the one it was among its **Earlier versions**.

- If you changed it in Hydor too meanwhile, both are kept as versions, and Hydor's stays the current one.
- Before Hydor writes over a file that was changed outside, a copy of it goes to the Trash.
- A file Hydor can't read back (the .html of slides made for the web, or a damaged file), or a locked page's file, is kept beside it as "*name* (changed outside Hydor)", and a fresh file is written.
- A file deleted outside Hydor is written again at the thing's next change. Renaming or moving it outside Hydor counts as deleting it: the file you moved stays as a plain file.

**Rename, move and delete.** The link follows the file:

- Rename or move the file in Hydor's **Files** and it stays linked. When the thing's title changes, Hydor renames the file too, unless you renamed it yourself. A new ending (.docx to .txt, say) makes it a plain file, and the thing gets a new one at its next change.
- Move the file into another project's folder and the thing moves to that project. Move it out of every project's folder and the thing leaves its project.
- Delete the file in **Files** and the thing leaves its project. The thing itself stays, and the search box finds it.
- Delete the thing in Hydor, or move it to **No project**, and its file goes to the Trash. Move it to another project and its file moves into that project's folder.
- Delete the project and the files stay where they are, as plain files.

**A picture you already had.** When you keep a picture, a video or a sound from a file that is already in the project's folder, that file is used as its own, with no copy. Hydor never moves it or puts it in the Trash. What you edit in Hydor is saved into it, and its earlier versions are kept as for any picture.

## Start a session with files

To have a new session start with some files:

1. On a computer, pick up to 20 files or folders and choose **New session** in the inspector or bottom bar. For a single file, its menu also offers **Start a session with it**. On a phone, pick the files and tap **Start a session**.
2. The start page opens with the files in the message box, each marked “on this computer”. Remove a file with its ✕ or use **Attach files** to add one from your device. Choose the folder in the box and the agent under **Options → Agent**.
3. Type what to do with them and press **Start**.

The message gives the agent the paths on this computer. No upload is needed. Pictures (PNG, JPEG, GIF and WebP up to 5 MB) also go to the model.

To work in the current folder, clear the selection and choose **Use folder**. You can also choose **New session in this folder** from a folder's menu.

**Start a session with it** is also in a file's **More** (⋯) in the editor, in the window a file opens in over a session, on the cards of files an agent handed you, and on pictures an agent made.

## Upload files and folders

- Choose **Upload files** or **New** → **Upload a folder**. On a phone, tap **+** → **Upload files** to pick files or photos.
- On a computer, drag files or whole folders from your desktop onto the folder, onto a folder in it, or onto a place ("Drop files here to upload them"). Empty folders come along too.

Uploads show in the **Uploads** panel at the bottom right: how much has gone, file by file. **Cancel** stops one, and ✕ clears a finished one from the panel. Big files go up in 32 MB pieces.

Before anything is sent, the app checks for files with the same names in that folder. If some exist, the panel lists them ("3 already exist") with three choices:

- **Replace**: upload them over the existing ones.
- **Skip existing**: upload only the new ones.
- **Cancel**: upload nothing.

## Open and edit a file

On a computer, open a file in its own tab. Choose a folder tab to return to browsing. The last 12 files stay in tabs. Close one with ✕ or a middle click. **Recent files** lists files you opened lately.

![A file open in the editor: its path and tools above the text, and the cursor, language, indentation and line ends below](images/files-git-editor.webp)

Above the file its path shows: a house for your home folder (or **Computer**, for a file outside it), then the folders, then the file's name.

- Each folder goes to that folder in the Files page, with the next step of the path picked there.
- "…" lists the folders between when the path is long (**The folders between**).
- The file's name shows it in its folder, picked (**Show in its folder**).
- On a phone the folder line under the file's name opens **Go to a folder**: every folder on the path, then **Show in its folder**.

The same path shows above the files of the editors for [Word, Excel, CSV and LaTeX files](#edit-word-excel-csv-and-latex-files).

The editor numbers the lines, colours the text by the file's language, matches brackets and, on a computer, folds blocks and suggests completions as you type. Tab indents.

To save, click **Save** (it lights up once you change something) or press Ctrl+S (⌘S on a Mac). A dot beside the file's name means there are unsaved changes.

- The app keeps them while it is open: go to another file's tab and come back, and the file is as you left it, with its undo history, cursor and place.
- A dot on the file's tab shows that it has changes not saved. Closing such a tab (its ✕ or a middle click), or leaving the file with **Back** on a phone, asks **Save the changes?**: **Save**, **Don't save** or **Cancel**.
- Reloading or closing the page loses what is not saved, and the browser asks first.
- A file whose lines end the Windows way (CRLF) is saved the same way, not turned into the other.

### The editor's tools

On a computer, the bar above the file shows its path and these buttons:

- **Preview** (Markdown files): the file as it reads, with headings, tables, its own images (from beside the file) and links to other files. Click it again to edit. Markdown files open as a preview first.
- **Show as a page** (HTML files): runs the page in a frame sealed off from the app, able to load the files next to it. HTML files open as a page first. The page's link lasts an hour; after that, open the file again.
- **Changes since the last commit**: the file's differences from its last commit, added lines in green and removed ones in red. It says "No changes" when the file matches its last commit or isn't in a git repository. Going to **Preview** or **Changes** and back leaves the text as it was, with its undo history, cursor and place.
- **Word wrap**: wraps long lines instead of scrolling sideways. The choice is remembered.
- **Ask**: asks an agent to change the file, or about it ([below](#ask-an-agent-about-the-file)).
- **Terminal in this folder**: a new shell in the file's folder.
- **Download**.
- **More** (⋯): **Find**, **Replace**, **Go to line**, **Ask about the selection** and **Keyboard shortcuts**, then **Start a session with it**, **Add to a project**, **Show in its folder**, **Show in Finder**, **Show in File Explorer** or **Show in folder** (in the desktop app) and **Copy path**.
- **Save**.

To find text in the file, press Ctrl+F (⌘F on a Mac) while the cursor is in it: a find bar opens at the top, with replace (Ctrl+H, or ⌘⌥F on a Mac). Ctrl+G (⌘⌥G on a Mac) goes to a line.

Right-click in the text (or press the menu key or Shift+F10 for the menu at the cursor) for **Cut**, **Copy**, **Paste**, **Select all**, **Find**, **Replace**, **Go to line** and **Ask about the selection**, which opens [Ask](#ask-an-agent-about-the-file) with the lines you picked quoted in it. **More** → **Keyboard shortcuts** lists every key.

The strip under the text shows where the cursor is (**Ln 12, Col 5**, with how many characters are picked; click it to go to a line), the file's language, its indentation (**Spaces: 2**, **Spaces: 4**, **Tabs**: read from the file; click to pick another for what you type next), **LF** or **CRLF** (how the file's lines end; click to save it with the other) and **Wrap** or **No wrap** (click to switch).

On a phone the bar shows **Back**, the file's name over its folder, **Preview** or **Show as a page**, **Ask an agent** (✨), **Save** (once you change something) and **More** (⋯).

**More** holds **Find**, **Go to line**, **Ask about the selection**, **Word wrap**, **Changes since the last commit**, **Terminal in this folder**, **Download**, **Start a session with it**, **Add to a project**, **Show in its folder**, **Show in Finder**, **Show in File Explorer** or **Show in folder** (in the desktop app) and **Copy path**.

Phones wrap long lines unless you turn **Word wrap** off.

### Ask an agent about the file

Click **Ask** in the editor's bar (✨ on a phone) and say what should change ("Find and fix any bugs", "Add a summary at the top"), or ask a question about the file. The panel opens beside the file (over it on a narrow screen), with examples to start from, and shows the agent and model you picked last on the start page.

- Unsaved changes are saved first, so the agent works on them.
- The agent starts in the file's folder, knows which file you mean, and changes that file itself. You watch each change arrive in the editor as soon as it is written, the changed lines tinted for a moment, with your place in the file kept.
- The conversation goes on in the panel: write back to ask for more. **A new request** starts again, and **Open as a session** opens it in full; it is in your sessions too. On a phone, **See the file** folds the panel away to watch the file, and the bar at the bottom brings it back.
- The panel stays open as you switch between files' tabs, each with its own conversation.
  - It works the same in the Word, Excel, CSV and LaTeX editors, and in notebooks, where the agent changes cells and keeps the outputs of the others.
  - On a PDF, the agent reads it and answers, and you can ask about a passage, an equation or a figure you picked in it ([Ask about a part of a PDF](#ask-about-a-part-of-a-pdf)).
  - As with [asking from an editor](/guide/library#change-it-by-asking-an-agent), the agent's remembered model and permissions stay as they were.

### Edit a file together, live

A text file is edited by everyone who has it open at the same time, live:

- you;
- people with an account on your Hydor (see [Give other people accounts of their own](/guide/app#give-other-people-accounts-of-their-own));
- people who opened an edit link for the file or its folder (see [Share a file or a folder](#share-a-file-or-a-folder)).

Each person's cursor and picked words show in their colour with their name, and what one types shows in the others' editors as it is typed. A bar in the top bar shows who is there, with **Live sync connected** while the connection is up and **Reconnecting…** while it comes back. What an agent writes to the file shows live too.

The file on disk changes only when someone presses **Save** (there is no autosave to disk), and the others then see it saved, with no "changed on disk" warning. [LaTeX](/guide/library#edit-together-live), documents, spreadsheets, slides and diagrams in the Library are edited live the same way, but save themselves.

### Share a file or a folder

To let someone read, or edit, one file or one folder of yours, without giving them anything else: in a file's editor, click **Share with people** (the share button in the top bar, or in its **More** menu), or pick **Share…** in the file's or the folder's menu in the folder.

The Share dialog is the same as for [a project](/guide/projects#share-a-project-with-people): make a link for **Specific person** (their name) or **Anyone with link**, pick how long it works, and, if you like, a **Password (optional)**.

- **View only**: they browse (a folder), view and download what you shared. They cannot change or upload anything.
- **Edit**: they also edit text files in it (a folder's text files, or the one file), live with anyone else who has it open.

Only you and admin accounts can share files and folders. There is no comment role for files.

What a visitor gets:

- A visitor sees only what you shared, never its parent folder or your other files.
- Hidden files and folders (those starting with a dot, such as `.git`) stay out of a folder's link.
- A file over 10 MB is not opened to edit.
- If the file or folder is deleted, its links stop.

Beside the link role, **Hydor accounts** in the dialog gives an account of your Hydor access to it, as to a project.

### When the file changes while you have it open

Agents and terminals change files all the time. Every few seconds (every second while an agent is working) the editor checks the file:

- With nothing unsaved, it puts in the new version by itself, where you are reading: only the lines that changed change, tinted for a moment.
- With unsaved changes of yours, a bar says "The file changed on disk since you opened it." Choose **Reload (discard mine)** to take the new version, or **Overwrite with mine** to save yours over it.

```mermaid
flowchart TD
  A[The editor checks the file every few seconds] --> B{Unsaved changes of yours?}
  B -- No --> C[The new version goes in by itself, changed lines tinted]
  B -- Yes --> D[A bar says the file changed on disk]
  D --> E[Reload and take the new version]
  D --> F[Overwrite and save yours over it]
```

Saving never writes over a newer version without this question.

### Files the editor doesn't edit

- Files over 10 MB: "File is too large to edit here". Download it, or open it in a terminal. (Notebooks may be up to 40 MB.)
- Binary files (anything that isn't text): "Binary file". Download it to open it on your device.
- Other kinds open in a viewer of their own:
  - Word, Excel, CSV and LaTeX files open in editors of their own (the next section).
  - Parquet, Arrow, Feather and JSON Lines files, and CSV and TSV files over 1 MB, open as tables ([Look at data files as tables](#look-at-data-files-as-tables)).
  - Images, PDFs, video, audio and other Office documents show as previews ([See images, PDFs, documents and web pages](#see-images-pdfs-documents-and-web-pages)).

## Edit Word, Excel, CSV and LaTeX files

These files open in the app's own editors for them (the [document editor](/guide/library#documents) and its kin), and saving writes the same file again, in its own format:

- **Word documents** (.docx) open in the document editor, as in Word or Google Docs, on a sheet of their paper.
- **Excel files** (.xlsx), **CSV** and **TSV** files open in the spreadsheet editor, with their sheets and working formulas (and an Excel file's filters, conditional formatting, dropdowns and checkboxes, merged cells, notes and charts). A CSV or TSV file over 1 MB opens as a [table](#look-at-data-files-as-tables) instead.
- **LaTeX files** (.tex) open in the LaTeX editor, the source beside its typeset pages.
  - The files the document reads (chapters it puts in with `\input`, its bibliography) open with it, and it is typeset among the rest of its folder (its pictures, styles and data), which TeX reads but never changes.
  - A chapter opens the document it belongs to (the one it names with `% !TEX root = …` or as a subfile's, else the one in its folder, or a folder or two up, that reads it).
  - With the chapter open, the document's files show in the [files tree](/guide/library#the-files-tree): the files it reads, in their folders, and, greyed, what TeX takes from the folder as it is (its pictures, styles and classes, data), to look at; change those in Files.
  - On a narrow screen, **Files** over the source opens the tree.
  - Comments work as in [LaTeX documents](/guide/library#latex-documents): a file keeps only its text, so the app keeps its comments beside it, by the file's path, saved with **Save**.
  - They go along when you rename or move the file (or its folder) here, and an agent [asked about the file](#ask-an-agent-about-the-file) reads them, answers and resolves them, its answers showing as they come.
  - **Resolve with AI**, on a comment or at the top of **Comments**, sends them to that agent at once ([Resolve comments with AI](/guide/library#resolve-comments-with-ai)).
  - **Compare versions** is for LaTeX documents the app keeps (made with **New** → **LaTeX**, or by an agent), not for a .tex file in a folder.

Change it as in [the document editor](/guide/library#documents), then click **Save** in the bar at the bottom, or press Ctrl+S (⌘S on a Mac); **Discard** goes back to the file as it was.

The bar above has the file's path, **Ask** ([ask an agent](#ask-an-agent-about-the-file)), **Download** and **More** (⋯):

- **Edit as text** (CSV, TSV and LaTeX files), **Show as a table** (CSV and TSV files) or **Show as a preview** (Word and Excel files) shows the file that way instead, with a button in the bar to come back to the editor.
- The Files page's **Start a session with it**, **Add to a project**, **Show in its folder**, **Show in Finder**, **Show in File Explorer** or **Show in folder** (in the desktop app) and **Copy path**.

A file opened at a line, from a search, opens as text.

What saving keeps of the file:

- **CSV and TSV**: the rows and cells you didn't change keep their text exactly as it was, and the file its separator, quotes and line ends. A CSV file holds one sheet's values: when you added formulas, sheets or formatting, the first save asks first, and formulas are saved as the values they give.
- **LaTeX**: only the files you changed are written, each with its own line ends. A file you add in the editor goes into the folder; one you delete goes to the [Trash](#delete-and-put-back).
- **Word and Excel** files are written again from what the editor holds.
  - A Word file's comments, tracked changes, equations, table of contents, header and footer come along, and an Excel file's filters, conditional formatting, dropdowns and checkboxes, merged cells, notes, comments and charts.
  - Where a file has what the editor doesn't keep (a Word file's footnotes, charts, or a header with a picture or a table; an Excel file's pictures, shapes, pivot tables, formatted tables, hyperlinks, named ranges, macros or grouped rows), a bar above says so: "Saving replaces the file without what this editor does not keep", and which.
  - The first save asks before replacing the file, and **Save as a copy**, in that bar, writes your changes to a new file beside it instead ("report (edited).docx").
  - The first time you save a Word or Excel file, the file as it was goes to the [Trash](#delete-and-put-back), where **Put back** brings it back beside the new one.
- A file too long for the editor shows its start, to read only: **Edit as text** or **Show as a preview** shows all of it.

When an agent or a terminal changes the file while it is open, the editor takes the new version if you changed nothing, or asks, as the text editor does: **Reload (discard mine)** or **Overwrite with mine**.

PowerPoint files, older Office files (.doc, .xls, .ppt), OpenDocument files, RTF and EPUB show as a preview, as the next section explains.

## Look at data files as tables

Parquet, Arrow and Feather, JSON Lines and CSV and TSV files open as a table in the file viewer, on the Files page and in the window a file opens in over a session: files ending in .parquet, .arrow, .arrows, .feather, .jsonl, .ndjson, .csv or .tsv. The data files of Hugging Face datasets open the same way.

![A JSON Lines file as a table: its kind, rows and size above it, the search box and Filter, and the page controls below](images/files-git-table.webp)

A CSV or TSV file of up to 1 MB opens in the [spreadsheet editor](#edit-word-excel-csv-and-latex-files) first, with **Show as a table** in **More** (⋯). A bigger one opens as a table, with **Edit as a spreadsheet** and **Edit as text** in **More** (⋯).

- **A big file opens at once.** Hydor reads one page of rows at a time, and only the columns shown, never the whole file: a 1 GB Parquet file shows its first rows in a fraction of a second.
  - A JSON Lines, CSV or TSV file shows its first rows at once too, and is counted in the background ("about 5,000,000 rows · counting…").
  - The line above the table says what the file is: its kind, how it is compressed, its rows and columns and its size.
  - Pick 50, 100 or 250 rows to a page; the arrows below go to the first, previous, next and last page, and **Go to row** jumps to a row.
- **Sort** by clicking a column's name: ascending, then descending, then off again. The ⋯ in a column's heading has the same, and **Hide this column**.
- **Filter** with the search box, which keeps the rows where any column holds your words, and with **Filter**: pick a column, what to ask of it (for numbers "≥", for dates "is on or after", for text "contains") and a value.
  - Each filter shows as a chip above the table, with an ✕ to remove it, and a row has to pass all of them.
  - Sorting and filtering read the file through in the background: a thin bar above the table and "Reading the file… 42%" say how far it has got, and a filter shows its rows as they are found ("≥ 1,203 rows match" until it is done).
  - A table of more than a million rows shows only its first 10,000 rows in the sorted order, and says so.
- **Columns** opens a panel with each column's type, how many of its values are empty, how many are different, and a small histogram of its numbers or dates, or its commonest values when it holds words.
  - Open a column for its smallest, largest and mean.
  - A file of more than 3,000,000 rows is read in part (spread through a Parquet or Arrow file, the first rows of a text file), and the column says so.
  - **Shown columns** picks the columns the table has; one with more than 40 starts with the first 40.
- **Nested values**, the lists and records in Parquet, Arrow and JSON Lines files, show folded to one line: `{3}` or `[5]` for how many parts, then the first of them.
  - Click a cell to read it in full: a nested value opens as a tree you fold and unfold, **Copy** copies it, and **Show only this value** or **Hide this value** adds a filter.
  - Text over 1,000 characters is cut in the table.
- **Ask about this data** (above the table) starts a session with the file attached. Its message box starts with the file's rows and columns, and the filters you had on, for you to go on from.

The table follows the file: when an agent or a program writes it, it is read again.

A JSON Lines file's columns come from lines taken at its start and through it (a key that first appears later is not a column), and a CSV's names from its first line and its types from its first 500 rows.

Feather version 1 files, an Arrow file kept as one record batch of more than 768 MB, compressed text files (.gz, .zst) and a .json file that is one array do not open as tables: the file opens as it did before, or the table says why it cannot.

## See images, PDFs, documents and web pages

The file viewer shows files as they look:

- **Images** (PNG, JPEG, GIF, WebP, SVG, ICO, BMP, AVIF): shown whole, on a checkerboard where they are see-through. **Edit** at the top opens one in the picture editor ([Edit pictures and videos](/guide/library#edit-pictures-and-videos)).
- **PDFs**: local PDFs open in Hydor’s reader on every device, including in the panel beside a session’s conversation.
  - By default, pages open at 50% of the available reading width and scroll continuously.
  - Enter a page number to jump there, or use **Previous page** and **Next page** to step through the PDF.
  - Select the zoom percentage to open **View**, with **Continuous scrolling**, **Single page**, **Fit page** and **Fit width**. On a phone or tablet, you can also pinch or double-tap to zoom.
  - Use **Highlight** to mark passages and keep notes (see [Read and highlight a PDF](#read-and-highlight-a-pdf)) or **Fill & sign** to fill in and sign the PDF (see [Fill in and sign a PDF](#fill-in-and-sign-a-pdf)).
  - Use **Open the PDF** in the reading bar to open the original in a new tab, where you can follow links in the PDF or print it.
- **Video** (MP4, WebM, MOV and M4V; MKV and OGV where your browser plays them): in the app's own player (see [Watch a video](#watch-a-video) below); **Edit** at the top opens an MP4, MOV, M4V or WebM one in the video editor. **Audio** (MP3, WAV, OGG) plays in place.
- **Office documents**: PowerPoint (.pptx, .ppt), older Word and Excel files (.doc, .xls and the like), OpenDocument (.odt, .ods, .odp), RTF and EPUB; and Word (.docx) and Excel (.xlsx) files from **More** (⋯) → **Show as a preview** in their editors. A switch at the top picks the view:
  - **Slides** (PowerPoint files: .pptx and its macro, slide-show and template kinds): each slide as it looks, drawn as the slide editor draws slides, with its pictures, shapes, tables, charts and background in place, its number above it and its speaker notes under it.
    - Where this computer lacks a font the deck uses, the words of a box that need more room than it has are made a little smaller, so none are cut off.
  - **Pages**: the document as LibreOffice lays it out, page by page ("Laying out the pages…" the first time). This view is there only when LibreOffice is installed on this computer, and not for EPUB books.
  - **Text**: its text, sheets and slides as the app reads them.

  A PowerPoint file opens on **Slides**, on a phone too. Other documents open on **Pages** when LibreOffice is installed, but phones start on **Text**, which scrolls and zooms better there.

  If a deck's slides can't be drawn, it opens on **Text** and says why. If a document can't be read, it says "No preview for this file": download it instead.
- **Markdown** and **HTML**: see **Preview** and **Show as a page** above.

**Download** is always in the bar.

### Watch a video

A video opens in the app's own player, which fills the viewer:

- **Play and pause**: the round button in the middle, the button at the bottom left, a click on the picture, or Space (K works too). A double click on the picture fills the screen.
- **Move through it**: drag along the bar at the bottom, or click a point on it; resting the pointer on the bar shows the time there, and its paler part is what has loaded.
  - ← and → move 5 seconds, J and L 10 seconds, Home and End go to the start and the end.
  - 0 to 9 jump to that tenth of the video, and , and . step one frame while it is paused.
- **Sound**: the speaker mutes and unmutes it (M). On a computer, rest the pointer on the speaker for a volume slider; ↑ and ↓ change the volume too.
- **Speed**: the **1×** button picks from 0.5× to 2× (**Normal** is 1×).
- **Loop** plays it again from the start each time it ends, **Picture in picture** keeps it playing in a small window over everything else (where your browser has it), **Download** saves the file, and **Full screen** (F) fills the screen; the same button, or Esc, comes back.
- The controls fade while it plays and come back when you move the pointer. The player remembers your volume and speed for the next video.
- **On a phone**: tap the picture to show or hide the controls, and double-tap its left or right side to go back or forward 10 seconds. On an iPhone, full screen uses the phone's own video player.
- A video your browser can't play (MKV and AVI files often use codecs browsers don't) says "This video can’t play here", with **Download** to watch it in a video app.

## Fill in and sign a PDF

Open a PDF and press **Fill & sign** at the top (on a phone, the pen beside its name). Its pages show as paper, with its form's fields over them in light blue:

- **Fields**: type in a text box, tick a checkbox, pick a radio button, a dropdown's choice or a list's choices. A field the form locks (read-only, or locked by a digital signature already in the file) can't be changed.
- **A click on a page** puts what the toolbar holds there: **Text** (a box to type in, the usual), **Tick**, **Cross** or **Date** (today's date, which you can change). Click blank after blank: each click starts the next one. This is how you fill in a form that is only printed lines and boxes, or a scanned one.
- **Signature** puts one of your saved signatures on the page with one tap, or one you draw, type or upload there (tick **Keep it for later** to save it; see [Signatures](/guide/library#signatures)). A form's own signature field says **Sign here**: tap it, and the signature goes into its box.
- **Move and size**: drag a tick, a cross or a signature to move it, and its blue corner to size it. A text box moves by the handle at its left, and **A−** and **A+** over it make its words smaller or larger. The bin over each, or Delete, takes it away.
- **Zoom**: pinch on a phone or tablet; on a computer, Ctrl with the mouse wheel, or Ctrl+= and Ctrl+−. **Fit width** (or Ctrl+0) goes back.

**Save** writes a copy beside the file, "name (filled).pdf", and opens it. The arrow beside it has **Save a copy beside it** and **Replace the file**, whose old version goes to the [Trash](#delete-and-put-back). **Close** leaves without saving, asking first when you changed something.

The fields keep your values as a form's own fields, so any PDF viewer shows them and they can still be changed there, in fonts that hold your words (Greek and Chinese too). What you placed is drawn onto the pages. The file's own bytes stay as they were, with the changes after them, so:

- a **digitally signed** PDF stays valid when you only fill in its fields. Text, ticks or a signature placed on its pages show in other viewers as a change made after signing;
- a PDF **protected** by its owner (it opens without a password but limits changes) is filled in only as far as it allows. One that needs a password to open can't be filled in here.

What it can't do:

- **XFA forms** (made with Adobe LiveCycle Designer, often by governments): their fields fill in only in Adobe Acrobat or Reader. You can still type and sign on their pages.
- **Scanned forms** have no fields and no words to find: your text and ticks go where you click.
- A drawn signature is a picture of your signature, not a digital signature that proves who signed.
- Nothing here takes words out of a PDF for good. White boxes, which agents can put over words, hide them from the eye only: the words stay in the file.

Agents fill in, write on and change PDFs too, with their own tools: see [Documents, images, videos and voice](/guide/documents-voice#pdfs).

## Read and highlight a PDF

In the PDF reader, press **Highlight** at the top (the marker icon on a phone). You can select words directly on the page. A PDF you’ve already highlighted in Hydor opens with **Highlight** active, so your notes are there when you come back. **Close Highlight** returns you to reading.

- **Highlight words**: select them with the mouse, or on a phone press and hold a word and drag the handles. A small bar comes up:
  - One of its four colours (yellow, green, blue or pink) highlights them.
  - **Note** highlights them and opens a note to write.
  - **Ask** asks an agent about them ([below](#ask-about-a-part-of-a-pdf)).
  - **Copy** copies them, a word broken over a line's end put back together.
  - A selection runs from one column of a paper into the next, as you read it.
- **Highlight a figure or an equation**: press **Select an area** and drag a box around it; on a computer, hold Alt and drag, without the button. The same bar comes up for that part of the page, which is kept as a picture of it.
  - **Copy** copies the picture, or its words where the browser doesn't let a page copy pictures.
- **Change a highlight**: click it for its bar, to pick another colour, **Edit note**, **Ask**, **Copy** or delete it (the bin, or Delete; **Undo** in the message that follows brings it back). Resting the pointer on a highlight shows its note, and a small dot marks the ones that have one. Highlighting the same words again changes their colour.
- **Zoom**: pinch on a phone or tablet; on a computer, Ctrl with the mouse wheel, or Ctrl+= and Ctrl+−. Open **View** from the zoom percentage to choose **Fit page** or **Fit width**. Ctrl+0 also fits the width.
  - Highlights stay on their words at any size.
  - On a phone or tablet, a double tap zooms in where you tap and back again.

A page that is only a picture (a scan) has no words to select: highlight its parts with **Select an area**. Words that run up or down a page (a page turned sideways) can't be selected either. Highlights other apps saved in a PDF show on its pages, but not in **Notes**.

### Your notes

**Notes** lists your highlights beside the pages (as a sheet from the bottom on a phone), page by page: each one's words or the picture of its area, its note, which you write or change right there, and its colour. Click one to go to it on its page; the bin deletes it, and ✨ asks an agent about it.

The app keeps your highlights and notes beside the file, by its path: the PDF itself doesn't change. They go along when you rename or move the file (or its folder) here, and a file moved some other way (in a terminal, by an agent) finds its notes again by its contents when you open it.

When the file itself changes (a paper you typeset again), each highlight is found again by its words, on another page too; one whose words are no longer in it stays where it was, marked "The file changed, and these words are not in it now".

**More** (⋯) in Notes has:

- **Keep in a project**: your highlights and notes go into a project's [knowledge](/guide/projects#memory) as one document named after the paper ("Sparse Retrieval with Learned Term Weights (notes).md", say): the paper's title, then each highlight's words (a line for an area) and your note, page by page, so the project's sessions find them when they search its documents.
  - The project whose folder holds the PDF comes first.
  - The document follows every change you make to the notes; **Open the project's knowledge** shows it there, and **Stop keeping them there** takes it out.
- **Save into the PDF**: writes the highlights into the file as its own, each note as its highlight's comment, so other PDF apps show them.
  - **Save a copy beside it** writes "name (highlighted).pdf", which keeps your notes too; **Replace the file** writes over it, its old version to the [Trash](#delete-and-put-back).
  - Saving again puts them in as they are then, in place of the ones saved before.
  - A file whose owner forbids comments, or one certified against them, can't take them: they stay beside it.
- **Copy all**: the notes as text, to paste elsewhere.

### Ask about a part of a PDF

**Ask** on the bar opens [Ask an agent](#ask-an-agent-about-the-file) beside the PDF (over it on a narrow screen) with what you picked: the words, or a picture of the area, and its page.

Pick an example ("Explain this passage", "What does this equation say?", "How does this compare with my approach?", "Sum up this section") or write your own question; the agent can read the whole PDF too. While a conversation about the file is going on, **Ask** puts the part into its message box instead, so you ask about it next.

Agents also read your highlights and notes of a PDF when you ask them to ("sum up my highlights of this paper").

## Find a file by name

Press Ctrl+P (⌘P on a Mac) on any page. "Go to file in …" searches the folder open in Files by name: type a few letters of the name in order (`invq3` finds `invoices/q3-report.xlsx`). Files whose own name holds what you typed come first. Move with ↑ and ↓, open with Enter or a click. It lists up to 60 files, hidden ones included.

The search box (Ctrl+K, ⌘K on a Mac) finds files by name too, from the same folder, once you type two letters.

## Search files

To search names and contents throughout a folder, type in **Filter** and press Enter, or go to [Search in files](/search).

![A search for "discount" in a folder: the file with that name first, then the matching lines in each file with the word marked](images/files-git-search.webp)

1. Type what to look for in "Search names and the text inside files". Results come as you type.
2. Under the field, **In** says where it searches: at first the folder you came from. Click it to search somewhere else: a project's folder, a pinned folder, one sessions worked in, your **Home folder**, or any folder you find by name or type the path of.
3. Narrow it down if you like:
   - **All kinds of files** picks the kind: **Text and notes**, **Code**, **Data and settings**, **Web pages** or **Notebooks**. Or type names like these in the same menu, separated by commas (`*.md, *.py`); a `!` in front leaves those out (`!dist/**`).
   - **Hidden files too** searches files and folders whose names start with a dot.
   - In the field, **Match case** matches capitals exactly (without it, a search in lower case ignores case, and one with a capital letter in it matches case), and **Regular expression** reads what you type as a pattern (`colou?r`) instead of plain text.

The results come in two parts:

- **Files by that name**: up to 30 files whose names hold what you typed, each with its folder.
- **Inside files**: the matching lines, grouped by file, each file with its number of matches. Click a line to open the file at that line, or a file's name to open it.

Each result's **More** (⋯) has **Show in its folder**, **Show in Finder**, **Show in File Explorer** or **Show in folder** (in the desktop app), **Start a session with it**, **Add to a project** and the rest of a file's menu.

The search is in the page's address, so Back and a reload keep it. It skips files the folder's `.gitignore` leaves out and files over 4 MB. It stops at 50 matches in a file and 1,000 in all, or after 15 seconds, and shows the first 30 matching lines of each file. PDF, Word and other documents are found by their names, not the text inside them; for agents to search inside them, add them to [knowledge](/guide/projects#shared-knowledge-documents-every-session-can-search).

## Run a Jupyter notebook

A notebook (`.ipynb`) opens as a notebook: its cells, each with its output. The bar at the top holds the kernel button, **Run all cells**, **Interrupt (I, I)**, **Restart the kernel (0, 0)**, **Clear all outputs**, **View the notebook file (JSON)**, **Download**, **Ask** (see [Ask an agent about the file](#ask-an-agent-about-the-file)) and **Save**. On a phone, the less used ones are under **More**: **Restart the kernel**, **Restart and run all**, **Clear all outputs**, **View the file (JSON)** and **Download**.

![A notebook: its cells with their outputs, and the bar above with the kernel button, the run buttons and Save](images/files-git-notebook.webp)

Make one with **New** → **New notebook** in a folder (see [Make a file or folder](/guide/files-git#make-a-file-or-folder)), or ask an agent for one: it writes the notebook, runs it from the top so its outputs are there, sets up an environment to run it in when none fits, and hands it over as a card that opens it here.

### Pick where the code runs

The kernel button (a dot and a name, or "No kernel") opens **Run this notebook with**: the Python environments on this computer. It lists:

- virtual environments named `.venv`, `venv` or `env` in the notebook's folder or the folders above it;
- conda environments;
- the system Python;
- Jupyter kernels registered here (other languages too).

Each shows its version, and the one the notebook asks for (or a virtual environment beside it) is marked **suggested**.

- An environment marked "needs ipykernel" has an **Install** button: it runs `pip install ipykernel` in that environment, after you confirm, and nothing else in it changes.
- Running a cell with no kernel yet starts one in the suggested environment. If that fails, the list opens so you can pick another.
- With a kernel running, the button's menu shows its state (Starting, Idle, Running, Restarting or Stopped), when it started, and **Interrupt**, **Restart** and **Shut down**. Picking another environment asks first, since the running kernel's variables are lost.

Kernels keep running after you close the notebook, and through restarts of the app: open it again and the outputs of what ran meanwhile are there. Shut one down from its menu, or from the [System](/system) page, where running kernels are listed.

### Write and run cells

A cell is **Code**, **Text** (Markdown) or **Raw**. Click a code cell to edit it, or double-click a text cell. While a cell runs it shows `[*]` and a timer; afterwards its run number, `[3]`.

- Point at a code cell and a run button takes the place of its number ("Run (Shift+Enter)": it runs the cell and goes to the next; while the cell runs, it interrupts the kernel).
  - Its tools show in the corner: **Edit** (text cells), the cell type, **Move up**, **Move down**, **Add a cell below**, **Delete the cell** and **More for this cell** (⋯, the cell's menu, below).
  - On a phone, tap a cell: its tools show above it, **Run** included.
- On a computer, pointing between two cells shows **+ Code** and **+ Text**. The same two buttons sit below the last cell.
- **The cell's menu**: right-click a cell (or its ⋯ in the corner, which is how it opens on a phone). It has:
  - **Run this cell**, **Run all above**, **Run this and below** and **Run all below** (code cells only run);
  - **Cut**, **Copy**, **Paste below**, **Paste above**, **Duplicate**, **Split at the cursor** (while you edit the cell, with the cursor where it should split) and **Merge with the next cell**;
  - **Add a cell above** and **below**, **Move up** and **down**, **Cell type**, **Clear the output**, **Fold the output** or **Show the output**, and **Delete the cell**;
  - each with its key.
  - Cut, copied and duplicated cells keep their outputs; a paste may go into another notebook while the app is open. Splitting or merging clears the outputs of the cells it makes.
- **Several cells together**: Shift+↑ / Shift+↓ (or Shift+click) picks the cells between where you started and where you are, shown tinted; the menu, **Copy**, **Cut**, **Duplicate**, **Merge** and D, D then work on all of them. Esc lets go.
- **Fold an output**: the small arrows by a cell's number (or **Fold the output** in its menu) hide its output behind "Output hidden"; click that to show it again. It is kept in the notebook's file (as Jupyter does), so it stays folded when you open it again.
- When code asks for input (Python's `input()`), a field appears under the cell: "Type, then Enter". Passwords stay hidden.
- While you edit code, Tab after a name asks the running kernel for completions.

Outputs show text, errors in colour, images and charts, tables, HTML (in a sealed-off frame), Markdown and formulas. "Interactive widgets do not run here", and neither does JavaScript output. Progress bars show as they last stood, and text a cell prints bit by bit shows as one block, as in Jupyter.

### Keys

While you edit a cell:

- Shift+Enter: run it and go to the next cell (a new one after the last).
- Ctrl+Enter (⌘Enter on a Mac): run it and stay.
- Alt+Enter: run it and add a cell below.
- Ctrl+Shift+Enter: run it and the cells below it.
- Ctrl+Shift+- (⌘⇧-): split the cell at the cursor.
- Esc: stop editing.

When no cell is being edited:

- Enter: edit the selected cell. ↑ / ↓ (or K / J): move between cells. Shift+↑ / ↓: pick several.
- A / B: add a cell above / below. D, D: delete the cell (or the cells picked). Z: bring back the cells deleted last; press it again for the ones before.
- C / X: copy / cut the cell (or the cells picked). V / Shift+V: paste below / above. Shift+M: merge the cell with the next (or the cells picked together). Ctrl+Shift+Enter: run this cell and the ones below it.
- M, Y, R: make the cell Text, Code or Raw.
- I, I: interrupt the kernel. 0, 0: restart it.

**More** (⋯) in the bar above the notebook has **Run all cells**, **Run all above**, **Run this and below** and **Run all below** (those last three for the cell picked), **Restart the kernel**, **Restart and run all**, **Clear all outputs**, **Outline** and **Keyboard shortcuts**.

**Outline** shows the headings of the text cells (the lines that start with #) in a list beside the cells (a sheet on a phone): click one to go to its cell. **Keyboard shortcuts** lists every key.

A cell run while the kernel is still starting waits for it, and runs when it is ready.

Ctrl+S (⌘S on a Mac) saves. As with other files, if the notebook changes on disk while you have unsaved changes, a bar offers **Reload (discard mine)** or **Overwrite with mine**. **View the notebook file (JSON)** shows the file as text in the editor; **Open as a notebook** goes back.

## See your repositories on the Git page

Open **Git** on the rail or go to [Git](/git). Click the repository name in the sidebar to see your repositories, most recently used first.

- those your sessions worked in (a session's folder, or a file a session edited; throwaway places such as `/tmp` are left out);
- those you added yourself.

Type a name or folder in the search field to narrow the list.

![The list of repositories, each with its branch and marks for changes and commits to push, and the open repository's name, branch and tabs](images/files-git-repos.webp)

The first time you open the Git page, a short tour written for people new to Git shows you around. It comes while tips are on, after the welcome tour.

A card in plain words says what Git is (save points for a folder: commits, in a repository), then each part of the page lights up in turn with a card of its own: your repositories, **Changes**, **Commit**, keeping a copy online (**Push** and **Pull**), **History**, **Branches**, and that you can just ask an agent.

Move with **Next** and **Back**; **Done** ends it, and **Skip** or Esc closes it sooner. **Show me around** (the compass button beside Refresh) starts it again any time.

Each repository shows its name and branch, and small marks when there is something to do:

- **● 3**: three files changed and not committed yet.
- **↑ 2**: two commits to push. **↓ 1**: one commit to pull.
- **Merging** or **Rebasing**: a merge stopped on files that clash (see [When a merge stops on conflicts](/guide/files-git#when-a-merge-stops-on-conflicts)).
- On the right, how long ago the last commit was made.

At the top of the page, **Fetch every repository’s remote** (the cloud) asks every remote what is new, and **Refresh** reads the list again.

Pick a repository and use the button below its name to switch branches. The sidebar shows how your branch compares with the remote, **Sync**, the ⋯ menu, changed files and the commit message. These stay together as you switch between **Changes**, **History**, **Branches** and **Stashes**.

- On a computer the repository you used last opens when you come to the page.
- In a small window or on a phone, tap the bar with the repository and branch names to open the sidebar. Pick a file to see its changes, or close the sidebar to return.
- On a phone, pick a repository from the list first. The back arrow in the sidebar returns to that list.

### Add a repository

**Add** at the top of the page has two ways:

- **Add a folder on this computer**: type or pick a project's folder and click **Add**. A folder inside a repository adds that repository. A folder git doesn't keep yet can start a repository of its own: **Start a repository here** (git's `git init`).
- **Clone from a link**: paste the address of a repository on GitHub, GitLab or another git server (`https://…`, `ssh://…` or `git@host:owner/project`).
  - **Where it goes** suggests a folder of its own (in `~/code` if you have one); it must not exist yet, or be empty.
  - **Clone** shows how far it got; you can close the dialog and it carries on. The repository opens when it is done.

What you add stays on the list until you take it off: ⋯ → **Remove from the list**. Its folder stays as it is.

## Sync with the remote

The remote is where the repository is shared, such as GitHub. The line under the branch says where yours stands: "2 to push · 1 to pull · fetched 5m ago", **Up to date**, **Not on the remote yet** or **No remote**.

![Sync with its arrow for the commit to push, and the menu behind the ⋯ button: Fetch, Pull, Push, Open a terminal here, Remotes and Push tags](images/files-git-sync.webp)

**Sync** does what is needed in one click: it asks the remote what is new, brings those commits in, then sends yours up. Its arrows show how many go each way (**Sync ↑2 ↓1**). A branch the remote doesn't have yet shows **Publish branch** instead: it puts the branch there and keeps the two in step from then on.

When your branch and the remote's have both moved on, Sync changes nothing yet and asks how to put them together:

- **Put my commits on top**: your commits go after the remote's, as if you had made them later, so the history stays one straight line (git calls this a rebase).
- **Merge**: a merge commit joins the two lines; every commit stays as it was.

Then Sync sends yours up. If both sides changed the same lines, it stops so you can settle them (see [When a merge stops on conflicts](/guide/files-git#when-a-merge-stops-on-conflicts)). If your uncommitted changes touch files that changed on the remote, it says so: commit them or put them aside in a stash first.

```mermaid
flowchart TD
  A[Click Sync] --> B[Ask the remote what is new]
  B --> C{Did both sides move on?}
  C -- No --> D[Bring in the new commits]
  C -- Yes --> E[Ask how to put them together]
  E --> F[Put my commits on top or Merge]
  D --> G{Same lines changed on both sides?}
  F --> G
  G -- Yes --> H[Stop so you can settle the files]
  G -- No --> I[Send your commits up]
```

The ⋯ menu has the steps one at a time, and the rest:

- **Fetch** asks the remote what is new without changing anything here. **Pull** brings it in (when both sides moved on, it asks the same question). **Push** sends your commits up.
- **Open a terminal here**, **Show in Files**, **Show in Finder**, **Show in File Explorer** or **Show in folder** (in the desktop app) and **Copy path**.
- **Remotes**: the repository's remotes and their addresses. A repository without one says **No remote · Add one**: paste an address and click **Add remote** (it is called origin), then **Publish branch**.
- **Push tags**, when the repository has tags.

When something doesn't go through, a red box says what happened, in plain words when it can, with **What git said** for git's own message.

The app's git never asks for a password: pushing and pulling use this computer's SSH keys or saved git credentials, and say so when those don't work without a prompt.

## Commit changes

**Changes** lists every file changed since the last commit, with the letters the Files page uses (see [What the letters beside files mean](/guide/files-git#what-the-letters-beside-files-mean)), its name in bold with its folder after it, and the lines added and removed.

![The Changes tab: each changed file with its letter and the lines added and removed, the box that puts it in the commit, and the summary, description, Write message, Commit and Commit & push below](images/files-git-commit.webp)

The arrows below the diff move between files. Click a file to see its changes beside the list (on a phone, on a page of their own). Where there is room, **Unified** and **Side by side** show the old and new lines one under the other or next to each other.

Hydor selects all changed files at first. The two groups show which files will go into the next commit and which will stay out. Tick or untick a file, use the button above its diff or change the whole group at once. This selection leaves Git’s staging area alone until you commit.

- **Discard this part**, at the top of each part of a file's changes, puts just those lines back as they were in the last commit (after a question).
- A file's ⋯ menu:
  - **Open the file**, **Show in Files**, **Show in Finder**, **Show in File Explorer** or **Show in folder** (in the desktop app).
  - **Discard the changes** (for a new file, **Delete the new file**; both ask first and can't be undone).
  - **Ignore it** (a new file) or **Stop tracking and ignore** (a file git keeps: the next commit takes it out of the repository, and it stays on this computer). Both add it to `.gitignore`.
- The box icon beside the commit message puts every change aside in a stash (see [Put changes aside with a stash](/guide/files-git#put-changes-aside-with-a-stash)).

To commit, at the bottom of the list:

1. Write a summary of the change, and a description if it needs one. Or click **Write message**: the [helper model](/settings?s=models&find=Helper%20model) reads the changes you ticked and drafts both, in the style of the repository's recent commits.
2. Click **Commit**, or **Commit & push** to send it to the remote straight away (that publishes the branch if the remote doesn't have it yet). Ctrl+Enter commits too.

Only the ticked files go in, even if others were staged elsewhere.

**Amend the last commit** shows while no remote has the last commit yet: tick it to change that commit instead of making a new one. Its message fills in for you to edit, the files you tick join it, and the buttons become **Amend** and **Amend & push**.

When everything is committed, Changes says **Nothing to commit** and shows the last commit: click it to open it in History.

## When a merge stops on conflicts

When both sides changed the same lines (a Sync that brings commits in, merging a branch, reverting a commit), git stops part way, and the repository says so below its tabs: "Merging origin/main into main stopped: 1 file clashes". The files that clash are listed there and marked **C** in Changes; click one to see it.

In each such file, git has put both versions between markers: `<<<<<<<` and yours, `=======`, then theirs up to `>>>>>>>`. Open the file, keep what should stay and delete the markers. A file shows as settled, with a tick, once no markers are left. Then:

- **Ask an agent to resolve them** opens the start page with a prompt for this repository: an agent settles the files, checks that they still work and tells you what it chose. Nothing starts until you send it.
- **Continue**, once every file is settled, finishes what stopped (the merge's commit, or the rest of your commits put on top).
- **Stop the merge** (or **Stop putting them on top**, **Stop the revert**) puts everything back as it was before it began, after a question. What you changed to settle the files is lost.

Until then, Sync and the commit box wait: Continue makes the commit.

## Look through the history

**History** lists the commits, newest first, with a graph on the left of how branches split and join: each line is a branch and each dot a commit; a ring is a commit the remote doesn't have yet. Labels show the branches (yours outlined), the remote's branches (with a cloud) and the tags on each commit, then its message, who made it and when.

![The History tab with every branch: the graph on the left, labels for branches and tags, and a commit open beside it with its message, author, hash and the files it changed](images/files-git-history.webp)

- **This branch** shows the history that led to the branch you are on; **All branches** shows every branch's, the remote's too.
- **Find a commit** finds commits by words in their message, their author's name or address, or their hash.
- **Find what broke it**, the button beside it, has an agent find the commit that broke something (see [Find what broke it](#find-what-broke-it)).
- **Load more**, at the end, shows older commits.

Click a commit to open it beside the list (on a phone, on a page of its own): its whole message, author, date and hash (click the hash to copy it), the branches and tags on it, and the files it changed, each opening to its diff. A merge says which commits it joined.

- **Explain** opens the start page with a prompt that asks an agent to explain the commit in plain words.
- **Undo this commit** shows on the last commit while no remote has it: the commit goes away, and what it changed goes back to Changes, ready to commit again.
- The ⋯ menu also has:
  - **Copy hash**.
  - **Find what broke it** (from this commit, as where it last worked).
  - **New branch from here** (a branch that starts at this commit; you switch to it).
  - **Tag this commit** (a name such as `v1.2.0` and, if you like, a message; **Push tags** in the repository's ⋯ menu sends tags to the remote).
  - **Revert this commit**: a new commit that undoes what this one changed, after a question. The commit itself stays in the history.

### Find what broke it

When something worked in an earlier version and is broken now, open the commit where it last worked and choose **Find what broke it** in its ⋯ menu, or select the **Find what broke it** button beside **Find a commit**. Its form asks:

- **Worked at**: that commit (by its tag when it has one), or else the latest tag; any tag, branch or commit works, and the commit it stands for shows under it.
- **Broken at**: `HEAD` to start.
- **What is broken**, in your words, and **How to check (optional)**: a command that fails while it is broken.
- **Run by**: the agent that does it.

**Start** opens a new session in a worktree of the repository, so your own copy stays as it is. Its agent writes a check, tries it at both ends, runs git bisect to find the first commit where it broke, and explains what in that commit broke it and why, with a fix to suggest. See [Find what broke it](/guide/engineering#find-what-broke-it).

## Work with branches

Click the branch's name under the repository's to switch: the branches here come first, newest first, with ↑↓ against their branch on the remote, then those **Only on the remote**. Type to find one; a name that is no branch yet offers **New branch “…” from here**.

With uncommitted changes the app asks first: they come along, and if they clash with that branch, git refuses and nothing changes. A branch only on the remote becomes a branch here that tracks it.

![The Branches tab: the branch you are on, the other branches with their marks and a Switch button, and the remote's branches under Only on the remote](images/files-git-branches.webp)

**Branches** shows the branch you are on first, then the others, each with its last commit and marks: **merged** (its work is in your branch already), **only here** (not on the remote), **gone from the remote**, and ↑↓ against its branch on the remote. **New branch** makes one from where you are and switches to it. Each branch has **Switch** and a ⋯ menu:

- **Merge into** *your branch*: its work joins yours. If both changed the same lines, the merge stops so you can settle them.
- **Compare with** *your branch*: the commits each has that the other lacks. Click one to open it.
- **Publish** puts a branch that is only here on the remote.
- **Rename**: its branch on the remote keeps its name.
- **Delete**: a merged branch goes at once, as nothing is lost. For one not merged, the question lists the commits no other branch has, and **Delete anyway** deletes it with them.

Folded under **Only on the remote** are the remote's branches with none here: **Check out** makes one here that tracks it, and switches to it.

## Put changes aside with a stash

A stash puts your uncommitted changes aside, so you can work on something else and bring them back later. **Stash changes** (on the **Stashes** tab, or the box icon at the top of Changes) asks what the changes are and whether to **Take new files too**; the files then go back to how they were at the last commit.

![The Stashes tab: a stash with its message, branch and time, and what it holds, with Apply and remove, Apply and the bin](images/files-git-stash.webp)

**Stashes** lists them with their message, the branch they were made on, when, and how many files. Click one to see what it holds, file by file:

- **Apply and remove** brings the changes back and takes the stash off the list.
- **Apply** brings them back and keeps the stash.
- The bin drops it, after a question. This can't be undone.

If the changes clash with what the files hold now, the files that clash are marked **C** in Changes: settle them as after a merge, and commit.

## Open a pull request from a session

A pull request asks the people who look after a repository to take a branch's changes in. You can open one on GitHub or Gitea straight from the session that made the changes.

What it needs:

- A GitHub or Gitea account in [Settings → App → Source control](/settings?s=scm) for the server the repository lives on (see [Add a GitHub or Gitea account](/guide/devices#add-a-github-or-gitea-account)).
- The session's folder is in a git repository with a remote, on a branch of its own. A session working on the main branch itself can't open one: start the session in a worktree (a separate copy of the repository on a new branch), or switch to a new branch first.

To open one:

1. In the session's menu (⋯), choose **Folder and code** → **Open a pull request**.
2. The dialog shows the branch and where it goes (`my-branch → main on owner/repo`), how many commits and files it holds, and whether the branch is pushed ("the branch is pushed when you open it" if not).
3. If there are uncommitted changes, tick **Commit the … uncommitted changes first, with the title as the message** to include them. Otherwise they stay out. (It's ticked for you when the branch has no commits yet.)
4. Write a title and a description (Markdown), or click **Write it for me**: the [helper model](/settings?s=models&find=Helper%20model) reads the commits, the changes and the task the session was given, and writes both. It needs at least one commit.
5. Tick **Draft** to open it as a draft. (Gitea marks a draft with "WIP:" before the title.)
6. Click **Open pull request**. The app pushes the branch, opens the pull request, links it to the session and opens it in a new tab.

If the branch already has an open pull request, the dialog says so and offers **Link it to this session**. To link any other one, click **Link a pull request that already exists…**, paste its address and click **Link**.

### Follow a pull request

Once linked, the pull request's number shows beside the session in the sidebar and in the session's header, with an icon for its state (open, draft, merged or closed) and a dot for its checks (the tests the server runs on it: running, passed or failed). The app checks every few minutes, and tells you when it is merged or its checks finish.

Click the number in the header (or **Pull request #12** in the session's menu → **Folder and code**) for its dialog:

- **Open on GitHub** (or Gitea).
- **Review the changes**: the review page, below.
- **Check now**: asks for its state and checks at once.
- **Unlink**: takes it off the session (the pull request itself stays).

## Review what a branch changes

The review page shows everything a session's branch changes since it left its base branch, committed or not, new files included. Open it from the session's menu (⋯) → **Folder and code** → **Review the changes**, from a pull request's dialog, or from a worktree's dialog (**Review its changes**).

At the top: "Review:" and the session's title, the branch and its base, how many files and how many are "not committed", a link to the pull request if there is one, and **Session** to go back.

Each changed file shows its status letter (A added, M changed, D deleted, R renamed), its path, a "not committed" tag where that applies, the lines added and removed, and its changes below.

- Tick **Viewed** on a file you've read: it folds away and counts towards "… of … viewed". The mark lasts until the file changes again, and is kept in this browser.
- On a wide screen, a list of the files sits on the left with a progress bar: click a file to jump to it.
- **Guide me through it**: the [helper model](/settings?s=models&find=Helper%20model) reads the changes and writes a short summary, an order that is easy to follow (the core idea first, then what uses it, tests and documentation last) and a note on each file about what changed and what to look at closely.
  - Then **Guided order** and **By path** switch between that order and the files by name.
  - The guide is kept for exactly these changes, so it is there next time until the branch changes.
- **Reload** reads the changes again.

New files git doesn't track yet are shown when they are small text files. Binary files say "A binary file: no text changes to show."

## Use the terminal

Click **System**, then **Terminal**, or go to [Terminal](/terminal): real shells on this computer. If none is open, one starts in your home folder.

![The Terminal page: two shell tabs and the output of git commands in the selected tab](images/files-git-terminal.webp)

Shell tabs and their names remain available even when your computer does not use a UTF-8 locale.

- Each terminal is a tab, named after its folder and the program running in it. **New terminal** (+) opens another, also in your home folder.
- Switch tabs to return to a shell with its own working folder, command history, output and unfinished command. Scroll the tab strip when you have many open. **New terminal** stays in reach.
- Double-click a tab to rename it, or focus the tab and press F2. Enter saves the name and Escape cancels.
- With a tab focused, use the left and right arrows to switch tabs, Home or End to jump to the first or last, and Delete to close it.
- ✕ closes a terminal. If a program is still running in it, the app asks first, since closing ends the shell and everything it runs.
- Links in the output open in a new tab. A long link that a program broke over several rows, such as a sign-in link, opens whole from any of its rows, and copies whole when you select all of it.

Terminals run in the app's own private tmux server, so they keep running when you leave the page, reload it or close the browser, and through restarts of the app: come back and they're as you left them.

Long data-folder paths also keep a private terminal address, so shells still reconnect after a backend restart. A copied data folder gets its own terminal server.

To open one in another folder, start it from there: on the Files page, a folder's menu or **More** (⋯) for the folder you're in (**Open a terminal here**), the editor (**Terminal in this folder**), a repository on the Git page (**Open a terminal here**) and the session's menu → **Folder and code** → **Open a terminal here**.

### The terminal panel

On a computer, `` Ctrl+` `` (also on a Mac) shows or hides a terminal panel at the bottom of any page, with the same terminals as the Terminal page. Drag its top edge to make it taller or shorter, and click **Hide panel** to close it. The search box's **Show or hide the terminal panel** does the same.

Terminals opened from other pages appear in this panel. One the app opens for you to sign in to something (an MCP server, say) makes the panel taller until you drag or hide it.

### Grey suggestions

While a shell waits for a command, the likeliest rest of what you're typing shows in grey after the cursor:

- → or End takes all of it; Ctrl+→ (or Alt+→) takes the next word.
- Suggestions come from commands you typed before (those run in the same folder first, and recent and frequent ones before old ones), your shell's own history and commands agents ran lately.

Ctrl+Space (also on a Mac), or **Suggestions** in the tab bar, opens a list with more:

- earlier commands that start with what you typed;
- what fits the word you're typing: git commands and branches, the project's scripts (`npm run …`), make targets, SSH hosts, folders and files;
- once you've typed a few letters, **Write a command for "…"**, below.

↑ and ↓ choose, Enter or a click puts the command on the line, and Esc closes the list. Nothing ever runs by itself: you still press Enter in the shell.

Suggestions work only at a shell's prompt, not inside a program such as an editor or Python. Commands that start with a space, and ones that look like they hold a password or key, aren't remembered. Turn the grey text off in [Settings → App → General → Terminal suggestions](/settings?s=general&find=Terminal%20suggestions); the Ctrl+Space list works either way.

### Ask for a command in words

Type what you want in plain words at the prompt, such as `find the biggest files here`, press Ctrl+Space and pick **Write a command for "find the biggest files here"**. The [helper model](/settings?s=models&find=Helper%20model) writes up to three commands that fit your shell and folder, each with a short note on what it does. Pick one to put it on the line, read it, and press Enter yourself to run it.

### On a phone

The Terminal page adds a row of keys phones lack: **Ctrl** and **Alt** (they apply to the next key you type), **Suggestions**, ^C, ^D, ^Z, ^L, ^R, Esc, Tab, the arrows, `|`, `/`, `-`, `~`, Home and End. There is no bottom panel on a phone: terminals opened from other pages open on the Terminal page.

## Look at a dev server with Preview

When you or an agent run a web app's dev server here (`npm run dev`, a Python server), Preview shows it, on this computer or any other device that reaches the app. Click **System**, then **Preview**, or go to [Preview](/preview).

![Preview: the web apps running on this computer on the left, and one of them shown live on the right, with the address bar, the screen sizes and the mark-up button above it](images/files-git-preview.webp)

On the left, **Web apps** lists the servers on this computer that answer with a web page: each with its project's name (its package's, else its folder's), its port, the page's title, what serves it when the app can tell (Vite, Next.js, Python…) and its folder.

**Other servers**, folded, lists the rest: APIs, databases and the like. **Another port** opens one that isn't listed. The list refreshes every 5 seconds; the refresh button reads it at once.

Click a web app to show it on the right. On a computer the first one shows at once; on a phone it fills the screen, with **All servers** to go back. Above it:

- **Back**, **Forward** and **Reload**, and the address bar with the port and the page's path. It follows the links you click inside the app; type another path and press Enter to go there.
- **Computer**, **Tablet** and **Phone**: the app at that screen's width (a phone's is 390 pixels), scaled down to fit.
- **Mark up** (the pen button): pick parts of the page, draw boxes, arrows and freehand lines, and write a note beside each.
  - **Send to the agent** starts a session in the app's folder with a picture of the page with your marks, and each picked part's selector, words and HTML, and the file and line it comes from when the dev server's source maps say.
  - It is for a page shown live, not as a picture (see [Mark up a page](/guide/web#mark-up-a-page)).
- **More** (⋯): **Open in a tab of its own**, **Ask an agent about this screen** (the start page opens with a picture of the screen attached, set to work in the app's folder, and "About this screen of …" for you to finish), **Save a picture of it**, and **Show it as a picture** or **Show it live**.

### Live, or as pictures

Preview shows a dev server live through the app's preview port (8791 unless your install set another), which keeps the dev server apart from the app: your sign-in never reaches it, and hot reload works. A browser previews one server at a time: showing another moves the preview port to it.

When your browser can't reach the preview port (you reach the app through a tunnel or a proxy with one hostname, say), the page opens in a browser on this computer instead, at the size you picked, and streams to Preview live: click, type, scroll and paste in it as in any page, and hot reload shows there too.

- On a phone, tap and drag; **Type** under the page brings up the keyboard, beside keys phones lack (Tab, Enter, Esc, the arrows).
- The page reaches that dev server only, not the other servers on this computer.
- Coming back to Preview finds it where you left it; after 15 minutes with nobody looking it closes, and opens again when you do.
- **Save a picture of it** and **Ask an agent about this screen** take the page as it is on screen.

```mermaid
flowchart TD
  A[Pick a web app in Preview] --> B{Does your browser reach the preview port?}
  B -- Yes --> C[The dev server shows live and hot reload works]
  B -- No --> D[A browser on this computer streams the page to you live]
```

To have the page itself in your browser rather than streamed:

- behind Cloudflare (a Cloudflare Tunnel, or a name Cloudflare proxies to Hydor over https), nothing needs setting up: Preview shows the page itself at your Hydor name on port 8443, which Cloudflare carries to Hydor too.
  - `PREVIEW_CF_PORT` picks another of the ports Cloudflare carries (2053, 2083, 2087 and 2096), and `0` turns this off.
- on the same network, or over a VPN such as Tailscale or WireGuard, open the app at this computer's own address: the port works directly;
- behind a tunnel or a proxy, give the preview port a hostname of its own (preview.example.com → localhost:8791) and start the app with `PREVIEW_ORIGIN` set to it.

**Show it as a picture** in **More** (⋯) shows still pictures taken on this computer instead; **Reload** then takes a new one.

Streaming and pictures need a Chromium on this computer: the one the browser uses ([Settings → Capabilities → Browser](/settings?s=browser) can download one). "Previews are off" means the app was started with `PREVIEW_PORT=0`. Preview is there only for the machine you opened the app on, not for other machines you switch to.

## Review an agent's changes to a web app

When an agent changes how a web app looks or works (a site or an app with a dev server, or HTML files), it shows you screenshots to review: before its first change, a picture of each screen it will change, and when it is done, the same screens again. It starts the app's dev server first when it isn't running.

An agent that has screenshots as files (it took them with a script, in another browser, or was given them) shows them the same way, in one card instead of pictures pasted into its reply. That needs no Chromium on this computer, and it works in a [confidential session](/guide/sessions#keep-a-session-confidential) too.

- The screenshots of one reply show together, in one card of small pictures, one for each screen.
  - The agent can group the screens under headings of its own ("Adding a server", "Settings").
  - A **Before** card shows the screens as they were; in a **Before and after** card, a screen's pair is marked **Before → after**, its before and after split down the middle.
- A screen's other versions are part of its picture, not more pictures:
  - A phone sign marks a screen the agent took at a phone's size too, and a sun-and-moon sign one it took in the dark and the light themes too (when only some screens have both).
  - When a reply has more screens than fit in a row, the card shows the first row with **Show all** under it (**Show fewer** folds them again).
- Click a picture to review it: on a wide screen it opens beside the conversation, as pages do; in a narrower window or on a phone, over the app. The arrows at its top go to the reply's other screens. If the agent wrote a note about the screen, it shows at the top.
- The computer and phone buttons switch between the sizes, and the moon and sun buttons between the dark and light themes, when the agent took both. **See them large** opens the pictures over the app.
- When the agent gave a before picture for a screen, its before and after show one over the other: drag the slider (or press ← and →) to sweep between them, or pick **Side by side**.
- Choose **Mark up** to draw on the **After** picture in the size and theme you selected, or on the single picture. To mark the **Before** picture, open it with **See them large** first.
  - Draw freehand, add arrows or boxes, or undo a mark. On a phone, pinch to zoom and drag with two fingers to move around.
  - Tap a number to edit its note or choose **Overall** to comment on the whole picture. **Add to message** puts a marked copy and the comments in your draft. Review it and send when ready. The original stays unchanged.
- **Looks good** and **Change something** put a line about the screen in the message box, for you to finish and send.
- On a wide screen, a screen's after opens beside the conversation by itself when it comes.
- An after picture without a before one shows alone, with "No before picture to compare with"; the agent is told to take the before one first next time.

You can also ask for a screenshot any time: "show me the settings page on a phone", or "in the dark theme" (a site that follows your computer's light or dark shows in the one you name, and in the light otherwise).

A page an agent made for the conversation or kept in a project (a mock-up, a report) is pictured as the app shows it, in the dark theme unless the light one is asked for, so the agent sees what would not read well before you do.

The pictures the app takes of a web app are taken on this computer by a Chromium ([Settings → Capabilities → Browser](/settings?s=browser)); the ones an agent shows from files are copied into the app. Either way they are kept with their session, so they stay after the agent tidies up its own files: they go when the session is deleted, and the oldest go first past 500 MB in all.

## Watch this computer in Monitor

Click **System**, then **Monitor**, or go to [Monitor](/system/monitor). The top shows the computer's name and how long it has been running. Wider windows also show the operating system.

![Monitor with live readings, six sections and charts for CPU, memory, network and storage](images/files-git-monitor.webp)

The small charts show the last two minutes. Click a reading to open its detailed view.

- **CPU** shows processor use and load averages. **Memory** shows used and total RAM.
- **GPU × n** shows average use and graphics memory in use when NVIDIA GPUs are available.
- **Network** shows data received and sent per second. **Storage** shows data read and written per second.

Use the bar below the readings to switch between six sections. It stays in view as you scroll.

- **Charts** opens first. It shows CPU, memory, network and storage activity. You can also check each core's load, CPU temperature when available, used and available RAM, cache, buffers and swap. Choose **Details** on the network or storage chart for a closer look.
- On Linux and Mac, **Sessions** shows how many programs each active session runs and how much CPU and memory they use. Sessions using the most memory come first. Click a session's name to open it.
  - Click the limits at the top to change them, even when no sessions are running ([Limit each session](/guide/app#limit-each-session)).
- In **Processes**, choose **CPU** or **Memory** to see the top 12 programs by usage. Choose **GPU** when available to sort by graphics memory (VRAM).
  - Search by process name, command, user or process ID (PID). The search looks across all three lists when available and sorts matches by the resource you picked.
  - Click a process name to see its command, PID and user. Click again to hide the details. You can also point at a row to see the command.
- **Network** shows download and upload speeds over time and the current rates for each network interface.
- **Storage** shows read and write speeds over time and each disk's filesystem, capacity, used space and free space.
- **Hardware** shows the processor model, thread count, operating system, kernel and, when available, graphics memory.
  - **Sensors** shows temperatures, including GPU temperatures. Values of 85 °C or more appear in red.
  - Each **GPU** has a usage chart, memory and power readings with their limits, temperature, fan speed, performance state and clock speed.

**Charts** and **Sessions** also show **Notebook kernels** while any are running, with their environment, state and memory use. Click a notebook's name to open it. In the desktop app, use **Show in Finder**, **Show in File Explorer** or **Show in folder** to locate it. Choose **Shut down** to stop a kernel.

The charts update every 2 seconds while the page is open and show up to 10 minutes of history.

## Ask an agent

- "Compare the two files I attached and list the changes without editing either one."
- "In the file I have open, add a comment over each function saying what it does."
- "Share my ~/Documents/Thesis folder with anyone who has the link, view only, for a week."
- "Who has access to the notes.md file I have open?"
- "Copy the PDFs in ~/Downloads from this week into my Taxes 2026 project."
- "Move my Thesis project's reading tracker into its notes folder."
- "How do I read a PDF one page at a time?"
- "Fill in ~/Downloads/rental-application.pdf with my details, and ask me for anything you don't know."
- "Sum up my highlights and notes in ~/Papers/sparse-retrieval.pdf, with the PDF page number for each point."
- "Which of my notes on the paper I have open disagree with what the paper says?"
- "Keep my notes on ~/Papers/attention.pdf in my Thesis project."
- "Highlight in green every sentence of ~/Papers/sparse-retrieval.pdf that states a result, with a note saying which experiment it comes from."
- "Merge the PDFs in ~/Documents/Scans into one file, the cover first, and turn the sideways pages upright."
- "Which files in ~/code/shop mention the checkout, and what does each do with it?"
- "Add a column to ~/Documents/people.csv with each person's share of the total."
- "How many orders in ~/data/orders.parquet have no discount, and what do they have in common?"
- "Look through ~/data/events.jsonl and tell me why the errors went up on Friday."
- "Make a notebook in ~/code/ml that trains a small image classifier, run it, and set up an environment I can run it in."
- "Open a pull request for this session's branch, with a title and description written from the commits."
- "Link https://github.com/acme/site/pull/42 to this session."
- "Have the checks on this session's pull request passed yet?"
- "Write a reading guide for what this branch changes."
- "Resolve the merge conflicts in ~/code/shop-api: keep what each side meant, then tell me what you chose."
- "How do I review each change in ~/code/shop-api and leave the test files out of my next commit?"
- "Search went slow after v2.3 in ~/code/shop-api: find the commit that made it slow."
- "Which dev servers are running on this computer right now?"
- "Make the checkout page's button bigger, and show me before and after on a phone, in the dark theme."
- "Run the Playwright tests that take screenshots of each page, then show me them under a heading for each part of the app, with the phone ones beside the computer ones."
- "How can I tell which session is using the most memory? How do I find a process by PID in Monitor?"
- “How can I draw on this screenshot and send you the changes?”

Panels in Browser and Files open without a slide while the app is hidden, so they are ready when you return. Your foreground Motion choice still applies.

- Why does an Ask panel open without animation when I return to the app?
