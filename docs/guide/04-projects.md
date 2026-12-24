# Projects and knowledge

A project keeps one piece of work together: its sessions, a folder for its files (and other folders of yours it works with), what agents remember about it (notes, a wiki and documents of its own), the guidelines every agent in it follows, skills of its own, the agent its sessions start as, and agents of its own.

Shared knowledge holds the documents and folders you add once so that every session can search them and cite the file and page it read.

This topic covers the Projects page, a project's details, making and using projects and groups, their own skills, sharing a project with people, sending one to another machine, and the documents agents search.

![A project's own page: its sessions, its newest files and what every session in it gets, under its tabs](images/projects.webp)

Project session lists group child tasks beneath their parent, with an expandable task count. Internal reviews, command helpers and program subagents stay in the parent conversation and tray. Recent-session limits apply to parents; scheduled runs remain in project history.

## What a project is

A project is one piece of work with everything that belongs to it, like Projects in ChatGPT or Claude. A tax return, a thesis, a garden, a website: each can be a project. On the start page you pick a project by its name instead of a folder, and every session you start in it:

- **works in the project's folder**. The agent is told that this folder holds the project's files and to keep what it makes for the project there, and with your first message what is in it now (the last changed first).
  - It also works with the other folders the project works with, where they are: Claude Code works in them as in its own folder, and other agents are told where they are;
- **follows the project's guidelines**: what every agent in the project should know, such as who the work is for, how to work and what to keep in mind (see [Agent Guidelines](/guide/guidelines));
- **gets the project's own skills** with your skill library: written methods for how its work is done, which agents load when a task calls for them (see [Give a project skills of its own](#give-a-project-skills-of-its-own));
- **starts as the project's agent**, when the project has one (see [Agents](/guide/agents));
- **remembers what earlier sessions in the project learned**: agents keep notes about a project by its folder, so the sessions of a project share them (see [Memory](/guide/memory));
- **searches the project's own documents**, and the shared knowledge too unless the project turns that off (see [Which sessions search which knowledge](#which-sessions-search-which-knowledge)).

Sessions belong to a project by where they work. Every session that works in the project's folder, or in a folder inside it, is in the project, wherever it was started: in Hydor, in Claude Code or in Codex.

- When one project's folder is inside another's, the inner project gets it.
- A session in a worktree counts for the folder the worktree was made from.
- A project whose folder is your home folder gets only the sessions in the home folder itself.

So making a project for a folder you already work in brings its earlier sessions into it at once (the sidebar shows them under the project, not as a folder group).

A session that Hydor starts in a project's folder (from the start page, a scheduled task, an app or the API) starts in the project, with its guidelines, skills and knowledge from its first turn. You can also put a session in another project yourself, without changing where it works: see [Move a session to another project](#move-a-session-to-another-project).

A project can also bring other projects together. That is a **group**: see [Bring projects together in a group](#bring-projects-together-in-a-group).

## Open a project's details

Where a project's details show depends on where you are. In the **Projects** section (the Projects page, or a project's page) they are the project's own page. From anywhere else (a session, Settings…) they open in a window over the page you are on, which stays behind it, dimmed. There are several ways in:

- **From the Projects page**: click a project's card (see [Find all your projects](#find-all-your-projects)). The project's page opens.
- **From the sidebar**: in the session list, click the project's name in its heading. Its ⋯ menu has **Project details** too, as its first item.
  - On a phone, open the sidebar first, since it is a drawer, then tap the name: the drawer closes and the details fill the screen.
  - The small arrow beside the name folds or unfolds the project's sessions.
- **From the search box**: type the project's name in the search box (Ctrl+K, or ⌘K on a Mac) and pick it. In the Projects section its page opens; elsewhere, the window.
  - A project with no sessions yet has no heading in the sidebar, so this and the Projects page are the ways to it (a project you have just made opens by itself).
- **From a link**: a link to a project in a notification or in an agent's answer, followed from another page, opens the window over it, too.
- **By its address**: typing or reloading `/projects/<id>`, with a tab after it if you like, opens the project's page.

The page and the window show the same things:

- **The header**, in the project's colour: its mark and name, and under them what it is about (its folder when it has no description; a group says "Brings together" and the names of its projects).
  - On the project's page, an arrow at the top left (**All projects**) comes first.
  - On the right, **New session** starts a session in the project (on a phone, the pen) and **More** (⋯) has the project's menu (see [The project's menu](#the-projects-menu)).
  - The window also has ✕, which closes it.
- **Its tabs**: **Overview**, **Files**, **Game** (individual projects), **Memory**, **Skills**, **Agents**, **Rules** and **Settings** (see [A project's details](#a-projects-details)).

**On the project's page**, the arrow goes back to the Projects page, and so does the browser's Back; there is no ✕. The tab you are on is in the page's address (`/projects/<id>/files`, `/projects/<id>/memory`…), so a reload or a link keeps it.

A folder you open on the **Files** tab is in the address too, and Back steps out of it. A link there to another project (one that a group brings together) opens that project's page. Deleting the project takes you back to the Projects page.

**The window** closes with ✕, with Esc, or with a click on the dimmed page outside it. Going to another page closes it too: opening a document from the **Files** tab, say, or following a link. On a phone the window fills the screen. Esc closes a menu or a dialog over the window first, and the window after it.

## Find all your projects

Open **Projects** on the rail or go to [/projects](/projects). On a phone, use the tools in the sidebar drawer. On a wide screen the list stays beside the project you open. Select its name for **Overview**, or pick **All projects** to see the cards and **Recent sessions**. The number beside each name counts sessions.

![The Projects page: a card for each project, with its sessions, files, recent work and what its last weeks cost](images/projects-list.webp)

- **New project** makes one (see [Make a project](#make-a-project)). Its ▾ has **New project** and **New group of projects…**, which needs two projects to bring together (see [Make a group](#make-a-group)).
- **Find a project** filters the cards as you type, by name, description and folder.
- The button beside it sorts them: **Recent activity** (the project at work most recently first, the usual order), **Name** or **Most sessions**. This browser keeps your pick.

Each card shows:

- **Group** for a group, and **From Claude Code** or **From Codex** for a project Hydor found (see [Projects found in Claude Code and Codex](#projects-found-in-claude-code-and-codex));
- its name, what it is about (a group says "Brings together" and the names of its projects), and its folder;
- **Sessions**, **Kept files** and **Documents** with their counts. Select a count to open the session list, **Files**, or **Memory** filtered to documents. The card also shows the project's own skills and how many people you share it with.
- "2 working" while its sessions are at work, and a dot when a session finished since you last looked;
- when it was last at work, small bars for the messages of its last four weeks, and what those weeks' tokens would cost at API prices, such as "$12.40" (point at it for how many tokens that is; see [How costs are estimated](/guide/usage#how-costs-are-estimated)).

The pen starts a new session in the project. **More** (⋯) opens the project's menu.

- **Open its folder in Files**, and in the desktop app **Show in Finder**, **Show in File Explorer** or **Show in folder**.
- **Only its sessions in the sidebar**.
- **Share with people**.
- **Send to another machine…**, once you have another machine (see [Send a project to another machine](#send-a-project-to-another-machine)).
- **Delete the project** (see [The project's menu](#the-projects-menu)).

A project kept in sync with a copy on another machine shows its state on its card, in a line such as "In sync with GPU box · 2m ago".

Click anywhere else on a card to open the project's own page, with an arrow back to all projects (see [Open a project's details](#open-a-projects-details)). Drop files from your computer on a card to put them in the project's folder.

Under the cards, **Folders you work in** lists the folders your sessions worked in lately that no project has yet (see [Folders you work in, not in a project yet](#folders-you-work-in-not-in-a-project-yet)). **Make a project** on one opens the **New project** window with that folder picked; ✕ (**Not a project: stop suggesting it**) takes it off the list for good. The list is left out while you search.

With no projects yet, the page says what a project is and offers **New project**. A search that matches nothing says so.

## Make a project

The **New project** window asks for a name and for where the project's files go; the rest is optional.

![The New project window: its name and colour, where its files go, and More options](images/projects-new.webp)

1. Open the window from any of these:
   - On the Projects page, click **New project** (see [Find all your projects](#find-all-your-projects)).
   - In the sidebar, click the **+** at the end of the **Projects** heading (it shows when you point at the heading, and is always there on a touch screen) and pick **New project…**.
   - The sidebar's filter button (**Filter and group sessions**) has **New project…** too, and so has the start page's folder menu, beside its **Projects** heading (see [Start a session in a project](#start-a-session-in-a-project)).
   - A folder's heading in the sidebar has **Make it a project**, and so does each folder under **Folders you work in** on the Projects page (see [Folders you work in, not in a project yet](#folders-you-work-in-not-in-a-project-yet)).
2. Fill in the window:
   - **Name**: what you call the project, such as "Taxes 2026", "The garden" or "Thesis". Up to 60 characters. It is the only field you must fill in.
     - The square beside it is the project's mark, in the colour it will get: click it to pick another of the eight colours (amber, blue, green, pink, violet, teal, orange, slate). If you pick none, projects take the colours in turn.
   - **Where its files go**: pick one of two.
     - **In a new folder** (the usual choice): the app makes the project a folder of its own, named after it.
     - **In a folder I already have**: a project or a folder of documents on this computer, which stays where it is.
       - Below it, **Used lately, in no project yet** shows folders your sessions worked in lately as one-tap choices; or click **Choose a folder…** and find one by name or type its path.
       - Picked with the name still empty, the folder's name becomes the project's. **Change** picks another.
3. Optionally, click **More options** for the rest (a dot beside it means something there is filled in):
   - **What it is about**: a line shown under the name. Up to 300 characters.
   - **Agent Guidelines**: what every agent in the project should follow, such as who the work is for, how to work and what to keep in mind: "Amounts in EUR. I am self-employed in Greece." Up to 20,000 characters. See [Agent Guidelines](/guide/guidelines).
   - **Other folders it uses**: more folders of yours its agents work with, where they are; nothing is copied. **Add a folder** adds one, up to 12; ✕ leaves one out again.
4. Turn on **An agent for it** to have an agent made for the project (see [Agents](#agents)); it is off at first.
5. Click **Make the project**, or press Enter in the name field.

A new folder goes in a **Projects** folder where task folders go: "Taxes 2026" gets `~/Hydor/Projects/taxes-2026`, unless you moved task folders elsewhere (see [Move task folders](/guide/agents#move-task-folders)). If that name is taken, it adds `-2`, `-3` and so on.

Made from the Projects page, the new project's page opens. Made from the sidebar, its details open in a window over the page you are on. Made from the start page, the new project is picked for the session you are about to start.

Two more things are set on the project's **Settings** tab afterwards: the agent its sessions start as, and the projects it brings together. Its notes, wiki and documents are on its **Memory** tab, its skills on its **Skills** tab, and more folders on its **Files** tab (see [A project's details](#a-projects-details)).

### A project for a folder you already have

In the **New project** window, pick **In a folder I already have** under **Where its files go**, then the folder: the project works in it, and no new folder is made. An agent can do it too: "Make a project called Shop for ~/code/shop".

- Sessions that already worked in that folder join the project at once.
- A project's own folder can't be changed once the project is made, but the folders it works with can: see [Files](#files).
- If Hydor already made a project of that folder (see [Projects found in Claude Code and Codex](#projects-found-in-claude-code-and-codex)), making a project for it yourself makes that project yours as you make it now, with your name, colour, description and guidelines. It is the same project with its sessions, and it no longer says where it was found.

### Projects found in Claude Code and Codex

Hydor lists the sessions you had in Claude Code and Codex outside Hydor: in a terminal, VS Code, Claude's desktop app or the Codex app (see [The session list](/guide/start#the-session-list)). The folders you work in with them now become Hydor projects by themselves, so your work there is waiting for you as a project, with its sessions.

- **When a folder becomes a project**: once at least two sessions you started yourself in Claude Code or Codex worked in it, in a terminal, VS Code, Claude's desktop app or the Codex app.
  - Sessions that a script or another program ran (such as `codex exec` or the Agent SDK), sessions an agent started for part of its job (subagents) and Hydor's own sessions don't count.
  - A session in a subfolder of a Git repository counts for the whole repository.
- **Codex's own projects**: the projects you keep in the Codex app, including the folders it keeps for your ChatGPT projects, become projects once a session worked in one of their folders. The project takes Codex's name for it, its first folder as the project's own folder, and its other folders as the folders the project works with.
- **What is left out**: your home folder; hidden folders (apart from the folders of Codex's own projects); temporary folders; the folders the app makes for itself (task folders, apps' runs, worktrees and its data); folders you marked **Not a project**; and folders a project already has: its own folder, one it works with, or a folder inside them.
- **When**: once Hydor has read your sessions after it starts, then within about a minute of new sessions there.
- **Its name**: the name you gave the folder in the sidebar (**Rename**), else the Codex project's name, else the folder's own name. If a project already has that name, the name of the folder above goes in front ("client/app"), then a number.
- **In the sidebar**: its group is the project's group, with its mark and name and, after the name, the marks of the programs it was found in.
  - Point at the name, or open the heading's **⋯**, to see where its sessions came from (**Started outside Hydor**), as for a folder's group.
  - Its details open like any project's (see [Open a project's details](#open-a-projects-details)); it does not say where the project was found.
- **A project like any other**: its own folder is the folder where those sessions ran, and nothing is moved or copied.
  - It has documents, skills, guidelines, an agent, files and sharing like any project, and you can rename it, describe it or delete it.
  - Claude Code's own skills in the folder's `.claude/skills` show on its **Skills** tab as before, and the folder's own CLAUDE.md or AGENTS.md is still read by agents as before.
- **If you delete it**, Hydor doesn't make it again, and you can still make a project for that folder yourself (see [Delete a project](#delete-a-project)).

To see which projects came this way, look for the program marks after a project's name in the sidebar, or ask an agent.

### Folders you work in, not in a project yet

A folder that two or more of your sessions work in, and that no project has yet, has a group of its own in the sidebar, under **Projects**, with its folder's name. Point at its heading and open its **⋯** to find **Make it a project**: the **New project** window opens with that folder picked and its name filled in. The same menu has **Rename**, **Use the folder's own name** (once you have renamed it) and **Open in Files**.

When you make a project for a folder yourself (or from the **New project** window), the folders your sessions worked in lately, over the last 90 days, or changed files in while working somewhere else, and that no project has yet, show under **Used lately, in no project yet**, so one tap picks one (see [Make a project](#make-a-project)).

The Projects page lists the same folders under its cards, as **Folders you work in**, each with **Make a project** (see [Find all your projects](#find-all-your-projects)). The ones used most, and most recently, come first. A folder inside a project kept in Git counts as the whole project.

Folders you work in with Claude Code and Codex become projects by themselves, so these are mostly folders you worked in from Hydor. Your home folder, hidden folders, temporary ones and the folders the app makes for itself (task folders, apps' runs, worktrees) are never suggested.

Once a project has a folder, as its own or as one of the folders it works with, the folder leaves them. To stop Hydor from making a project of a folder by itself, ask an agent: it keeps a list of folders that are not projects, and deleting a project adds its folder to it (see [Delete a project](#delete-a-project)).

## Start a session in a project

You start a session in a project from the project itself, or by picking it on the start page.

![The start page's folder menu: the projects at work most recently, then folders and a new task folder](images/projects-start.webp)

There are two ways:

- **From the project**: click the pen at the end of its heading in the sidebar, or **New session** at the top of its details (on a phone, the pen). The start page opens with the project picked and with what you picked in it before; if you have picked nothing there yet, with its agent when it has one.
- **From the start page**, open **Folder** or the current project in the message box. Its menu has two short lists and a last item.
  - **Projects**: the five at work most recently (and the one picked, if it isn't among them), each with its mark, its name and its folder. **New**, beside the heading, makes a project and picks it.
  - **Folders**: the folder in use and the ones you used last.
  - **New task folder**.
  - Type part of a name in the field at the top to find any project, or any folder.
  - A project's own folder is never listed as a folder: found by its name or path, or picked on the start page before as a folder, it is the project, and the session works in the project.

When you pick a project, the chip shows its mark and name instead of a folder, and the session will work in the project's folder.

If you have yet to make a choice for a project, **Options → Agent** shows the project’s own agent if it has one, or **General**. A project agent can suggest a program, model and permissions. If you’ve made a choice for this project before, it shows what you picked. You can change these settings before you type your message and click **Start**.

Each project keeps its own picks on the start page: its program, model, effort, permissions, agent, memory, spending cap, **Confidential** and **New worktree** (see [What the start page remembers](/guide/sessions#what-the-start-page-remembers)). The start page remembers the project for your next session, on any device you use. To work outside it again, pick a folder or **New task folder** in the same menu. If a project you had picked is deleted, the start page keeps its folder but no longer the project.

On a phone, the menu opens as a sheet from the bottom of the screen, titled "Project or folder to work in", and the keyboard waits until you tap the field.

When the project's folder is a Git repository, the end of the menu offers **New worktree**, as for any folder in a repository: the session then works on a branch of its own, in a separate copy of the repository (see [Sessions](/guide/sessions)). Sessions you start by voice in hands-free mode start in the place picked last on the start page, with its picks (see [Documents, images, videos and voice](/guide/documents-voice)).

## Move a session to another project

A session you started in one project, or in none, can belong to another. In the sidebar, open the session's menu (**⋯** or a right-click) → **Move to project**, and pick the project (a search box shows past eight projects; the one it is in has a tick), or **No project**. Or drag its row onto the heading of a project in the list. A line in the menu says "It keeps working in its folder: only its project changes."

![A session's menu with Move to project open: the projects to pick from, and No project](images/projects-move.webp)

What changes, and what does not:

- **Its project changes**, so from its next message the session follows the new project's guidelines and gets its documents, skills and what earlier sessions of the project learned. The session's own history stays as it was.
- **Its working folder does not change**: files it makes still go where it was working. To work in the new project's folder, start a session in that project instead.
- **It leaves its sidebar folder**, because a folder belongs to the project it was made in. Put it in one of the new project's folders afterwards, if you like (see [Sort sessions into folders](/guide/start#sort-sessions-into-folders)).
- **Its Hydor subagent sessions move with it**, at any depth.

A message says where it went, with **Undo**. To move many sessions at once, pick them first (see [Select several sessions](/guide/start#select-several-sessions)): the bar's **Move to project** does the same for all of them. From a terminal, `hydor sessions move` does it too (see [The terminal](/guide/terminal)).

## A project's details

Open them as described in [Open a project's details](#open-a-projects-details). Their tabs are **Overview**, **Files**, **Game** (individual projects), **Memory**, **Research** (only in a project that has research in it: see below), **Skills**, **Agents**, **Rules** and **Settings**. On the project's own page, **Sessions** lists its conversations, most recent first. The **Files** count includes kept items and files at the top of the project folder, counting each once.

**Memory** and **Skills** have a count, except on a phone, where the tabs leave their counts out. On a phone (or in a narrow window), the tabs that do not fit are under **More** at the end of the row: tap it for a menu of them. While one of them is open, its name shows there in place of **More**. Each tab shows at once.

### The project's menu

**More** (⋯) in the header has:

- **Open its folder in Files**: the project's folder on the Files page.
- **Show in Finder**, **Show in File Explorer** or **Show in folder**: in the desktop app, the project's folder selected in the system's file manager (see [Work with files and folders](/guide/files-git#work-with-files-and-folders)).
- **Only its sessions in the sidebar**: the session list shows only the sessions in the project, as the sidebar's own filter does (see [Show one project's sessions in the sidebar](#show-one-projects-sessions-in-the-sidebar)). Pick it again to see every session.
- **Notifications**: **All**, **Only when it needs me** or **None** for every session in the project, each for an hour, until tomorrow morning or until you change it (see [Mute a session or a project](/guide/inbox#mute-a-session-or-a-project)). The same menu is on the project's heading in the sidebar.
- **Share with people**: invite someone (an advisor, a student) to see the project and comment on its documents at a link of their own (see [Share a project with people](#share-a-project-with-people)).
- **Send to another machine…**: copy the project to another machine running Hydor, move it there, keep it in sync with a copy there, or link it with the project of the same folder there when both machines have that folder already (see [Send a project to another machine](#send-a-project-to-another-machine)).
  - It shows once you have another machine in [Settings → Machines](/settings?s=machines), or, on this machine's own pages, while a machine that uses this one is connected (see [Send to a machine that uses this one](#send-to-a-machine-that-uses-this-one)), and not for a group.
- **Memory backup…** opens the backup and restore dialog for this project.
- **Add a sync machine…** adds another machine from the Hydor that keeps the sync. For several copies, use the sync status to manage each machine.
- **Sync now** and **Stop syncing**: only for a project kept in sync with a copy, or linked by a shared folder. **Sync now** shows on the machine that keeps the link (**Sync anyway** instead when a round is held back), and **Stop syncing** on both (see [Keep two copies in sync](#keep-two-copies-in-sync)).
- **Delete the project** (see [Delete a project](#delete-a-project)).

### Overview

The project at a glance, in cards:

- **Jobs**, at the top, only while the project has [jobs](/guide/jobs) running or waiting, or servers left running: up to six of them (three on a phone), with their progress, time left and what they wait for.
  - Click one for its panel, with its details and output; its ⋯ menu has **Details and output**, **Open session** (**Open run** for a run of Experiments), **Edit tags…**, for a job that runs **Move to Servers** (or **Move to Running**) and **Stop**.
  - **All jobs** (**All** and their number, when there are more than the card shows) opens Jobs with only this project's jobs (see [See one project's jobs](/guide/jobs#see-one-projects-jobs)).
  - A group's card has the jobs of its projects too.
- **Sessions**: the sessions in the project (started in it, or working in its folder, in Hydor, Claude Code or Codex), the one at work most recently first.
  - Each has its agent's icon, its title, what it is doing while it runs (**Working**, **Needs you**, **Ready**; not on a phone) and how long ago it was at work. Click one to open it.
  - With more than six, **All** shows the rest.
  - With none yet, it says that a new one works in the project's folder, with its guidelines, documents and skills, and has **New session**.
- **Files**: the project's newest files, up to six, as tiles with their pictures: what was kept in the project (pages, documents, slides, pictures…) and the files at the top of its folder, the last changed first (a kept thing's own file there shows once, as the thing).
  - Click one to open it. **All files** opens the **Files** tab.
  - The card shows only while the project has files.
- **Usage** (beside them, at the top; under them on a phone), once the project has sessions: what its sessions' tokens would cost at API prices (**API cost (est.)**), how many tokens they read and wrote, and up to five of its models, the costliest first, each with its cost, a bar for its share and its tokens.
  - **30 days** or **All time** picks the range, and this browser keeps your pick.
  - **See it in Activity** opens the Activity page for this project alone (see [See what the agents did over time](/guide/usage#see-what-the-agents-did-over-time)).
- **Shared with** (beside them, under them on a phone), once you share the project with someone: each person, with their initials and what they did last ("Commented on “Chapter 3” · 2 h ago", "Not opened yet"). Click one, or **Share**, to see and change who it is shared with (see [Share a project with people](#share-a-project-with-people)).
- **Every session here** (beside them, under them on a phone): what every session in the project gets.
  - **Folder**: its folder, and how many more it works with (click for the **Files** tab).
  - **Guidelines**: the start of its guidelines (click for **Settings**).
  - **Memory**: what it remembers, in a line: "12 notes · 8 articles · 5 documents", with the articles only while its wiki memory is on (click for the **Memory** tab).
  - **Skills**: how many of its own.
  - **Starts as**: its agent.
- **The projects it brings together**, for a group: each of its projects, with how many sessions it has. Click one to open it.
- **Where it came from**, under its folder in **Every session here**, for a project sent from another machine: "Copied from laptop · 27 Nov" or "Moved from laptop · 27 Nov". A project kept in sync, or linked by a shared folder, says so under its name instead (see [See and control the syncing](#see-and-control-the-syncing)).

### Files

The project's files: the things kept in it, its folder, and the other folders it works with. The tab shows a folder as the [Files page](/guide/files-git#browse-a-folder) does: open, pick several, drag, and each tile's or row's menu. A file opens in a window over the page.

![A project's Files tab: the folders it works with, what it kept and its folder's files as tiles with their pictures](images/projects-files.webp)

- Over the folder, a chip for each: the project's own folder, by the project's name, and each folder it works with, by its name. Click one to show it.
- **Attach a folder** adds a folder of yours for the project to work with, where it is: find it by name or type its path. Nothing is copied. Up to 12.
- ✕ on a folder's chip leaves it out of the project; the folder itself stays as it is. The message has **Undo**.
- **Open in Files** opens the folder on the Files page. In the desktop app, **Show in Finder**, **Show in File Explorer** or **Show in folder** (in the project's menu) shows it in the system's file manager.

**Tiles and the list.** The files show as tiles with pictures, unless you picked **As a list** yourself (the switch at the end of the bar remembers your pick on this browser). Each tile has a picture on top, a small badge with its kind for documents and the like (PDF, Word, Sheet, Slides, Notebook…), its name and when it changed ("Changed 2 h ago"); its ⋯ appears when you point at it.

The tile's picture depends on the file:

| File | Its picture |
|---|---|
| Pictures | the picture itself |
| Videos | a frame |
| PDFs | the first page |
| Word, PowerPoint, Excel and OpenDocument files | the first page, slide or cells |
| Web pages and notebooks | how it opens |
| Text, Markdown, code, CSV and JSON files | the first lines |
| Anything else | its kind's icon |

The list shows pictures as small thumbnails in place of icons (see [Browse a folder](/guide/files-git#browse-a-folder)).

**What the project keeps.** Each thing kept in the project is also a file of its own in the project's folder, named after its title: the pages, designs, slides, documents, spreadsheets, LaTeX documents, notebooks and diagrams that agents made and you kept, saved web pages, and pictures, videos and sounds you kept.

It shows in the grid among the other files, in the folder its file is in, with a badge saying what it is, and a click opens it in its own editor or viewer (see [Kept things are files too](/guide/files-git#kept-things-are-files-too)).

Boards, whose cards are live, and anything else with no file of its own show at the top of the project's own folder (not in its subfolders, nor in the folders it works with), after the folders and before the files, the newest first:

- Each shows its picture and its kind on it.
- Its ⋯ menu has what fits it, such as **Edit**, **Rename**, **Share with people**, **Move to another project**, **Duplicate** and **Delete**.
- The **Find in** field above filters them with the files.

What you keep in a session with no project stays with that conversation (see [Keep a page](/guide/library#keep-a-page)).

**Add files.**

- **Upload** in the bar uploads files into the folder shown, as they are; its arrow (**More ways to upload**) has **Upload files** and **Upload a folder**, which brings the folder with its files. A Word, spreadsheet or LaTeX file opens in the app's own editors, as on the Files page.
- Drop files or folders from your computer anywhere on the tab: "Drop to add to “Thesis”" shows while they are over it. On a phone, the round **+** at the bottom (**Add to this folder**) has the same items.
- **New** has **New folder**, **New file** and **New notebook**, **Upload files** and **Upload a folder**.
  - Under them are the things the app makes: **Document**, **Slides**, **Spreadsheet**, **Page**, **Design**, **LaTeX**, **Diagram**, **Board** and **Picture**. Each opens the New dialog for that kind, with this project picked (see [Make a page](/guide/library#make-a-page)).
  - With a folder inside the project's folder open, the new thing is made in that folder.

To add files from elsewhere in the app, use **Add to a project** on the Files page, in a file's window or on an agent's file cards: a file is copied into the project's folder (or a folder you pick inside it), a folder joins those it works with (see [Add files to a project](/guide/files-git#add-files-to-a-project)).

### Game

Open **Game** in an individual project. Hydor looks for game engines and browser builds in its files. You can connect an editor under **Tools**. Paid services also have their own optional setup.

The **Game development** plugin is on by default. Its skills are available to agents automatically. At agent startup, Hydor loads the plugin’s MCP tools if you’ve asked the agent to make a game or if Hydor recognizes the current project as a game project. If you turn the plugin off or remove it in **Plugins**, Hydor remembers your choice.

- In **Play**, open a browser build or create a playable HTML starter with Phaser (2D) or Three.js (3D). Each starter loads its engine from the jsDelivr CDN. Use **Save changes** to keep the starter’s speed and seed. You can undo that edit while the preview is open.
- When the build reports its game state, you can pause and step one frame at a time. Choose **Record** to capture your inputs, play, then choose **Stop recording** and **Save test**. Restoring a checkpoint returns only the running game to its earlier state.
- In **Tests**, replay a saved test against its original build to see whether the scene objects match the recording at the final frame.
- In **Assets**, preview glTF or GLB models with embedded resources, slice a sprite sheet into frames and overlay the previous frame with onion skinning. You can also try fragment shaders and play audio or video. For text scenes and prefabs from Godot and Unity, select an object to inspect its properties.
- In **Design**, create or open `GAME.md` for controls, art references and playtest goals.

### Memory

What the project remembers, in one list: its notes, its wiki's articles, its documents and its findings. A search box at the top looks through them all at once, **Add** puts in a note, files or a folder to keep up to date, and the chips **All**, **Notes**, **Wiki**, **Documents** and **Findings** narrow the list.

Click a row to open it on the right (on a phone it takes the list's place). A link to a chip opens the project on it, and so do the old Knowledge and LLM Wiki tabs' addresses.

![A project's Memory tab: its notes, wiki articles, documents and findings in one list](images/projects-memory.webp)

- **Notes**: the memory notes agents kept about the project, as [Settings → Memory](/settings?s=memory) lists them, with the project's profile first. They are the short facts every session in the project starts with (see [Memory](/guide/memory)).
- **Wiki**: the articles and sources of the project's wiki memory, to read. Agents write it; you read it here. The **⋯** menu has its jobs and **Wiki updates…** (see [Wiki memory](/guide/wiki-memory#a-projects-memory-tab)).
- **Documents**: the project's own documents, which only its sessions search, and the folders it keeps up to date. See [Give a project documents of its own](#give-a-project-documents-of-its-own).
  - New and changed documents also update the project's notes and wiki while Wiki memory and **Learn from new documents** are on (see [Learn from new documents](/guide/wiki-memory#learn-from-new-documents)).
  - A project with more documents than its wiki reads (100 at first) has the wiki read the pinned ones, the ones agents used most and the newest, up to that number, and the chip says so: "Its wiki reads 100 of its 240 documents: the pinned, the most used and the newest. Agents search all of them."
  - Click a document and turn on **Read into wiki memory** to pin it (see [When a project has too many documents](/guide/wiki-memory#when-a-project-has-too-many-documents)).
- **Findings**: what the project tried and what came of it, dead ends included, each with its verdict and evidence (see [Findings](/guide/memory#findings-what-was-tried-and-what-came-of-it)).

### Research

A project that has research in it has this tab, after **Memory**, as soon as it has some (trials of a command do not count):

- runs of [Experiments](/guide/experiments) started in its folder or under it,
- a [finding](/guide/memory#findings-what-was-tried-and-what-came-of-it) of the project, or
- an [evaluation](/guide/experiments#evaluations-keeping-score-the-same-way) in its folder (an evolution belongs to its evaluation).

The tab is one morning brief of what your agents did and what needs you, top to bottom. It refreshes by itself while you look, when runs change and every half minute.

![A project's Research tab: what waits for you, what happened lately and where each evaluation stands](images/projects-research.webp)

- **Waiting for you**: cards, at most three, then **N more**; with nothing, "Nothing is waiting for you." What holds runs back (runs held at your limit on agents' GPU hours, then sealed files that differ) comes first, then the rest, newest first.
  - **Runs held at your [limit on agents' GPU hours](/guide/experiments#what-agents-may-use-gpu-hours)**: "3 runs wait: agents have used the 100 GPU hours you allow in seven days", with **Let them run** (those runs, beyond the limit) and **Change the limit…**. A search held at that limit has a card of its own, with **Let it run** (the whole search) and **Open it**.
  - A question, approval or form an agent in the project asked: the question, when it was asked and in which session. A question with a few single choices shows them as buttons that answer it at once; **Answer in the session** opens the session for anything else.
  - A goal that waits for you (its checks to agree, something only you can give, a pause, a question): **Answer in the session** or **Open the session**.
  - **The sealed files of an evaluation differ**: how many files, with **See what changed** (the evaluation's own list of changes, where you can put them back or seal again).
  - **Measure the baseline of an evaluation** that has none: **Measure the baseline** puts its runs in line, as on the evaluation's page; **Open it** shows the evaluation.
  - **Run the final test?** when a goal reached its score and the evaluation's final test has not run since: **Run the final test…** asks as the evaluation's page does before anything starts; **Not yet** hides the card until the evaluation has a new best score. Agents never run the final test or see its numbers.
  - **A search the app paused** (an evolution, with its reason): **Resume** carries on, **Open it** shows the search.
- **Since you last looked**, with when that was at the right; on a first visit, **The last seven days**. Newest first, six lines, then **Show N more**, under the days' names when it spans more than one day.
  - Findings recorded since (with their verdict as in Memory; click one to read it there).
  - The runs that ended since: one line for each experiment, named by its title when it has one; and one more, with **Look at the runs**, when several failed for the same reason: "4 runs ran out of memory with batches of 4096, the same setting each time".
  - Searches that tried more versions, rounds a goal finished and a new best score.
  - A failed run that was started again by an attempt that then finished needs no look: its experiment's line says "2 failed and were started again", and it is not among the failures.
  - Archived runs are left out here and in the rest of the tab.
  - What is new stays marked for this visit; your next visit starts from now.
- **Where it stands**, for each evaluation of the project (chips switch between them, the one scored last first): how its best stands to the baseline, in the evaluation's own words, and whether the final test ran, then a chart of every score over time.
  - The chart has a point for each score, the best so far as a stepped line, the baseline dashed, failed scores as small red marks at the bottom, each step named by what was measured (the commit's title, else the branch; on a phone only the best now).
  - Click a point to see that score. A step is named only when its name has room, and a long name is cut.
  - Under it: **Best**, **Baseline**, **Scores** and **Findings** (click it to open them in Memory).
  - A project with no evaluation shows "This project has no way of keeping score yet", with **New evaluation…** (the evaluation editor, for this folder) and **Ask an agent to set one up** (a new session in the project with the request written, not sent).
- **Running and waiting**, with a link to **Experiments**: the project's runs that go (how far, and about how long is left where the app knows it) and wait (for a GPU, a free slot, the cluster's queue or the night; "starts about 14:20" where the app can tell), searches and goals at work.
  - More than four lines fold into counts such as "9 runs wait for a GPU".
- **This week**: GPU hours of the project's runs in the last seven days (GPUs times hours run), and what its sessions' models cost at API prices, with how many sessions.
  - When you [limit agents' GPU hours](/guide/experiments#what-agents-may-use-gpu-hours), the hours shown are instead what all agents' runs on this computer used of that limit ("61 of 100 GPU hours"), with a thin bar.

### Skills

Every skill the project's sessions get: its own, your skill library's, and Claude Code's and Codex's own, each with a switch for this project alone. See [Give a project skills of its own](#give-a-project-skills-of-its-own).

### Agents

The agents that work only in this project, as a team: for each one, what starts it (**You ask**, and its schedules with when they run next) and, under it, the agents it hands work to, joined by lines.

- Click an agent to see it beside the board: where it works, what it thinks with, what it may do, who asks it and what it spent this month, with **Start a session** (in this project) and **Open** (its page).
- Under the board, **Also offered here, from Everywhere** lists the agents that work everywhere.
- **New agent here** makes one that works in this project (see [Agents](/guide/agents)).

A project can have an agent made for it, with **An agent for it** when you make the project, or **Make one for this project** on this tab while it has none:

- When the project says enough about itself (what it is about and its guidelines, or a README or agent notes in its folder), the helper model drafts an agent fitted to it, starting from the template for its kind.
- When it says little, the agent is the template for its kind, from what its folder holds or the words it was described with (the table below).
- With nothing to go on, it is the default project agent.

| The project is about | Its agent |
|---|---|
| Software | an engineer |
| A website | a web developer |
| Machine learning experiments | an ML researcher |
| Data | an analyst |
| A paper in LaTeX | a paper writer |
| Papers and reports to read | a researcher |
| Documents | a writer |
| Pictures and videos | a designer |
| Slides | a presenter |

It is named after the project (“Shop engineer”) and works only in that project and its folder. New sessions in the project start as that agent unless the project names another. Change it like any agent of yours. When you make a project from the start page, **Options → Agent** selects the project agent once it is ready, unless you picked another agent meanwhile.

### Rules

What every session in the project may do: its own rules, kept with the rules for every session (the strictest wins), under **Rules**. Write a new one under **New rule** and press **Make the rule**: Hydor shows it back with steps it would and would not match before you save it. **Test a rule** shows what the rules would do with a step in this project. See [Rules: what agents may do](/guide/sessions#rules-what-agents-may-do).

### Settings

Everything about the project itself, in eight parts, each with a line on what it is for:

![A project's Settings tab: its name and colour, guidelines, notifications, how its sessions start and wiki memory](images/projects-settings.webp)

- **The project**: its **Name** (beside its mark, in the colour picked), **What it is about** and **Its colour**.
- **What every agent in it follows**: its **Agent Guidelines**, as when you made it.
- **Titles of its sessions**: rules in words for how its sessions are named ("Start with the ticket number, like PAY-123.", "Write titles in Greek."), added to the rules in [Settings → General → Title rules](/settings?s=general&find=Title%20rules) when the helper model names a session of the project (see [A new session's title](/guide/sessions#start-a-session)). They save with the rest of the form.
- **Notifications**: **All**, **Only when it needs me** or **None** for its sessions, and for how long (**For an hour**, **Until tomorrow**, **Until I change it**). It saves at once. A session's own choice wins (see [Mute a session or a project](/guide/inbox#mute-a-session-or-a-project)).
- **How its sessions start**: under **Its sessions start as**, one choice to tap:
  - **The agent picked on the start page** (the default): the start page keeps the agent you picked in the project, General until you pick another.
  - One of your agents, built in or your own. A project where you have not picked anything yet then opens on the start page with that agent.
- **Wiki memory**: whether the project keeps a wiki of articles from its documents and its work: **As in Settings (On)** (or **(Off)**, as the default is now), **On** or **Off**. It saves at once.
  - [Settings → Memory](/settings?s=memory&find=Wiki%20memory) has the default for every project (see [Wiki memory](/guide/wiki-memory#turn-it-on-or-off)).
  - Under it, **Most documents to read into its wiki** is **As in Settings (100)** or **A number of its own**: a project with more documents than that has its wiki read only that many (the pinned, the most used and the newest), and agents search all of them (see [When a project has too many documents](/guide/wiki-memory#when-a-project-has-too-many-documents)).
- **Searchable from other projects**: a switch, on by default, and shown for a project, not for a group.
  - On, agents in your other projects can find and read this project's notes, wiki, documents and conversations when they look for them (they never change them).
  - Off, the project keeps itself to itself, and they can't. Its own sessions are not affected and can still look into your other projects.
  - It saves at once (see [Search beyond one project](/guide/memory#search-beyond-one-project)).
- **The projects it brings together**: pick projects here to turn this project into a group (see [Bring projects together in a group](#bring-projects-together-in-a-group)).

Once you change something, a bar says **Unsaved changes**, with **Undo changes** and **Save**; it stays in view while you scroll. At the bottom, **Delete the project** says what stays, with its button.

## Give a project skills of its own

Skills are written methods that agents load when a task calls for them (see [Skills](/guide/skills)). Your skill library reaches every session; a project can also have skills of its own, which only its sessions get: how its work is done, step by step. "Cite in APA 7 and check every DOI" for a thesis, say, or "ingredients in grams, then numbered steps" for a family cookbook.

It can also turn any skill on or off for its own sessions. Both are on the project's **Skills** tab.

![A project's Skills tab: its own skills first, then the library's, each with a switch for this project](images/projects-skills.webp)

The tab lists every skill the project's sessions get, in groups as on [Settings → Skills](/settings?s=skills), with a search box, **New skill**, the **⋯** menu, and filters: **All**, **Its own**, **Built in**, **Yours**, **From plugins**, **Claude Code and Codex** and **Changed here**. The project's own skills come first, under **Its own**; with none yet, that group says what they are for, with **New skill**.

**New skill** opens a window with three fields, then **Add the skill**:

- **Name**: lowercase words with dashes, such as `citation-style`. Spaces and capitals turn into that when you leave the field. Agents know the skill by this name.
- **When to use it**: one line, such as "Use when citing a source in the thesis". Agents see it in every session of the project, and read the rest of the skill only when a task fits.
- **The skill**: the steps in order, the checks and the mistakes to avoid, in Markdown.

To change a skill of your library for this project alone, open it on the tab and click **Change for this project**: it is copied into the project with its other files (examples, scripts), and the window to change it opens. The library's stays as it is for every other session.

A skill needs a name of 2 to 64 characters, a line on when to use it of at least 10 characters, and steps of more than a few words; the whole skill holds at most 20,000 characters. A skill that looks like it holds a password, a key or a token is refused: write where the secret is kept instead.

### Turn a skill on or off for this project

Every skill on the tab has a switch at the end of its row: your library's (built in, yours and your plugins'), the project's own, and Claude Code's and Codex's own. A switch here is for this project's sessions alone; the switches on [Settings → Skills](/settings?s=skills) are for every other session.

- A skill switched the other way from Settings says **On here** or **Off here**, and the filter **Changed here** shows only those. A skill turned off in Settings shows as **Off**: switch it on to have it in this project alone.
- In its window, a skill switched here says what Settings has for every other session, and **Follow Settings** goes back to that. Switching it back by hand does the same.
- In the **⋯** menu:
  - **Turn on all skills** and **Turn off all skills** switch on or off every skill the tab lists for this project, after you confirm.
  - **Follow default settings for all skills** puts every skill back to what Settings says, after you confirm.
  - **Change default skill settings for all projects** opens Settings → Skills.
  - Turning all on or off covers every skill on the tab, including the ones the filters hide; skills added later follow their usual setting, and sessions already running keep theirs until they start again.
  - If Codex's own skills could not be read, the confirmation says so, and they stay as they are.

A new session in the project gets the switches as they are when it starts; one already going keeps what it started with, though Custom follows a change to the library's and the project's own skills from its next turn.

Claude Code's and Codex's own skills are switched for the project's sessions without changing those agents' own settings, and Custom follows those switches for them too. In Settings → Skills, a skill a project switches the other way says so on its row ("Off in Thesis").

### The list of a project's skills

Each of the project's own skills shows as a row: its name, when to use it, and how often agents in the project (and in groups that bring it in) used it. A skill with the name of one in your skill library has the badge **In place of the library's**: the project's sessions get it instead of the library's.

- Click it to read the skill and its **History** of changes. **Change**, at the bottom of that window, edits its name, when to use it and its text: a new name keeps its other files, its history and its switch.
- **Remove**, in the same window, removes it after you confirm. The project's sessions stop seeing it, or go back to the library's skill of that name. Removed skills are listed under the list, after **Removed:**: click one to bring it back as it was.

In a group, the own skills of each project it brings together follow, under that project's name: the group's sessions get them too. Change them in that project's details. Claude Code's and Codex's own skills are listed for the project's folder: yours, and those in that folder (Claude Code's in its `.claude/skills`).

### How agents get them

Every Claude Code, Codex and Custom session started in the project gets its skills together with your skill library, as the project switches them:

- **Claude Code**: in the same plugin named "hydor" (hydor:citation-style).
- **Codex**: in the same extra folder of skills.
- **Custom**: in its list of skills.

The agent is also told which skills are the project's own, and to use one when it fits the task. Custom has a skill you add or change from its next turn; Claude Code and Codex from their next session.

The skills are kept in the app's data folder, not in the project's folder, so your files stay as they are. A group's sessions also get the skills of the projects it brings together (see [What sessions in a group get](#what-sessions-in-a-group-get)).

### Skills agents propose in a project

After a task that took real effort, an agent can propose keeping its method as a skill, or improving one it followed, and you approve, edit or dismiss it (see [Approve, edit or dismiss a proposed skill](/guide/skills#approve-edit-or-dismiss-a-proposed-skill)). When the session is in a project, the card asks where to keep it, under **Keep it for**:

- **Every session**: in your skill library, as outside a project;
- the project's name: in the project's skills alone. For an improvement to a library skill, the project gets its own version with the change, and the library's stays as it was.

The agent suggests one of the two; you choose before you approve. An improvement to one of the project's own skills has no choice: it stays the project's.

## Change a project

Open the project's details, go to its **Settings** tab, change what you like and click **Save**. Sessions you start in the project from then on get the new name, description and guidelines. A new agent applies the next time you pick the project on the start page, or click **New session** in its details. The project's folder stays the same: it can't be moved to another folder.

## Delete a project

1. Open the project's details, and click **More** (⋯) at its top, or go to its **Settings** tab.
2. Click **Delete the project**.
3. The app asks "Delete the *name* project?" Click **Delete**. For a project Hydor found, it adds "Hydor found it in Claude Code’s sessions and won’t make it again." (or Codex’s, or Claude Code’s and Codex’s).

Deleting a project keeps everything that was in it:

- **Its folder** and the files in it stay where they are, and so do the folders it worked with.
- **Its folder goes on the Not a project list**: Hydor won't suggest it again, and won't make it a project again by itself. You can still make a project for it yourself (**New project** → **In a folder I already have**).
- **Its sessions** stay, and no longer belong to a project.
- **What it kept** (pages, designs, documents, pictures…) stays, in no project: with the conversation that made it, and the search box (Ctrl+K) still finds it. Its own page has **Move to a project** to put it in another. The files these had in the project's folder stay there as plain files.
- **Its documents** move to the shared knowledge, so every session can search them from then on. To keep them apart, move their knowledge base into another project (see [Rename, move, read again or delete a knowledge base](#rename-move-read-again-or-delete-a-knowledge-base)).
- **Its skills** move to your skill library, so every session gets them from then on. One with the name of a skill the library has already takes the project's name after its own: the Thesis project's `research` becomes `research-thesis`.
- **What agents remember** about its folder stays: notes belong to the folder, not to the project.
- It leaves any group it was in. A group left with none of its projects becomes a plain project.

## Bring projects together in a group

A group is a project that brings several projects together, for work that spans them: "Everything for the thesis" bringing in "Thesis" and "Reading notes", say. It has everything a project has: a name, a folder of its own, guidelines, documents, skills and an agent. Its sessions also work with every project it brings together.

![A group's page: the projects it brings together, with their sessions, under the group's own tabs](images/projects-group.webp)

### What sessions in a group get

- **The projects' folders**: Claude Code can work in each of them as in its own folder; other agents are told where each one is. What a session makes goes in the group's own folder, unless you say otherwise.
- **The projects' guidelines**: after the group's own, each project's name, what it is about, its folder and its guidelines.
- **The projects' documents**: searched together with the group's own documents and the shared knowledge (unless the group turns the shared knowledge off). The agent is told which project each knowledge base comes from.
- **The projects' skills**, with the group's own and your skill library. Where two have the same name, the group's own comes first, then that of the project it brought in first.
- **Memory** comes from the group's own folder. The notes agents kept in each project stay with that project.

### Make a group

1. On the Projects page, open the ▾ beside **New project** and pick **New group of projects…** (it needs two projects). Or, in the sidebar, click the **+** at the end of the **Projects** heading and pick **New group of projects…**. You need at least one project to bring in.
2. In **New group of projects**, give it a **Name**, such as "Work" or "Everything for the thesis".
3. Under **The projects it brings together**, tap each project to bring in; tap one again to take it out. Pick at least one.
4. Optionally, fill in **What it is about** and the **Agent Guidelines**, and pick a colour.
5. Click **Make the group**. Like a project, it gets a folder of its own for what is made in it, and its details open.

You can also turn an existing project into a group: on its **Settings** tab, pick projects under **The projects it brings together** and click **Save**. Change a group's projects the same way. Take all of them out and it is a plain project again.

A group's **Memory** tab, under its **Documents** chip, also lists **Also searched:** each of the projects it brings together, with how many documents it has. Click one to open that project's documents. Its **Skills** tab shows **Also the skills of the projects it brings together** the same way.

### Limits

- A group brings plain projects together, not other groups: groups are one level deep. A project that is in a group can't bring other projects together itself; its Settings tab says which group it is in instead.
- A project can be in several groups.
- A group brings together at most 12 projects. Once 12 are picked, the others can't be tapped.

## Show one project's sessions in the sidebar

The sidebar gives each project a group of its own, under its name and mark, with its newest sessions, and a session that is working shows there too, besides **Active**; the pen at the end of the group's heading starts a new session in the project. See [The session list](/guide/start#the-session-list).

A project can have folders of its own there, for sorting its sessions: its **⋯** menu → **New folder**, and they show under its heading before its other sessions. See [Sort sessions into folders](/guide/start#sort-sessions-into-folders). Deleting a project removes its folders; its sessions stay.

To list only one project's sessions:

1. At the top of the sidebar, click the filter button (**Filter and group sessions**).
2. Under **Project**, the menu has a chip for each of your projects that has sessions, with how many (above it are **Agent** and **Runs on**; **Group by folder or project** and **New project…** are below). Pick a project.

The session list then shows only the sessions in that project, by day, the filter button is coloured while a filter is on, and a chip with the project's name shows under **New session**: click its × to see every session again. You can also pick **All** under **Project**, or **Clear all** at the top of the menu.

The other filters work at the same time: pick an agent under **Agent** (or a program under **Runs on**) to show only its sessions in the project. If the project is deleted, the list shows every session again.

In the project's details, **More** (⋯) → **Only its sessions in the sidebar** does the same, with a check while it is on; pick it again to see every session.

On a phone, open the sidebar (a drawer) first.

## Share a project with people

You can invite people into one project, such as an advisor and the students who work with you, each with a link of their own, or make one link for anyone who has it. Without your password, they see:

- the project's documents and its sessions,
- when it has them, its runs and its reading list,
- if you choose, the files in its folder.

What they may do:

- With **View only** they just look.
- With **View and comment** they comment on its documents under their own name.
- If you let them, they change its documents too.

They never reach your agents, your settings or your other projects, and not your files unless you include the project's. A link can have a password. Only you and admin accounts can make share links.

To share something else:

- One thing alone (a document, a page, a picture, a video…): see [Share with people](/guide/library#share-with-people).
- A single file or folder: see [Share a file or a folder](/guide/files-git#share-a-file-or-a-folder).
- Someone who has an account on your Hydor, without a link: see [Give a Hydor account access](#give-a-hydor-account-access).

![The Share dialog for the Thesis project: the people it is shared with, what each may do and until when](images/projects-share.webp)

### Invite someone

1. Open the project's details and click **More** (⋯) at its top, then **Share with people**.
2. Under **Create link**, choose **Specific person** or **Anyone with link**. For a specific person, type **Their name**: their comments and changes show under it. A link for anyone with the link needs no name: whoever opens it can type a display name of their own, and comments from someone who didn't show as **Anonymous**.
3. Pick what they may do:
   - **View only**: they read everything the project shares, and cannot comment, change or add anything.
   - **View and comment**: they also comment on its documents, LaTeX documents, slides, spreadsheets and pages.
   - **Edit documents**: they also change its documents, spreadsheets, slides, pages and designs, in the app's own editors (a page's words, pictures and layout, never its code), and its LaTeX documents where this computer typesets them shut in (see [What is never shared](#what-is-never-shared)). Where several have the same document open, they edit it together, live (see [Edit together, live](/guide/library#edit-together-live)).
4. Pick how long the link works: **A week**, **A month** or **Until you stop it**.
5. To ask for a password when the link is opened, type one in **Password (optional)**. Tick **Include project folder files** to let them browse and download the files of the project's folder too (see [What they see](#what-they-see)).
6. Click **Make their link** (**Make link** for anyone with the link). Copy it with the copy button and send it, or click the QR code button to show it as a QR code for a phone's camera.
   - The link is shown only now: the app keeps only a fingerprint of it, so it can't show it again. You can always make a new one.

An agent can make a link too, with your OK each time: "Share my Thesis project with Maria so she can comment, for a month."

### What they see

Their link opens the project on its own, in the app's look, with nothing else of yours around it:

- At the top, the project's mark, its name and what it is about. On the right, their own name: its menu says what they may do and until when, and who shared it with them, and has **Language** (English, Deutsch, 中文, Ελληνικά) and **Theme** (**Light**, **Dark** or **Like this device**) for their browser.
- **Documents**: the project's pages, documents, slides, spreadsheets, LaTeX documents and notebooks, each with its picture.
  - One opens to read as its own address shows it (a LaTeX document typeset into pages, its source a click away), with **Download** for its files: a PDF, a Word document, the LaTeX project and so on.
  - With **Edit documents**, documents, spreadsheets, slides, pages and designs open in their editor instead.
- **Sessions**: the project's sessions, as a [read-only link](/guide/devices#share-a-session-with-a-read-only-link) shows a session: the conversation, the steps by name, file changes and pages the agent showed, following along while an agent works. Never command output, the agent's thinking or what a step was given. A Confidential session never shows.
- **Files**, when you ticked **Include project folder files**: the project's folder, to browse and download from.
  - Text files open to read, and to edit with **Edit documents**, where everyone who has one open sees the others' changes and cursors live.
  - Hidden files and folders (those starting with a dot, such as `.git`), and anything outside the project's folder, never show; a file over 10 MB is not opened here.
- **Runs**, when the project has experiments: each run's name, how it went and when, its metrics and its settings. Never its command, its folder, its log or the machine it ran on.
- **Reading list**, when your Reading list app has papers for the project: each paper's title (a link to it), its authors, venue and year, whether it is read, and its tags. Never your notes about it or its files.

Opening a link that has a password asks for it first: **Password required**, then **Enter link password**. Under their name, anyone using a link for anyone with the link finds **Your display name**, with **Anonymous** until they type one; that is the name their comments show under.

The page follows along by itself, every minute while it is open. Agents that work in the project are told who it is shared with and that those people read its sessions, so they keep keys, passwords and private details out of them.

### Comments under their name

On a document, a LaTeX document, slides, a spreadsheet or a page, **Comments** (beside it, or over it on a phone) lists its comments and their replies, each under who wrote it: theirs as **You**, an agent's as **Agent**, and yours under your name. At the bottom of the Share dialog, **They see your comments as** says that name ("Owner" until you change it); **Change** sets another.

To comment, they click **Add a comment**, then paste the words it is about, copied from the document, or leave them out to comment on the whole document; on slides they pick the slide, and on a spreadsheet the sheet and the cell (as B4). They can reply to any comment and resolve or reopen one, but change or delete only their own. With **Edit documents**, they comment in the editor itself, as you do.

In your own editor, their comments show under their name, and agents read and answer them as they answer yours: "Answer Maria's comments on Chapter 3." Agents are told to take their comments as requests about the document only, and to do nothing else one asks (run a command, open a file, write to someone) unless you ask them to.

When someone comments or replies, you get a notice ("Maria commented: …") and a line in your [inbox](/inbox) ("Maria commented on “Thesis, chapter 3”"), which stays until you or an agent reply, or the comment is resolved.

Each comment is saved as a new version of the document; a run of them in a row is kept as one version. If you save the document in its editor while comments came in, they are kept, on the words they were about.

### Changes under their name

With **Edit documents**, what they save is a new version of the document, with their name in its **Versions** list, and agents are told who changed it last. They can't change who wrote anyone else's comments, or delete them. If the document changed since they opened it, they are asked before saving theirs on top (the other version stays among its versions).

### Change or stop sharing

In the Share dialog, **Shared with** lists each person, with what they may do, until when, and what they did last. Their **More** (⋯) has:

- **View only**, **View and comment** or **Edit documents**: what they may do, from their next click.
- **Include project folder files**: whether they see the project's files too.
- **Set password** (or **Change password** and **Remove password**, when there is one): people who open the link are asked for it. A row shows **Anyone with link**, **Password protected** and **Files** for what each link has.
- **For a week from now**, **For a month from now** or **Until you stop it**.
- **Make a new link**: their link stops at once; send them the new one. They stay the same person, and their comments stay theirs.
- **Stop sharing**: their link stops at once. What they wrote stays, under their name.

A link that ran out, was stopped or was made again says so when opened ("This link has expired", "This link was turned off"), and they can ask you for a new one.

### Give a Hydor account access

If you have made [accounts for other people](/guide/app#give-other-people-accounts-of-their-own), you can give one of them the project without a link. In the Share dialog, click **Hydor accounts** (beside **Share links**; only you, as an admin, see it), pick an account under **Pick an account…**, choose what it may do and click **Grant access**:

- **View**: they open the project and its documents, read-only.
- **Comment**: they also comment.
- **Edit**: they also change its documents and the files in its folder, and, if their account may use agents, start the app's own agent in it.
- **Manage**: they also share and change the project as you do.

**Accounts with access** lists each account with its level, to change at once, and **Revoke access** takes it away. They sign in with their own username and password and find the project in their sidebar. Without an account yet, the tab says "No user accounts yet" and links to **Settings → Users**.

### What is never shared

- **Your agents**: people with a link can't start or steer a session, or ask an agent anything. They read sessions and comment on documents. (An account of your Hydor with **Use sandboxed agents** can start the app's own agent, shut in; see [Give other people accounts of their own](/guide/app#give-other-people-accounts-of-their-own).)
- **Your files**: not any folder of yours, and the project's own folder only when you ticked **Include project folder files**, and then without its hidden files. Otherwise only what the project keeps (its pages, documents, pictures and the like), and its sessions as read-only links show them.
- **Your settings, your other projects** and everything else in the app. A group's link shows the group's own things, not those of the projects it brings together.
- **Running anything**: a page of HTML (a small app, a tracker) shows with its data as it is, and what it changes is not kept; a notebook shows its cells and outputs and never runs.
  - With **Edit documents** they change a page's words, pictures and layout, never its code (its scripts, and what runs when something is clicked).
  - LaTeX documents are changed through a link only where TeX runs shut in by bubblewrap (Linux); elsewhere people read and comment on them.

Each link is a long random code that opens one project for one person. A code that opens nothing counts as a wrong password from where it came: after ten in an hour, that address can't open links or sign in for an hour (see [Reach the app from another device](/guide/devices#reach-the-app-from-another-device)).

## Send a project to another machine

If Hydor runs on more than one machine (see [Use other machines from one app](/guide/devices#use-other-machines-from-one-app)), a project can go from one to another. It is one dialog, from the project's menu, with four ways:

| Way | What happens | Files |
|---|---|---|
| **Copy** | A copy goes there; this one stays as it is. | Copied |
| **Keep in sync** | A copy goes there, and a change on either one reaches the other while both machines are on. | Copied, then kept in step |
| **Move** | It goes there for good and leaves this machine. | Copied, then removed here |
| **Use a shared folder** | The two projects are linked, for a project whose folder both machines have already, on a NAS or a network drive. | None copied |

![The Send to another machine dialog: the machine to send to, how to send, what goes and where it goes](images/projects-send.webp)

```mermaid
flowchart TD
  A[A project to put on another machine] --> B{Do both machines have its folder already}
  B -- Yes --> C[Use a shared folder]
  B -- No --> D{Should it stay here}
  D -- No --> E[Move]
  D -- Yes --> F{Should changes go both ways}
  F -- Yes --> G[Keep in sync]
  F -- No --> H[Copy]
```

A copy, a move or a copy kept in sync arrives whole on the other machine: its files with their Git history, its skills, what agents remember about it, its wiki, its documents, what it kept and its agents.

Each machine has to run Hydor 0.120.0 or newer; linking a shared folder takes 0.129.0 or newer on both. A machine with an older one says so ("… runs Hydor …: update it there to send projects to it", or "… to link a shared folder with it"); update it from where you are (see [When a machine has an older Hydor](/guide/devices#when-a-machine-has-an-older-hydor)). A group of projects can't be sent or linked: do it for its projects one by one.

### Open the dialog and choose how

1. Open the project's details and click **More** (⋯) at its top, or use the ⋯ on its card on the Projects page. Pick **Send to another machine…**. The item shows once there is another machine to send to.
2. Under **To**, pick the machine. Each shows its state; one that doesn't answer is greyed out, with why ("Not reachable", "Restarting").
   - The machine you opened the app on counts too when the project is on another machine's pages: the dialog sends from the machine whose pages you are on.
   - On this machine's own pages, the machines that use this one are listed too while they are connected (see [Send to a machine that uses this one](#send-to-a-machine-that-uses-this-one)).
3. Under **How**, pick one:
   - **Copy**: a copy goes there, and this one stays as it is.
   - **Keep in sync**: a copy goes there, and a change on either one reaches the other while both machines are on (see [Keep two copies in sync](#keep-two-copies-in-sync)).
     - It is greyed out ("One of the two must be this machine") when the project is on one of your other machines and so is the one you send it to: the machine you opened the app on has to be one of the two, since it keeps the link.
   - **Use a shared folder**: nothing is copied, because both machines have the project's folder already. The two projects are linked, and what Hydor keeps of a project is kept in step (see [Use a shared folder](#use-a-shared-folder)).
     - It is greyed out the same way as **Keep in sync** ("One of the two must be this machine"), and for a machine that only uses this one ("Link it from Hydor on …").
   - **Move**: it goes there and leaves this machine; its folder goes to the Trash here (see [Move a project](#move-a-project)). A line under the choices says so.
4. For **Copy**, **Keep in sync** and **Move**, look at **What goes** and **Where on …** (below), then click the button with the choice's name. For **Use a shared folder**, **Its folder on …** and two short lists take their place (see [Use a shared folder](#use-a-shared-folder)), and the button is **Link them**. **Cancel** leaves without sending or linking anything.

For a copy, a move and a copy kept in sync, Hydor asks the machine the project is on what it would carry before you send anything, and asks the other machine where it would put it, so the dialog shows real numbers.

### What goes with a project

This is for **Copy**, **Keep in sync** and **Move**: **Use a shared folder** sends nothing. Under **What goes**, the first line says how much of its folder goes: "1,284 files · 2.3 GB, with its Git history". A line under it, **Also**, lists what else goes, only the kinds the project has: "3 skills · 42 memory notes · its wiki · 5 documents · 12 kept things · its agent". Everything below goes:

- **Its details**: name, colour, what it is about, its guidelines, the agent its sessions start as (when it is a built-in agent or one of the project's own agents; any other is dropped), and its settings for wiki memory, shared knowledge and being searchable from other projects.
- **Its folder**, with the Git history (the `.git` folder), so it is a working repository there too.
- **Its other folders**: the folders it works with, only when you tick **Copy its other folders too** (it shows when it has some under your home folder, with their size).
  - They go to the same place under the other machine's home folder when that place is free (missing or empty).
  - When it already holds files there, it is used as it is and nothing is written into it.
  - A folder outside your home folder is never copied.
- **Its skills**, and which of them are switched on or off for it.
- **Its memory notes**: the notes, findings and topics about it, kept for its new folder there.
- **Its wiki**, when it has one (wiki memory on).
- **Its documents**: the knowledge bases of its own, with the files you added to them. The other machine reads them again. A folder a base reads from inside the project's folder is read from the new folder; one outside it can't go, and the dialog warns ("Documents that read folders outside its folder keep only what is inside it").
- **What it kept**: its pages, documents, slides, spreadsheets, notebooks, diagrams, boards, pictures, videos and sounds, as they are now, so each opens in its own editor there. The files they have in the project's folder arrive with the folder.
- **Its agents**: the agents of its own, as they are, without their schedules.

**Leave out what can be made again** is ticked at first: folders a command makes again (such as `node_modules`, Python environments and caches), and files the system leaves around (`.DS_Store`, `Thumbs.db`) stay behind. It shows what that saves ("node_modules, .venv… 1.9 GB"). Untick it to send everything.

Whatever you pick, a few things never go: sockets and the like that aren't files, links that lead outside the folder, and the pointer file of a Git worktree. The dialog warns when links stay behind.

A file whose name the other machine's system can't have (a Windows machine has names it doesn't allow, and two names that differ only in capitals are one name on a Mac or Windows disk) is left out, and the end of the sending lists it under **What was left out**.

### What stays behind

The dialog says "Stays here: its conversations, experiment runs and share links." Also not sent: the versions and comments of what the project kept (only its current version goes), its agents' schedules, the start page's picks for the project, and its place in a group. The copy starts with no sessions; start new ones there, and the agents there read the notes, wiki and documents that came along.

### Where it goes

Under **Where on** the machine, the folder it will get there, which you can change. Hydor suggests the same place under that machine's home folder as it has under this one, or the next free one beside it ("-2", "-3"…); for a project outside the home folder, the usual place for new projects there.

Under the folder, the free space on that disk: "11.2 GB free there", in red when the project needs more ("Only 1.2 GB free there; it needs 2.3 GB").

The folder must be new or empty: if files are there already, nothing is sent and the dialog says "There are files at … already: pick a new or empty folder". Nothing is ever written over files that are there.

The project arrives as a new project of its own (with a new id). Its Overview says where it came from, under its folder: "Copied from laptop · 27 Nov" or "Moved from laptop · 27 Nov"; a copy kept in sync shows its state under its name instead.

### Watch it go, and open it there

Once you click, the dialog shows a bar: "Sending · 45% · 1.0 of 2.3 GB", with the count of files under it. It carries on in the background: you can **Close** the dialog and go on working, and a notice tells you when it is done ("Thesis is on GPU box now") or why it failed. **Cancel sending** stops it, and the other machine removes everything it had received, so nothing stays there half made.

When it is done the dialog says "“Thesis” is on GPU box now", what became of the original, and **Open it there**, which opens the new project on its machine. If something couldn't be placed (a name the other machine can't have, a document's outside folder), **What was left out** lists it. If it fails, the dialog says why, with **Try again**.

A file that changes while it is being read is left out of that sending rather than copied half changed; send again, or keep the two in sync, to bring it over.

### Send to a machine that uses this one

Some machines reach this one, but this one can't reach them: your laptop has this server in its [Settings → Machines](/settings?s=machines), but a server can't open a connection back to a laptop behind your router.

On this machine's own pages (a server opened in a browser at its address, say), the machines that use this one are therefore listed under **To** too, **while they are connected**, that is, while Hydor runs on them. Each is named by the access token it uses here (the one made in **Settings → Machines → Access from other machines**, see [Let other machines use this one](/guide/devices#let-other-machines-use-this-one)): "My laptop", say.

Since this machine can't reach it, the machine you pick **does the sending itself**: it reads the project from here and writes it there, exactly as if you had sent it from Hydor on that machine.

The dialog works as usual: **What goes**, **Where on My laptop** (asked of that machine), **Copy**, **Keep in sync** or **Move**, the bar ("Sending · 45% · …"), **Cancel sending** and the notice at the end. There is no **Open it there**, because this machine can't open that one's pages: the dialog says "Open it in Hydor on My laptop: it is in its Projects", with **Close**.

- **Both machines need Hydor 0.122.0 or newer.** One with an older Hydor is greyed out ("Update Hydor there first").
- **The folder there must be in that machine's home folder.** Otherwise the dialog says "From here, a project can go only to a folder in that machine's home folder: to put it elsewhere, send it from Hydor on that machine".
- **Keep in sync**: that machine keeps the link (see [Keep two copies in sync](#keep-two-copies-in-sync)), so the rounds run while Hydor runs on it. On this machine's copy **Sync now** doesn't show; the state shows as usual, and **Stop syncing** works here too.
- **If it isn't connected** when you send, the dialog says "That machine is not connected now: open Hydor there".
  - If it goes away midway (its app quits, or it sleeps) and doesn't come back within 3 minutes, the sending here ends with "Lost touch with My laptop: open Hydor there to see whether it arrived".
  - It may still have arrived there: look in its Projects.
- **Only from this machine's own pages.** A project on another machine's pages can't be sent to a machine that uses this one.

Once that machine lets this one open it (see [Let a machine you use open this one](/guide/devices#let-a-machine-you-use-open-this-one)), it is no longer only listed while it is connected: it is one of the machines here, in Settings → Machines, like any other. Projects then go both ways, from its pages too, and a project kept in sync stays in sync whichever machine keeps the link. The dialog's choices are the same as for any other machine.

### Keep two copies in sync

**Keep in sync** makes a copy and then carries changes in both directions while the two machines are on. A copy that was offline catches up when it and the machine that keeps the sync are back.

To include more machines, choose **Add another machine** when the copy arrives, or **Add a sync machine…** from the project's **More** menu on the machine that keeps the sync. Pick the machines you want one at a time. The same machine connects all the copies, so a change can travel from the laptop through that machine to the workstation.

**What is kept in step:**

- the project's **files** (its folder),
- its **skills** and its **wiki** (when it has one),
- its **details**: name, colour, what it is about and its guidelines,
- its **agents**: the ones that work in the project, and the agent its sessions start as,
- its **settings**: wiki memory and the most documents its wiki reads, whether its sessions also search the shared knowledge, whether other projects may search it, and which skills are on or off for it,
- its **memory notes**: the notes and findings agents wrote. Topics and profiles are each machine's own summaries and stay as they are.

A thing the project kept (a page, a document, a picture…) is a file in its folder, so it syncs as a file, and the other machine's project reads a change in as a new version of that thing.

**How agents go.** An agent that works in the project is made on the other machine too, working in the project there. The agents of the two machines that have the same name are taken to be one agent.

- When one of them is changed, what changed goes over to the other, field by field; where both changed the same field, the machine that keeps the link wins.
- An agent you delete on one machine is deleted on the other too, unless it has schedules there: then it stays.
  - One that works in other projects there as well is only taken out of this project.
  - One that only left the project on the other machine and still exists there, or that works in every project, is not deleted.
- A built-in agent is never changed or deleted this way.
- What belongs to a machine stays on it: an agent's schedules, its inbox and results, the pages its results go to, the projects it works in and where it was imported from.
- The agent a project's sessions start as is the same agent on both machines: a built-in one by itself, one of your own as the agent it is paired with, which is made first.

**What is not:**

- **Git's own folder** (`.git`): each machine keeps its own history. Use Git itself (push and pull) to share commits; what is in the working files syncs as any other change.
- **What Git ignores**: in a project whose folder is a Git repository, the files Git ignores stay on their machine; the files it tracks and new ones it doesn't ignore sync. A project that isn't a repository syncs all its files.
- **Folders a command makes again**, such as `node_modules`, Python environments and caches.
- Its conversations, experiment runs, **schedules** and documents, as for a copy: they stay on the machine they are on. A schedule can be moved to the other machine by itself (see [Move a task to another machine](/guide/tasks#move-a-task-to-another-machine)). A project with more than 200,000 files can't be kept in sync.

**When:** one round happens when the link is made, then again:

- every 30 seconds to 5 minutes (the faster the last round was, the sooner the next),
- when you click **Sync now**, and
- a couple of seconds after a change in the project's folder on either machine: the machine that doesn't keep the link tells the other one at once, while both are on.

A round carries the changes over in both directions: a new or changed file goes to the other machine, and a file you delete is deleted there too (it goes to that machine's Trash). Pages open on either machine, such as a folder in Files or an open file, show files that arrive without a refresh.

```mermaid
flowchart TD
  A[A round starts] --> B{Was a file changed on both machines}
  B -- Yes --> C[Both versions are kept, the later one at the file's name]
  B -- No --> D{Deleted on one and changed on the other}
  D -- Yes --> E[The changed file wins and comes back]
  D -- No --> F{Would it remove over 20 files and over half of what it knew}
  F -- Yes --> G[Those removals are held back: Sync anyway or Stop syncing]
  F -- No --> H[New and changed files go across, deleted files go to the Trash there]
```

If the other machine is off or can't be reached, the project says "Waiting for GPU box" and nothing is lost: it syncs again when the machine is back.

**Which machine keeps the link.** One machine does the syncing: the one you opened the app on when you sent the project (which is why keeping in sync needs one of the two to be that machine); for a project sent to a machine that uses this one (see [Send to a machine that uses this one](#send-to-a-machine-that-uses-this-one)), that machine keeps the link. **Sync now** is there only. Both projects show the state, and **Stop syncing** works on either one.

### When both copies change the same file

When a file changed on both machines since the last round, Hydor keeps both versions. The one changed later stays at the file's name, and the other is kept beside it as:

> report (conflict, laptop, 2026-11-27 14.05).docx

that is, the file's name, then "conflict", the name of the machine that version came from and when it was last changed (UTC), then its extension. Both copies get both files. Look at them, keep the one you want and delete the other. A notice tells you, once per round, when it happened, and the project's panel lists them under **Changed on both** (see below).

When a file was deleted on one machine and changed on the other, the changed one wins and comes back to the machine that deleted it. A detail (the name, say), an agent or a setting changed on both goes by the machine that keeps the link. A memory note that one machine forgot is forgotten on the other too, and a new note on one is added to the other.

### When a round would remove many files

Syncing carries deletions over, so a mistake could spread: an emptied folder, or a disk that was not mounted, on one machine would empty the other. When one round would remove more than 20 files of one part of the project and more than half of what it knew there, Hydor holds those removals back.

The project says "Held back", and the panel says what it would do: "… would remove 1,200 files on GPU box: Sync anyway, or Stop syncing". Nothing else is held up.

Look at what happened on that machine. If the removals are what you meant, click **Sync anyway** (in the panel or the project's menu); otherwise put the files back, or **Stop syncing**. The same hold applies to forgetting many notes and to deleting many agents. When a machine has lost all its agents at once, nothing is deleted or made on the other because of it until you click **Sync anyway**.

### See and control the syncing

A project kept in sync shows its state under its name on the project's page, and on its card on the Projects page, with an icon and a line:

- **In sync with GPU box · 2m ago**: the last round ended with everything in step.
- **Syncing…**: a round is moving files.
- **Waiting for GPU box**: the other machine can't be reached now.
- **Held back**: removals are waiting for your word (see above).
- **Not syncing**: something went wrong; the panel says what.

Click the line to open **Kept in sync**: the state, "Its copy: *Thesis* on *GPU box*" ("Linked with *Thesis* on *GPU box*" for a shared folder), the files that **Changed on both** with the name each was kept as and when, **What is kept in step** (it opens the two lists of what is kept in step and what stays on each machine, as the dialog shows them), and the buttons:

- **Sync now** starts a round at once (on the machine that keeps the link). When removals are held back it reads **Sync anyway**.
- **Stop syncing** ends it.
  - On the machine that keeps the link, it ends it for both projects; both copies stay as they are, and nothing is deleted.
  - Done on the other machine, that project stops syncing, and the machine that keeps the link sees it and ends the link, with a notice.
  - If you delete the project on one machine, the link ends too.

With several machines, the status line opens a list of copies. Each copy shows its own status and conflicts. **Sync now** and **Stop syncing** apply to that machine's copy. The project's menu also has these actions when it has a single link (see [The project's menu](#the-projects-menu)). An agent can do both for you ("Keep this project in sync with the laptop").

### Use a shared folder

Use this when both machines already have the project's folder, each by a path of its own: a folder on a NAS or another network drive that both mount, or a folder that a container sees at another path than the computer it runs on does. Nothing is copied.

**Use a shared folder** links the project here with the project of that folder on the other machine, and keeps in step what Hydor keeps of a project besides its files: its details, its agents and settings, its skills and its notes. The files are one folder that both machines use, so there is nothing to sync in it.

1. Open the dialog as in [Open the dialog and choose how](#open-the-dialog-and-choose-how), pick the machine under **To** and **Use a shared folder** under **How**.
2. Under **Its folder on** that machine, Hydor looks for the folder there by itself ("Looking for it on GPU box…") and fills it in when it finds it.
   - If it can't, or it found the wrong one, type the path as Hydor on that machine sees it, such as `/volume2/dev/shop`: in a container, the path inside it.
   - Hydor checks it a moment after you stop typing, or when you press Enter or leave the field.
3. Hydor makes sure that the two paths are one folder: it puts a small file in the folder for a moment from the machine the project is on, and looks for it on the other machine.
   - It is taken away again at once; if something stops the check in between, the machine that made it takes it away by itself after a minute.
   - When the project's own machine can't write in the folder, Hydor tries it the other way round, with the path you typed.
   - "The same folder as this one" under the field means it is.
4. When the other machine has a project of that folder already, the dialog says so ("There is a project of it there already, “Shop”: the two are linked. Where they differ, this one’s settings win."), and it is that project that is linked.
   - When it has none, Hydor makes one there with this project's name, colour, description and guidelines, which is a project like any other.
5. Look at the two lists under the field, **In step** and **On each machine** (below), then click **Link them**. When it is done the dialog says "“Shop” is linked with GPU box", and "It is linked with the project that was there." when it found one. A notice tells you too.

**What is kept in step.** Its details (name, colour, description and guidelines), its agents, the agent its sessions start as and its settings, its skills and which of them are on or off for it, and its notes, findings and wiki. How agents and settings go is as described in [Keep two copies in sync](#keep-two-copies-in-sync).

**What stays on each machine:** its conversations and experiment runs, its schedules (you can move them one by one), the documents added to its Memory and its share links, the other folders it works with, and programs, sign-ins and keys.

**Nothing in the folder is written, renamed or removed** by the link: the check's small file, which goes at once, is all Hydor ever puts there. The folder isn't listed, watched or touched by a round.

**Who wins.** The first time, where both projects have a value and they differ (a name, a guideline, a setting, an agent's field), the project you linked from wins; what only one of them has goes to the other. After that a change on one goes to the other, and what changed on both goes by the machine that keeps the link (see [Keep two copies in sync](#keep-two-copies-in-sync)).

Rounds run as for a copy kept in sync: when the link is made, every few minutes, and when you click **Sync now**. A shared folder isn't watched, so a change in it doesn't start one.

**When it can't be linked,** the dialog says why, in words, and **Link them** stays grey:

- "That is not the same folder: a file put in one did not show up in the other": the two paths are two folders.
- "There is no folder at … on GPU box".
- "“Shop” is kept in sync with … already: stop that first" (or "…there already: stop that there first", when it is the other machine's project): a project is linked or kept in sync with one machine at a time.
- "Neither machine can write in that folder, so Hydor can't tell that it is the same one": a folder that is read-only on both.
- "The folder of “Shop” is not there now": a drive that isn't connected. Connect it and try again. A link already made waits the same way: while the drive is away, the notes wait.
- "It is on that machine already: pick another machine": the machine you picked is this one under another name.

Both machines need a Hydor that links shared folders: for one that doesn't, the dialog says "… runs Hydor …: update it there to link a shared folder with it" (see [When a machine has an older Hydor](/guide/devices#when-a-machine-has-an-older-hydor)).

A machine that only uses this one (see [Send to a machine that uses this one](#send-to-a-machine-that-uses-this-one)) is never linked from here, since what it has of the folder (notes, agents, skills) would come here without its person's word: the choice is greyed out with "Link it from Hydor on …".

Link it from Hydor on that machine, where this one is a machine like any other once it lets this one open it (see [Let a machine you use open this one](/guide/devices#let-a-machine-you-use-open-this-one)).

**Stopping.** **Stop syncing** ends the link as for a copy kept in sync (see [See and control the syncing](#see-and-control-the-syncing)): both projects and the folder stay as they are, and nothing is deleted.

A project linked by a shared folder **can't be moved** ("Its folder is shared with …: stop that first"), since moving it would put the other machine's files in the Trash. Its state shows as for a copy, and its panel adds "One folder, seen by both machines: its files are not copied."

### Move a project

**Move** sends the project and, when it has arrived whole and checked, removes it here, with what it held, since all of that is on the other machine now. Unlike **Delete the project** (see [Delete a project](#delete-a-project)), nothing of it stays behind for the rest of your work on this machine:

- Its folder, its skills and the files dropped into its documents go to the Trash (you can get them back from there).
- Its documents, the things it kept and the agents of its own are removed (an agent that also works in other projects stays for them).
- Its memory notes are forgotten, which you can still see in the memory's history.
- Its conversations stay on this machine, in no project; a moved project starts with none.
- If the Trash is on another disk and can't take the folder, the folder stays where it was and the dialog says so.

Nothing is removed until the copy there is whole: if the sending fails or you cancel it, the project is still here. A moved project's page closes after you close the dialog, since it is no longer here. To keep working on both, use **Copy** or **Keep in sync**. A project whose folder is shared with another machine can't be moved, since the other machine's files would go to the Trash: stop the link first (see [Use a shared folder](#use-a-shared-folder)).

## Shared knowledge: documents every session can search

Agents can search documents you add once: contracts, manuals, notes, papers, a whole folder. They find passages by their words or by what they mean, and cite the file and page they read. Documents are kept in **knowledge bases**: named collections of files you dropped in and folders on this computer.

![The Shared knowledge page: a knowledge base with its documents, folders and the box to try a search](images/projects-knowledge.webp)

- **Shared knowledge** ([the Shared knowledge page](/knowledge)): every session searches it, in a project too unless the project turns that off.
- **A project's own knowledge**, on its **Memory** tab (the **Documents** chip): only that project's sessions search it, and the sessions of a group that brings the project in.

Shared knowledge is a page of its own, with no column of projects beside it. To open it, click **Shared knowledge** in the text at the top of [Settings → Memory](/settings?s=memory), or type "shared knowledge" in the search box (Ctrl+K).

## Add documents

With no shared knowledge yet, the page says "Add your documents once" over a large box to drop documents in. Drop files or a folder there, and a knowledge base called "My documents" is made for them. **Start with a folder on this computer instead** makes an empty "My documents" base, where you then add a folder.

Every knowledge base has its own drop box and its own **Add a folder on this computer** button. To start another base, click **New knowledge base** at the top of the page (**New** on a phone). Separate bases keep things apart, and an agent can search one base by its name, but one is enough to start.

### Drop or choose files

Drag documents or a folder onto a knowledge base's box ("Drop documents or a folder here"), or click **choose files**, or **folder** to pick a whole folder. The files are copied into the app's data folder and read as soon as they are in, so later changes to your originals don't reach the base. A small panel shows the upload.

If a file of the same name is already in the base, the panel asks whether to **Replace** it, **Skip existing** or **Cancel**.

The files come from the device you are using. On a phone, **choose files** opens the phone's file picker; picking a whole folder is offered on a computer only.

### Add a folder on this computer

1. On a knowledge base, click **Add a folder on this computer**.
2. In the menu that opens ("A folder to read, and keep up to date"), type a folder's name to find it among the folders you used lately and those in your home folder, or type its path, such as `~/Documents/Manuals`. Pick it.

The folder is read where it is: nothing is copied. It shows as a chip on the base, and the base keeps up with it.

- A minute after the app starts, and every hour after that, the app reads what is new or changed in the folder and drops what was deleted.
- After a start, it also tries again the documents that couldn't be read, which a newer version may read.
- To read it at once, pick **Read again now** in the base's menu.

"This computer" is the one Hydor runs on, which may not be the device in front of you.

To stop reading a folder, click the × on its chip. Its documents leave the base; the folder and its files are untouched.

### What can be read

- **Documents**: PDF, Word, Excel, PowerPoint, OpenDocument, EPUB, CSV and RTF; old .doc, .xls and .ppt files too when LibreOffice is installed on this computer.
- **Text**: plain text and Markdown, web pages (their text, without the markup), and code and data files such as JSON, YAML, Python or JavaScript.

Left out: pictures; files and folders whose names start with a dot (hidden ones); and the folders tools make, such as `node_modules`, `.git`, `dist`, `build`, `target` and `venv`.

Limits:

- A folder is read up to 20,000 files and 12 levels deep.
- Of a text file over 4 MB, such as a big log or data file, the first 4 MB are read, and its last passage says where it was cut.
- Documents over 300 MB aren't read.
- A scanned PDF without a text layer has no text to search.

Each document is cut into passages of up to about 1,400 characters, each keeping the page, slide, sheet or heading it came from, so agents can cite it.

## See what a knowledge base holds

Each knowledge base is a card. Under its name, a line counts what it holds: its documents and passages, how much of it is ready to search by meaning (when that is on: "ready to search by meaning", or a percentage while it gets ready, going up as it goes), and how long ago it was last read ("read 25m ago"). While it is being read, the line starts "Reading 12 of 40…".

While search by meaning is on but can't get the passages ready now, a line above the knowledge bases says why, and agents find passages by their words until then:

- **Search by meaning is setting itself up on this computer**, with what it is doing (installing PyTorch, say): once, the first time.
- **Search by meaning is starting**: loading its model (downloading it, the first time).
- **Search by meaning is waiting for memory**, with how much is free and how much it needs. It tries again every few minutes; closing a few programs helps.
- **Search by meaning stopped**, with why. Click **Try again** once you have seen to it (installed Python, say), or try again in [Settings → Memory](/settings?s=memory&find=Search%20by%20meaning).

- **Show the documents** lists every document: its name or path, then how many passages it has and its size. Click a document to open it. **Hide the documents** folds the list.
  - A pin marks a document you pinned for wiki memory, and, while wiki memory is on, its row's **More** menu has **Read into wiki memory** (pin it) or **Don’t read into wiki memory** (see [When a project has too many documents](/guide/wiki-memory#when-a-project-has-too-many-documents)).
  - **no text** marks a document with nothing to read in it, and **could not read** one that failed; point at it to see why.
- When some documents couldn't be read, a red line says how many, with the first few and the reason for each.
- A file you dropped in can be removed with the × at the end of its row (on a computer, it shows when you point at the row). This deletes the base's copy. A document from a folder on this computer has no ×: remove it from the folder itself, or stop reading the folder.

## Rename, move, read again or delete a knowledge base

The ⋯ button (**More**) at the top right of a knowledge base opens its menu:

- **Read again now**: reads its files and folders again at once, for files just added or a folder that changed, and tries again the documents that couldn't be read.
- **Rename**: opens **Rename the knowledge base**. Type the new name (up to 60 characters) and click **Save**.
- **Move to**: **Shared knowledge**, or one of your projects; a check marks where the base is now. In a project, only that project's sessions search it; in the shared knowledge, every session does. This item shows once you have projects.
- **Delete**: asks "Delete *name*?" Its passages go, and the files dropped into it with them; folders on this computer stay as they are. Click **Delete** to go ahead.

## Give a project documents of its own

Open the project's details, go to its **Memory** tab and pick the **Documents** chip.

- Add documents with **Add** → **Files…**, or drop files or a folder anywhere on the tab: a knowledge base named after the project is made for them, and the documents join the list.
  - **Add** → **A folder to keep up to date…** (or **Add a folder** under the chip) reads a folder on this computer where it is, as in [Add a folder on this computer](#add-a-folder-on-this-computer); a × beside a folder stops reading it, after asking.
  - With no documents yet, the chip is a drop zone, with **Add a folder to keep up to date** under it.
- Each document is a row ("Document · 12 passages · 2.1 MB · read yesterday"). Click it to see where it is from, its format, size and passages, when it was read, **Open**, **Remove** and **Read into wiki memory**.
  - **Remove** is for a file you added: this deletes the copy Hydor kept.
  - **Read the documents again**, in the **⋯** menu, reads the files and folders again at once.
- The search box above the list looks through the documents together with the project's notes and wiki (see [Try a search yourself](#try-a-search-yourself)).
- Whether the project's sessions also search the shared knowledge is a switch on its **Settings** tab, **Also search the shared knowledge**, on unless you turn it off.
  - Turned off, they search only the project's own documents (and, in a group, those of its projects).
  - The line under it says how many shared documents there are, with a **Shared knowledge** link.

A knowledge base can be moved into a project from its menu on the Shared knowledge page (**Move to**), and back. The wiki's own search index, a base called "Project wiki", is not listed among a project's documents.

## How agents search your documents

Once there is at least one knowledge base, agents get tools to search the documents their session may search, to read more of a document around a passage, and to list what the knowledge bases hold. Claude Code, Codex, Custom and the agents that speak ACP and take MCP servers (tool servers) all get them.

At the start of a session, the agent is told which knowledge bases it can search and how many documents each holds; in a project, also whether each is the project's own, shared, or from a project its group brings in.

It is told to search there first, before the web or memory, when a question may be answered from them; to answer from what the passages say; to cite each passage it uses with its file and page or part, and its path; and to say so when the documents don't answer the question.

In the conversation, a search shows as a step: **Searched your documents**, what it looked for, and how many passages it found, or "nothing found". Click it to see the passages, each with its file, page and knowledge base. Click a passage to open the file.

### By words, by meaning, or the exact text

Agents search in three ways:

- **By words**: passages that hold the words of the question, the best matches first. Always available.
- **By meaning**: passages that mean what the question asks, even in other words or another language. This needs **Search by meaning**, which is on unless you turn it off in [Settings → Memory](/settings?s=memory&find=Search%20by%20meaning).
  - It runs on this computer, and while it is on, every base gets ready for it in the background (see [Memory](/guide/memory#search-by-meaning)).
  - While it is off, the Shared knowledge page and each project's Knowledge tab say where to turn it on, and agents find passages by their words.
- **The exact text**: a phrase in quotes ("notice period") or a pattern between slashes (a regular expression, such as `/INV-\d+/`), found as the grep command would find it: for names, numbers and codes. These passages come in the order they appear in the documents.

An agent searches by words and by meaning together unless it asks for one, and a question in quotes or between slashes is searched for exactly. It gets 8 passages at a time unless it asks for more (up to 25), and it can search one knowledge base by its name.

### Try a search yourself

On the Shared knowledge page, above the knowledge bases, a field says "Try a search, as agents do: a question, or “exact words” in quotes". Type and press Enter. Up to 10 passages come back, each with its file and page, its knowledge base and how it was found: **by words**, **by meaning**, or both, or **by exact** for exact text. Click one to open the file.

On the Shared knowledge page, this field searches what a session outside any project searches. In a project, the search box on its **Memory** tab searches the project's own notes, wiki and documents together, and never the shared knowledge.

## Which sessions search which knowledge

| A session… | searches |
|---|---|
| outside any project | the shared knowledge |
| in a project | the project's own documents, and the shared knowledge unless the project turns it off |
| in a group | the group's own documents, the documents of every project it brings together, and the shared knowledge unless the group turns it off |
| started by another session (a Hydor subagent) | what the session that started it searches |

The knowledge tools never bring up another project's documents, not even when an agent asks for a file by its path. A knowledge base whose project was deleted is shared.

## Ask an agent

- "Replay my saved playtest and tell me which scene objects changed at the final frame."
- "Make a project called Taxes 2026 for my receipts and tax return. Its sessions should start as the Researcher, and every agent in it should know that amounts are in EUR."
- "Make a project called Shop for my code in ~/code/shop."
- "What does my Thesis project keep in its files? Move the reading tracker into it."
- "Save this report in my Thesis project, in its reports folder."
- "Which folders have I been working in that aren't in a project yet? Make projects for the two I use most."
- "Which of my projects came from Claude Code or Codex?"
- "Move my session about the tax forms into the Taxes 2026 project."
- "Take these three sessions out of their project."
- "Open Projects and show me the most recent sessions in my Thesis project."
- "Which of my projects has had no session for a month?"
- "Share my Thesis project with anyone who has the link, view only, for a week."
- "Give Maria's account edit access to my Thesis project."
- "What needs me in my Dense retriever project?"
- "What happened in my Dense retriever project since I last looked?"
- "Don't make a project for ~/code/scratch by itself."
- "Copy ~/Downloads/contract.pdf into my Taxes 2026 project, and have it work with ~/Documents/Receipts too."
- "Group my Thesis and Reading notes projects into one called Everything for the thesis."
- "Give my Thesis project a skill: cite in APA 7, and check that every DOI resolves before I hand a chapter in."
- "Copy the writing skill into my Garden project, and change it there to use plain words for children."
- "In my Shop website project, turn the docker skill on and Claude Code's deploy skill off, for that project only."
- "Add the folder ~/Documents/Manuals to my shared knowledge."
- "Make my Taxes 2026 project private: other projects should not be able to search it."
- "Move the Contracts knowledge base into the Taxes 2026 project, and stop that project from searching the shared knowledge."
- "Which knowledge bases do I have, and which documents couldn't be read?"
- "Share my Thesis project with Maria so she can comment, for a month, and with Nikos so he can edit the documents."
- "Who is my Thesis project shared with, and what did each of them do last?"
- "Answer Maria's comments on Chapter 3, then resolve the ones you dealt with."
- "Stop sharing my Thesis project with Nikos."
- "Copy my Thesis project to my GPU box, without node_modules, and tell me when it is there."
- "Keep this project in sync with the laptop and the workstation."
- "My NAS folder ~/nas/shop is the same folder as /volume2/dev/shop on the NAS box. Link my Shop project with the one there."
- "Which of my projects share their folder with another machine?"
- "My laptop lets this server open it. Send my Thesis project from here to the laptop and keep it in sync."
- "Move my Taxes 2026 project to the desktop at home."
- "Send the Thesis project to my laptop."
- "Which of my projects are kept in sync with another machine, and which are waiting or held back?"
- "Sync my Thesis project with the laptop now, and tell me if any file was changed on both."
- "Stop syncing my Thesis project with the GPU box."
- "What did the Thesis project cost at API prices in the last 30 days, and which models did it use?"
