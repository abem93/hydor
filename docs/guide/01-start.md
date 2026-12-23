# Getting started

This topic shows you around Hydor: what it is, what is on the screen, how to start your first session, how to find anything with the search box, and how to use the app on a phone. It ends with every keyboard shortcut in one table.

![The whole window: the rail of tools at the far left, the sidebar with your sessions beside it, and the start page, where you say what you want done](images/start.webp)

## What Hydor is

Hydor runs AI agents on your own computer, and you use them from any browser, at your desk or on your phone. An agent is a program that works on a task for you: it reads and writes files, runs commands, searches the web and tells you what it did.

You can use:

- **Claude Code** and **Codex**, with your own subscriptions.
- **Custom**, the app's own agent, which works with any model, including open models on your own computer.
- Other agents, such as Gemini CLI or OpenCode.

Each conversation with an agent is a **session**. Sessions keep running when you close the page, so you can start one at your desk and answer it from your phone. Many people use it for code, but it helps with anything: research, writing, documents, planning and everyday tasks.

## Find your way around

On a computer, **Sessions** and [**Files**](/files) are near the top of the rail on the left.

If you’re an administrator, you have two shortcuts.

- Click the Hydor logo above **Sessions** to start a new session.
- Click the magnifying glass (**Search Hydor**) at the right end of any page’s toolbar to open the same search as Ctrl+K (⌘K on a Mac).

To see what runs next, open **Agents** → [**Schedules**](/agents/schedules). To change the theme, choose **Switch between light and dark** in the search box.

The rest of the screen has three parts.

- The **rail**, a narrow strip of tools at the far left.
- A **navigation column** beside it on some pages, such as the **sidebar** with your sessions or **Places** in **Files**.
- The page you are on (the start page, a session, Settings…).

The rail is always there on a computer. On a phone there is no rail: the sidebar is a drawer that slides in and holds the tools too (see [Use the app on a phone](#use-the-app-on-a-phone)).

On a computer, drag the right edge of any left navigation column to resize it. To use the keyboard, press Tab until the edge has focus, then press ← or →.

A shaded row marks the current selection in each desktop sidebar. All left navigation columns use the last width you set in this browser (180 to 560 pixels). If space is tight, the column narrows to fit. When you widen the window, the column returns to your chosen width as soon as there’s room.

### The rail

The rail is a column of icons; point at one, or move to it with Tab, and a tooltip beside it gives its name and, where it has one, its shortcut. The icon for the page you are on is lit, with a bar of the accent colour at the edge of the screen beside it.

![The rail at the left edge, with the tooltip of the Jobs tile and the numbers on Jobs and Inbox](images/start-rail.webp)

**Sessions** and **Files** stay together at the top of the rail, just below the Hydor logo for administrators.

- **Sessions**: shows your sessions in the sidebar.
  - While you are on the start page or in a session, it hides or shows the sidebar (the same as Ctrl+B).
  - From any other page it shows the sidebar and takes you back to the session you had open last in this window, or to the start page when there was none.
  - While the sidebar is hidden, a small dot on this tile says something happened on another machine (see [Switch between machines](/guide/devices#switch-between-machines)).
- **Files** is just below **Sessions**. It opens where you left it.

You can reorder the sections below these two icons. **Browser** appears only in the desktop app.

- **Browser**: a browser of your own, only in the desktop app, with tabs, private tabs, a smart address bar, page translation, reader view, bookmarks, history, an ad blocker and Chrome extensions, from which you can hand a page to an agent. See [Your own browser](/guide/web#your-own-browser).
- **Projects**: every project as a card, with what it holds and when it was last at work; a click on a card opens the project's details. See [Find all your projects](/guide/projects#find-all-your-projects).
  - On a phone, **Files** follows **Projects** in the drawer by default. See [Open the Files page](/guide/files-git#open-the-files-page).
- **Agents**: your agents, each with what it does, where and when it works, what it thinks with and whom it asks, and the ones that come with the app. See [Agents](/guide/agents).
- **Apps**: tasks you run again and again: fill in a form, and an agent does the job. See [Apps](/guide/apps).
- **Git**: your repositories, their changes, branches and history, with a short tour the first time you open it. See [See your repositories on the Git page](/guide/files-git#see-your-repositories-on-the-git-page).
- **Experiments**: training and evaluation jobs that wait for a free GPU, run on their own and are kept as records, with a short tour the first time you open it. See [Experiments](/guide/experiments).
- **Jobs**: the long work your sessions run in the background, with how long it has left and what waits for what. A number on it says how many jobs are running. See [Jobs](/guide/jobs).

Right under them, always in this place:

- **Inbox**: everything waiting on you, such as approvals, questions and forms, from every session, scheduled task and machine. A number on its corner says how many things wait on you right now. See [Inbox and notifications](/guide/inbox).

Then, after some space, the tools:

- **Usage**: estimated costs at API prices, how much of each plan you have used and when it resets, with **Activity** and **Arena** tabs. See [Usage, limits and costs](/guide/usage).
  - A thin bar under its icon shows how much is left across your paid subscriptions, or your free ones when you have no paid ones, red when nothing is left.
- **System**: this computer, with a tab for each of its tools. See [Files, Git, Terminal and Preview](/guide/files-git).
  - **Overview**: how it is doing, and what its tools hold now.
  - **Terminal**: a tab for each shell. Shells keep running when you leave the page.
  - **Preview**: a web app's development server running here; only on this machine's own pages.
  - **Monitor**: processors, graphics cards, memory, disks and the busiest programs, live.
- **Settings**: everything the app can be set to. A dot on it means a newer version is out. See [Every setting](/guide/settings).
- **Help**: opens this guide, where you can also ask an agent about the app. The welcome tour starts from there too.

### Change the order of the rail

The sections come in the order Browser, Projects, Agents, Apps, Git, Experiments, Jobs, then Inbox, and the tools below them in the order Usage, System, Settings, Help: that is their usual order. To change it:

- Drag a tile to another place among its own group (the sections, or the tools at the bottom). Inbox stays right under the sections.
- Once you have moved them, right-click a tile and choose **Back to the usual order** to put them all back.
- A tile that a newer version brings takes its usual place in the order you set (Jobs right after Experiments, for example), not the end of the list.
- Your devices share the order you set, whichever machine you look at. On a phone, you can also move **Files** and **Search** in the drawer.

In a window too short for every tile, the rail scrolls.

### Which pages have a column

On a computer, **Ctrl+B** (⌘B on a Mac) shows or hides the following columns. The rail stays visible.

- The sidebar with your sessions shows only on the start page, in a session and in its review.
- **Apps**, **Agents**, **Help** and **Settings** each have a column with their own list and **Hide sidebar**. Administrators see the page name at the top of the column.
- The **Browser** page shows its tabs in a column of its own.
- In a wide window, **Agents** → **Schedules** has a column with the calendar and filters.

When there’s room, **Files** shows **Places** in a column. It shares your saved width with the navigation columns in **Projects**, **Inbox**, **Git**, **Experiments** and **Jobs**. **Ctrl+B** leaves these columns in place. To hide or show **Places**, use the sidebar button in **Files**.

Pages such as **Usage** and **System** use the whole width.

A column that holds more than fits shows its scroll bar, and its foot fades while there is more below.

While the page reconnects, a crossed-out Wi-Fi icon appears at the top of the column. If no column is visible, look at the top of the rail.

### The sidebar

The sidebar is the column beside the rail. It holds your sessions, in groups, under **New session**.

![The sidebar beside the rail: New session, the groups Active, Pinned, Folders and Projects, and the sessions of the day](images/start-sidebar.webp)

From the top it has:

- **Sessions** for administrators, or the **HYDΩR** logo for other accounts, followed by **Filter and group sessions** and **Hide sidebar** (Ctrl+B).
  - While the sidebar is hidden, the button at the top left of the page shows it again, and the rail stays.
  - On a phone the drawer has the logo, the inbox, the filter button and **Close menu** here instead.
- A machine switcher, only once you have added other machines in [Settings → Machines](/settings?s=machines).
  - It names the machine you are looking at, and says what happened on the others: a number on an accent pill for sessions there that finished since you last looked, and an orange dot when sessions there need you.
  - See [Phones, other machines and sharing](/guide/devices).
- **New session**, which opens the [start page](#the-start-page).
- The session list (see [The session list](#the-session-list)).

To find a session, press Ctrl+K (⌘K on a Mac) or tap **Search** in the drawer on a phone. The search box finds sessions by:

- their title and their folder;
- the agent they were started as (type Tutor to find the sessions started as Tutor; General is left out);
- the words said in them, archived sessions too, marked **Archived** and listed after the others.

See [Search everything with Ctrl+K](#search-everything-with-ctrlk).

### Filter and group sessions

The filter button in the header (**Filter and group sessions**) narrows the list. On a phone its menu opens as a sheet from the bottom of the screen.

![The filter menu: chips for Agent, Runs on and Project, each with how many sessions it would show, and the switch Group by folder or project](images/start-filter.webp)

Its sections are rows of chips:

- **Agent**: **All**, then the agents your sessions were started as, the most used first. It shows once some session was started as an agent.
- **Runs on**: **All**, then each program your sessions run on: Claude Code, Codex, Custom, Antigravity CLI, Grok Build or another agent you added.
- **Project**: **All**, then your projects that have sessions, the busiest first. It shows once you have projects.

How the chips work:

- Each chip says how many of the sessions in the list it would show together with your other picks, and one that would show none is greyed.
- A section with more than ten choices shows nine and **+N more** for the rest.
- A pick applies at once and the menu stays open, so the filters work together, such as one agent's sessions on Antigravity CLI in one project.
- While a filter is on, the menu's top line says how many sessions match ("12 sessions match"), with **Clear all**. On a phone, the button at the bottom (**Show 12 sessions**) closes it.

Under the chips:

- The switch **Group by folder or project** turns the groups for your projects and folders on or off (see [The session list](#the-session-list)).
- **New project…** makes a project, and **New folder…** (shown while the list is grouped) makes a folder for sessions (see [Sort sessions into folders](#sort-sessions-into-folders)).

While a filter is on:

- The button takes the accent colour, and a chip for each filter that is on shows under **New session**, with its icon and name: its × shows all sessions again for that filter.
- A filtered list with nothing in it says "No sessions match the filter." and offers **Show all sessions**.

See [Find an agent's sessions](/guide/agents#find-an-agents-sessions) and [Projects and knowledge](/guide/projects).

### The session list

Under **New session** is every session, in groups:

- **Pinned**: the sessions you pinned, in the order you drag them into.
  - Drag a session from the groups below onto it to pin it. Rows in **Pinned** can be dragged onto a folder of their project or another project's heading too, and stay pinned.
- **Active**: all sessions with activity in the last five minutes, here or in VS Code or a terminal, including ones that have finished. See [What stays in Active](#what-stays-in-active).
  - Click the heading to fold it; while it is folded, dragging a session shows a **Drop here to pin** box under the heading to drop it on.
- **Folders**: the folders you made yourself for sessions that are in no project, if you made any (see [Sort sessions into folders](#sort-sessions-into-folders)). It is above **Projects**.
- **Projects**: a group for each of your projects that has sessions, and for each folder of yours that two or more sessions work in, under its name.
  - The one used last comes first, until you put them in an order of your own: drag a group by its heading to another place among them (on a phone, hold the heading a moment first).
  - That order is the same on every device, and a group you never moved (a project made since) comes first.
  - Each shows its five newest sessions; **Show 12 more** (or however many there are) lists the rest, and **Show fewer** goes back.
  - A project's own folders (see [Sort sessions into folders](#sort-sessions-into-folders)) come first under its heading.
- **Today**, **Yesterday**, **This week**, then month names and years: the rest, by when they were last active.
- **Snoozed**: at the bottom, until their time comes.

![The sidebar with a folder of yours and a project opened: their sessions sit along a thin line under the heading](images/start-list.webp)

Once a session is no longer at work, this is where it goes:

```mermaid
flowchart TD
  A[A session] --> B{Snoozed?}
  B -- Yes --> C[Snoozed, until its time comes]
  B -- No --> D{Pinned?}
  D -- Yes --> E[Pinned]
  D -- No --> F{In one of your folders outside any project?}
  F -- Yes --> G[Folders]
  F -- No --> H{In a project, or in a folder two or more sessions work in?}
  H -- Yes --> I[Projects, in that group]
  H -- No --> J[Today, Yesterday, This week, then months]
```

While a session is active it is listed under **Active** as well.

### What stays in Active

- Sessions stay in **Active** for five minutes after their last activity. After five minutes without activity they return to their usual group, even if their agent is still open.
- Sessions stopped by a usage limit stay here while scheduled to resume automatically; cancelling that resume restores the five-minute rule.
- Sessions whose background agents, commands or monitors are still running stay here too, however quiet, until those end.

How an active session shows elsewhere:

- A session that is in a project, in a folder you made or in a folder's group under **Projects** shows there too while it is active, besides here: two rows for the same session, which both open it and show how it is doing. When it is no longer active, only its row here goes.
- A pinned session shows in **Pinned** too while it is active, instead of in its project or folder.
- A session in no project and no folder shows only here (it is not put in **Today** and the like as well).
- A snoozed one shows only in **Snoozed**.

The rows keep their places while listed. Drag one to move it, or onto a folder of its project or another project's heading to put it there (see [Move a session to another project](#move-a-session-to-another-project)); it stays in **Active** as well.

### Which folders get a group

Only folders you picked get a group.

- The home folder, the default folder, new task folders, the folders apps run in and temporary folders get none, so their sessions go by day.
- A session in a worktree goes in the group of the folder the worktree was made from.
- Any session working in a project's folder, or in a folder inside it, goes in the project's group, wherever it was started: in Hydor, Claude Code or Codex.
- A folder of a Codex project shows under the project's name.
- The folders the Codex app makes for your ChatGPT projects are named only by an id, so unless Codex knows the project's name they get no group either, and their sessions show **ChatGPT project** as their folder. Give one a name with **Rename folder** in one of its sessions' menus, and it gets a group under that name.
- Two folders of the same name show as many of the folders above them as it takes to tell them apart ("client/app", "server/app").

### Fold a group and use its menu

Under **Folders** and **Projects** the list is a tree: every heading has its arrow first (click it to fold), the sessions of a project or folder are set in under its heading along a thin line, and a folded heading shows how many sessions it holds at its right end.

- The **Active**, **Pinned**, **Folders** and **Projects** headings fold: click one to hide everything under it, and again to show it. Folded, **Active** and **Pinned** show how many sessions they hold, and a dot when one of them finished since you last looked.
- The session you have open stays in sight under its heading, even when its section is folded.
- They stay as you left them on this computer, apart from the folding of each project or folder inside **Projects**.
- The **+** at the end of the **Projects** heading is always in sight: **New project…**, **New group of projects…** (see [Make a project](/guide/projects#make-a-project)) and **New folder…**.

Inside **Projects** and **Folders**:

- Click a folder's heading to fold it to one line, with how many sessions it holds and a dot when one of them finished since you last looked; click it again to open it.
- A project's heading works differently: click its name to open its details in a window (see [Open a project's details](/guide/projects#open-a-projects-details)), and use the arrow before the name to fold its sessions.
- Each group starts folded, as its heading with how many sessions it holds; open the ones you want and they stay as you left them. The open session stays in sight in its group, folded or not. How you fold the groups is kept in this browser.

The buttons at the end of a heading (on a computer, over the heading's end when you point at it; on a touch screen they are always there) are:

- The pen, which starts a new session in that folder or project.
- The **⋯**, which opens its menu (a right-click on the heading opens it too):
  - for a project: **Project details**, **Rename** and **New folder**;
  - for a folder on your computer: **Rename**, **Use the folder's own name** (once you renamed it), **Make it a project** and **Open in Files**.

To rename:

- A folder: double-click its name, type the new one and press Enter (Esc leaves it as it was). Empty the name to give a folder its own back.
- A project: **⋯** → **Rename** (or a right-click on its heading).
- A project's new name is its name everywhere; a folder's is what the app calls it, in the sidebar, under each session and in the folder menus, on every device (the folder itself keeps its name on disk).

### Sessions from Claude Code and Codex outside Hydor

Sessions you had in Claude Code or Codex outside Hydor (in VS Code, a terminal, Claude's desktop app or the Codex app) are listed too. One-off `claude -p` and `codex exec` runs, such as quick translations or checks, stay out of the list.

- The folders you work in with them become projects by themselves (see [Projects found in Claude Code and Codex](/guide/projects#projects-found-in-claude-code-and-codex)), so their group is the project's, with the Claude Code or Codex mark after its name (or both).
- A folder whose sessions came from outside but is not a project (it has one session from outside, or Hydor left it out) keeps its folder group, like any other folder.
- A folder whose first session was started outside Hydor shows where its sessions came from: the Claude Code or Codex mark after its name, or both when it has sessions from each.
- Point at the name, or open the heading's **⋯**, to see the apps they were started in, such as **From Codex: VS Code, Terminal**, with the account's name when they are in one you added in [Settings → Agents → Accounts](/settings?s=accounts&find=Accounts).
- The mark stays when you go on working there from Hydor: it says where the folder's work began.

### Group by day instead

To list the sessions by day only, as before, untick **Group by folder or project** in the filter button's menu, or find **Group sessions by folder or project** in the search box; it switches back the same way. While the list shows one project, its sessions go by day.

Archived sessions are not listed, but the search box (Ctrl+K) still finds them, marked **Archived**. "No sessions yet." shows before your first one.

### What a row shows

Each row shows the agent's icon with a status dot, the session's title, and a second line.

- While the agent runs, the second line says what it is doing, as a small icon, the kind of work in bold, how long the turn has run, and a few of the agent's own words on it: "Testing · 2m 10s · npm run check", "Editing · 40 s · 3 files", "Searching the web · 12 s · bm25 variants". After earlier turns it adds how long the session has worked in all, "Testing · 2m 10s (47m) · npm run check".
  - The kinds are **Thinking**, **Writing**, **Reading**, **Searching code**, **Editing**, **Running**, **Testing**, **Checking** (type checks and linters), **Building**, **Installing**, **Shipping** (a push, a deploy, a restart, a release), **Searching the web**, **Reading pages**, **Reading papers**, **Using the browser**, **Delegating** (a subagent) and **Waiting**; a tool of another connected app reads "Using · generate image". Hydor works the kind out from the step that runs right now, so it costs nothing and is never out of date. A kind stays on show for a moment before the next replaces it, so the line does not flicker, and edits to several files close together read as one ("Editing · 3 files").
  - The words after the kind are the agent's own: its description of a command when it gave one, else the command itself, the file, the search or the page's site. In a [confidential session](/guide/sessions#keep-a-session-confidential) the line shows only the kind.
  - Runs of Experiments and jobs it started follow after the time ("· 2 runs", "· 1 job"), and so do its subagents ("· 2 subagents").
  - Point at the line to see the plan step it is on ("Step 3 of 5 · Wire the sidebar") and the whole of what it does, not shortened.
- When the session waits for you, the line says what for: "Needs you · approve git push origin main", "Needs you · answer: Squash the 4 commits…?", "Needs you · sign in on github.com", "Needs you · fill in Server details", "Needs you · spending check", "Needs you · approve the plan" or "Needs you · memory question".
- When a command may be stuck, the line turns amber and its dot turns amber but keeps breathing, since the session is still working, not waiting for you: "No output for 7 min · npm run build" (a command that shows its output as it goes and has said nothing for five minutes; never a command that only waits, such as `waitfor`, `job wait` or `sleep`) or "Failing again · npm test · 3rd try" (the same command failed three times in a row in this turn). The conversation then shows a small [notice](/guide/sessions#when-a-turn-may-be-stuck).
- Between turns, when only runs or jobs are left, the line says what it waits for: "Waiting on 3 runs · nDCG@10 0.412 ↑ · 38 min left" or "Waiting on 1 job · step 1200/5000 · 6 min left", with a thin bar under it showing how far the last of them is. A run's number is its evaluation's metric when its experiment names one, else a validation-like metric, else its loss; the arrow says whether it went up or down since the last reading.
- Otherwise it says "Ready", "Working · 1 in background" (a command or a subagent still runs) or "Open in VS Code".
- Otherwise it shows the folder ("Home folder" for yours), how long ago the session was active, and how many lines it added and removed.
- A session started as an agent other than the usual one (its project's own agent for a session in a project that has one, General for every other session) starts its second line with that agent's icon and name: "Planner · web-agent · 5d" when idle, "Researcher · Working · 2m 10s" while it works.
  - The usual agent, sessions started outside Hydor and an agent you have deleted since are not named, so most rows look as before.
  - In a project whose own agent is Coder, Coder sessions are not named, but a Researcher session is, and so is a General one.
- Under **Projects**, where the group names the folder already, a row takes one line: the title, then how long ago the session was active (after a worktree's branch).
  - While the agent works, needs you or is stopping, what it is doing goes on a second line under the title, as everywhere else.
  - A session started as an agent other than the usual one keeps a second line there too, which names it ("Planner · 5d").

Small marks can follow the title:

- a dot in the accent colour: it finished since you last looked; opening it marks it read on every device. Its second line reads "Done" and what its last turn left, each part only when it is known: what its checks came to and where its changes stand in git, or the files it changed when one of those is not known ("Done · checks pass · not committed", "Done · checks not re-run · 2 commits · not pushed", "Done · 3 files · checks pass", "2 tests failing" in the warning colour). When there is nothing to tell it reads "Done · 5m ago", and with parts the time since is on hover;
- a pull request badge with its state;
- a target: the session has a goal;
- a pin: it is pinned (in the **Pinned** group, which says so, there is none).

While Custom works or starts, its working indicator uses the Hydor loading animation (a stream of bright water running through its Ω) instead of a rotating agent icon. Loading marks sit vertically centred beside their text.

### What the status dot means

The status dot says how a session is doing:

| Dot | What it means |
| --- | --- |
| Blue, breathing | Working: a turn is running, or background tasks or jobs it started are |
| Amber | Needs you: an approval, a question or a form is waiting |
| Amber, breathing | Working, but a command may be stuck (it has gone quiet or keeps failing) |
| Green | Ready: the agent is running and waits for your next message |
| Grey | Open in VS Code or a terminal, and idle there |
| No dot | Stopped: the agent is not running; your next message starts it again |

```mermaid
flowchart LR
  A[You send a message] --> B[Working]
  B -- an approval, question or form --> C[Needs you]
  C -- you answer --> B
  B -- the turn ends --> D[Ready]
  D -- you send a message --> B
  D -- the agent stops --> E[Stopped]
  E -- your next message --> B
```

The browser tab shows how many sessions wait on you, as in "(2) Hydor".

### Subagents in the list

Subagents are the sessions that an agent started for parts of its job (Hydor subagents) and the ones its program ran inside the session (Claude Code's and Codex's own).

- They sit folded under their session while they are at work or waiting for you, with a line such as "3 subagents · 1 needs you"; click it to see them.
- Once one finishes it leaves the sidebar, unless you have it open: it is still in the subagents card in the conversation and in the line above the message box. See [Subagents](/guide/sessions#subagents).
- Archiving, deleting or moving a session to another project takes its Hydor subagent sessions along (see [Rename, pin, snooze, settle, archive or delete](/guide/sessions#rename-pin-snooze-settle-archive-or-delete)).

### A session's menu

Each session has a menu in the list: point at its row and click **⋯** at the end, or right-click the row (on a phone, tap its **⋯**). It holds:

- **Select** (see [Select several sessions](#select-several-sessions)), **Rename**, and **Rename folder** (for a session not in a project).
- **Pin** (or **Unpin**).
- **Move to folder** (see [Sort sessions into folders](#sort-sessions-into-folders)) and **Move to project** (once you have projects; see [Move a session to another project](#move-a-session-to-another-project)).
- **Snooze**, **Settle**, **Archive** and **Delete**.

**Delete** asks first, and says how many of the session's subagent sessions are deleted with it ("Its 3 subagent sessions are deleted with it."). Double-click a title, or press F2 on a selected row, to rename it. All of these are explained in [Rename, pin, snooze, settle, archive or delete](/guide/sessions#rename-pin-snooze-settle-archive-or-delete).

### Move a session to another project

A session belongs to the project it works in, but you can put it in another one without changing where it works.

1. Open its menu (**⋯** or a right-click) → **Move to project**.
2. Pick the project: your projects are listed with the session's own ticked (a search box shows past eight), and **No project** takes it out of its project. A line under them says "It keeps working in its folder: only its project changes."

Or drag the row onto a project's heading in the list; the heading is highlighted as the row goes over it (on a phone, hold the row a moment to pick it up first).

Only the project changes:

- From its next message the session gets the new project's guidelines, memory and documents, and it goes on working in the folder it was in.
- It leaves the sidebar folder it was in (a folder belongs to its project), and its Hydor subagent sessions move with it.
- A message says where it went, with **Undo**.

See [Projects and knowledge](/guide/projects#move-a-session-to-another-project).

### Select several sessions

To do one thing to many sessions at once, pick them first:

- **Ctrl+click** (⌘+click on a Mac) a row selects it without opening it; click it again with Ctrl or ⌘ to let it go.
- **Shift+click** selects every row from the last one you picked (or the open session) to that one; **Ctrl+Shift+click** (⌘+Shift+click) adds that range to what is picked already.
- Point at a row's icon and it turns into a checkbox: click it to pick that row alone. While any row is picked, every row shows its checkbox.
- A plain click on a row clears the selection and opens it. **Esc** clears it too, and **Space** on a focused row picks or lets it go.
- On a phone, open a row's **⋯** → **Select**, then tap rows to add or take them out. The row menu has **Select** on computers too.

Sessions that are still starting, and the subagent rows under a session, can't be picked.

While any are picked, a bar takes the place of **New session** and the filter chips: "3 sessions selected", with **Clear selection** (the ✕), and a button for each action.

![Two sessions picked: the bar with Clear selection and the buttons Archive, Snooze, Move to folder, Move to project, Settle and Delete](images/start-select.webp)

- **Archive**: archives them, with their Hydor subagent sessions.
- **Snooze**: the menu's times, or **Pick a date and time** of your own.
- **Move to folder**: the folders of their project when they are all in one project, or all in none, with a tick when they are all in that folder.
  - **Take out of their folders** takes them out.
  - **New folder…** makes a folder and moves them all into it.
  - When they are in different projects, it says so instead: a folder takes only its own project's sessions.
- **Move to project**: as for one session; their Hydor subagent sessions go with them.
- **Settle**: for the ones that are done.
- **Delete**: asks first ("Delete 3 sessions?"), says how many of their subagent sessions go with them and that it cannot be undone.

After an action, a message says what was done, with the subagent sessions that went along, and has **Undo** for archive, snooze and the moves. A session an action could not do is named with the reason, in the message when there are one or two, else in a window, **Left as they are**: a working session can't be settled, and a folder takes only its own project's sessions, for example.

### Sort sessions into folders

Folders are yours, to sort sessions the way you think of them: "Trips", "Taxes", "To read". They are only in the sidebar: nothing on your computer changes, and every device shows the same ones. Not to be mixed up with the folders your sessions work in on the computer, which get a group of their own under **Projects**.

A folder is one of two kinds:

- **Outside any project**: it shows in the **Folders** section, above **Projects**, and takes sessions that are in no project.
- **Inside one project**: it shows under that project's heading, before the project's other sessions, and takes that project's sessions.

To make one:

- Click the **+** on the **Folders** heading, or the **+** on the **Projects** heading → **New folder…**. These make a folder outside any project.
- For a folder inside a project, open the project's **⋯** menu in the sidebar → **New folder**.
- Open a session's menu (⋯ or a right-click) → **Move to folder** → **New folder…**: the folder is made and the session goes in it (the button says **Create and move**). Under a project, it is made inside that project.
- The filter button's menu (**Filter and group sessions**) has **New folder…** too, while the list is grouped.

Name it (up to 60 characters; two folders in the same place can't have the same name) and press **Create**.

To put a session in a folder:

- Open its menu → **Move to folder** and pick the folder; the one the session is in has a tick, and **Take out of the folder** takes it out.
- Or drag the session onto the folder's heading (on a phone, hold the session a moment to pick it up first). This works from **Active** and **Pinned** too, so a session that is working can be put in a folder at once.
- To put several in a folder, see [Select several sessions](#select-several-sessions).
- A session is in one folder at most, and a session in a project can only go in that project's folders.

Folders in the list:

- A folder's heading folds it, as on every other heading; folders start folded and show how many sessions they hold. Folders go by name.
- Double-click the name, or open its **⋯** → **Rename**, to rename a folder.
- **⋯** → **Delete folder** deletes it: its sessions are not deleted, they stay in the list where they were (it asks first when the folder holds some). Deleting a project removes its folders the same way; its sessions stay.

To start a session in a folder, click the pen at the end of its heading (**New session in** and the folder's name), or open its **⋯** menu, which starts with **New session**.

- The start page opens in the folder's project (for a folder outside any project, in a place outside any project), with a chip "In folder" and its name: the session starts in that folder, and the chip's × drops it.
- If you pick another project's place on the start page, the folder can't apply and the chip goes.

A session that is working still shows under **Active** besides its folder, and a pinned one under **Pinned** while it is pinned (see [The session list](#the-session-list)). Folders show only while **Group by folder or project** is on in the filter button's menu.

### The start page

**New session** opens straight into the message box.

![The start page with the model, folder and Options in the composer, and recent sessions below](images/start-page.webp)

Recent sessions shows parent conversations; open a parent to reach its tracked child tasks. Internal helpers stay in the parent conversation and work tray.

The message box also holds your choices.

- **Options → Runs on** picks the program (Claude Code, Codex, Custom, or another agent you added) and where it runs, including in the cloud. On desktop, a shortcut to this picker sits immediately before **Model**.
- **Model**: that agent's model.
- **Folder** picks where the agent works. Choose a project, an existing folder or a new folder for the task.
- **Options → Agent** picks who the session works as (General, Researcher, Writer, Coder, Tutor, Planner, Analyst, App builder, or one of your own; see [Agents](/guide/agents)).
- Under **Options** you can also set **Effort**, **Permissions**, memory, a spending cap and more. The chip names settings you changed from the defaults.

When an agent's plan has run out of usage, a banner above the box says so and when it resets.

**Recent sessions** lists up to three sessions under the message box on computers and phones, with active sessions first. **While you were away** appears in the same header when there’s activity to catch up on (see [While you were away](#while-you-were-away)).

- **Today**, below the recent sessions, sums up the day in a line such as “Today · 7 sessions · 12 file edits · $0.84”, leaving out a part that is zero.
  - The money is what the day's tokens would cost at API prices, the same estimate as **API cost (est.)** on the Activity page: on a plan (Claude Code, Codex) you pay your plan's fee instead.
  - Hover over the line for the lines changed, the tokens and the prompts; click it for the Activity page.

While the box is empty, **Starter ideas** offers three example requests, two of your apps and an automation.

- Click an example to put it in the box. Change it as you like, then send it: nothing is sent until you do. Where it says "…", your own words go. The examples change each day, and in a folder with code they are about code.
- Click an app to open its form: the two apps you run most, or **Deep research report** and **Trip planner** until you have run some (see [Apps](/guide/apps)).
- Click the automation ("Every Monday at 8:00, send me …") to put it in the box: finish it and send it, and the agent sets it up as a [scheduled task](/guide/tasks).

If you have recent sessions, expand **Starter ideas** to see the suggestions. Otherwise they appear automatically. They fold away as soon as you type. **Hide** puts them away for good, on every device; turn on [Starter ideas](/settings?s=general&find=Starter%20ideas) in Settings → App → General to bring them back. On a phone they are one row you scroll sideways.

At the top right, **Explore** opens a magazine made for you: articles and recent news on what you work on and care about, picked from your profile and your latest sessions (see [Explore](/guide/apps#explore)). A dot on it means a new edition is ready that you haven't opened yet.

The start page keeps its picks for each project, each folder and **New task folder** separately, so a project can open with its own program, model and agent (see [What the start page remembers](/guide/sessions#what-the-start-page-remembers)). Everything on the start page is explained in [Start a session](/guide/sessions#start-a-session).

### While you were away

When you return to the app, the **Recent sessions** header shows what happened while you were away. It is folded to one line, what matters most first, such as "1 needs you · 1 failed · 3 done · next: Morning brief at 07:30", leaving out a part that is zero.

![While you were away, opened to what failed: each row has the start of its last reply or what went wrong, how it ended and when](images/start-away.webp)

To open it:

- Click the line to open it, or click one of its parts: **needs you**, **failed** or **done** opens it to just those (**Show all** brings back the rest).
- If the line names your next task, select its name to open the task.
- On a phone, tap the summary to open it. The open panel shows how far back it goes.

Open, it shows up to six rows, the most important first (**Show … more** lists the rest):

- **Needs you**: approvals, questions, forms, calls held in the Outbox and anything else waiting on you, as in the [inbox](/guide/inbox). An approval, a question, a form or a held call has **Answer here**, which opens the inbox's own card under the row; click any other row to go where it waits.
- **Done** and **Failed**: sessions that finished since your last visit and that you have not opened since, each with the start of its last reply (or what went wrong) and the files it made.
  - Click a file to open it in Files, or the row to open the session.
  - A session whose turn ended while subagents, background tasks or jobs it started still run has not finished: it shows here once they end.
- **Ran by itself**: runs of your [scheduled tasks](/guide/tasks), of your agents' schedules and of your apps (started from the Apps page, a link, the API or a chat app), each with how it went (**Done**, **Failed** or **Nothing new**) and what it cost. Click one to open the session it ran in, or the app's run.
- **Next today**: the scheduled tasks due later today, under the rows.

It stays folded until you open it, even when something needs you. Open or folded, it stays as you left it on this device. **Mark all as seen** clears it: what it lists counts as seen, and the sessions in it as opened, on every device (their dots in the sidebar go too). What happens after that shows again. Runs that found nothing new, and what runs next, never make it appear on their own.

What counts as your last visit:

- It is the end of the last time the app was open, in front and in use for more than a minute, on any of your devices: a visit on your phone counts on your computer too.
- Reloading the page, or a glance of less than a minute, does not move it, and a window left open while you are away from the computer does not count.
- Opening a session marks it as seen, as before.
- Until your first visit, it looks back one day.
- Another machine's start page (Settings → Machines) shows that machine's; one with an older version of Hydor shows none.

In a terminal, `hydor away` lists the same and `hydor away seen` clears it (see [Hydor in a terminal](/guide/terminal)).

## Start your first session

The steps below take you from signing in to your first message. The one that needs a choice is the folder: it says where the agent works.

![The Folder menu on the start page: your projects, the folders you used lately and New task folder](images/start-folder.webp)

1. Make sure the agent can work. The welcome tour does this with you the first time. See [Agents, accounts and models](/guide/agents-models).
   - Claude Code, Codex, Grok Build and Antigravity CLI work once you are signed in to them: open [Settings → Agents → Accounts](/settings?s=accounts&find=Accounts), find the **Accounts** group, press **Sign in** next to the agent and follow the steps (you open a link, approve, and paste or enter a code).
   - Custom needs a model: add one in [Settings → Agents → Models](/settings?s=models).
2. Press **New session** at the top of the sidebar. The app opens on the start page too.
3. In the message box, open **Options → Runs on** and pick the program. Use **Model** in the box to pick its model. The one marked “default” is fine to start with.
4. Press **Folder** and pick where the agent works:
   - a project, under **Projects**, to work in that project's folder with its documents and guidelines;
   - one of the folders you used last, under **Folders**, or another one: **Browse** your folders, or type a folder's name or path in **Find a project or folder, or type a path**;
   - **New task folder**, for a fresh folder named after your task (in `~/Hydor` unless you change it in [Settings → Capabilities → Your agents](/settings?s=assistants&find=Task%20folders)).

   Most agents start in a new task folder unless you pick a folder; Coder works in the folder you pick.
5. Type what you want done in the message box: describe a task or ask a question.
   - Open the **+** menu to attach files or a screenshot where capture is available. On phones without capture, **Attach files** opens the file picker directly. You can also drop files onto the message box.
   - Files already on this computer come along from the Files page: **Start a session with it** in a file's menu (see [Start a session with files](/guide/files-git#start-a-session-with-files)).
6. Press Enter, or **Start**. On a phone, tap the round arrow.

The session opens. You see the agent's steps as it works, in plain words, and its reply at the end. When it wants to run a command or change a file that its permissions do not allow on their own, a card asks you to **Allow** or **Deny**. Type in the message box at the bottom to carry on the conversation. Your picks on the start page stay for the next session, on every device.

Next: [Sessions](/guide/sessions) explains everything you can do in a session.

## Search everything with Ctrl+K

The search box finds anything in the app as you type, like Spotlight on a Mac. Open it with Ctrl+K (⌘K on a Mac) from any page, except while you type in a code editor or a terminal. On a computer, administrators can also click **Search Hydor** at the right end of the page toolbar. With any other account, choose **Search** on the rail. On a phone, tap **Search** among the tools at the bottom of the drawer. Use the same shortcut or press Esc to close it.

![The search box with "tram" typed: groups of results on the left, and a preview of the picture picked on the right](images/start-search.webp)

### What it finds

- **Go to**: Hydor's pages, such as New session, Inbox, Files, Search in files, Git, Experiments, Jobs, Terminal, Apps, New app, Projects, Shared knowledge, Published, Preview, Usage and limits, Model arena, Activity, System and Settings.
- **Actions**: Take the tour, What Hydor can do, Talk hands-free, Release notes, Switch between light and dark, Show or hide the sidebar, Group sessions by folder or project, Show or hide the terminal panel.
- **Settings**: every section of Settings and the options in it. Opening one opens its section and points at the option.
- **Themes**: the built-in themes and your own. Opening one switches to it.
- **Sessions**: by title, folder, branch, first message and the agent they started as (General is left out, since most sessions are), archived ones too, marked **Archived** and after the others. Opening one opens it. Its preview lists its **Agent**.
- **In messages**: messages that hold the words you typed. Opening one opens its session at those words, with the find bar ready.
- **Memory**: your memory notes. Opening one opens Settings → Memory at that note.
- **Projects**: your projects, by name and description. Opening one opens the project's details: in the **Projects** section its own page, anywhere else a window over the page you are on.
- **Apps**, **Scheduled tasks**, **Agents**, **Skills**, **Pages**, **Images, videos and audio** and **Connections**: yours, and the ready-made ones. Each opens where it lives.
- **Files**: up to five files whose names match, in the folder the Files page shows (or the app's default folder).
- **History**, **Bookmarks**, **Downloads** and **AI chats**: in the desktop app, the pages you visited in your own [browser](/guide/web#your-own-browser), your bookmarks, the files it downloaded and the conversations it keeps from [AI chat sites](/guide/web#ai-chat-sites).
  - They match by their words and, with [Search by meaning](/settings?s=memory&find=Search%20by%20meaning) on, by what they are about, even when the words differ.
  - Opening a page opens it in a new tab of the **Browser** page; opening a download shows the file in its folder; opening a chat shows it beside the page.
  - They stay on this computer, the box does not remember what you typed to find them, and agents never get your history, bookmarks or downloads (the AI chats you keep, they can search).

### Choose where it looks

**Search in**, at the end of the field, says where the box looks: **Everywhere** until you pick places. Click it for the list: **Sessions**, **Messages** (the words said in sessions), **Projects**, **Kept files** (the pages, pictures, videos and sounds that agents made and you kept), **Apps**, **Files**, **Memory**, **Scheduled tasks**, **Agents**, **Skills**, **Connections**, **Settings** (with the themes), **Go to and actions** (the app's own pages and actions), **Guide** and, in the desktop app only, **Browser** (your history, bookmarks, downloads and AI chats).

![The Search in list: Everywhere, then each place the box can look in, with the places to tick](images/start-search-in.webp)

- Tick one or more, and the box looks only there. The button names them ("Sessions, Kept files", or "3 places") in the accent colour. Click a place again to take it out, or **Everywhere** to look in all of them again.
- With nothing typed, it lists what the places you picked hold, the ones you use most first: your recent sessions, projects and pages, the sections of Settings, the topics of the guide. Messages, memory notes and files wait for your words.
- What you pick is kept on every device until you change it. When nothing is found, **Search everywhere** under the message looks in every place again.
- On a phone, **Search in** is the filter icon beside **Cancel** (it names the places once you pick some), and its list opens from the bottom of the screen.

### How the results show

- The **Best match** comes first. Then each kind has its own group of up to four rows; "3 more in Sessions" shows the rest.
- Pictures, videos, sounds, kept pages and files show with a thumbnail and their details: what each one is (a picture, a video, a document, slides, a spreadsheet, a PNG image…), its size or length, where it is (a kept thing says "Files › the project's name", in the project's files) and when it last changed. A page's description follows.
- On a wide screen, a preview beside the list says more about the result you are on, and where opening it goes. A picture or a page shows larger there (click it to open it), and a video or a sound plays right there.
- On a phone the results fill the screen, without the preview: each row says enough to tell the results apart, and is big enough to tap.
- ↑ and ↓ move, Enter opens. Esc clears what you typed, and a second Esc closes the box (with the **Search in** list open, Esc closes the list first).
- With nothing typed, it lists **Recent sessions** and **Suggestions**: the places you use most (a few useful ones until it knows). With places picked in **Search in**, it lists what they hold instead.
- The bottom line says **Words** or **Words and meaning**. With [Search by meaning](/settings?s=memory&find=Search%20by%20meaning) on (it is, unless you turn it off in Settings → Capabilities → Memory), results also match what you mean in other words, and in other languages.

### It learns what you use

- What you pick, with what you typed. Type the same words again and that result comes first, at once.
- The places you visit, however you got there: pages, Settings sections, sessions, apps, files. Among the results that match, the ones you use come up, more the better they match what you typed, and less as time passes.
- The app keeps this for you, so your phone and your computer learn together.

## Use the app on a phone

To reach the app from your phone, it needs an HTTPS address. [Settings → App → Use on your phone](/settings?s=phone) gives it one in a few clicks, privately with Tailscale: only your own devices reach it, and a QR code opens it on the phone. A Cloudflare tunnel or your own proxy works too. See [Phones, other machines and sharing](/guide/devices).

![The app on a phone: the sidebar as a drawer, with the sessions above and the tools in a grid at the bottom](images/start-phone.webp)

### Add it to your home screen

The app installs like an app and opens full screen:

- **iPhone or iPad**: open it in Safari, then Share → **Add to Home Screen**.
- **Android**: open it in Chrome, then ⋮ → **Add to Home screen** (or **Install app**).

Installed on Android, or with Chrome or Edge on a computer, Hydor is in the share sheet too: share a photo, a file or a link from another app to it, and the start page opens with it in the message box. See [Share to Hydor from other apps](/guide/devices#share-to-hydor-from-other-apps).

On an iPhone or iPad, notifications work only in the app added to the home screen: open it from there, then turn on [Notify this device](/settings?s=notifications&find=Notify%20this%20device) in Settings → App → Notifications. See [Inbox and notifications](/guide/inbox).

### The sidebar is a drawer

- The **Menu** button at the top left of each page opens it. It fills the screen.
- The tools, **Projects** among them, are in a grid at the bottom of the drawer.
- Tapping a session or a tool takes you there and closes the drawer. **Close menu** (the ×) closes it too.
- Hold a session a moment to pick it up, then drag it: to reorder Active or Pinned sessions, to pin one, or onto a folder's or a project's heading to put it there.
- Hold a tool at the bottom a moment to pick it up, then drag it to another place among them.
- The **⋯** at the end of each row opens the session's menu: **Select**, **Rename**, **Rename folder**, **Pin**, **Move to folder**, **Move to project**, **Snooze**, **Settle**, **Archive** and **Delete**, which asks first.
- To pick several sessions, open a row's **⋯** → **Select**, then tap rows to add them or take them out; the bar with **Archive**, **Snooze**, the moves, **Settle** and **Delete** shows at the top of the drawer. A tap on a row opens it again once none is picked (see [Select several sessions](#select-several-sessions)).

### Menus open as sheets

On a phone, **Model**, **Folder** and **Options** inside the message box open as sheets from the bottom of the screen. A setting in **Options** opens above its sheet. The folder sheet's find field waits until you tap it, so the keyboard does not cover the list.

### Typing and sending

- Tap a recent session to reopen it. Tap the **Recent sessions** heading to open the drawer.
- Enter starts a new line. Tap the round arrow to start a session or send a message (with a keyboard attached, Ctrl+Enter or ⌘Enter sends too).
- In a session, the message box shows one chip with the model (and the effort and permissions when they are not the usual). It opens a sheet with **Model**, **Effort**, **Permissions** and how much of the conversation's room is used, with **Compact**.
- To quote part of a reply or of your own message, select it: **Quote** appears just below the selection.
- **Details** opens over the conversation, only when you ask.
- The search box fills the screen; **Cancel** closes it.
- Where screen capture is unavailable, **Attach files** opens the file picker directly.

## Keyboard shortcuts

On a Mac, use ⌘ where this table says Ctrl, except for Ctrl+` and Ctrl+Space, which stay Ctrl.

| Keys | What it does | Where |
| --- | --- | --- |
| Ctrl+K | Opens or closes the search box | Anywhere, except while typing in a code editor or terminal |
| Ctrl+B | Shows or hides the navigation column. The rail stays visible | On a computer in Sessions, Apps, Agents, Help, Settings, Browser or Schedules, outside code editors |
| ← / → | Narrows or widens the left navigation column on all pages | On a computer, with the column’s right edge focused |
| Ctrl+` | Shows or hides the terminal panel at the bottom | On a computer |
| Ctrl+P | Quick open: jump to a file by part of its name, in the folder the Files page shows | Anywhere |
| Ctrl+Z | Undoes a pin, unpin, archive, unarchive or snooze, within 8 seconds | Outside text fields |
| Enter | Starts the session, or sends the message | The start page and the message box (on a phone: a new line) |
| Shift+Enter | A new line | The message box |
| Ctrl+Enter | While the agent works: the opposite of Enter (queue instead of joining the turn, or the other way round). On a phone: sends | The message box |
| Shift+Tab | Switches to the next permissions mode | The message box, on the start page or in a session |
| ↑ in an empty box | Brings back your earlier messages in this session, one by one (↓ goes forward again) | The message box in a session |
| Ctrl+S | Puts the draft aside; in an empty box, brings it back | The message box in a session |
| @ | Lists files in the session's folder to point at | The message box |
| / at the start | Lists the agent's commands and skills (Claude Code) | The message box |
| ↑ ↓, Enter or Tab, Esc | Move through, insert, or close the @ and / lists | The message box |
| Ctrl+F | Finds text in this session's messages | In a session |
| Enter, Shift+Enter | Older match, newer match | The find bar |
| 1 to 9 | Picks an option of the question the agent asked | A question card, while no text field has the keyboard |
| F2 | Renames the selected session | The sidebar's session list |
| Ctrl+click | Picks or lets go of a session without opening it | The sidebar's session list |
| Shift+click, Ctrl+Shift+click | Picks the rows from the last one picked to this one; adds that range to what is picked | The sidebar's session list |
| Space | Picks or lets go of the focused row | The sidebar's session list |
| Esc | Clears the selection of sessions | The sidebar's session list |
| ↑ ↓, Enter, Esc | Move, open, clear then close | The search box |
| ↑ ↓, Enter, Tab | Move, pick, list the folders inside | The folder menu on the start page |
| Ctrl+S | Saves the file | The file editor |
| Ctrl+Space, → | Lists command suggestions; takes the grey suggestion | A terminal |


## Get help

Open **Help** on the rail or in the phone drawer. The first page shows **Keyboard shortcuts**. Select a row to read the section that explains it. Below the list you’ll find related guides, common questions and **What Hydor can do**.

![Help with topics on the left, guide search in the toolbar and keyboard shortcuts beside the topics](images/start-help.webp)

How the guide is laid out:

- **In a wide window**, choose a topic in the column on the left. The guide opens beside it and marks the current topic. Choose **Keyboard shortcuts** to return to the first page.
- **On a phone or when the column is hidden**, open **Topics** beside the guide search field to choose from the same list. The back arrow returns to the first page.

Type a question or a few words in the search field at the top of any guide page. You can also choose a question on the first page to fill in the field.

- **Matching sections** appear as you type. Click one, or use ↓ and ↑ then Enter to open it. Esc clears the field. Ctrl+K also finds guide sections.
- To send your question, choose **Ask an agent** or press Enter with that row selected. An agent answers in a panel with links to the relevant sections. It can change a setting or set something up for you once you confirm on a card.
  - The answer is an ordinary session, with the agent and model you picked last on the start page: ask more in the panel, or open it on its own page with the arrow at the panel's top.

### What Hydor can do

Below the common questions, the first page has **What Hydor can do**, a card for each thing people tend to miss: **Bring in from ChatGPT or Claude**, **Apps**, **Make your own app**, **Answer cards**, **Word suggestions**, **Documents, slides and spreadsheets**, **Deep research**, **Work that runs by itself**, **Goals**, **Experiments**, **On your phone** and, in the desktop apps, **A browser of its own**.

Each card has a line on what it does and what to do first:

- A request such as "Plan 4 days in Lisbon in May" that goes into the start page's message box (never sent for you, so you can change it first).
- Or a button that opens the place (**Open Bring in**, **Make an app**, **Open the setting**, **Open Experiments**, **Use on your phone**, **Open the browser**).
- **How it works** opens the guide's section on it.

The section has an address of its own, [Help → What Hydor can do](/guide#what-hydor-can-do), which the tour's last page and "What Hydor can do" in the search box open.

### Ask from a topic

With the guide search field empty, **Ask an agent** at the top opens the question panel. You can also open it with “Ask an agent about the app” in Hydor’s search box.

Open a section to read it, or choose **Open all**. Each topic ends with questions for an agent. Select one to put it in the panel, edit it if you like, then send it.

### The welcome tour

The welcome tour shows you around and sets up the agents you want to use. Start it with **Take the tour** at the top of Help, from [Take the tour](/settings?s=general&find=Take%20the%20tour) in Settings → App → General, or by typing "tour" in the search box. Account, model and other agent details load in the background. If loading fails, choose **Retry** to keep your selections and try again.

**Welcome to Hydor** opens on every new install, after you choose a password on the web. It shows a glass Ω filled with moving water. Tap the Ω to pause or play. The water starts still if your device has **Reduce motion** on or Hydor's **Motion** is **Off**.

**Get started** opens **Choose your agents**, with **Claude**, **ChatGPT**, **Google AI (Gemini)** and **Grok** in one list. **More options** reveals **Pay as you go**, **Free, on this computer** and **Other agents**. Extra options that are already selected stay visible.

Setup pages fill the screen and the progress dots adapt to your steps. **Skip the tour** on the opening screens asks for confirmation and turns off tips. Esc closes the tour without changing your tips.

What you’ll see:

- **About what other assistants know about you.** Everyone gets one step about this.
  - On **Coming from ChatGPT or Claude?**, choose **Bring in what they know**. This opens [Bring in](/guide/memory#bring-in-from-other-assistants) over the tour so you can review notes from your data export and choose what to keep.
  - To request the .zip by email, go to Settings → Data controls → Export data in ChatGPT, or Settings → Privacy → Export data in Claude.
  - If Hydor finds another agent on this computer, such as Claude Code or Codex, the page is titled **Coming from another agent?**. It lists the agents it found and also offers to import their memory and skills.
  - **Next** continues without importing.
- **Find your way around** gives you one overview of **Projects**, **Files**, **Inbox** and **Search**, plus **Browser** in the desktop app.
- The next step highlights **Apps** and gives you three requests to try. The last page has **See what Hydor can do**, which ends the tour and opens [What Hydor can do](/guide#what-hydor-can-do) in Help.
- **In a desktop app**, you may also see these steps:
  - When Hydor finds other browsers on this computer, **Bring in your bookmarks and history?** lists each browser with how many bookmarks and pages of history it has, and **Import** beside one brings in what is switched on, **Bookmarks** and **History** (see [Bring in bookmarks](/guide/web#bring-in-bookmarks) and [History](/guide/web#history)); **Next** goes on without importing.
  - On a Mac, while macOS keeps Hydor from reading Safari, its row has **Open System Settings** in place of **Import**; if Hydor has to reopen after you allow it there, the tour comes back to this step.
  - While another browser is your default, **Make Hydor your default browser?** has **Make default** and **Skip** (see [Make Hydor your default browser](/guide/web#make-hydor-your-default-browser)).
  - **Use it on your phone too?**: **Set it up** ends the tour at [Use on your phone](/settings?s=phone), and **Not now** goes on.

After the tour, tips point out the rest of the app, one part at a time, the first time you come to each (see [Take the tour](/guide/app#take-the-tour)).

### Release notes and agents

- **Release notes** (in Settings → App → General, or from the search box) say what changed in each version. After an update, a "What's new" note shows once.
- Agents in the app read this guide too: ask any session "how do I…" and it can answer, or do it for you (see [Let agents work the app for you](/guide/ask-agents)).

## Ask an agent

- “What if agent details fail to load during the welcome tour?”
- "How do I set up both Claude and ChatGPT in the welcome tour?"
- "Which of my sessions are waiting on me right now, and what does each one need?"
- "How far along is my report, and whose reply do we need to finish it?"
- "What is each of my running sessions doing right now?"
- "Start a Codex session in ~/code/shop that makes the checkout tests pass."
- "Find the session where we planned the Lisbon trip and pin it."
- "Why is a session waiting for its usage reset still in Active?"
- "List my sessions in the sidebar by day, without the folder groups."
- “How can I widen **Places** in **Files** with the keyboard? Will my sessions sidebar get wider too?”
- "Make a folder called Trips and put my Lisbon sessions in it."
- "Make a folder called Reviews inside my Thesis project and put this session in it."
- "Move my Lisbon sessions to the Trips project."
- "Archive all my sessions from last week that are done, with their subagents."
- "How do I pick several sessions in the sidebar and snooze them together?"
- “Where do I pick Claude Code and the Researcher for a new session?”
- “Hide **Starter ideas** on the start page.”
- "What happened while I was away? Anything failed?"
- "Mark everything in While you were away as seen."
- "What did my sessions today cost at API prices?"
- "Where do I find Search on my phone?"
- "Which keyboard shortcuts in Help let me find a file or search a session?"
- "Make my search box look only in my sessions and pages."
- "Can the search box find the page about Lisbon hotels I visited last month?" (in the desktop app: your history, bookmarks and downloads, by their words or what they are about; agents can't look at them, only at the AI chats you keep)
- "Put Settings first among the tools at the bottom of my rail."
- "Make Projects the first section below Files on my computer."
- "Put my Thesis project first among the groups in my sidebar."
- "Which of my projects did Hydor make from my Claude Code and Codex sessions?"
- "What is in my inbox?"
- "Set the app up so I can use it on my phone."
- "Which Codex runs from the terminal appear in the sidebar?"
