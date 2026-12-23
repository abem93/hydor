# Sessions

Codex keeps an active turn working when an older idle snapshot or completion arrives. A start reply that arrives after a quick completion does not reopen that finished turn. This prevents an early idle indicator while the current turn is still running.

When a completed turn’s transcript arrives late, its answer and completed state still appear together. Starting another turn clears that completed state for the new work.

A session is one conversation with an agent, in one folder: you say what you want, the agent works, and you follow along, approve what it wants to do and steer it. This topic covers everything about sessions: the start page and its options, what you see while an agent works, messaging it mid-turn, and everything in a session's menu, from forking and goals to worktrees and sharing.

Hydor keeps running sessions reachable even when your data folder has a long path. Your conversation history stays in that folder. For these long paths on macOS and Linux, starting a session requires a private temporary connection; if Hydor cannot create it, the session reports an error before starting any work.

![A session at work: the agent’s steps and replies, and a card asking to run a command](images/sessions.webp)

## Start a session

**New session** at the top of the sidebar opens the start page. Write what you want done in the message box, check the choices in it, and press Enter (or **Start**; on a phone, the round arrow). The session's page opens at once, with your message and the agent at work on it (**Working**).

![The start page with model, folder and Options inside the message box](images/sessions-start.webp)

If the session can't start, its page says why, and **Back to the start page** puts your message (and what you attached) back in the box.

If the connection drops before the app answers (your phone went to sleep, or the network changed), the page shows **Reconnecting…** and, once it can, asks the app what came of your message: the session opens if it started, and a session never starts twice. If the app stays out of reach for about a minute, the page says **The app could not be reached**; **Try again** asks once more.

A moment after it starts, the session gets its title: a few words for what you asked ("Weekend trip to Lisbon", "Fix the checkout tests"). The helper model ([Settings → Agents → Models](/settings?s=models&find=Helper%20model)) writes it on the side, without anything showing in the conversation.

- **Where it shows**: the sidebar, the session's header and the search box (in the sidebar, its words come in one after another in place of your message's). Claude Code and Codex get it too, for their own lists.
- **Until it comes**, and when the helper model can't answer, the start of your message stands in.
- **Your own title**: a title you give the session yourself with **Rename** is never replaced.
- **A vague first message** (a link and nothing else, "hi", "continue", a pasted error with no words of yours, or fewer than four words) gets a second naming, once, after the agent's first reply, from your message and that reply.
  - That is one more short question to the helper model, and no second try.
  - A title you or the agent set in between stays.
- **Rules for titles**: you can tell the helper model how to name sessions in words (a date in front, a ticket number, a language) in [**Title rules**](/settings?s=general&find=Title%20rules), and a project can add rules of its own (see [Settings](/guide/projects#settings)). They go with both the first and the second question.
- **Confidential sessions**: a [confidential session](#keep-a-session-confidential) is named only from its first words or by a helper model on this computer, and never a second time.
- **In the sidebar**, the session is listed from the moment you send it, at the top of **Active** (**Starting**).

You can draft a follow-up while the session starts and send it when ready.

In the message box, pick **Model** and the **Folder** or **Project**. On a desktop, the **Runs on** program picker sits just before **Model**. You can also use **Options → Runs on** on every device. On a phone these menus open from the bottom of the screen. Open **Options** for **Agent**, **Effort**, **Permissions** and the other settings.

### Pick the agent and its model

**Options → Runs on** lists every program you can use, side by side. It also lets you choose where to run.

- **Claude Code**: Anthropic's agent, with a Claude plan or an API key.
- **Codex**: OpenAI's agent, with a ChatGPT plan or an API key.
- **Custom**: the app's own agent, for any model: from OpenRouter, Ollama or vLLM. See [Custom, the app's own agent](/guide/custom).
- Any other agent you added that speaks ACP (Gemini CLI, OpenCode, Qwen Code, Goose…), with its command under its name.

A Claude Code or Codex you are not signed in to is handled like this:

- It is listed greyed, with **Not set up**: it cannot be picked, and **Set up** beside it opens [Settings → Agents → Accounts](/settings?s=accounts), where you sign in.
- If a place already had it picked, the pick stays: **Runs on** shows it with an amber dot (**Not set up** when you point at it), a line under the box says why, and nothing starts until you sign in or pick another. Hydor never swaps in another program for you.
- The first time, before you have picked anything, **Runs on** is Claude Code when you are signed in to it, else Codex, else Custom.

When **Runs on** is Custom and Custom has no model yet (none added, and no Claude, ChatGPT or Grok plan signed in), a line under the box says so and the message cannot be sent: **Add a model** opens [Settings → Agents → Models](/settings?s=models), and **Set up Claude Code or Codex** opens [Settings → Agents → Accounts](/settings?s=accounts).

At the bottom, **Models for Custom** opens [Settings → Models](/settings?s=models) and **Add or manage agents** opens [Settings → More agents](/settings?s=agents). See [Agents, accounts and models](/guide/agents-models).

**Model** opens on **Automatic**: the session starts on the Best tier's model, its main agent hands clear parts to subagents on cheaper tiers, and it may move itself to Max's when a problem proves too hard (see [Tiers: a model for each kind of job](/guide/agents-models#tiers-a-model-for-each-kind-of-job)). Under it the menu lists only the chosen agent's own models, those of all its signed-in accounts together:

- The agent's default is marked "default".
- Older versions of a model wait behind "2 older models".
- A long list has a **Search models** field (Enter picks the first match).
- Custom lists the models you added in Settings → Models. Another ACP agent lists the models it offered when it last ran, and the chip appears once it has run.

### Pick a folder, a project or a new task folder

The **Folder** chip says where the agent works. Its menu ("Project or folder to work in") has a field, **Find a project or folder, or type a path**, over two short lists, each row with where it is:

- **Projects**: your projects by name, the five at work most recently (and the one picked), each with its folder.
  - Picking one sets the folder to the project's own, its agent, and its guidelines for the session; the chip then reads **Project** and shows the project's name.
  - A group of projects works the same way, with all its projects.
  - **New**, at the end of the heading, makes a project (sessions, files and memory together) and picks it. See [Projects and knowledge](/guide/projects) and [Agent Guidelines](/guide/guidelines).
- **Folders**: the folder in use and the three folders you picked last, each with the folder it is in. **Browse**, at the end of the heading, lists the folders in your home folder.
- **New task folder** ("a fresh one in ~/Hydor"): a fresh folder for this task, named by the day and a few words of your message (such as `2026-11-01-plan-trip-lisbon`), in `~/Hydor` unless you set another place in [Task folders](/settings?s=assistants&find=Task%20folders) (Settings → Capabilities → Your agents).

A project's own folder is the project: the menu lists it only as the project, and a session started in it works in the project, even when the start page had the folder picked rather than the project.

The menu opens above or below the chip, wherever there is more room, and fits without scrolling: in a small window it shows fewer folders, then fewer projects, and a line such as "2 more" under the projects brings back the rest.

Type in the field to find more:

- A name finds matching projects, and folders among those you used lately, in the folder in use and in your home folder. A project's folder, found by its name, shows as the project.
- A path (`~/code/`, or `code/` from your home folder) lists the folders there, as **Browse** does. The arrow at the end of the field goes up a folder; the cross, or Escape, goes back to the lists.
- ↑ ↓ and Enter pick. Tab, or the arrow at the end of a row, lists the folders inside it.

When the folder is in a git repository (and you have not chosen a new task folder), the menu ends with a switch: **New worktree from main** (or whichever branch is checked out), "A new branch, in a copy of" the repository. With it on, the session works in a copy of its own on a new branch; the chip reads "· new worktree". See [Work in a worktree](#work-in-a-worktree).

Whether a session gets a new task folder by default depends on the agent: most start in one unless you pick a folder; Coder works in the folder you pick, and an agent of one project in that project.

### Pick an agent

**Options → Agent** sets who the session works as:

- **General** (until you pick another; in a project that has an agent of its own, that agent).
- **Researcher**, **Writer**, **Coder**, **Tutor**, **Planner**, **Analyst** or **App builder**.
- One of yours, under **Yours** (those that work everywhere, and those of the project picked).

Point at one to read what it does and which program and model it uses. Picking one can also set the program, model and permissions it suggests (the model of its tier, when it thinks with one), and turn on its connected accounts. **Make or change agents** opens the [Agents page](/agents). See [Agents](/guide/agents).

### Options: effort, permissions and more

**Options** holds **Runs on**, **Agent**, effort, permissions and more. Its chip reads "Options", or names what you set away from the usual, such as "High effort · Plan · $5.00 cap". On a computer, its menu ends with a reminder: Shift+Tab in the message box switches permissions.

![The Options menu on the start page, with Runs on, Agent, Effort, Permissions and other settings](images/sessions-options.webp)

- **Effort**: how hard the model thinks.
  - **Default** uses the model's own, then the levels the model offers: **Low** (fast, light reasoning), **Medium** (balanced), **High** (deeper reasoning), **Xhigh** (extra-deep reasoning), **Max** (maximum reasoning), and on some models **Minimal**, **None** or **Ultra**.
  - Custom offers it for a model of your Claude, ChatGPT or Grok plan (the efforts its program lists for it), for an [OpenRouter model](/guide/agents-models#effort-for-openrouter-models) that reasons (where **Default** is medium) and for an [endpoint's model](/guide/agents-models#other-openai-compatible-endpoints) that reasons (Low, Medium and High, or the levels you set for it).
  - Other ACP agents offer it when they list levels, and models without levels have none.
- **Permissions**: what the agent may do without asking you first. Each agent has its own modes; see [What each permissions mode means](#what-each-permissions-mode-means).
  - Shift+Tab in the message box moves to the next one.
  - Switching applies right away — letting open approval cards go ahead when the new mode allows them — and updates the session's current and future Hydor subagents too.
- **Account**: only once the agent has two or more accounts to pick from (Claude Code, Codex or Grok Build, with another added in [Settings → Agents → Accounts](/settings?s=accounts&find=Accounts)).
  - **Automatic** ("Whichever has the most usage left"), the first row and the default, starts the session on a signed-in account with usage left, the least used first.
  - Pick an account instead, and new sessions start on it while it can take them; each has a line saying how much of it is used.
  - **Manage accounts** opens Settings.
- **Confidential**, a switch with a lock ("Only models on this computer. Nothing leaves it."): for a paper you review, patient data or a client's code. **Runs on** becomes **Custom** and **Model** the best model installed here. See [Keep a session confidential](#keep-a-session-confidential).
- **Memory**: only while memory is on in Settings. **On** uses and adds to what agents remember; **Off for this session** starts fresh and keeps nothing from it. See [Memory](/guide/memory).
- **Spending cap**: the most this session may spend, at API prices.
  - Type an amount and press **Set**, or pick $1, $5, $10 or $25; **No cap** removes it.
  - The session stops at the cap until you raise it, and asks you on the way, at 50% and 80% of it unless you change that. See [Usage, limits and costs](/guide/usage#cap-what-a-session-spends).
- **Rules**: how many rules reach the session ("2 rules", or **None**), and whether this agent cannot enforce some of them here. It opens the session's rules, where you add its own and test a step. See [Rules: what agents may do](#rules-what-agents-may-do).
- **Swarm**: **Off**, **Swarm** or **Campaign**.
  - **Swarm**: a lead agent splits the task into angles of attack and starts a member for each, with as many working at once as **Swarm size** allows ([Settings → Capabilities → Subagents](/settings?s=children&find=Swarm%20size)). Members share what they find on a board and message each other. For hard problems; it costs several times what one agent does.
  - **Campaign** ("One big change in parts, each in a worktree"): the lead splits one big change into parts, members each make one on a branch of their own with its tests, and the lead merges them. The folder must be a git repository (see [Campaigns](/guide/engineering#campaigns-a-big-change-in-many-parts)).
- **Research**: **Off**, or **Deep research**: the agent plans the searches, sends researchers after each part, checks key claims against two sources and delivers a cited report.
  - Set **Researchers at a time** (1 to 8), **Rounds** (1 to 5), **Searches in all** (10 to 500) and **The report** (**Page** or **Word**).
- **Goal**: **Off** ("The agent works until it thinks it is done"), or **Until it is done** ("It works round after round until checks you agree hold"); the Options chip then reads "Goal mode".
  - Your first message is the goal, the agent first works out how to check it and shows you, and nothing starts before you agree.
  - Under **How much it asks you** pick how often it asks which way to go.
  - It works for every agent, costs many turns, and stops at the limits you agree (rounds, money, time). See [Goals](/guide/goals).
- **Arena**: **Off**, or **Compare models**: the same message also goes to one or two more models you tick (a **Find a model** field helps in a long list), each in a session of its own in the same folder.
  - You compare the answers and keep the best; the others are archived.
  - In a git repository, turn on the folder menu's **New worktree** so each model works on its own copy.

Some options exclude each other:

- Swarm (or a campaign) and deep research both lead Hydor subagents, so turning one on turns the other off.
- **Goal** goes with a swarm (its lead has the goal: [A goal for a swarm](/guide/goals#a-goal-for-a-swarm)) but not with a campaign, deep research or the arena. Turning **Goal** on turns those off, turning one of them on turns the goal off, and a session that leads one of them cannot have a goal (its menu has no **Set a goal**).
- **Confidential** turns Swarm, deep research and the arena off, and turning one of them on turns Confidential off (a goal can run in a confidential session).

Swarm, deep research, the arena and a goal are not kept for the next session, since they cost more; the research numbers and arena models you picked are kept in this browser for when you turn them on again. See [Deep research, second opinions and several agents](/guide/research).

### What each permissions mode means

Each program has its own modes. Pick one under **Options → Permissions**, or move to the next with Shift+Tab.

**Claude Code**

| Mode | What the agent may do |
| --- | --- |
| Ask (its default) | Asks before edits and commands that are not allowed in its settings |
| Accept edits | Edits files freely, asks before other commands |
| Auto | A safety check approves routine actions and asks you about risky ones |
| Plan | Reads and plans only, then proposes a plan for you to approve |
| Bypass | Never asks (full access) |

**Codex**

| Mode | What the agent may do |
| --- | --- |
| Plan | Discusses and plans first; can ask you clarifying questions |
| Read only | Reads files and answers; asks before changing anything |
| Auto (its default) | Edits files and runs commands in its folder; asks to go beyond it |
| Auto review | Like Auto, but a reviewer agent answers its approval requests |
| Full access | No sandbox and no approvals |

Inside Docker, Codex's own sandbox cannot start, so **Full access** is the default there and the menu says why.

**Custom**

| Mode | What the agent may do |
| --- | --- |
| Ask (its default) | Asks before editing files and before running commands; looking around runs freely |
| Accept edits | Edits files in the folder freely, asks before running commands |
| Auto | Routine steps go ahead; a quick check asks you about risky ones |
| Full access | Runs tools and commands without approval prompts or the command sandbox, using your computer account's permissions |
| Plan | Reads and plans only: no edits, no commands |

Outside Full access, Custom asks you before risky commands. In Ask, Accept edits and Plan it also asks before it reads or changes files outside the folder, or files that hold keys or passwords; in Auto, the quick check judges those first. See [Custom, the app's own agent](/guide/custom).

**Antigravity CLI**

| Mode | What the agent may do |
| --- | --- |
| Ask (its default) | Asks before edits and commands, and before reading outside the folder, as its own settings say |
| Accept edits | Edits files in the folder freely, asks before running commands |
| Auto | Routine steps go ahead; a quick check asks you about risky ones |
| Plan | Plans first and waits for your go-ahead |
| Bypass | Never asks (full access) |

**Grok Build** has the same **Ask**, **Accept edits** and **Bypass**. It plans by itself when it finds it needs to, so there is no **Plan** to pick, and it has no **Auto**.

**Other ACP agents** offer their own modes, listed once the agent has run.

A few things hold for every program:

- **Switching**: you can switch at any time, also in the middle of a turn. **Bypass** lets a step that waits on a card go ahead, and with any other mode the next one asks again.
- **Bypass in Antigravity CLI and Grok Build**: neither program offers other apps a mode that never asks, so in **Bypass** Hydor answers their requests itself, each with yes. A question to you still shows.
- **Auto outside Custom**: it is Antigravity CLI's own where it offers one (that needs its terminal sandbox to run on this computer). Elsewhere it is Hydor's: it goes by [the rules and the quick check of Custom's Auto](/guide/custom#auto-mode), and what that would stop outright is a card for you.

### Keep a session confidential

Some work must not leave your computer: a paper you were sent to review (most conferences and journals forbid giving a submission to an online AI), patient or client records, or a company's code you work on under agreement. A confidential session runs on a model on this computer, and nothing of it is sent anywhere.

1. On the start page, open **Options** and turn on **Confidential** ("Only models on this computer. Nothing leaves it."). Its chip then reads "Confidential".
2. **Runs on** becomes **Custom** and **Model** the best model installed here; while it is on, their menus offer only those. If there is none yet, it says so: [Settings → Agents → Models](/settings?s=models) installs the ones suggested for this computer with one click.
3. Write what you want, attach the paper or pick its folder, and press Enter. For example: "Review the attached submission as a NeurIPS reviewer: summary, strengths, weaknesses, questions for the authors and a score."

Models on this computer are those of Ollama and vLLM here, and endpoints whose address is this computer or your private network: `localhost`, `127.0.0.1`, `::1`, `10.…`, `192.168.…`, `172.16.…` to `172.31.…`, or a name ending in `.local` (see [Connect Ollama, vLLM or another endpoint](/guide/agents-models#connect-ollama-vllm-or-another-endpoint)). Ollama's cloud models, whose names end in "cloud", run on ollama.com and don't count. The start page keeps the switch on for your next sessions until you turn it off.

A confidential session has a lock beside its title, in its header and in the sidebar, and its message box has a calm green border; a line above the box says what that means until you close it. Click the lock for what is on and off.

- **Off**:
  - web search and web pages, the browser and your screen;
  - connected apps and your keys, apps, publishing and scheduled tasks;
  - making, finding or editing pictures, drawings, plots, videos or sound;
  - models elsewhere (deep research, swarm and the arena; a [second opinion](/guide/research) comes only from another maker's model on this computer);
  - handing the conversation to another agent, and saving anything to memory;
  - exporting a page as a file (export it yourself from the page).
- **Commands without network**: the agent's commands run cut off from the network, in every permissions mode, so nothing can be downloaded, installed from the internet, pushed or sent.
  - When the system refuses to create a network connection, the command result also reminds the agent that this session has no network access.
  - Where that can't be done (Windows, some containers), each command asks you first, whatever the mode, and the lock's note says so.
  - On Linux, network-isolated commands also cannot connect to local Unix sockets that could forward requests through another program. Private pipes between the command and its children still work. The file permissions of the chosen mode still apply: a network cut does not stop a different program from reacting to files the command can write.
- **Still on**:
  - the files in the folder, and documents (read on this computer);
  - the pages, pictures and files you kept, and searching the [AI chats you keep](/guide/web#ai-chat-sites);
  - screenshots it shows you from files, and shared knowledge;
  - your memory notes and profile (read, never added to);
  - Hydor subagents, which are confidential too;
  - answer UIs (without pictures or maps from the web).
- **Nothing sent out about it**:
  - its title comes from the helper model when that runs on this computer, else from the first words of your message;
  - notifications say only "A confidential session" and whether it finished, needs you or failed;
  - there is no read-only link, no pull request from its menu, and no automation or app made from it;
  - agents in other sessions and agents elsewhere can't read it;
  - its replies show no pictures from the web, and the pages it shows load nothing from anywhere (so a chart that needs a library from the web won't draw);
  - dictation works only with speech recognition on this computer ([Settings → Capabilities → Voice](/settings?s=voice)), and replies are read aloud only with a voice on your device.
- **It stays confidential**: forks and **Edit from here** are confidential too, and it can't be turned off, so what was said stays where it is. For work that may leave the computer, start a new session.

What it can't promise: Hydor checks where a model's server is, not what that server does, so an endpoint you set up on your network that passes requests on to an online service is online all the same.

What you copy out of the session, or open or send from elsewhere yourself (a link in a reply, a page it made opened from the project's files, a push from the Git page), is yours to watch. So is what you read of it on another device: the app's pages travel to it as they always do (through your tunnel, if you use one).

### Attach files, point at files, use commands

- Choose **Attach files** in the **+** menu at the left of the message box. Where screen capture is unavailable, the attachment button opens the file picker directly. You can also drop files or paste them into the box.
  - A message carries up to 25 MB of files.
  - Pictures (PNG, JPEG, GIF, WebP) go to the model as images, up to 8 a message; other files (up to 20) are saved on this computer and listed at the end of your message, so the agent opens them.
  - Remove one with its × before sending.
  - Files you have attached wait in the box until you send them, even while you go to another page (reloading the page clears them).
- **Attach a screenshot** is in the **+** menu when screen capture is available. Choose a screen, window or tab when the browser asks.
- **@**: type @ and part of a file's name to list matching files in the folder; ↑ ↓ to move, Enter or Tab to insert it, Esc to close.
- **/**: at the very start of the message, / lists the agent's commands and skills (Claude Code's), with what each does.
- **&**: type & and part of a session's title to address the message to other sessions too; see [Address other sessions with &](#address-other-sessions-with-).
- The microphone (dictate your message) and the headphones (hands-free voice mode) sit by the send button when your browser or this computer can recognize speech. See [Documents, images, videos and voice](/guide/documents-voice).

### What the start page remembers

The start page keeps its picks for each place you work in: each project, each folder and **New task folder**, on every device.

- A place keeps its **Runs on** (the program) and each program's **Model**.
- Under **Options**, it keeps its **Effort** and **Permissions**, **Memory**, the **Spending cap**, **Confidential** and the **New worktree** switch. It keeps the **Agent** too.
- The account (**Options → Account**) is not kept per place: it stays **Automatic**, or the one you picked, everywhere.
- Picking a program in a place brings back what you last used with it there.

When a place's picks are kept and used:

- A place keeps its picks once you change one of them there or start a session there; just looking at a place keeps nothing.
- Pick a place in the **Folder** chip (a project, a folder or **New task folder**) and the box opens with that place's picks, while what you have written and attached stays in it.
- Starting from a project (**New session** on its card or page, or the project in the sidebar) opens the start page with that project's picks, and **New session in this folder** on a folder (in Files or the sidebar) opens it with that folder's picks.
- The page opens in the place you picked last.

A place where you have not picked or started anything yet opens with the defaults:

- The agent is **General**, or the project's own agent when the project has one (and what that agent suggests applies, as when you pick it: its program, the model of its tier and its permissions).
- The **Model** is **Automatic** where it is offered, else the program's default.
- **Effort** and **Permissions** are the program's usual ones.
- Memory is on, there is no spending cap, and **Confidential** and **New worktree** are off.
- **Runs on** stays the program you used last (the first time: Claude Code if you are signed in to it, else Codex, else Custom).

The place you had picked last before this was added keeps the picks you had.

A link to the start page can fill it in, for example `/?prompt=Summarize%20my%20notes&agent=codex`. It only fills the box and the choices; it never starts anything by itself. Invisible characters are removed from a linked message, with a notice. You can add:

- `model=`
- `cwd=` (a folder's path)
- `assistant=` (an agent's id, such as `app-builder`, which also picks the program, model and permissions it suggests unless the link names a program or a model)
- `confidential=1` (Confidential on)

What you write in the box waits there while you go to other pages:

- the message, and the files you attach;
- the options for this task alone (**Swarm**, **Deep research**, **Arena**, **Guidelines** for this session);
- the folder a link or **New agent session here** opened it in.

The box empties when the session starts: while the agent gets going, the arrow on **Start** keeps going up; then the start page becomes the session, the box moving down to its place at the bottom and what you wrote moving up as your first message. The message and those options are kept in this browser, so they are still there after a reload; attached files are not.

## Follow the work in a session

Choose a session in the sidebar to open its conversation. On a phone, open **Menu** first. You can switch sessions while an agent is working. Each conversation keeps its own draft.

To find a session, expand its project in the sidebar or use **Filter and group sessions**. To answer requests across sessions, open **Inbox**.

### The header

The header shows the session’s icon, title, status and folder. It also names the program running the session, such as Claude Code or Codex.

![The header of a finished session: its status with the files it changed, the folder, branch and model, Resume, Details with its added and removed lines, and the menu](images/sessions-header.webp)

- **The agent's icon and the title** (double-click it to rename), and a lock for a [confidential session](#keep-a-session-confidential).
- **A status**: **Working**, **Needs you**, **Ready**, **Starting**, **Building memory**, **Stopping**, or "Open in VS Code" for a session running elsewhere. Point at it for what to do next.
  - You’ll see **Ready** once the agent has finished, including its commands, background jobs and any replies from subagents. The session stays active while Hydor delivers those replies and the agent handles queued messages. Messages on hold and jobs under **Servers** don’t keep it active.
  - Once its agent is no longer running, the status says how the work ended.
  - **Done**: its last turn finished (with "· 2 files made" or "· 3 files changed" when it made or changed files).
  - **Stopped**: you stopped it or it was cut off before it finished.
  - **Failed**: it ended with an error.
- **The folder** (click it to browse it in Files), a pull request badge, the account when it runs as an added one, and on wider screens the git branch and the model.
- **One button for what you can do now**:
  - **Stop** while a turn runs.
  - **Resume** when the agent is not running (after **Stopped** or **Failed**; quieter after **Done**, since a message in the box continues the session anyway).
  - **Continue here** for a Claude Code session open in VS Code or a terminal.
- **Details** (showing the lines added and removed once files changed), which opens [the details panel](#the-details-panel-changes-commands-and-info).
- **Zoom**: while the conversation is [zoomed](#zoom-in-and-full-screen), **− 125% +** with the level it is at.
- **The session's menu** (⋯): see [Everything in the session's menu](#everything-in-the-sessions-menu).

### Turns, steps and replies

The conversation reads like a chat. Each turn is your message, the agent's work, and the reply it ended on.

![A finished turn: your message, the outline of the agent's work in four parts, its reply, and the Files changed chip opened to the two files](images/sessions-turn.webp)

- **Your message** shows on the right, with its pictures and attached files, the moment you send it, before the agent has it: the agent shows at work under it, and the message box is free for your next one.
  - Should it not go through (no connection, a spending cap reached), it comes off again and goes back into the message box, with a notice that says why.
  - A long one folds to its first lines; **Show more** opens it.
- **The work** sits under a line that sums it up: "Worked for 2m 10s · 3 commands", "Thought", "Stopped after 40s" or "Failed after 5s", with what the turn cost on the right ("≈ $0.12").
  - Click the cost for the turn's [time and cost](/guide/sessions#a-turns-time-and-cost).
  - On a plan (Claude Code, Codex) that is what its tokens would cost at API prices, not what you pay; with no price known for the model, the tokens show there instead.
  - While the turn runs, the line says "Working · 1m 2s" (or "Waiting for you") and the work's outline grows as it happens. After earlier turns it adds how long the session has worked in all, all its turns together: "Working · 1m 2s (47m)".
  - A finished turn folds its work away; click the line to open it.
- **The outline of the work**: each short note the agent writes between its steps (what it found, what it does next) starts a part, and the steps it then takes go in it.
  - A finished part is one line with a check: the note in a few words ("Run the checkout tests first to see what fails", "Apply the discount first and round once"), how many steps it took and the lines it changed. Click it for the whole note and each step.
  - The part under way shows the agent's note in full and, under it, the step being taken now, such as "Editing total.ts · 4 s"; click that line for the part's steps so far.
  - Steps taken before the agent's first note make a part named for what they did ("Ran 3 commands, read 2 files").
  - A long turn shows its latest parts; **Show 12 earlier parts** shows the rest.
- **Steps** are named in plain words: "Run the tests", "Read index.ts", "Searched the web", with the command itself in quieter type. Click one to see what it did.
  - A command that checks the work says how it went on its own line, read from what it printed, at no cost in tokens: "214 passed" or "2 failed · 212 passed" for tests, "No errors" or "3 errors" for a type check or a linter, "Built" or "Build failed" for a build. It reads the output of node's test runner, Hydor's own `npm test` and `npm run check`, vitest, jest, pytest, cargo, go, tsc, eslint, ruff, mypy, pyright, clippy, vite and webpack, and any other check by its exit code. On a phone only the first count shows.
  - Claude Code runs a command, or another step that changes things, on its own. The steps of Hydor's own that the agent asked for after it in the same message (web searches, page reads…) wait until it ends.
  - Such a step shows **Waiting** in place of its clock, quietly, until it really starts; then its clock counts from that moment, and a finished step shows the time it really took.
  - The outline's line for the step under way names the step really running.
- **Thoughts** show as "Thought for 12s" with their first heading; click to read them.
- **The reply** is what the agent wrote after its last step. Pages the agent showed sit with it.
  - While the agent works, a short note it writes after its last step shows in the outline, as the part under way; if the turn ends there, it becomes the reply.
- **What did not work**: when an agent tries to show you something (screenshots, files, a page, a document it saves) and it does not work, it reads why and mostly tries again.
  - The try is one of its steps, marked in red, such as "Could not show the screenshots"; click it to see what it asked for and what came back. Only when the turn ends without it working does that line show with the reply.
  - An agent that asks Hydor for something in slightly other words than Hydor expects is understood all the same, so most of these never fail.
- **Replies between steps**: what the agent writes between its steps that reads as a reply (its answer to a message you sent while it worked, or what it found before it went on, in several paragraphs, a list or a table) shows as a reply too, in its place, not folded into the work.
  - The work before and after it each sits under a line of its own, such as "Worked for 20s · 2 commands".
- **Files changed**: under the reply, a chip says how many files the turn changed, with the lines added and removed.
  - Click it for the list, then a file for its diff (with one file, its diff opens at once); **Open file** opens it.
  - More than five fold behind "Show 3 more files".
  - The turn's commit and memory chips sit on the same line beside it, and each opens below that line.
- **Checks and git**: next to it, a chip says what the turn's checks (tests, type check, lint, build) came to, counting only those that ran after its last edit: **Checks pass**, "2 tests failing", "3 type errors", or **Not re-run after the last edit** when it changed files after its last check.
  - Click it to go to that command: the work opens, and the step with it, on the one that failed first.
  - On the session's latest turn a second chip says where the changes stand in git, asked of git when the turn ended and only about the files the turn changed (another session may work in the same repository): **Not committed**, "2 commits · not pushed", **Committed** or **Pushed**. It shows when the session is in a git repository and the turn changed files or made a commit.
- **Pull requests, issues and sessions in words**: a link to a pull request or issue on GitHub or Gitea in a reply or in your own message shows as a small chip: the state's icon and colour (open, draft, merged or closed), the title, the number, and a dot for its checks (green, red or running). It opens the page on its host. A `#123` (or `owner/repo#123` for the same repository) in a reply or in your message shows the same way when the session's folder is a git repository whose remote is on one of your accounts. A link to another session of the app (`/s/…`) shows as a chip with that session's title and a pulsing dot while it is at work; it opens that session here.
  - It needs an account for that server in [Settings → Source control](/settings?s=scm) (or the GitHub CLI signed in). The app asks the host itself and keeps the answer for a few minutes; your token never reaches the browser.
  - Links the author wrote words for (`[the dark mode change](…)`) keep their words, with the state's icon in front.
  - With no account, an unknown server or no answer, the link or the `#123` stays exactly as written. In a [confidential session](#keep-a-session-confidential) nothing is asked of a host.
- **Documents made**: under the reply, the documents the agent made or changed in the turn (PDF, Word, Excel, PowerPoint, LaTeX, notebooks, Markdown and more) show as cards marked **New** or **Updated**, whether or not it handed them over.
  - File names and paths in the reply are links that open the file in a window over the conversation ([Documents it made or changed](/guide/documents-voice#documents-it-made-or-changed-and-file-names-in-its-reply)).
  - On a wide screen, when the turn made or changed just one, it also opens beside the conversation.
- **Commits**: when the agent made commits in the turn, a chip under the reply says so: **Committed** · the commit's title, or "3 commits" with the branches, and the lines added and removed.
  - Click it (with several, then a commit) to read the whole message, who made it and when, its hash (click to copy), and every file it changed with its diff.
  - **Open in Git** opens it in the session's repository on the [Git page](/git).
  - A commit the agent amended or rebased away in the same turn is left out.

Other things you may see in a conversation:

- The agent may also keep a checklist (**Plan** or **To-dos**, with how many are done), which ticks off as it works.
- Notes from the app follow the turn they are about: what memory kept, a second opinion, a spending cap reached or a checkpoint passed, a move to a cheaper model, the card of the subagents a turn started.
- Messages from other sessions show as "From …", and a subagent's reply (a Hydor, Claude Code or Codex subagent's) as "Reply from …" (click it to read the reply).
- A scheduled task's run starts with a line naming the task.

Moving around the conversation:

- Day lines ("Yesterday", "Today") separate the days; a conversation all from today has none.
- Older messages load as you scroll up, or with **Show earlier messages**.
- New messages and replies come in at the end of the conversation, with no empty space left under them.
- Once a reply is long enough to fill the screen, the view stops at its first line and stays there as it grows, so you read a long reply from its beginning; a short one simply sits under what came before.
- When you scroll up while the agent works, the view stays where you are. **Latest** takes you back to the end, and also shows while a reply runs on below the screen.

Under each message:

- Under each finished reply are **Copy message**, **Fork from this reply** and **Read aloud**. **Fork from this reply** works on any reply of Claude Code, and on the last reply of a finished turn for Codex and Custom, since those fork a whole turn.
- Under the last reply of a turn in which the agent used a tool or showed a card, **Do this again…** (the circling arrows) has that work done again without asking for it again (not in a confidential session):
  - **Make it an app** drafts an app from the turn, your corrections along the way kept in its task and its cards as its answer ([From a session that went well](/guide/apps#make-your-own-app)).
  - **Run it every…** opens a new [scheduled task](/guide/tasks) with what you asked.
- Under each of your own messages, **Copy message**, **Edit from here** and the time it was sent are always shown, not only when you hover.

### A turn's time and cost

The cost on the right of a finished turn's line ("≈ $0.12", or the tokens when no price is known for the model) opens **Time and cost**, to see why a turn took long or cost much.

![The Time and cost panel of a turn: a bar of where the time went, the tokens read, cached and written, and the cost with what the cache saved](images/sessions-cost.webp)

- **Duration**: a bar of where the turn's time went, each part with its share and length:
  - **The model** (reading what it was given, thinking and writing);
  - **Commands**;
  - **Reading and editing files**;
  - **The web**;
  - **Other steps** (subagents, connected apps' tools);
  - **Waiting for you** (approvals, questions and forms, from when each card came to when you answered it);
  - **The rest** (starting, and between steps).
  - Steps that ran side by side count once.
  - Under the bar, "First reply or step after 3 s" says how soon the agent began.
- **Tokens**:
  - **Read fresh**;
  - **Written to the cache** (read fresh and kept by the model's provider, so the next request reads it for less);
  - **Read from the cache**, with its share of all that was read;
  - **Written out** (replies, thoughts and steps).
- **Cost**: the turn's cost and, when the model's price is known, each kind's, with "The cache saved about $0.80."
  - On a plan (Claude Code and Codex, unless a session runs on API credit) it says "At API prices: on a plan you pay your plan's fee".
  - With no price known for the model, it says its cost is not counted.

Claude Code's turns give the model's own time and the first reply; for other agents, the model's part is its thinking. The cost and this panel show on wider screens.

### Maths, diagrams, figures and pictures in replies

Agents write their replies for this app, not for a terminal, so a reply can hold more than text. Every agent knows how, and uses these by itself where they make an answer clearer:

- **Formatting**: headings, lists, tables, bold and code, laid out to read.
  - A block of code has **Wrap lines** in its bar (beside **Full screen** and **Copy**): on, its long lines break at the edge instead of running off to the side. It is per block and goes back when you reload.
- **Maths**: equations drawn as in a textbook, inside a sentence or set apart on a line of their own, and chemical equations (2H₂ + O₂ → 2H₂O).
  - Numbers between paired dollar signs (`$1$`, `$0$`) are maths too; ordinary prices such as $4.70 stay money.
- **Diagrams**: flowcharts, sequence and state diagrams, timelines, mind maps, Gantt and pie charts, drawn in the app's colours, light or dark.
  - The bar above one has **Show the code** (what the agent wrote; the same button shows the diagram again), **Save as a picture (SVG)**, **Full screen** and a button that copies its code.
  - A diagram that can't be drawn shows its code, with the reason.
- **Figures and small tools**: a chart, an annotated figure, a calculator, a simulation with sliders or a short quiz runs inside the reply, sealed off from the app and your files like the pages agents show.
  - It takes the app's look and grows to fit (**See all of it** opens a tall one).
  - Its bar has **Show the code** (**Show it** goes back), **Save as a file** and **Full screen**.
  - Choices you click on it go to your message box.
  - While the reply is still being written, it builds up in place ("Writing…" until it has something to show), and it comes alive once it is complete.
- **Pictures**: photos from the web (a place, a product, a plant, an artwork) and pictures on this computer, fitted to the reply.
  - Click one to see it large, where **Edit** opens it in the picture editor ([Edit pictures and videos](/guide/library#edit-pictures-and-videos)).
  - In a session, choose **Mark up** to draw on the picture. **Add to message** puts a marked copy and notes in your draft for review before sending. The original stays unchanged.
  - Several pictures in a row show as a grid, each with its description under it: two side by side, four two by two, more three to a row (two on a phone). Click any of a reply's pictures and the viewer holds all of them, with arrows to go from one to the next.
  - Screenshots of an app or a page come as one card instead, which you review beside the conversation ([Review an agent's changes to a web app](/guide/files-git#review-an-agents-changes-to-a-web-app)).
  - Pictures from the web come through this app's server, so the site that has them never sees your browser. One that can't be loaded shows as a link to it.

To get plain text instead, say so in your [Agent Guidelines](/guide/guidelines) ("Answer in plain text, without diagrams or pictures") or in your message. You can also ask for any of these in plain words: "draw the steps as a flowchart", "show me a picture of it", "give me a slider to try other values".

### Answer UIs: cards, charts and maps in replies

When part of an answer is something to look at, compare, choose from, follow, try or practise rather than read, the agent shows it in one of the app's answer UIs: more than 230 ready-made cards, tables, charts, maps, galleries, timelines and small tools, filled with the answer's own content. Most answers of more than a few lines have such a part, so you will see them in most of them.

Some examples of what becomes a card:

- Options to compare become a table with the best value in each row marked.
- A recipe becomes a card whose servings scale its amounts.
- A forecast becomes the coming hours and days.
- Places become a map with numbered pins.
- A quiz or practice problems become questions you answer in place.

Each one builds up as the reply comes, in the app's look, light or dark. On a phone each one fits the narrow screen:

- Names and labels go onto more lines instead of being cut short.
- A table that is mostly text shows each row as a block of its own (**Sort by** orders them).
- A wide table of numbers scrolls sideways with its first column kept in view.
- Tapping a chart shows the values that pointing at it shows on a computer.

What you can do with them, and how they work:

- **What you can do in one**: sort and filter a table, switch a chart to its numbers, tick off a checklist, start a recipe's timers, flip flashcards, match pairs or fill in blanks, answer a troubleshooter's questions, spin a wheel to pick for you, move a calculator's or a function plot's sliders, play a video.
  - What you tick or answer is still there when you come back to the conversation on this device (practice answers too).
  - A button that says **Send** (**Send my choice**, **Send my score**, **Send my result**, **Send it** and the like) sends what it names at once as your next message, as if you had typed it and pressed Enter: the option you picked, your quiz score, where the wheel stopped. **Sent** beside it says it went.
  - Whatever you are writing stays in the message box; when the session cannot take a message just then (another one is still on its way), the words go into the box instead, for you to send.
  - Some go further:
    - **Practice problems** you answer in your own words or numbers are checked on the spot (a number within a tolerance, words without minding capitals; a right answer whose only slip is an accent says so).
      - **Show a hint** gives hints one at a time; the worked solution shows after a try, or once every hint is shown.
      - You get a score, and **Send my results** sends it to the agent.
      - Your answer to an open question goes with **Send for checking**, for the agent to check.
    - **Code you can run and change**: a playground runs JavaScript, Python or a small web page in place, sealed off from the app, with its output (and Python's plots) under it.
      - **Run**, **Reset**, **Copy** and **Send my code** (it goes to the agent to look at) are on it, and it may set tasks to try.
      - Python is loaded from the web the first time, so it does not run in a [confidential session](/guide/sessions#keep-a-session-confidential).
    - **A code walkthrough** explains code as a guided tour: numbered steps beside the code, each lighting up the lines it explains while the rest fades.
      - Go through them with the arrows (or the **←** and **→** keys), or tap a line to open the step that explains it.
      - **Ask about this step** puts a question about it in your message box.
    - **A program run step by step** shows where a program is at each step: the line it is on, its variables (what just changed is marked), the calls under way and what it has printed so far.
      - Step back and forth, drag the slider or press play.
      - When it asks you to predict the output first, type your guess and press **Check**.
      - **Ask about this step** works here too.
    - **A network graph** shows how things connect (a concept map, a novel's characters, what depends on what): tap a node to light up its links and read its note, drag nodes around, read the legend, or switch to the **List** view.
    - **Annotated text** marks passages in a text: tap one to read its note (a correction, a comment, a meaning) and the change it suggests, or **Ask about this**. Filter the notes by kind, switch between **Original** and **Corrected** and use **Copy corrected text**, or listen to the text.
    - **A fact check** goes through claims one by one, each with its verdict, why, how sure the agent is and the evidence for and against, with sources. The tally of verdicts on top filters the claims when you tap it.
    - **Follow-ups** are two to five buttons with next questions or steps at the end of an answer: tap one to send it as your next message when your message box is empty, or to add it to what you are writing. A button you used gets a check mark.
    - **Lists you rearrange and send back**: move items between tiers on a tier list, pick one of two at a time until your favourite is found, change an idea's impact or effort and watch the priorities sort themselves again, or star the ideas on a brainstorm board.
      - **Send my tier list**, **Send my ranking**, **Send my priorities** and **Develop these** send the result to the agent.
    - **Cards you keep using**: tick today's medicines, a packing list or a shopping list as you go, keep score round by round, or mark a maintenance job **Done today**. What you tick or add stays on this device when you come back.
    - **Numbers the card works out**: a debt payoff, a retirement plan, job offers, a paycheck, a running pace, sleep times, a sample size, a telescope's magnifications, a contrast ratio or a truth table is worked out in the card itself from what you change, so the figures stay right whatever the agent wrote.
- **Pictures**: an entry without a picture, or whose picture cannot load, shows without one, its text taking the space, so no empty box is left.
- **Links**: whatever an answer names that you may want to open (a place, a product, a paper, a book, a film, an event, a page) links to its own page, in the agent's words and in its cards, so you never have to look it up again.
  - In a card, a linked name is underlined with a small ↗ after it, so you can tell it is a link on a phone too: tap or click it to open the page in a new tab (on a card you pick from, it opens the page without picking the option).
  - A place's address opens it in Google Maps, and a table can make a column of names into links.
- **Numbers from a spreadsheet or a file**: a table, a chart, key figures, a ranking, a histogram or values on a map can read its numbers from one of your spreadsheets (see [Spreadsheets](/guide/library#spreadsheets)), or from a CSV, TSV, JSON or JSONL file in the conversation's folder or its project's, instead of holding them.
  - Agents do so when the numbers live there, when there are more than a few dozen rows, or for a card you may want to keep: the card adds up, counts, groups, filters and sorts them itself, so nothing is typed out again.
  - It shows the latest numbers each time it is shown (rows you add later too, unless it names a fixed range of cells).
  - A line under it says where they came from (**Data from** *Shop numbers · Sales*, a link that opens the spreadsheet or the file), when they were read and, when it shows only part, how much ("1,000 of 12,400 shown"). **Read again** reads them once more, and when you save the spreadsheet the card redraws by itself.
  - If the spreadsheet, its tab, a column or the file is no longer there, the card says so in plain words, with **Try again**.
  - A card reads only files in its conversation's folders, not elsewhere on your computer, of up to 50 MB (a JSON file, 20 MB) and their first 1,000,000 rows.
  - A spreadsheet made in a [confidential session](/guide/sessions#keep-a-session-confidential) is read only by cards in that session.
- **Data written another way**: an agent sometimes writes a card's data in another form than the card takes, for instance a table's rows as plain lists, or each option's good and bad points under the option instead of in rows.
  - The card shows it all the same: the app puts each thing where the card has a place for it, and shows data it can make no card of as plain labels and values, so nothing of the answer is lost.
  - The agent hears of it with your next message, so the next card comes right from the start.
- **On hover** (or when you reach it with the keyboard), a small bar at its top right:
  - **Show the data** shows what the agent wrote (for a card that reads a spreadsheet or a file, where it reads from and what it shows of it; **Show it** goes back).
  - **Copy as text** copies it as plain text.
  - **Full screen** shows the card alone over the page, as wide as your window (on a phone, the whole screen), scrolling when it is tall; **Esc**, **Close** or a click beside it brings you back.
  - Under **More** (…): **Pin to a board** keeps a copy of the card on one of your boards, one you pick or a **New board…** you name there, to come back to beside other cards (see [Boards](/guide/library#boards)).
  - Also under **More**: **Save as picture** saves a PNG of the card as it looks, in the theme you see it in and at twice its size so it stays sharp, named after its title.
  - **Copy as picture** puts the same picture on the clipboard, to paste into a message or a document (where your browser lets pages do that). Full screen has the same two at its top.
  - A card with a map, a plot drawn by a charting library, a video player or a code playground's output inside has no picture buttons (it can still be pinned): those parts can't be drawn into a picture.
- **When agents use them**: agents are told to use one for every part of an answer that is something to look at, compare, choose from, follow, try, practise or keep, which is most of the time in an answer of more than a few lines.
  - Those parts are: options to weigh, things with pictures and details (places, products, films, books, people, papers, news), numbers, time and plans, things to do, things to learn, writing to check, claims to verify, and next steps you may want to take. They fill the pictures, and play a video where watching helps more than a photo.
  - What a card cannot say (the reasoning, the advice, the caveats) stays in the agent's words. Plain conversation, a short answer to a short question and code changes stay text.
  - Every answer, the first and each one after it, can hold several, one for each of its parts (a trip's itinerary, its weather and a packing list), so a conversation gathers as many as its answers need; a later answer can show one again with its data brought up to date.
  - The agent finds the ones that fit with one lookup: by name for those it already knows, and with a few words on what each other part shows (by words and, when **Search by meaning** is on in [Settings → Memory](/settings?s=memory), by meaning too), so it is never handed them all.
  - The [built-in agents](/guide/agents#the-built-in-agents) each lean on the ones that suit their work.
- **In your apps**: an app's answer can be such a card too, filled in by the app's agent each run (see [The answer](/guide/apps#the-answer)), and **Do this again…** under a reply that showed cards makes an app whose answer is those cards.
- **See them all**: [Answer UIs](/answers) shows every one with an example, by group: summaries, comparisons, shopping, places and travel, food, plans, work and business, numbers and charts, money, learning, science, media, people and sports, writing, and code. **Play as it streams** shows one coming in as a reply would bring it.

Ask for one in plain words too: "compare them in a table", "put them on a map", "quiz me on it", "give me practice problems on this", "mark up my essay with what to fix". Your [Agent Guidelines](/guide/guidelines) ("Answer in plain text, without cards or charts") or your message can ask for plain text instead.

### Zoom in and full screen

A conversation can be shown bigger or smaller by itself, while the sidebar, the header and the message box stay as they are. Everything in it grows or shrinks (text, code, cards and pictures) and the lines wrap again to fit. The levels are 67, 80, 90, 100, 110, 125, 150, 175 and 200%; each device keeps its own, for all its sessions.

- **Keys**: **Ctrl** (**⌘** on a Mac) with **+** or **=** zooms in, with **−** zooms out, and with **0** goes back to 100%.
  - In the desktop app these are also **View → Zoom In**, **Zoom Out** and **Actual Size**; away from a session they zoom the whole window.
  - With the conversation already at 100%, **0** resets the browser's or the window's own zoom.
- **Mouse and trackpad**: hold **Ctrl** and scroll, or pinch on the trackpad. In Safari, a pinch works too.
- **The header**: while the level is not 100%, **− 125% +** shows beside **Details**; click the percentage to go back to 100%.
- **The menu**: the session's ⋯ menu always has a **Zoom** row, on a phone too.

What you were reading at the top of the screen stays there as the level changes. A terminal or a code editor keeps these keys to itself.

Zoom is not the same as [Settings → App → General → Appearance → Text size](/settings?s=general&find=Text%20size). **Text size** makes the reading text bigger throughout the app (messages, the Help pages and the box you type in) and leaves cards and pictures as they are; zoom enlarges the whole of a session's conversation, and nothing outside it.

**Tables, code and diagrams full screen**: a table has a small button at its top right corner, a block of code has one beside **Copy** (with **Wrap lines** beside it, to break its long lines instead of scrolling sideways; the full screen view keeps that setting), and a diagram has **Full screen** in its bar. Each opens over the page, where:

- **− 100% +** at the top zooms what it shows, and clicking the percentage goes back to 100%;
- **Ctrl** or **⌘** with **+**, **−** and **0** do the same, and **Ctrl** and scroll, or a pinch, zoom around the pointer;
- once zoomed, drag with the mouse to move about (scrolling works too);
- **Esc**, **Close** or a click beside it brings you back.

Pictures already open large when you click them.

### Open a step to see its output

Click any step to open it. What you see depends on the step:

- **A command**: the command, the folder it ran in, its exit code and how long it took, a copy button, and its output (**Load full output** when it was cut short).
  - A check that failed lists what failed first, up to eight and then "3 more" (tests by name, type and lint errors by file and line). Click one to scroll the output to its line and mark it for a moment.
- **A file edit**: the diff (**Load the full diff** when it was cut short).
- **A file read**: a link to the file and what was read. Opening a read step for an image shows the file as it is now. Click it to enlarge.
- **A web page**: its address and what was read from it.
- **A task given to a subagent**: **Task given**, and what came back.
- **Anything else**: what the agent sent and what came back.

A step can be marked **background** (it keeps running), **Auto** (Custom's Auto mode decided, with the reason on hover), or show a red exit code.

Some work runs beside the conversation, and is listed above the message box with the session's subagents:

- **Background tasks** (a command left running, a monitor, a workflow): open a task to see its output (Claude Code) and **Stop** it, which asks first.
- **Subagents**: a subagent opens as a session of its own. See [Subagents](/guide/sessions#subagents).
- **Jobs the session started** that are waiting or running (the `job` command, submitted SLURM jobs, runs of Experiments) are listed there too, before finished work, since they count in its “N in background”. Open a job to see its panel and output.

### The plan

A session can have a **Plan**: the steps of the work, each with a state (**To do**, **Working**, **Done**, **Needs you** or **Failed**), a note where one helps, and the plan's earlier versions. It shows above the conversation, folded to one line ("Plan · 3 of 7 done", with the step the agent is on), and opens to its steps when you click it. Open it from the session's menu (⋯) → **Add a plan** or **Show the plan**.

Open **Plan** to see the work in progress, any steps that need attention and what comes next. **Completed** shows all steps in their original order. **Notes** opens the plan’s notes, newest first. Both start folded so there’s room for the conversation.

![The open plan with the current step highlighted, upcoming steps and a count of completed steps](images/sessions-plan.webp)

The agent does not have to do anything new for it to be there. Claude Code's to-do list and plan updates from Codex and Antigravity CLI are copied into it as the agent writes them, and every agent can also read and write it with its own tools (`plan_get`, `plan_set`, `plan_step` and `plan_note`).

The app keeps the plan in its own database, outside the conversation, so it survives a compaction, a restart and a move to another account, and a [fork](#fork-a-session) has a copy of it.

You can change it too:

- **Edit the steps**: type a step under **Add a step** and press Enter.
  - Click the words of a step to change them or its round mark to choose another state.
  - Open **More actions** (⋯) beside the step to add or edit a note, move the step or remove it. Moving a step shows the full plan so you can see its new position.
- **Earlier versions**: the clock button lists what changed, who changed it and when, with **Go back to it** to put one back (as a new version). Every change by you or the agent makes one, and the last 60 are kept. The bin button clears the plan.
- **Reaching the agent**: what you change reaches the agent with your next message, as a short note saying what changed and what the plan reads now; until then the plan says "Your changes reach the agent with your next message".
  - If the agent writes its to-do list from before your change, your changes stand, and `plan_set` shows it your version first instead of writing over it.

When the plan goes back to the agent:

- After the conversation is compacted, the plan goes back to the agent in a short note, with your next message or with its next call of the app's own tools.
- A session that starts again is given it with its first message while a step is left.
- The messages you [pinned](#pin-messages) go back with it, also when no step is left.
- A [scheduled task](/guide/tasks)'s next run is given the last run's plan and notes, so it picks up where it left off, and the rounds of a [goal](/guide/goals#rounds-kept-or-undone) show among the steps (the goal keeps those: you can't edit them).
- The agent of a [confidential session](#keep-a-session-confidential) has no plan tools and its own to-do list is not copied into the plan; steps you add still reach it.

## Build a project's memory before the agent starts

When you start a session on the start page in a project whose [wiki memory](/guide/wiki-memory) is still new (fewer than 10 articles, no build from history run yet), and the project has something to build one from (conversations, commit messages, documents, notes, a README or a docs/ folder), the session asks first.

A card under your message says **Build <project>'s memory first?**, with what it would read and about how long it takes before the agent starts. The session shows **Needs you** (and you get the notification) until you choose:

- **Build memory, then start**: the memory starts building, the card turns into its progress, and the session shows **Building memory**.
  - Your message waits ("Sent to the agent when the memory is ready") and goes to the agent as soon as the most important part is written: an overview of the project from its files, its notes and the conversations with the most in them.
  - The rest builds on in the background, and agents find it as it lands.
  - **Start now** sends your message at once and lets the build go on; **Stop building** stops it (what it wrote stays) and starts the agent.
  - You can close the app: the agent starts by itself.
  - If the build fails before that point, the card says so, with **Try again** and **Start anyway**.
  - If the agent ended before it ever got your message (it crashed, or the computer restarted during the wait) and cannot be started again, the card offers **Start in a new session**: a new session with the same settings gets your message, takes over what you sent meanwhile, and the empty one is archived.
- **Start without memory**: the agent starts now, and this project doesn't ask again for a week.
- **Don't ask for this project**: it never asks for this project again. **Build the wiki from history…** stays in the **⋯** menu of the **Memory** tab of the project's details.

Anything you send while it waits goes to the agent after your first message. It asks only when you start a session yourself on the start page, never for scheduled runs, apps, subagents or sessions an agent starts, and not for a project that has had a build.

## Approve or deny what the agent wants to do

When the agent wants to do something its permissions do not let it do alone, it waits and asks with a card at the end of the conversation: what it wants to run, a file change with its diff, or another tool and its details, with how long it has waited.

![An approval card: the command the agent wants to run, with the buttons Allow, Always allow Bash npm test and Deny](images/sessions-approval.webp)

The session's dot turns amber, the inbox counts it, and you get a notification if you turned them on. You can answer from the card, from the [inbox](/guide/inbox), or, for a plain yes or no, from the notification itself where the browser shows buttons.

The buttons come from the agent:

- **Claude Code**: **Allow**, **Deny**, and often a rule such as "Always allow Bash npm test" or "Allow all edits this session".
- **Codex**:
  - **Allow**, **Allow for this session**, **Always allow this command**, **Deny**, **Deny and stop**.
  - For file changes: **Allow edits this session**.
  - For wider permissions: **Allow for this turn** and **Allow for this session**.
- **Custom**: **Allow**, **Always allow** followed by exactly what it covers (only the command you approved, so nothing can ride along after it), and **Reject**.
- Other agents: the choices they offer.

**Deny** first opens a box, "Optional: tell the agent what to do instead"; press **Deny** again to send, with or without a note. (Custom's **Reject** and Codex's **Deny and stop** answer at once.)

A connected account's tool you set to **Ask first** doesn't ask in the session: the call is held in the Outbox and the agent goes on. A line in the conversation says **Waits for your OK in the Outbox**, and later whether it was sent or dropped ([The Outbox](/guide/inbox#the-outbox-calls-held-for-your-ok)).

In Claude Code's **Auto** mode, the safety check can refuse a command outright instead of asking. A card above the message box then says "Claude blocked a command" and why. **Approve & retry** switches the session to Ask and has the agent run it again, so it comes back to you as a normal approval; **Dismiss** leaves it.

## Rules: what agents may do

Rules say what agents may do, whatever their permissions mode: **Allow** (it goes ahead without asking), **Ask** (it waits for your OK on a card) or **Block** (it is never done). You write a rule in your own words, such as "never push to main in algoprog/hydor", "ask before sending any email" or "Drive: only change files the agent made".

![Settings → Capabilities → Rules: three rules, each with Block or Ask, what it covers and a switch, and the box under New rule](images/sessions-rules.webp)

Hydor checks each step against your rules before the step runs, for Claude Code, Codex, Custom and the agents that speak ACP alike.

A rule covers one or more of these:

- **Commands**: a program and what it does, read the way the shell reads the command, so quotes, pipes, `&&`, `sudo` or `env` in front don't hide it: `git push` to a branch or a repository, or with `--force`; `rm` on files outside the session's folder; `curl` to a site.
- **Files**: reading, changing or deleting files, by path (`~/.ssh/**`, `*.env`), or inside or outside the session's folder. A link is followed to where the file really is.
- **Connected apps' tools**: a tool of a [connected app](/guide/connections), with conditions on what it is given: Gmail's tools that send but not those that draft, GitHub only in the repositories you name, Drive only on the files this session made.
- **The web**: the sites agents fetch pages from or send things to.

### Write a rule

1. Open [Settings → Capabilities → Rules](/settings?s=rules&find=New%20rule).
2. Write the rule under **New rule** and press **Make the rule**.
3. The helper model reads your words, and Hydor shows the rule back: what happens (**Allow**, **Ask** or **Block**, which you can change there), each piece of what it covers, and a few steps it **Would match** and **Would not match**.
   - Hydor checks those examples itself, so they show what the rule really does.
   - When your words were not clear enough, a line says what could not be put in the rule.
4. Press **Save rule** when it reads right, or **Change the words** to try again.

A rule counts at once, in running sessions too. Its switch turns it off without deleting it.

### Every session, an agent, a project or one session

Rules are kept at four levels, and every level that reaches a session counts:

- **Every session**: in [Settings → Capabilities → Rules](/settings?s=rules).
- **An agent**: the **Rules** section of the agent's settings ([Agents](/guide/agents#change-an-agent)). Its sessions keep to them.
- **A project**: the project's **Rules** tab ([Projects](/guide/projects#rules)). Every session in the project keeps to them.
- **One session**: **Options** → **Rules** under the message box, or the session's menu → **Session settings** → **Rules**. The dialog also lists every rule that reaches the session.

Where several rules apply to a step, the strictest wins: **Block** over **Ask** over **Allow**, whatever their level.

- An **Allow** lets a step go ahead only when all of it is covered: `npm test && rm -rf build` needs a rule for both parts.
- A step Hydor cannot read for sure (a command kept in a variable, code run inline, a branch it cannot work out) is never let through by a rule, and where a **Block** might apply, it asks you instead.

### Test a rule

Under **Test a rule**, type a step the way an agent might take it and press **Test**: a command (`git push origin main`), `read ~/.ssh/config` or `write ~/notes.txt`, a tool call (`gmail: send_email {"to": "someone@example.com"}`) or a web address. You see what your rules would do with it (**Blocked**, **Asks first**, **Allowed without asking**, or that no rule applies) and the rule behind it. In a session's **Rules**, it tests with every rule that reaches that session.

### When a rule blocks or asks

- A step a rule blocks is not done: the agent is told which rule stopped it, and a quiet line under the turn says **Blocked by your rule** and names it.
- A step a rule asks about waits on a card like any other approval, with the rule named on it, and the line says **Asked first by your rule**. Cards a rule asks with wait for you in every permissions mode, **Bypass** and **Full access** too.

After you allow the same kind of step three times, its card offers to make it a rule: pick where it counts (every session, the agent, the project or this session) and press **Allow and make it a rule**, or **Don’t offer again**.

### Not enforced here

Most agents let Hydor check every step first. Some can't in some setups, and then the rule says **Not enforced here**, with why:

- **Claude Code** with hooks turned off in its own settings: Hydor checks only the steps Claude Code asks you about (in **Bypass**, none).
- **Codex** whose version can't let Hydor check each step first, or with hooks turned off: only the steps it asks about, those that leave its sandbox (in **Full access**, none).
- **Antigravity CLI**, **Grok Build** and other agents that speak ACP: only the steps they ask you about first.

Rules on [connected apps' tools](/guide/connections) and on Hydor's own tools count everywhere, since those calls pass through Hydor. Custom checks every step.

## Answer questions and approve plans

When the agent asks you something, a card with an amber edge shows the questions and their choices.

![A question card: the question Where would you like to stay? with three options and Other, Attach files, Send answers and Skip](images/sessions-question.webp)

- Pick one option, or several where it says "Pick any". **Other — type your own answer** takes your own words.
- **Attach files** adds files to an answer.
- Keys 1 to 9 pick an option of the first question not yet answered.
- **Send answer** sends it as your next message.
  - If the session stopped while asking, **Resume and answer** starts it again with your answer.
  - For a Claude Code session waiting in VS Code or a terminal, **Answer here** ends it there and continues it here with your answer; a Codex session there has to be answered there.

When Antigravity CLI asks a single question with numbered choices, pick one from the card to send its number and see your choice in the history. You can also reply in the message box.

When the question comes as an approval card instead, its buttons are **Send answers** and, for Claude Code, **Skip**.

**Plans.** The agent's plan is approved on a card, and how depends on the agent:

- **Claude Code**: in **Plan** mode the agent reads and plans, then shows its plan in a card.
  - **Approve, auto-accept edits**: go ahead, editing without asking.
  - **Approve, ask before edits**.
  - **Keep planning**: it stays in Plan; tell it what to change.
- **Codex**: in its Plan mode, Codex discusses and plans first and can ask you clarifying questions.
- **Custom**: its Plan mode ends with a numbered plan; switch the permissions (Shift+Tab) and reply to have it carried out.

## Fill in forms a service asks for

When a service you connected needs something from you partway through a task (a date, a choice, a page to approve on), its form shows as a card, whichever agent is working: "Linear asks you to fill in a form", "… asks you to open a page" or "… asks to go ahead".

- Fill in the fields and press **Send** (or **Open it**, which opens the page, or **Allow**).
- Or press **Decline** or **Not now**.

Codex's own tool servers ask the same way. See [Connected apps, keys and tools](/guide/connections).

## When a turn may be stuck

The sidebar says what each running session is doing (see [What a row shows](/guide/start#what-a-row-shows)): "Testing · 2m 10s · npm run check". Two things turn the line amber and put a small notice at the end of the running turn in the conversation:

- **No output**: a command that shows its output as it runs (Codex's commands do) has said nothing new for five minutes: "No output from npm run build for 7 min". Commands that only wait (`waitfor`, `job wait`, `sleep`) never count, and neither does a program that shows no output until it ends.
- **Failing again**: the same command ended with an error three times in a row in this turn: "npm test failed 3 times in a row". The warning stays while it runs again or while its last run is the failed one.

The notice is not a stop. The session is still working, not waiting for you, its dot keeps breathing (amber), and nothing is sent to your phone or desktop. It has three buttons:

- **Send a hint** puts the cursor in the message box: a message you send steers the turn in progress (see [Message the agent while it works](#message-the-agent-while-it-works)).
- **Stop** stops the turn, as Stop in the header does.
- **Keep going** puts the notice away for that command in this turn. It comes back for another command, and in the next turn.

The notice goes by itself once the command ends well, or the turn ends.

## Message the agent while it works

You can type while a turn runs. What Enter does then is set by **Sending while an agent works** in [Settings → App → General](/settings?s=general&find=Sending%20while%20an%20agent%20works), for each browser:

- **Join the turn** (the default): Enter adds your message to the turn in progress, so the agent takes it into account right away. Ctrl+Enter (⌘Enter on a Mac) puts it in the queue instead.
- **Wait for it**: Enter puts your message in the queue, to go out when the turn ends. Ctrl+Enter adds it to the turn instead.

The message box shows "Send a message now" or "Queue a message". On a touch screen the send button does what Enter would.

Every agent supports joining a running turn, both follow-ups sent while it works and **Send now** on a queued message:

- Claude Code, Codex, Custom, Antigravity CLI, Grok Build and Hermes take your message into the running turn without cancelling it.
  - Custom picks it up at the next model step after running tools finish.
  - If an older Custom session kept across an app update cannot take live follow-ups yet, or Antigravity CLI is waiting on a permission card, the message stays in the queue until ready.
- Other ACP agents that only accept one prompt at a time stop their current step and continue straight away with your message.

A message that went in while the agent worked shows "sent while working" under it. The agent's answer to it shows as a reply under your message, even when the agent then goes on with its work.

## Manage the queue

**Message queue** starts folded above the message box. Its heading shows how many messages are waiting, when they’ll go out and a preview of the next one. Tap the heading to see all the messages. Opening the queue folds **Background work** and vice versa.

A message from another session shows its sender and a preview. Select the preview to read the whole message. You can send or remove a message from another agent. Only your own messages can be edited.

![Message queue above the message box showing how many messages are waiting and which goes next](images/sessions-queue.webp)

- Unless the queue is paused, the next message goes out when the turn ends. The numbers show the order. Drag a message by its handle to change it.
- **Send now** sends only that message. If the agent is working, the message joins the current turn. If the queue is paused, the rest stay paused.
- On your message’s row, choose **⋯ → Edit** to change the text or remove attachments. To add files, use **Attach**, paste them or drop them in. Enter saves, Esc cancels.
- **⋯ → Remove** takes the message out of the queue and deletes its attachments.
- A Hydor subagent's reply does not wait for the turn to end when the agent can take it in as it works ([How replies come back](/guide/research#how-replies-come-back)).
  - It shows with "goes in at the next step" until the agent has it, and **Remove** takes it back (Codex does not give it back).
  - Replies that do wait for the end of the turn go out together, in one message.
- When you stop the agent or the app restarts, the heading shows **Paused**. Choose **Resume queue** to send the messages in order as the agent becomes available.
  - Messages that agents send each other (a session's messages to its Hydor subagents, and their replies) don't pause for a restart: if the agent they wait for is still at work, a reply goes into its turn and the others go out when the turn ends.
  - A spending cap that is reached holds the queue too; raising the cap lets it go on.

## Send later and repeat

Not now, but later: the arrow beside the send button (**Send later**; on a phone, a long press on the send button opens it too) holds what you wrote and sends it at a time you choose. The words stay in the box until you pick one.

- **In an hour**, **This evening** (18:00), **Tomorrow morning** (09:00) and **Next Monday morning** (09:00). A time that has passed (**This evening** at 20:00) is not offered.
- **Pick a time…**: a date and a time, in your time zone.
- **Repeat…**: every day, every weekday, every week on a day you pick, or every month on a date, at the time you set, with an optional **Ends on** date. The dialog says when the first one goes ("First send: Mon 09:00"). A month without that date (the 31st) is skipped.

![Two messages waiting to be sent later under the queue, above the message box: one for tomorrow morning and one that repeats every weekday, each with Send now, Edit and Cancel](images/sessions-later.webp)

Each message waits under the queue, above the message box, on every device you use:

- Its words (two lines, then **more**) and when it goes: "Sends Mon 09:00", or for a repeat "Every weekday at 09:00 · next Mon 09:00 · until 21 Jan 2027".
- **Send now** sends it at once. A message that repeats goes on as before, and a one-time one is done.
- **Edit** changes its words and its time, or turns a one-time message into a repeat.
- **Cancel** removes it.

When the time comes the message goes into the session as your own message, word for word: nothing is added to it, and the agent works with the session's own model and permissions, as for any message you send. If the agent is at work then, it goes into the queue like a message you queued. A one-time message goes away once it is sent, and a repeat after its end date. The session can be stopped meanwhile: the message wakes it.

A few limits keep it plain:

- Attachments go only with **Send now**: with files in the box the menu says so.
- A session holds up to 20 messages waiting.
- A message to a session you delete is dropped, with a notice. One that cannot be sent three times in a row stops and shows why; **Edit** sends it again.

These messages are also in [Settings → Scheduled tasks](/settings?s=tasks) with a **Message** mark and the name of their session, where each can be sent now, paused or cancelled ([Messages sent later](/guide/tasks#messages-sent-later)). Ask an agent to set one up in the conversation ("send this to me on Monday at 9"): it shows a card to confirm, like any scheduled task.

## Change the agent, model, effort or permissions

The message box of a session has the start page's **Agent** and its three choices **Model**, **Effort** and **Permissions**, in one chip beside the **+** (it opens **Options**, a sheet from the bottom on a phone). The chip names the agent and the model, and the effort and permissions when they are not the usual; it turns amber while the agent may do anything without asking (**Bypass**, or Codex's **Full access**).

The menu also has these settings for the session.

- **Account**: another account takes the session over from your next message; shown when the agent has two or more accounts.
- **Confidential** and **Arena**: shown as they are. Both are picked when a session starts, and a click says how to get the other.
- **Memory** and **Spending cap**.
- **Swarm**, **Research** and **Guidelines**: the same choices and dialogs as the session menu's [Session settings](/guide/research#turn-it-on). Swarm and Research change from your next message.

What a change does:

- Another agent applies from your next message (see [Switch agents in a session](/guide/agents#switch-agents-in-a-session)).
- A change of model, effort or permissions applies to the running agent at once and stays with the session. Shift+Tab moves to the next permissions mode.
- The **Model** menu also lets you pick a model from another program — Claude Code, Codex, Antigravity CLI, Grok Build, Custom or another added agent — using the tabs at the top or by searching across all of them. Picking one continues the conversation in that program on your next message (see [Continue in another agent](#continue-in-another-agent)).

## Quote part of a reply

Select text in one of the agent's replies, or in one of your own messages: a **Quote** button appears above it (below it on a touch screen). It puts the text in the message box as a quote, with the cursor after it, so you can answer that part or bring back something you said earlier.

## Pin messages

Pin a message that matters (a rule you gave, a decision, the brief) so the agent keeps it even when the conversation is compacted.

1. Press **Pin** under any message: your own or the agent's reply. It sits beside **Copy message**, and turns into **Unpin** once the message is pinned.
2. A **Pinned · 2** line shows above the conversation, under the plan (on a phone too, under the title). It is folded like the plan; click it to open each pin's first lines.
3. **Go to it** scrolls to the message and lights it up, loading older parts of the conversation when it is far back. **Unpin** takes it away.

What the app keeps is a copy of the message's words (up to 4,000 characters) with its place in the conversation, so a pin stays when the conversation changes underneath it: after a compaction or when you [continue in another agent](#continue-in-another-agent). Up to 20 messages can be pinned in a session. A [confidential session](#keep-a-session-confidential) keeps nothing, so it has no pins.

What the agent hears:

- **When you pin while it works**, it is told with your next message ("The user pinned a message in this session, so it matters to them: …"), so it knows the message matters.
- **After a compaction**, and when a session starts again, the pins go back to it together with the plan, under "Messages the user pinned in this session:". Long ones are cut there; `plan_get` lists them whole.
- **A [fork](#fork-a-session)** has a copy of the pins, as it has a copy of the plan.
- Agents cannot pin or unpin: a pin is yours. Clearing the plan leaves the pins.

## Find text in a session

Press Ctrl+F (⌘F) in a session. **Find in this session** looks through your messages and the agent's, including the parts not loaded yet (not command output). Type two letters or more; it jumps to the newest match and lights up the words, and says "3 of 12".

- Enter goes to the older match, Shift+Enter to the newer one (or use the arrows), and Esc closes it.
- A folded long message opens on what was found.
- A message picked in the search box (Ctrl+K) opens its session with this bar already filled in.

## More in the message box

- ↑ in an empty box brings back your earlier messages in this session, newest first; ↓ goes forward again.
- What you type is kept as a draft for each session in this browser, so it is still there when you come back.
- Ctrl+S (⌘S) puts the draft aside and empties the box; Ctrl+S in an empty box brings it back.
- A very long paste (32,000 characters or more) is attached as a text file instead of filling the box.
- The placeholder tells you what sending will do: "Message Claude…", or "Message to continue…" when the agent is not running: sending starts it again with the whole conversation.

## The details panel: changes, commands and info

**Details** in the header opens a panel with five tabs. On a wide screen it sits beside the conversation and stays open as you move between sessions. On a narrower screen it slides over the page. On a phone it opens only when you ask.

![The Info tab of the details panel: the agent, status, folder, branch and model, when it started, its activity, tokens, output speed and where it was started](images/sessions-details.webp)

- **Output** lets you open files and pages from the session.
- **Activity** shows recent messages and actions, newest first.
- **Changes**: every file the session changed, the most changed first, with lines added and removed. Click a file for each edit's diff; **Open** opens the file.
- **Commands**: every shell command the agent ran, newest first, with **All**, **Failed** and **Background** filters. Click one for its output.
- **Info**: the facts about the session.
  - The agent, status (as in the header: **Done**, **Stopped**, **Failed** or what it does now), folder, branch, model and effort, and how much of the context is used.
  - When it started and was last active, its activity (prompts, turns, tool calls, commands), tokens (in, cached, out), the API cost (what the same work would cost at API prices) and output speed.
  - Where it was started (Hydor, VS Code, a terminal, Claude's desktop app…).
  - While its agent runs, **Its programs**: what they use now (CPU, memory and how many), with the [limits](/guide/app#limit-each-session) it runs under.
  - Below: its background tasks (open one to see what it did, or **Stop** it), and **Continue in a terminal**: the command that resumes the session in a terminal, and the session id, each with a copy button (Claude Code and Codex).

## Read the meters: context, cache and speed

On narrow message boxes, **Options** may show only its sliders icon. The context meter stays separate.

A small ring with a percentage by the microphone fills as the conversation uses up the model's context window; the rest is at the foot of the Options chip's menu:

- **Context**: the ring, and the **Context** row in Options ("42% in use"). Point at the ring for the exact number of tokens. It turns amber above 85%.
  - Click the ring, or **Compact** in Options, to compact the conversation (not while a turn runs).
  - In a Custom session, point at the ring for the tokens and a breakdown of what they go to, and the breakdown is under the arrow of the **Context** row. Custom condenses by itself, so there is no **Compact** and clicking the ring does nothing (see [Long conversations and long output](/guide/custom#long-conversations-and-long-output)).
- **cache 4m** (Claude Code): the prompt cache keeps the conversation ready for a while (5 minutes or an hour), so the next message is cheaper and quicker.
  - It counts down while you send nothing; a message before then reuses it and starts the count again.
  - **cache cold** means the next message rebuilds it.
- **85 tok/s**: how fast the last reply was written, in tokens a second.

## Stop a turn, stop the agent or resume

The **Stop** button by the message box has a rotating ring while the agent is starting or working. The ring pauses when it needs you, and stays still if your device asks for reduced motion.

How a session moves between the states its header shows:

```mermaid
flowchart TD
  A[You send a message] --> B[Working]
  B <-- an approval or a question, then your answer --> C[Needs you]
  B --> D{How does the turn end?}
  D -- it finishes --> E[Done]
  D -- you press Stop --> F[Stopped]
  D -- it ends with an error --> G[Failed]
  E & F & G --> H[A message or Resume starts it again]
  H --> B
```

Once the turn is over, the Stop button stays, with its ring, for as long as background tasks or subagents the agent started are still running, such as a Hydor subagent, a Claude Code subagent, a command left running or a monitor. The send button is beside it, and the box takes your messages as usual.

Point at Stop to see what it stops: "Stops this turn, 2 subagents and 1 background task", or "Stops 2 subagents". It stops all of that at once: the turn, each subagent that runs, and each background task that runs, and the ones those started in turn.

- A Hydor subagent stopped this way does not report back to its parent. A report already on its way waits in the parent’s paused queue instead of waking it. Press **Resume queue** to let it through.
- Jobs the session started (with the `job` command, or runs of Experiments) and work its agent left running on its own (Hydor finds it by itself) keep it at work until they end: its row in the sidebar reads "Waiting on 2 jobs · step 1200/5000 · 6 min left" (or "Waiting on 3 runs · nDCG@10 0.412 ↑ · 38 min left"), and "Working · 1 in background" when a command of its own runs too. Stop does not stop them, so it does not show for them alone: stop them in **Jobs**.

What you can do:

- **Stop a turn**: press **Stop** in the header, or the round square button by the message box, which also stops what the session started (above). (Esc doesn't stop it: it only closes what is open, such as the find bar or a list.)
  - The agent stops what it is doing; the turn shows "Stopped after…".
  - The session shows it stopped the moment you press **Stop**, even when the agent takes a few seconds to finish (to end a command it was running, say); if the agent is still at work 20 seconds later, the session shows it at work again.
  - The agent stays ready for your next message, and the queue pauses until you resume it.
- **Stop the agent process**: the session's menu (⋯) → **More** → **Stop the agent process**, when no turn is running. The agent's program ends; the session and its history stay, and it shows how its last turn ended (**Done**, **Stopped** or **Failed**).
- **Resume**: the header's **Resume** starts the agent again with the whole conversation, or just send a message ("Message to continue…"): that starts it again too, for Claude Code, Codex and Custom alike.
  - After **Done**, **Resume** is a quieter button, since your next message is all it takes.
  - If the session was written to seconds ago, perhaps from VS Code or a terminal, the app asks first, since two programs writing one session can damage its history.
- An agent left idle stops by itself after three hours (when nothing waits for you and no background task runs); your next message starts it again.

## Give the session a goal

A goal keeps the agent working, round after round, until checks you agree hold. Set one from the session's menu (⋯) → **Set a goal**, or start a session with one from **Options** on the start page. How goals work, from agreeing the checks to steering one while it runs, is in [Goals](/guide/goals).

## Fork a session

A fork is a new session that starts with this conversation and then tries something else; this session stays as it is.

1. Open the session's menu (⋯) → **Fork**, or press **Fork from this reply** under a reply (any reply of Claude Code; the last reply of a finished turn for Codex and Custom) to keep the conversation only up to there.
2. Write what the fork should do ("What should the fork try instead?").
3. Press **Fork** (or Ctrl+Enter).

The fork opens, titled "… · fork", with the same agent, model, effort, permissions and account (when that account is signed out or at its limit, the session you fork moves to another account first). A line at its top says "Forked from …" with **Open** (a Codex fork shows only what came after; the earlier conversation is in the original).

- Forks work for Claude Code, Codex and Custom, and not for a session open in another app.
- A Claude Code reply from before the conversation was compacted can be forked too: the fork starts with the whole conversation up to that reply, as it was before it was compacted.
- The fork also has a copy of this session's [plan](#the-plan), and hears of it with its first message.

## Edit from here

Go back to one of your messages and say something else instead:

1. Press **Edit from here** under your message.
2. Change the text.
3. Tick **Put the files back as they were before this message** if the agent's changes since then should be undone too.
4. Press **Send from here** (Enter), or **Cancel** (Esc).

The conversation continues in a copy up to just before that message, which takes this session's title; this session is archived. Stop the agent first if a turn is running. Edit from here works for Claude Code, Codex and Custom.

Putting the files back:

- It works for Claude Code (from its own checkpoints of messages sent from this app), for Custom (the files its own edits changed; what commands changed stays), and for any session in a worktree (a snapshot is taken each time you send a message).
- Codex sessions can put files back only in a worktree.
- It is refused while the session's [goal](/guide/goals) is checking its files or putting them back ("This session’s goal is checking its files right now: wait for it to finish, or pause the goal first"); the goal itself stops when the session is replaced.

## Continue in another agent

Hand the conversation to another agent and carry on there:

1. Open **Options** → **Model** under the message box, pick another program's tab (or search across all of them) and choose a model — or open the session's menu (⋯) → **Continue in** and pick **Claude Code**, **Codex**, **Custom**, **Antigravity CLI**, **Grok Build** or another added agent.
2. A note above the message box says your next message goes there; the model, effort and permissions choices now apply to the new agent. Press × ("Stay here") or pick one of this session's own models to cancel.
3. Write a message, or just send to continue. When you send a request, it appears immediately in the same conversation. If the switch fails, your draft returns to the message box.

- The agent starts with the mode shown under **Options → Permissions** before you send, including the new program’s displayed default when you have not picked a mode. An explicit pick takes precedence; for example, Codex keeps **Full access** when that is what the option shows.
- The conversation stays in the same session and at the same URL, with the earlier chat visible. The folder, project, worktree, files, saved pages and other artifacts stay with it.
- The new agent gets the previous agent’s native compaction when available, otherwise recent context, and a pointer to the full transcript.
- This works between any of your agents (except confidential and browser-only sessions). A fork still makes a separate session.

## Compact the conversation

Compacting replaces the history so far with a summary, which frees room in the model's context for what comes next. Use the session's menu (⋯) → **More** → **Compact the conversation**, or click the context meter in the message box, and confirm with **Compact**. It works for Claude Code and Codex, between turns. Custom condenses a long conversation by itself. The session's [plan](#the-plan) stays: the agent is given it again in a short note.

## Rename, pin, snooze, settle, archive or delete

Most of these are in the session's menu (⋯), and in its row's menu in the sidebar: point at the row and click **⋯** at its end, or right-click it (on a phone, tap its **⋯**).

- **Rename**: type a new title (up to 200 characters); Enter saves, Esc cancels. Double-clicking the title in the header or the sidebar, or F2 on a selected row, does the same.
- **Rename folder** (in the sidebar, for a session not in a project): a name of yours for the folder it works in, which the sidebar, the session rows and the folder menus show on every device; the folder keeps its own name on disk. Leave it empty for the folder's own.
- **Select** (in the sidebar): picks the row, to archive, snooze, move, settle or delete several sessions at once. See [Select several sessions](/guide/start#select-several-sessions).
- **Move to folder** (in the sidebar): puts the session in one of your folders for sessions, or takes it out again, or makes a new folder for it. You can also drag the session onto a folder's heading. See [Sort sessions into folders](/guide/start#sort-sessions-into-folders).
- **Move to project** (in the sidebar, once you have projects): puts the session in another project, or in none. You can also drag the row onto a project's heading. See [Move a session to another project](/guide/start#move-a-session-to-another-project).
  - Only its project changes, so from its next message it gets that project's guidelines, memory and documents.
  - It keeps working in its folder, leaves its sidebar folder, and its Hydor subagent sessions move with it.
  - A message says where it went, with **Undo**.
- **Pin to the top** / **Unpin**: pinned sessions stay in the **Pinned** group, in the order you drag them into. You can also drag a session from the groups below it (a project's or a folder's, Today, Yesterday…) onto Pinned, or onto "Drop here to pin" when nothing is pinned yet.
- **Snooze**: hides the session in the **Snoozed** group at the bottom until **For an hour**, **For 3 hours**, **This evening** (while it is before 5 pm), **Tomorrow morning**, **Next week** (Monday morning), or **Pick a date and time**. It comes back by itself, with a notice, or sooner if it needs you. **Unsnooze** brings it back now.
- **Notifications**: which notifications this session sends: **All**, **Only when it needs me** (approvals, questions and failures) or **None**, each for an hour, until tomorrow morning (9) or until you change it. Its choice wins over its project's. See [Mute a session or a project](/guide/inbox#mute-a-session-or-a-project).
- **Settle: done for now**: for finished work. The agent stops (it is not offered while a turn runs) and the session counts as read; its history and any worktree stay. For a session in a worktree, the worktree's dialog opens so you can remove it.
- **Archive** / **Unarchive**: takes the session out of the list; nothing is deleted.
  - Its Hydor subagent sessions, at any depth, that are not archived yet are archived with it.
  - Archived sessions are found with the search box (Ctrl+K), marked **Archived**; open one and choose **Unarchive** in its menu.
  - The subagent sessions that were archived with it come back too, while one you archived on its own stays archived.
- **Delete session**: after you confirm, the session's history is removed from disk, so it disappears from the agent's own command line and VS Code too. **Delete** in its row's menu in the sidebar does the same.
  - Its Hydor subagent sessions are deleted with it, archived ones included, and the question says how many ("Its 3 subagent sessions are deleted with it.").
  - This cannot be undone.

Until you delete it, the app keeps every session, even when the agent's own program deletes its conversation (Claude Code does after 30 days unless told otherwise): it comes back, listed and openable. Sessions nobody used for a year are deleted by themselves, unless you pin them or change that in Settings → General (see [Delete inactive sessions](/guide/app#delete-inactive-sessions)).

Pin, unpin, archive, unarchive and snooze show a notice with **Undo**, and Ctrl+Z undoes them within 8 seconds. To do any of these to several sessions at once, pick them in the sidebar (see [Select several sessions](/guide/start#select-several-sessions)).

## Share a read-only link

The session's menu (⋯) → **Share a read-only link** makes a link anyone can open without your password (not for a [confidential session](#keep-a-session-confidential)). They see the conversation as it happens (messages, the steps by name, file changes and pages the agent showed), not command output or the agent's thinking, and cannot type or change anything.

1. Choose how long it works (**A day**, **A week**, **A month**, **Until turned off**).
2. Press **Make a link**; the link shows once.

The same dialog lists the links that work now, how often each was opened, and turns one off. See [Phones, other machines and sharing](/guide/devices).

## Export a conversation

The session's menu (⋯) → **Export** takes the conversation out of the chat:

- **Export as Markdown** downloads it as a Markdown file named after the session's title, to keep, send or open in any notes app.
- **Copy as Markdown** puts the same text on the clipboard, to paste into notes, an email or another app.
- **Keep as a document** makes a document of it, kept in the session's project (it shows in the project's **Files**; with no project it stays with this conversation), to read, edit, comment on, print and export as Word or PDF there. A message says when it is ready; **Open** takes you to it.

What goes in:

- The title and the date, then each of your messages and each of the agent's replies, in order, with their times.
- The steps of a turn are left out, with one line such as "Worked for 2 min · 5 steps" in their place. Files the agent handed over are listed by name.
- Answer cards become text you can read, with tables as tables (a comparison, a data table, a chart's numbers).
- Diagrams stay as their Mermaid code and maths as LaTeX, as the agent wrote them.
- In the document, the pictures you attached to your messages and the pictures the agent handed over are in it too.

A [confidential session](#keep-a-session-confidential) exports as well, and its document stays on this computer like the rest of its work: pictures from the web are left as links rather than fetched. From a terminal, `hydor sessions export` does the same ([Hydor in a terminal](/guide/terminal)).

## Work in a worktree

A worktree is a separate copy of a repository's files on a new branch, so an agent can change things without touching your own copy, and several agents can work on one repository at once.

- **Start one**: on the start page, open **Folder** and turn on **New worktree from …** (the folder must be in a git repository). The app makes a branch named `agent/` plus a few words of your task, from the branch checked out, and a folder for it in the app's data folder. The switch is kept for next time.
- **Snapshots**: in a worktree, the app keeps a snapshot of the files each time you send a message, so [Edit from here](#edit-from-here) can put them back.
- **See it**: the session's menu (⋯) → **Folder and code** → **Worktree: agent/…** shows the branch and the one it came from, its folder, how many commits it is ahead or behind, and uncommitted changes, with **Review its changes** and **Open in Git**.
- **Remove it** when the work is done: in the same dialog, **Remove worktree**. The folder goes; the session keeps its history.
  - The branch stays, so nothing committed is lost, unless you tick **Delete branch … too** (a branch with nothing new on it goes anyway).
  - With uncommitted changes, tick **Discard the … uncommitted changes** first.
  - The agent stops if it was running, and forks or edits that share the worktree lose it too.

## Open a pull request

From a session's branch, the session's menu (⋯) → **Folder and code** → **Open a pull request** opens a pull request on GitHub or Gitea. You need an account in [Settings → Source control](/settings?s=scm).

- **Write it for me** drafts the title and description from the commits and the diff.
- A box can commit uncommitted changes first.
- **Draft** marks it as a draft.
- The branch is pushed when you press **Open pull request**.
- **Link a pull request that already exists…** links one opened elsewhere.

Links to pull requests and issues of your accounts' servers also show as chips in [replies and messages](#turns-steps-and-replies).

Once linked, its state and checks show as a badge in the sidebar and the header, and update every few minutes, with a notice when it is merged or its checks finish. The same menu item, now **Pull request #12**, has **Open on GitHub** (or Gitea), **Review the changes**, **Check now** and **Unlink**. **Review the changes** in the submenu goes through what the branch changes, file by file. See [Files, Git, Terminal and Preview](/guide/files-git).

## When a usage limit stops a session

When a Claude Code or Codex plan runs out of usage, a banner above the message box says whose limit it hit, which limit, and when it resets. What the session does next depends on your other accounts and on your settings:

```mermaid
flowchart TD
  A[A plan runs out of usage] --> B{Does another account of that agent have usage left?}
  B -- Yes --> C{Is Switch accounts at a limit on?}
  C -- Yes --> D[The session moves to that account and carries on]
  C -- No --> E[The banner names that account and offers Turn on]
  B -- No --> F{Is Resume after usage limits on, or did you press Resume at reset?}
  F -- Yes --> G[The session continues by itself a minute after the reset]
  F -- No --> H[The banner says when the limit resets]
```

The banner says whose limit it hit in one of these ways:

- "You've hit the Claude Code usage limit" with one signed-in account of that agent.
- "All your Claude Code accounts have hit their usage limit" when you have several and none has usage left.
- The account by its name or email ("Work has hit its usage limit") when another still has some.

Accounts that are signed out don't count. When none has usage left and **Switch accounts at a limit** is on, it names the account that resets first, where the session carries on then ("Work resets first, in 3 h 36 min").

When another of that agent's accounts still has usage left, you see no banner while **Switch accounts at a limit** is on: the session moves to that account and carries on (new sessions start on one with usage left too).

- If that account is kept for the sessions that moved there just before, the session waits instead, and its notice says so ("Work 3 still has usage left, kept for the 4 sessions that moved there.").
- With it off, the banner names that account and offers **Turn on**.

- **Resume at reset** continues the session by itself a minute after the limit resets, with the message "Continue where you left off." The banner then says when, with **Cancel**.
- **Use a reset**: when your account holds limit resets, the banner says how many, and this uses one now.
- [Resume after usage limits](/settings?s=general&find=Resume%20after%20usage%20limits) in Settings → App → General does this for every session a limit stops.
  - With it on, you see no warning in the session. A line above the message box says whose limit it hit (as the banner does), which limit and when it continues ("All your Claude Code accounts have hit their usage limit", then "Current session (5 h) · Continues by itself in 3 h 15 min.").
  - The line has **Use a reset** when you have one, and **Cancel**.
  - A session you stopped yourself with **Stop** does not continue by itself.

The time follows the limit: if the reset moves, or usage comes back early, the session continues then. See [Usage, limits and costs](/guide/usage).

## Sessions running in VS Code or a terminal

Interactive Claude Code and Codex sessions on this computer are listed, including the ones you run in VS Code, a terminal or Claude's desktop app. While they run there, the list shows "Working in VS Code", "Needs you in terminal" or "Open in VS Code" (a grey dot), and you can read along as they work. If one waits for you there, the app tells you only if it is still waiting a minute later.

- **Take over a Claude Code session**: press **Continue here** in its header, or just send a message ("Open in VS Code — sending moves it here").
  - The app asks first: it ends the session in that app, stopping what it is doing, and resumes it here with its whole history.
  - That app shows it as ended; you can reopen it there later.
- **Codex sessions** open elsewhere are read-only here, because one Codex process there serves all its threads. Continue it there, or close it there and then resume it here.
- Forking is not offered while a session is open in another app.

## Subagents

An agent can hand parts of a job to subagents and get their results back. There are two kinds, and the app says which.

![Three Hydor subagents: one working, one waiting on a dependency and one finished](images/sessions-subagents.webp)

### The two kinds

- A **Hydor subagent** is a session of its own that Hydor starts, on the same program as its parent (another only when you ask for it by name).
  - It opens from the parent conversation or tray; you can talk to it there.
  - It has its own cost and its own share of the parent's spending cap, and its reply comes back to the parent as a message.
- A **Claude Code subagent** (with Codex, a "Codex subagent": the name of the session's own program) is one that program runs inside the session for a short part of its job.
  - Hydor switches these off in the sessions it runs, so you see them only in sessions that run in VS Code or a terminal, and in earlier ones.
  - It opens from the parent conversation or tray, with its full conversation on its own page, without a separate sidebar row.
  - But you cannot talk to it (its lead can), what it spends counts as the lead's own, and it has no share of a spending cap.

### In the sidebar and in the conversation

Only separately tracked tasks you ask the parent to create appear nested under it in the sidebar (`sidebar_role: task`). Internal work, including adversarial reviews and program subagents, stays in the parent conversation and tray. New children default to internal; older unclassified children retain their grouping.

- Click the task group to see its child tasks.
- Child tasks stay grouped when finished; the group stays open while you view one.
- A swarm's members show as "swarm members", a campaign's as "campaign members".

In the parent's conversation, the subagents one turn started show together as one card under that turn: the Hydor subagents in one card, the program's own (Claude Code's or Codex's) in another.

- Its top line says how many there are and of what kind, with what they all share ("6 Claude Code subagents · Sonnet 5.5", "3 Hydor subagents · Claude Code · Sonnet 5.5", "4 researchers" in a deep research), and how they stand ("5 working · 1 done", also "1 needs you", "1 stopped", "1 failed").
- Click that line to fold or unfold the card: it is open while any of them works or needs you, and folds to that one line once all have finished.

Under it, each subagent has a line:

- **A dot** in its state's colour: blue while it works, gently pulsing; amber when it needs you; green when done; grey when stopped; red when failed.
- **Its title**, and on a wide screen what it has that the others don't (its kind or model, the agent of yours it works as, its tier).
- **How it stands**: how long it has worked so far, "Needs you", when it finished ("3 min ago"), "Stopped" or "Failed".
- A Hydor subagent's line also shows what it cost, and pointing at one that stepped up shows "Stepped up from" its first tier and why.
- Click a line to open the subagent.

While others still work, the finished ones fold into one line, such as "4 finished: " and their titles: click it to see them. Failed ones stay as lines of their own. With more than six at work, five show, with **Show 3 more**.

A turn that started only one subagent shows it as a one-line card: its icon with a status dot, its title, what it is ("Claude Code subagent · Explore · Sonnet 5.5", or "Hydor subagent · Claude Code · Sonnet 5.5", with the agent it works as and its tier when it has them), and how it stands.

### Replay the team’s work

Open the lead session’s **⋯ → Execution replay** to see the work of its Hydor subagents, including swarm and campaign members, and any of its agent program’s own subagents with saved history.

![Execution replay with four agent lanes and a file edited during overlapping turns](images/sessions-replay.webp)

Each agent has a lane. The bars show recorded turns and arrows connect delegations and messages. Use **Play**, **Pause**, the slider or the event list to move through the replay. Select a file read or edit to see the path. A shared-file marker means two agents touched the same path during overlapping turns and at least one edited it.

Select **Jump to source** to open the conversation step or team board post when it’s available. Token counts and cost appear where the history includes them. The replay shows recent, dated activity from the sessions you can read.

### Stop a subagent

To stop one, point at its line (or reach it with Tab) and **Stop** shows in place of its time; on a touch screen a small stop button is always there.

- A Claude Code subagent asks first ("Stop this subagent?").
- A Hydor subagent stops at once.
- A Codex subagent cannot be stopped one by one from here.
- The card's **⋯** menu has **Stop 5 subagents** (with how many can be stopped), which stops them all without asking.

The call that started a subagent stays a step in the turn's folded work.

### When a subagent reports back

When a subagent that worked in the background comes back, the parent's conversation shows one line: "Reply from" and its title, or "… was stopped", or "… stopped with an error", with the start of what it wrote.

- Click it to read the reply, and **Open its session** to go to it.
- A Codex subagent's reply is fetched from its own conversation when you open the line.
- A reply that came while the parent was still working shows in place, between the steps before and after it.

### Inside a subagent's session

Inside a Hydor subagent, a bar above the message box says "Subagent of" and the parent's title ("its replies go back there"), with **Open parent**.

A Claude Code or Codex subagent opens as a session too, read-only:

- It shows the task it was given, its steps and its reply, live while it works, with no message box and no **Resume** or session menu.
- In place of the message box a bar says "Claude Code subagent of" and the parent's title ("its replies go back there"), with **Open parent**.
- While a Claude Code subagent works, **Stop** in its header stops it, asking first.
- Sending it a message, resuming, forking, handing it off or deleting it is refused: its program runs it inside its parent's session, so talk to the parent.

### A parent whose subagents still run

A parent whose own turn is over while its subagents still run is not finished: its dot keeps breathing blue, the ring on the message box's Stop button keeps turning, its status reads "Working · 2 subagents running", it shows no "Done" marker and stays in Active, and you can still send it a message. This holds for a Claude Code session and for a Codex session.

A Hydor subagent counts as running too while subagents or background tasks it started (a command, a monitor), or jobs it started or work it left running on its own, still run after its own turn ended, so its parent shows as working, not done. A spending cap on the parent covers its Hydor subagents, and what a Claude Code or Codex subagent spends is already the parent's own. See [Deep research, second opinions and several agents](/guide/research).

A Hydor subagent is a session of its own, but it goes with its lead when you archive, delete or move the lead:

- Archiving the lead archives its subagent sessions too, at any depth, and unarchiving it brings back the ones archived with it.
- Deleting it deletes them, archived ones included, after a question that says how many.
- Moving it to another project moves them to that project too.

See [Rename, pin, snooze, settle, archive or delete](#rename-pin-snooze-settle-archive-or-delete).

### The work tray

Above the message box, **Background work** shows how many items are running, waiting or failed. The waiting count includes queued jobs and subagents waiting for another session, a job or a reply.

- Tap the heading to see rows grouped by status, starting with work that needs you and work that failed. Tap a group to open or fold it. A Hydor session shows **Idle** if there’s no recorded result and nothing is waiting. **Done** means its turn finished and no dependencies remain.
- Tap a subagent to open its session, or tap a task or job to see its output.
- Open a linked reason to see the session that needs your answer, the job that is still running, or the session whose reply is needed. A missing dependency has no available record. A stale dependency has no usable result and no known way to progress, for example when a peer's turn ended without a reply. A dependency cycle means that the wait leads back to a session already waiting in the chain.
- Use **Stop** on a row, where available, to stop that subagent or task. Stopping a task asks for confirmation. To stop a job, use its own menu.
- Choose **⋯ → Stop all** beside **Background work** and confirm to stop the current turn, subagents and any tasks Hydor can stop. Queued messages pause. Jobs keep running.
- While work is active, idle, finished and stopped items start folded. Otherwise, you see their rows as soon as you open the tray.
- A session open in VS Code or a terminal lists its tasks in the tray but cannot stop them.
- Swarm and campaign members are shown on their board, not here.

Agents can use `session_dependencies` to see their team's state and to report that they are waiting on a Hydor family session, their own job, or a reply to a peer message they sent. A new turn clears the reported wait. Hydor keeps following the child, job, approval and message records.

### How many run at once

How many Hydor subagents one session runs at once is set in [Settings → Capabilities → Subagents](/settings?s=children): those settings are for Hydor subagents, because Claude Code's and Codex's own subagents run inside their session. With [Lead with subagents](/settings?s=models&find=Lead%20with%20subagents) on in Settings → Models → Tiers, a session's main agent plans, hands clear parts to subagents on cheaper tiers and checks their work.

## Sessions that write to each other

An agent can write to another of your sessions, whatever agent runs there (Claude Code, Codex, Custom or another agent): to tell it about a change under its work, or to ask it something. Just ask: "Tell the session that runs the training jobs that its scripts are in a new folder now."

- **You allow each message** on a card that shows where it goes and what it says. In a session with **Full access**, the agent doesn't ask.
- **A session at work** gets the message when its current turn ends.
- **The message shows there as from the sending session**, not from you: a "From …" line that opens to the message, with **Open it** to go to that session. Its agent knows the message is not from you, and your own instructions come first.
- **The other agent may answer**, and its answer arrives in the first session as a message.
- **You see how it goes**: the message shows in the sending conversation as **Message to …**, and a small mark under it follows it live (below).
- **Not to subagents**: an agent writes to its own Hydor subagents directly. Another session's subagents, archived sessions and sessions open in VS Code or a terminal don't take messages, and a project whose **Searchable from other projects** is off takes none from other projects' sessions. An Antigravity CLI session shows the message for you to send.
- **At most six in a row**: between any two sessions, six messages may go back and forth, either way, until you write in one of them; your own message in either session starts the count again. Past that, the agent is told to say what is left to you instead. A backstop of 60 messages an hour from one session stands behind it. Messages an agent sends its own Hydor subagents don't count.

### How a message to another session is going

The step shows a mark under it that updates by itself:

- **✓ Queued**: it waits for the other session's current turn to end.
- **✓✓ Delivered**: it went into the other agent's turn.
- **Working on it: …**: that turn is under way, with what the session is doing now (the same words **sessions_at_work** and the sidebar use).
- **Answered**: the other session wrote back with `message_session`, during that turn or right after it. Click it to go to the answer in the conversation.
- **Done, no reply**: the turn ended and the other session wrote nothing back.
- **Stopped:** (in red): the turn ended on an error, with the error's first line (links, keys, addresses and paths left out).
- **Usage limit, back ~21:00** (in amber): a usage limit stopped it, and with **Resume after usage limits** on it continues then. Without a time, Hydor won't continue it by itself.

Click the session's name to open it.

The sending agent isn't told about every step: only when the message **stopped on an error** or **hit a usage limit**, it gets a short note from the app, shown in its conversation as a quiet row, and may answer then. Nothing is sent for **Done, no reply**. An agent can look the state up itself: `message_session` returns the message's id, and with `status` (an id, or a session's key or link) it says how the messages it sent are doing.

## Address other sessions with &

Write **&** in the message box to send the same message to other sessions of yours as well: "Is this change to the schema safe for &Data-cleanup?" The agent here gets your message as usual; the sessions you name get a copy.

1. Type **&**. A list of your other sessions opens, and of your [agents that keep one conversation](/guide/agents#an-agent-with-a-conversation-of-its-own); type part of a title to narrow it down. Sessions in the same checkout as this one come first, then those at work, then the rest by how lately they were active.
2. Pick one with ↑ ↓ and Enter or Tab (or a click). Its short title is written into the message as **&Short-title**, and the box shows it under **Also goes to**, where its × takes it out again. Name up to 5 sessions in a message.
3. Send. Each named session gets your message **as your own**: it shows there as **From you, in "…"** with **Go back there** to return here, and its agent treats it as your request, not as a colleague's note. An agent that keeps one conversation gets it in its **Inbox**.

What happens next:

- **Each copy has its mark**: under your message, one row for each session named follows its copy live, with the same states as [a message to another session](#how-a-message-to-another-session-is-going): **Queued**, **Delivered**, **Working on it: …**, **Answered**, **Done, no reply**, **Stopped:** with the error, or **Usage limit, back ~21:00**. Click the session's name to open it.
- **The answers come back**: when the named session's turn that took your copy ends, its last reply arrives here as a message **From that session**, as messages between sessions do, and this session's agent hears it like any other. **Answered** under your message goes to it. Nothing comes back from a turn that stopped on an error or was stopped by you.
- **The agent here knows who else got it**: your message carries a line, which the page leaves out, naming the sessions that got a copy.
- **No chain limit**: you wrote the message, so it counts in no limit of [six messages in a row](#sessions-that-write-to-each-other), and a copy and its answer don't count either.
- **Who you can name**: the same sessions an agent can write to. Archived sessions, subagents, sessions open in VS Code or a terminal, projects whose **Searchable from other projects** is off, and [confidential sessions](#keep-a-session-confidential) are not in the list. A session that has stopped or is at work takes the copy when its turn ends.
- **& in code is plain text**: inside `` `backticks` `` or a code block, & names no one, and it does nothing in the middle of a word ("R&D").

An agent's own message to another session is different: it goes **from that agent** and counts in the limit. See [Sessions that write to each other](#sessions-that-write-to-each-other).

## Sessions that know about each other

When a session starts, and with each later message, Hydor tells its agent about your **other** sessions that bear on its work, so two of them don't edit the same files or do the same job twice. It never lists every session: it looks at the recent ones (at work now, with jobs running, or active in the last 3 hours) and ranks them by:

- **Where they work**: the same checkout first, then the same repository in another worktree, then the same project.
- **What may clash**: files they changed and haven't committed, above all files this session changed too.
- **Whether they're at work now**, or have jobs or runs going.
- **How alike their task is**, by meaning (with the search box's session vectors, when **Search by meaning** is on in [Settings → Memory](/settings?s=memory)) and by words.

Only the few that rank highest are told, five at most. Each comes with what it is doing now, its plan step, its jobs and its uncommitted files, and the agent is advised to coordinate with `message_session` and to leave the other session's changes alone. A later message only mentions what's new. A session in another project counts only when its task is very alike to this one's (repeated work).

At session start in a Git project, the agent also gets a short list of checked-out branches, keys and tasks for your other eligible sessions in the same repository, including sessions in other worktrees. This list is separate from the ranked list above. Sessions at work now or active in the last 3 hours by default can appear even if their tasks are unrelated. The agent can coordinate with `message_session` and look up branches on demand with `sessions_at_work` and `branches: true`.

- **Ask for it any time**: agents also have a `sessions_at_work` tool that gives the same ranking on demand. It takes a few words to look for, every project instead of just this one, how many hours back to look (1 to 48, 3 by default), how many sessions to show (10 by default, 25 at most), or one session in detail: its plan, its requests and the files it changed in the last day.
- **A warning before a clash**: when an agent changes a file that another session at work changed and hasn't committed, it is warned. Claude Code hears it just before the edit, Custom with the answer to the edit, and Codex and other agents with their next step that calls Hydor, or with the next message. Each file and other session is warned about once, and the edit is never blocked.
- **Who is left out**: a [confidential session](#keep-a-session-confidential) is never told of, and neither are another person's sessions. A session's own Hydor subagents and its lead are left out (its subagents are covered by the **Background work** tray and `child_sessions`), but other subagents of the same lead are included, since they share a checkout.
- **Always on**: there is no setting for it.

## Everything in the session's menu

The ⋯ button at the top right of a session opens its menu. Some items show only when they apply; a [confidential session](#keep-a-session-confidential)'s has no **Share a read-only link**, **Open a pull request**, **Open a browser**, **Connected accounts**, **Make this an automation** or **Save as an app**, and its memory stays off.

![The session's menu: Rename, Pin, Snooze, Notifications, Settle, Fork, Set a goal, Second opinion, Add a plan, Share a read-only link, Export, Folder and code, Session settings, More, Zoom, Archive and Delete](images/sessions-menu.webp)

**Keeping the session in order**

- **Rename**: edit the title in place.
- **Zoom**: **−**, the level and **+**, for [the conversation](#zoom-in-and-full-screen) on this device; click the level to go back to 100%.
- **Pin to the top** / **Unpin**.
- **Snooze** (a submenu of times), or **Unsnooze (back at …)** while it is snoozed.
- **Notifications** (a submenu): **All**, **Only when it needs me** or **None**, then for how long (see [Mute a session or a project](/guide/inbox#mute-a-session-or-a-project)).
- **Settle: done for now**: stops the agent and marks the session read (not while a turn runs).
- **Archive** / **Unarchive**: with its Hydor subagent sessions.
- **Delete session**: removes its history from disk, and its Hydor subagent sessions' too, after you confirm.

**Working with the conversation**

- **Fork**: a new session from this conversation (Claude Code, Codex, Custom).
- **Continue in** (or **Continue in Codex**, **Continue in Claude Code**, …): carry the conversation to another agent (Claude Code, Codex, Custom, Antigravity CLI, Grok Build, or another added agent).
- **Set a goal**: the agent and you agree checks, and it works round after round until they hold; every agent; while no goal is set. See [Goals](/guide/goals).
- **Add a plan**, or **Show the plan** / **Fold the plan** once the session has one: the [plan](#the-plan) above the conversation.
- **Second opinion**: another company's model checks a turn's work against what you asked, and its findings show under that turn. See [Deep research, second opinions and several agents](/guide/research).
- **Share a read-only link**.
- **Export** (a submenu): **Export as Markdown**, **Copy as Markdown** and **Keep as a document**. See [Export a conversation](#export-a-conversation).

**Folder and code** (a submenu, for sessions with a folder):

- **Review the changes**: what the branch changes, file by file.
- **Open a pull request**, or **Pull request #12** once there is one.
- **Worktree: agent/…**: the worktree's dialog (sessions in a worktree).
- **Browse the folder**: opens Files at the session's folder.
- **Show in Finder**, **Show in File Explorer** or **Show in folder**: in the desktop app, the session's folder selected in the system's file manager (see [Work with files and folders](/guide/files-git#work-with-files-and-folders)).
- **Open a terminal here**: A new terminal starts in the session’s worktree when it has one, otherwise in its working folder. It opens in the bottom panel on a computer or on the Terminal page on a phone.

**Session settings** (a submenu):

- **Memory**, with **On** or **Off** beside it: turns memory on or off for this session ("Off for all" when memory is off in Settings). See [Memory](/guide/memory).
- **Spending cap**, with the cap beside it: set, change or raise it, and choose where it asks you on the way (**Ask me at**). See [Usage, limits and costs](/guide/usage).
- **Rules**: every rule that reaches the session, its own rules to add, and **Test a rule**. See [Rules: what agents may do](#rules-what-agents-may-do).
- **Connected accounts**: turn each connected account on or off for this session only. See [Connected apps, keys and tools](/guide/connections).
- **Swarm**, with **Off**, **On** or **Campaign** beside it: opens a dialog to turn a swarm or a campaign on or off from your next message. See [Deep research, second opinions and several agents](/guide/research#set-a-swarm-on-a-hard-problem).
- **Deep research**, with **Off** or the number of searches beside it: opens a dialog to turn a deep research on, off or change it from your next message. See [Deep research, second opinions and several agents](/guide/research#turn-it-on). (Swarm and Deep research are not shown for a confidential session, nor for a session another session started.)
- **Agent**, with its name beside it: opens the agent's page (sessions with an agent). The message box switches it.

**More** (a submenu):

- **Open a browser** / **Show the browser**: the agents' browser for this session, which you can watch and take over. See [Search and the browser](/guide/web).
- **Make this an automation**: the helper model reads the session and drafts a scheduled task from it; change anything, try it with a test run, then save. See [Scheduled tasks](/guide/tasks).
- **Save as an app**: starts a new app from this session. See [Apps](/guide/apps).
- **Compact the conversation** (Claude Code and Codex).
- **Copy the CLI resume command**: the command to continue this session in a terminal.
- **Stop the agent process** (while the agent runs and no turn is under way).

## Use the session QA workspace

Open this session’s **Terminal** or **Browser** to work beside its conversation. Use **Workspace width** in wide windows or **Workspace height** in compact windows to resize the pane; the tool and both sizes are remembered for this session on this device. A terminal starts in the worktree when there is one, otherwise in the working folder, and reattaches after reload. Browser tabs stay with their session.

![QA](images/session-workspace-compact.webp)

## Ask an agent

- “How do I attach a screenshot to a new session?”
- “How can I see the image Antigravity CLI read?”
- "What’s left in this plan, and which steps need my input?"
- "How do I open the conversation behind a request in my inbox?"
- "Start a Claude Code session in ~/code/blog in a new worktree that adds an RSS feed, with a $5 spending cap."
- "Ask me when this session has spent $2, and again at $4."
- "Which sessions finished since this morning? Settle the ones that are done and archive the ones from last week."
- "Why does this session say Failed, and what should I send to try again?"
- "Zoom the conversation to 125% on this device."
- "The text in my sessions is small on my laptop: make the conversation bigger."
- "What did the last turn of this session cost, and how much of it was the cache?"
- "Snooze the session about the tax forms until Monday at 9."
- "Mute this session for an hour, but tell me if it needs an approval."
- "Name my new sessions with the date in front."
- "Move this session to my Thesis project, and archive the sessions it started once they are done."
- "Put the sales chart and the key figures you just showed me on my Shop board."
- "Fork the release-notes session and try a shorter version."
- "What is each of my running sessions doing right now, and which of them looks stuck?"
- "Make a plan for this refactor, and mark each step as you finish it."
- "What is left in the plan of this session, and which step needs me?"
- "Show the earlier versions of this session's plan and go back to the one before my last change."
- "Which messages have I pinned in this session, and what do they say?"
- "Pin my first message of this session." (Agents cannot pin: they tell you to press **Pin** under it.)
- "Switch the session 'Data cleanup' to Accept edits and send it: carry on with the next file."
- "Continue this conversation in Codex and keep it in the same session."
- "Which permissions will Codex use if I continue this conversation there?"
- "Send this correction into my running Custom session; if it predates the update, queue it until the turn ends."
- "Send 'check the deploy' to this session tomorrow at 9."
- "Every weekday at 9, ask this session for the build status, until the end of the month."
- "Which messages are waiting to be sent later in this session? Cancel the Monday one."
- "What does the rotating ring on Stop mean?"
- "After I use Stop all, how do I send one queued message and leave the rest paused?"
- "Which subagent needs me, and which ones are waiting for another session or job?"
- "Which of these subagents did Hydor start, and which did Claude Code?"
- "Open the subagent that wrote the tests."
- "Replay this team’s work and show me where two agents touched the same file."
- "Tell the session about the retriever that the eval scripts moved, and let me know if it stops or hits its limit."
- "Did the session I wrote to earlier answer my message?"
- "Link the pull request you opened in your reply, so I can see whether it is merged and its checks pass."
- "Which sessions can I address with & from this one, and which of them are at work?"
- "I sent my question to the data session with &: what did it answer?"
- "Is any other session working in this repo right now, and are any of them changing files I'm about to edit?"
- "Which of my sessions in the last day touched the files in `server/`? Show me the one that looks most like this task."
- "Which branches are my active or recent sessions using in this repository, including worktrees? Show me each session's key and task."
- "Explain how a heat pump works, with a diagram of the cycle and a picture of one."
- "Compare the three e-readers in a table and pick one for me."
- "Keep our conversation about e-bikes as a document in my Thesis project."
- "Show the best ramen places near Shibuya station on a map."
- "Quiz me on the French Revolution: five questions."
- "Give me practice problems on solving quadratic equations, with hints."
- "Mark up my essay with what to fix, and give me the corrected version."
- "Fact-check these five claims from the article."
- "Let me try this Python snippet and change it."
- "Which of my models can run a confidential session, and which one would it use?"
- "Start a confidential session in ~/reviews/4711 that reviews the paper there for ICLR."
- "Why can't my confidential session search the web, and what still works in it?"
- "Show why attention weights sum to 1, with the equations and a numerical example."
- "Chart the Sales tab of my Shop numbers spreadsheet by month, one line per region, and keep it current."
- "Why did my new session ask whether to build the project's memory first, and what happens if I choose Start now?"
- "Why is my session still Working after the agent replied?"
- "Can I read along in Hydor while a Codex session runs in VS Code?"
- "Tell my Codex session that its training scripts are in a new folder now, and ask whether its jobs still run."
- "Make a rule for every session: never push to main in algoprog/hydor."
- "Which of my rules would stop `git push --force origin main` in this session?"
- "Why does my rule about sending email say Not enforced here for Grok Build?"

- "Explain which folder the session menu’s terminal opens when this session uses a worktree."

- "Why is a finished answer still marked as running?"

- "Why does Codex keep working after an older idle event?"

- "How do I resize the session terminal or browser on a narrow screen?"

- "Why does Options become an icon in a narrow session pane?"

A session remains working while its program has unfinished command items, even between replies. Those commands count as background work, including when the session is a child of another session. Completed commands stop counting; an exited or failed program is not kept working by stale command counts.

- Why is my session still working after the agent replied?

- "Why could this session not create a private connection?"

- "Why did this confidential session’s command report no network access?"

- “How can I draw on this screenshot and send you the changes?”
