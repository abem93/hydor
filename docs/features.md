# Features

### Initial blocking styles before site scripts

The owned Tauri browser confirms its initial USER stylesheet in the captured isolated document before site scripts resume, including embedded normal/private pages. The final asynchronous API acknowledgement still finishes after resume. Pending or failed confirmation cannot resume a possibly affected page; a retired-document read cannot confirm it. Protocol controls and actual Chromium frame/CSP checks pass on Mac. Exact-source Linux and packaged acceptance remain pending, and the separate navigation-retirement and intermittent badge failures remain open. No installed app or real data changed.

### Owned-browser shutdown persistence correction

The corrected shield now passes actual native normal/private blocking, allowance/reenabling, statistics reset and WebKit reload. Its remaining post-quit disk assertion exposed a separate backend lifecycle bug: the browser capability stopped watches but never closed its browser registry, and the final process-exit guard killed Chromium without running its synchronous cleanup. The generated latest tab snapshot was also absent.

Normal capability stop now closes owned browsers so their existing profile/state writers finish; the final exit guard runs synchronous cleanup and statistics flush before retaining forced process termination. The global shutdown time bound, permissions, request guards and credential storage are unchanged. Genuine IPC/Chromium regressions verify both paths before fixture cleanup, with a generated persistent cookie retained across graceful browser-process restart. Exact-package post-quit counters and normal-tab persistence still require a rebuilt candidate and complete acceptance. No real data, connections, Keychain, installed app or reviews were changed. See [shutdown evidence](audits/owned-browser-shutdown.json).


### Development-preview blocker allowance correction

The actual native-window filtering case confirmed normal/private blocking, then exposed a shared shield defect: the UI saved a preview host with its port, while both the retained Electron blocker and owned backend accept hostname allowances. The shield now uses a dedicated hostname helper for its allowance value and lookup; address display, credential origins, task guards and blocker rules keep their existing helpers. Generated URL cases verify preview ports, subdomain/private-tenant preservation, www/trailing-dot/IDN normalization and the actual retained desktop acceptance contract.

The failed `352542f59` native case and generated saved preference are retained as before-state evidence. This source correction needs a fresh package and complete native acceptance; the last accepted nine-case package remains `c751c6f40`. Real data, Keychain, reviews and the installed app remain untouched. See [preview allowance evidence](audits/adblock-preview-allowance.json).


### Ordinary owned-browser filtering startup connected

Opening the owned Tauri personal browser now starts its existing filtering lifecycle with the saved preferences and private backend cache. The scope remains the owned personal host: headless/shared/Electron/task contexts gain no new startup permission, and no HTTP route or native capability is added. A genuine private-IPC regression now uses ordinary `ensureBrowser` startup, with no private filter-start call; fixed-catalog synthetic responses verify actual normal/private request blocking, private counters, durable reset and idle updates. The previously missing startup fails before the change and passes afterward. A further regression confirms that opening normal/private tabs during an idle list update previously left their frame network hooks unattached. Those hooks and counters are now installed before waiting; both already-open tab sets filter their later requests once the update completes.

A new native fixture is prepared to verify actual shield allowance/reenabling, statistics reset and reload against generated local pages and a fresh synthetic catalog cache. Source-matched package acceptance for this startup change is pending; the last accepted nine-case package remains `c751c6f40`. Remaining performance/Linux/physical/provider and human recovery/backup/fresh-idle handoff gates stay open. Real data, Keychain, reviews and the installed app are untouched. See [source evidence](audits/owned-filter-default-startup.json).


### Current standalone package: nine isolated checks passed

Standalone package `c751c6f40` passes exact source/server/web/license/signature verification and nine generated-data scenarios: package integrity, headless HTTP, core workspace, engineering, tablet workspace, Personal Browser, file choices, Files and incoming links. The native workspace verifies Scheduled editing/history, calendar-last placement, saved Active filtering, parent/internal visibility, pinned ordering, directory-correct terminals and session browser controls. The 834-pixel tablet check retains terminal output and reattachment, resized-panel persistence and a usable browser. Git discovery, diffs, worktree isolation, stash/restore and selected commits pass without an external remote. Actual filtering statistics/reset UI and private-scope controls also pass. The archived self-contained app and evidence are recorded in [package evidence](audits/native-storage-package.json).

These are hidden native WebKit checks with generated data, not physical-device or protected live-vault acceptance. The package is ad-hoc signed, not notarized. Ordinary filtering activation, remaining browser/performance/Linux/device/provider gates and human recovery/backup/fresh-idle handoff remain open. The installed app, real data, saved connections, Keychain and reviews were untouched; no installation or handoff occurred.


### Native filtering controls and first-launch storage checkpoint

Actual hidden native WebKit checks now cover the existing filtering shield/statistics/reset UI and real private IPC: generated persisted counts appear, reset requires the shared confirmation and is read back from disk, Settings query routes work, and captured/direct calls are denied from forwarded/shared contexts. The earlier package workspace probe stopped at an outdated bridge allowlist; it now includes the new four-action frozen filtering interface and checks its narrow scope. These preflight UI checks used packaged product source `13aaa9f70` with updated fixture code, not a claim that the current package is accepted.

A reproduced cold-start bug is also fixed: statistics reset or an initial filter-list write could create `browser` parents with nonprivate defaults, preventing the first owned browser launch. Both writers now create new directories as private (`0700`) without changing existing directories or weakening the profile validator. Genuine private-IPC checks reset before the first real Chromium launch and verify the lifecycle succeeds; cache/statistics checks cover private new parents and unchanged existing modes. A new source-matched package and complete packaged acceptance remain required. Ordinary filtering activation, remaining browser/performance/device/provider checks and human recovery/backup/idle handoff remain open. No installed app or real data changed. See [native preflight and storage evidence](audits/native-filter-storage-preflight.json).


### Owned browser feature batching source checkpoint

The private owned-browser runtime now splits valid page features into sequential requests bounded by the existing per-kind count and encoded JSON size. Queue heads and compaction retain pending values without array-argument overflow, and rotating kind order gives classes, IDs and links a turn. Mutations arriving during a request stay queued; stopping clears the queue and prevents later sends. Existing Electron IPC remains unbatched unless a host explicitly supplies transport limits.

Generated normal/private Chromium checks deliver all 5,200 unique short features and 1,000 near-limit features while retaining the helper's 5,000-per-kind and 262,144-character message limits, with no scriptlet replay. Generated runtime checks cover 150,000-value Electron compatibility, JSON escaping, exact delivery, unsupported-value isolation, pending mutations and stop. The existing Electron handler also filters individual values of 400 or more characters. The native adapter preserves that per-value boundary while isolating these values so valid neighbors survive. This boundary is not an additional migration parity gap; the actual desktop handler and real engine are checked in the [desktop parity evidence](audits/owned-filter-feature-parity.json). Queue saturation/fairness under sustained multi-frame load, other performance/ownership/target-loss cases, ordinary activation, current package/Linux/device/provider acceptance and human recovery/backup/idle handoff remain open. No installed app or real data changed. See [feature batching evidence](audits/owned-filter-feature-batches.json).


### Owned filter worker recovery source checkpoint

The private owned-filter path now detects real worker replacement, restores current normal/private document observers with fresh tokens, and fences replies from older worker runs. A native monitor resumes only the fixed worker after checking its URL, type and exact browser context; it also handles a restarted private worker that reuses its inspector target. Retirement drains temporary attachments, and terminal shutdown issues no late commands. Expired feature requests retry their original values; stale replies do not close a healthy browser.

Generated native checks confirm normal/private stops and recovery without document reload or scriptlet replay, including genuine feature acknowledgements held across restart. Two further cases use the real 20-second expiry and observe fresh request sequences for the same features. Protocol checks cover foreign-context refusal, duplicate-start coalescing, retirement, terminal silence and failed-resume cleanup. These checks do not clear backlog/large-page performance, all target-loss/ownership transitions, ordinary filtering activation, current packaged/Linux/physical/provider/iPad acceptance, or human recovery/backup/fresh-idle handoff. No installed app, user data, connections, Keychain or reviews changed. See [worker recovery evidence](audits/owned-filter-worker-recovery.json).


### Owned filtering controls source checkpoint

The owned Tauri window now connects the existing shield, page counts, statistics, reset and manual list update through four fixed operations on its private backend pipe. Requests are restricted to the owned local Browser or Settings page and current backend generation; per-page reads also require a live personal tab under user control. Shared, forwarded, foreign, agent-driven and headless contexts do not gain these controls. No HTTP route or Electron native page-view capability was added.

Generated real private-channel and Chromium checks verify normal/private counts, private timestamp/site-total zero, durable reset retaining the current page's counts, and metadata/manual refresh after closing the browser without reopening it. Explicit refresh works while blocking is off without activating page filtering, and a failed network refresh does not claim success merely because a cache remains usable. Rust tests/release compilation and the shared web/server build pass. These are source and generated-data checks: ordinary filtering activation, native-window visual acceptance, worker recovery/performance, a source-matched accepted package, current Linux/physical/provider/iPad checks and human recovery/backup/idle handoff remain open. The installed app, user data, saved connections and reviews were not changed. See [filtering control evidence](audits/owned-filter-controls.json).


Everything Hydor does, by area. [Back to the README](../README.md).

## Sessions

A session is one conversation with an agent in one folder. This part covers starting one, following it while it works, and everything around it: the sidebar, plans and goals, programs and accounts, notifications and confidential sessions.

### Starting a session

How the start page and the folder menu work, what the app remembers for each place, and how sessions get their names.

![The start page with model, folder and Options inside the message box](guide/images/sessions-start.webp)

- **Start in any folder.** Start a Claude Code or Codex session in any folder, optionally in a worktree of its own (a new branch in a separate folder, so several agents can change one repository at once).
  - The folder menu lists your projects and the folders you used last under their own headings, each with where it is (a project's own folder only as the project), with Browse for any other folder and a new task folder.
  - It opens on the side of its chip with more room and fits without scrolling.
  - Pick the model and folder in the message box. On desktop, **Runs on** sits just before **Model**. On any device, **Options** holds **Runs on** (the program and where it runs, including the cloud), **Agent**, **Effort** and **Permissions**. Use **+** to attach files or screenshots where capture is supported. On phones without capture, the attachment button opens the file picker directly.
- **The start page remembers what you pick** for each project, each folder and the new task folder separately, on any device.
  - It keeps the program with its model, effort and permissions, the agent, memory, a spending cap (it asks you at 50% and 80% of it unless you change that), Confidential and the worktree switch.
  - A place you have not used opens with the defaults (the project's own agent, else General).
  - What you write in a message box, with the files you attach, waits there while you look at other pages.
- **Start opens the session's page at once**, with your message and the agent at work on it (Working). It becomes the session as soon as the agent is up, with no loading in between. Pages, tabs, menus and dialogs open at once, with no fade.
  - You can draft a follow-up while it starts and send it when ready. If it can't start, the page says why and your message goes back in the start page's box.
  - If the connection drops before the app answers (a phone gone to sleep, a change of network), the page says Reconnecting… and asks the app what came of the start once it can. The session opens if it started, and one press of Start never makes two sessions.
  - After a minute out of reach, the page says so, with Try again.
- **Build the project's memory first.** A session started in a project whose wiki memory is empty (but that has conversations, commits, documents, notes or a README to build one from) asks, in a card under your message, whether to build the memory.
  - **Build memory, then start** holds your message while the most important part is written (the session says Building memory, the card shows the progress, with Start now and Stop building) and sends it when that is read. What you send meanwhile goes after your first message, and the waiting survives a restart.
  - **Start without memory** starts now and does not ask that project for a week.
  - **Don't ask for this project** never asks again.
- **Recent sessions** lists up to three sessions under the message box on desktop and phone, with active sessions first. Child tasks stay under their parent in the sidebar; internal helpers stay in the parent conversation and work tray. **While you were away** appears in the same header when there’s activity to catch up on.
  - **Today** appears below the sessions, for example, “Today · 7 sessions · 12 file edits · $0.84”. The amount is estimated at API prices. Point to it for the number of lines changed, tokens and prompts.
- **Starter ideas** are folded under their heading when recent sessions exist and expanded otherwise. The start page opens straight into the message box.
  - They are three example requests that change each day (everyday work, research, documents, and code in a code folder), two of your apps (the ones you run most, else Deep research report and Trip planner) and an automation ("Every Monday at 8:00, send me …").
  - An example or the automation fills the box to change and send; an app opens its form.
  - They fold away as you type. Hide puts them away on every device (Settings → General → Starter ideas brings them back). On a phone they are one row that scrolls sideways.
- **Sessions name themselves.** A moment after one starts with a request, the helper model gives it a title of a few words ("Weekend trip to Lisbon").
  - It shows in the sidebar, the header and the search box instead of the start of the message, and is passed to Claude Code and Codex for their own lists.
  - Nothing shows in the conversation; sessions started together with the same request share one title; a title you give it with Rename always stays.
  - A session whose first message is too vague to name (a bare link, "hi", "continue", a pasted error with no words of yours, fewer than four words) is named again once after the agent's first reply, from your message and that reply. A title you or the agent set is never replaced, and a confidential session is never named a second time.
  - **Settings → General → Title rules** tell the helper model in words how to name sessions (a date in front, a ticket number, a language), and a project adds rules of its own in its Settings tab.

### Following a session

What you see while an agent works, and how you stop it, message it and answer it.

![A finished turn: your message, the outline of the agent's work in four parts, its reply, and the Files changed chip opened to the two files](guide/images/sessions-turn.webp)

- Choose a session in the sidebar or the phone drawer to open its conversation. Switching sessions leaves work running and keeps drafts separate. Open **Team** or **Inbox** to see requests across sessions.
- The header names the program running the session. In **Details**, open files and pages from **Output** or see recent messages and actions in **Activity**. **Changes**, **Commands** and **Info** are in the same panel.
- **The Stop button** on the prompt bar shows a rotating ring while a session starts or works, paused while waiting for you and respecting reduced-motion preferences.
  - Once the turn is over, it stays, ring and all, while subagents or background tasks it started still run.
  - It stops all of them at once: the turn, the subagents, and the background tasks, with the ones they started (a stopped Hydor subagent does not report back and wake its parent). Pointing at it says what it stops ("Stops this turn, 2 subagents and 1 background task").
  - A stopped session shows stopped the moment Stop is pressed (here or in the header), while its agent takes a few seconds to finish, until the agent confirms it (or, still at work 20 seconds later, shows at work again).
- **Background work** above the message box counts running, waiting and failed work. Waiting includes queued jobs and subagents waiting for other work.
  - Open it to inspect groups of subagents, tasks and jobs. Requests for your input and failures come first. Opening **Message queue** folds **Background work** and vice versa.
  - Linked reasons open approvals in the session that needs you, the job's details, or the session whose reply is pending. Missing or stale dependencies, failed prerequisites and cycles are called out.
  - Tap a subagent to open its session, or tap a task or job to see its output. Where a row offers **Stop**, it stops that subagent or task. **⋯ → Stop all** asks before stopping the turn, subagents and supported tasks. Messages pause. Jobs keep running and have their own controls.
  - Done and stopped rows fold under a count while other work is present. If only finished work remains, opening the tray shows those rows directly.
- **How long it has worked.** While a session works, its line says how long this turn has run and, after earlier turns, how long it has worked in all ("Working · 2m 10s · 47m in all"), in the session and in the sidebar.
- **What each session is doing, in the sidebar.** A session's second line shows an icon, the kind of work (Thinking, Writing, Reading, Searching code, Editing, Running, Testing, Checking, Building, Installing, Shipping, Searching the web, Reading pages, Reading papers, Using the browser, Delegating, Waiting), a few of the agent's own words and the time: "Testing · npm run check · 2m 10s". The kind is worked out from the running step, with no model and never out of date; in a confidential session only the kind shows. Hover for the plan step ("Step 3 of 5 · …") and the full words.
  - **Needs you · …** says what for: approve a command or an edit, answer a question, approve the plan, fill in a form, sign in on a site, a spending check or the memory question.
  - **Warnings**: a command with no output for five minutes, or the same command failing three times in a row, turns the line and the dot amber (the dot keeps breathing) and shows a small notice at the end of the turn with **Send a hint**, **Stop** and **Keep going**. It does not make the session wait or send a notification.
  - **Between turns with only runs or jobs left**: "Waiting on 3 runs · nDCG@10 0.412 ↑ · 38 min left", with a thin progress bar.
  - Once its agent is no longer running, its status says how the work ended: Done (with "· 3 files changed" or "· 2 files made"), Stopped (you stopped it, or it was cut off) or Failed (it ended with an error).
  - After Done, Resume steps back, since a message in the box ("Message to continue…") starts the agent again anyway.
- **Approve and answer in the page.** Approve or deny commands and edits, approve plans, and answer the agent's questions from cards in the page.
- **Send a message at any time.** A message you send shows in the conversation at once, with the agent at work under it (or in the queue, when it waits there), before the agent has it, and the box is free for the next. One that does not go through comes off again and goes back into the box, with a notice that says why.
- **Message the agent while it works.** Your note joins the running turn, or waits in a queue you can reorder and edit, attachments included. Quote any part of a reply, or of your own messages, into your next message.
  - Claude Code, Codex, Custom, Antigravity CLI, Grok Build and Hermes steer the running turn without cancelling it. Custom picks follow-ups up at the next model step after running tools finish, and an older Custom process kept across an app update queues the correction until the turn ends instead.
  - Other ACP agents that reject a second concurrent prompt cancel the current step and continue straight away with your message.
  - **Message queue** shows how many messages are waiting, when they go out and a preview of the next one. **Resume queue** lets paused messages go out in order as the agent becomes available. **Send now** sends one message and leaves any others on hold. Open **⋯** to remove a message or edit one of your own, including a copy from another session.
- **Send later and repeat.** The arrow beside the send button (a long press on it on a phone) holds the message for **In an hour**, **This evening**, **Tomorrow morning**, **Next Monday morning**, a time you **Pick…**, or on a repeat: every day, every weekday, every week on a day or every month on a date, with an end date if you like.
  - When the time comes it goes in as your own message, word for word, to the session's own agent, model and permissions, into the queue when the agent is at work. A one-time message deletes itself once sent.
  - Each waits under the queue above the message box on every device, with **Send now**, **Edit** and **Cancel**, and is in Settings → Scheduled tasks with a **Message** mark. Attachments go only with **Send now**; agents can set one up with the card they use for any task.
- **What a turn left, at no cost in tokens.** A command that checks the work (tests, type check, lint, build) shows how it went on its row, read from its output ("214 passed", "2 failed · 212 passed", "No errors", "3 errors", "Built"), and when opened lists what failed first, each a jump to its line in the output. Under the reply, a chip sums up the checks that ran after the turn's last edit ("Checks pass", "2 tests failing", "Not re-run after the last edit"; a click shows the command), and on the session's latest turn another says where its changes stand in git ("Not committed", "2 commits · not pushed", "Pushed"; asked of git when the turn ends, about the turn's own files only). In the sidebar an unread finished session reads "Done · checks pass · not committed" (or "Done · 3 files · checks pass" when git has nothing to say).
- **Every file a turn changed**, with its diff, and the commits it made, each opening to its message and diff. Screenshots you attach show in the conversation and open full size.
- **Fork, edit, compact, resume.** Fork a session from the button under a reply, or edit an earlier message and go on from there, with the files put back as they were. Compact a long session, stop a turn, resume an old one.
  - A fork works for any reply of Claude Code (one from before a compaction too, with the conversation as it was then) and for the last reply of a finished turn for Codex and Custom.

### Plans and goals

A plan the app keeps outside the conversation, and goals that agree what done means and check it round by round.

![A session with a goal at work: its bar above the message box, with the checks, a rule of yours, the money and time used, and the list of rounds kept and undone](guide/images/goals.webp)

- **The plan.** Every session can have a plan kept by the app in its own database, outside the conversation: steps, each To do, Working, Done, Needs you or Failed, with a note where one helps, notes on the plan itself, and its last 60 versions (what changed, who changed it, **Go back to it**).
  - The folded plan shows progress and the current step. Open it to see active work and the remaining steps. **Completed** restores the full order and **Notes** shows the latest notes first.
  - Change a step’s words or state directly. Its **More actions** menu lets you add or edit a note, move the step or remove it. The history button opens earlier versions.
  - Claude Code's to-do list and plan updates from Codex and Antigravity CLI are copied into it as they are written, and every agent has `plan_get`, `plan_set`, `plan_step` and `plan_note`. A write made from an older read than your last change keeps your change and shows the agent your version first.
  - What you change reaches the agent with your next message as a short note. After a compaction, and when a stopped session starts again with a step left, the plan goes back to it in a note too.
  - A fork gets a copy; a scheduled task's next run gets the last run's plan and notes; a goal's rounds show among the steps (the goal keeps those); a confidential session's agent has no plan tools.
- **Pinned messages.** **Pin** under any message (yours or the agent's reply) keeps a copy of its words (up to 4,000 characters, 20 per session) with the plan. A "Pinned · 2" line above the conversation, under the plan, opens to each pin's first lines with **Go to it** and **Unpin**.
  - The agent keeps them: they go back to it with the plan after a compaction and when a session starts again ("Messages the user pinned in this session:"), a pin made while it works reaches it with your next message, and `plan_get` lists them. A fork copies them. Agents cannot pin, and a confidential session has none.
- **Goals** (the session's menu → Set a goal, or Options → Goal on the start page) work for every agent. The person and the agent first agree what done means as checks:
  - a command that must pass;
  - a measured number with a target;
  - a score from the project's evaluation that must beat its baseline beyond the noise (it runs only once you press Start, and never the final test);
  - a sentence a reviewer that did none of the work must find true.
  - The goal may ask to see a file it needs (never one git ignores), and something only you confirm. It also holds the paths it may not change and limits (rounds, money, time).

```mermaid
flowchart TD
  A[Agree the checks and limits] --> B[App measures where things stand]
  B --> C[Agent works one round]
  C --> D[App runs the checks itself]
  D --> E{Closer and nothing broke?}
  E -->|yes| F[Keep the round]
  E -->|no| G[Undo the round]
  F --> H{Every check holds?}
  G --> C
  H -->|no| C
  H -->|yes| I[Run the checks a second time]
  I --> J[A reviewer reads the whole change]
  J --> K[Goal reached]
```

- **How a round is judged.** After every round the app runs the checks itself, as the session's own commands would run (inside the sandbox in a confidential session, or where Custom's or Codex's mode keeps commands in one).
  - It keeps the round when things got closer and nothing broke, or undoes it. The files go back to the round's start in a session with a worktree, and only when nobody else worked in the folder meanwhile.
  - Otherwise the round stays, with the reason, and the goal goes on. Everything in the folder is saved first, and the app never tries a second time. Elsewhere the next round is told what got worse.
  - When every check holds the app runs them a second time and a reviewer reads the whole change: only then is the goal reached, and the agent cannot end it.
- **How much it asks.** Works on its own, Asks at turning points or Asks every round, with a clock (10 minutes, or waits) before it goes on with its pick, and the rounds a new goal gets. What every new goal starts from is set in Settings → Capabilities → Goals.
- **Steer it any time** with messages, Pause (after the round that runs has been checked) and Resume, **Add a rule…**, **Change the checks…** and your say on a round (**Keep anyway…**, **Undo**, **Another way from here**).
- **See it.** The rounds show as a list or as a **Map**: the kept rounds as one line, each undone round hanging off the round it started from, the round at work and the goal at the end. A round is told what was already tried and undone from where it starts.
  - A bar above the message box shows the checks and the rounds, and a card asks the questions and shows the report.
  - A goal that stopped at a limit can be given more (it goes on when no limit is hit any more).
  - It never sits at work silently (a queue on hold, a turn cut by a restart or a usage limit, commands left running each have a reason or carry on), and the messages of the loop show as quiet rows.
- **From a terminal**, `hydor sessions goal <session>` shows the goal (its state, round, checks, spending against its limits, an open question with its ways numbered, and the report once it is over) and sets one with words.
  - `--start` presses Start; `--answer 1,3` (with `--other` and `--note`) and `--wait` answer or hold a question.
  - `--more rounds=8,usd=5,minutes=60` changes the limits (it gives a goal that stopped at one more); `--rule` adds a rule; `--pause`, `--resume` and `--clear` steer it.
- **Goals and other features.**
  - A `/goal` typed in Claude Code or Codex is still that program's own, simpler goal, and a session cannot have both.
  - A session that leads a swarm can have a goal: each round is then the whole swarm's work (its members go at what does not hold yet in the lead's folder, the round is over when all of them have finished, and the checks judge that folder), and the money and time are the team's.
  - A campaign, a deep research and an arena match do not go with a goal (turning one on while the goal runs, or stopped at a limit, is refused).
  - A money or time limit in the middle of a round stops the session's Hydor subagents with its agent, and one still at work is named in the report.
  - Stop by the message box stops the agent and its subagents and pauses the goal, and what its subagents still report after a stop or a pause waits in the session's queue until the goal goes on.

### The sidebar and finding sessions

The **Scheduled tasks** shortcut below Search in the left icon rail and below **New session** in the session sidebar opens the task list, where you can edit a task and open its run sessions. On a phone it is in the menu drawer. The task list and calendar share one selected shortcut, and navigation keeps the current document.

The rail, the sidebar's groups, folders for sessions, and picking several rows at once.

![The filter menu: chips for Agent, Runs on and Project, each with how many sessions it would show, and the switch Group by folder or project](guide/images/start-filter.webp)

- **The rail and the sidebar.** A rail of tool icons sits at the left edge of every page on a computer (a tooltip names each one, with its shortcut, under the pointer or the keyboard). On the start page and in a session, the sidebar with your sessions sits beside it (its header shows Sessions, a filter and group button, and Hide).
  - A session started as an agent other than the usual one names it at the start of its row's second line (its icon and name). The usual one is its project's own agent for a session in a project that has one, General otherwise. Sessions started outside Hydor and deleted agents are not named either, and under Projects such a row keeps a second line for it.
  - Apps, Agents, Help and Settings have the same kind of column. The Browser keeps tabs in its own column. Projects and Inbox show their own navigation on wide screens.
  - `Ctrl+B` toggles the sidebar in Sessions, Apps, Agents, Browser, Settings and Help. Other sections keep their own controls.
  - Desktop navigation columns use the same headings, spacing and selection highlight. Drag the right edge or focus it and press the left or right arrow key. The same width (180 to 560 pixels) applies across sections, including Files, Projects, Inbox, Git, Experiments, Jobs and Schedules. Hydor saves it on this device and restores it when a narrow window widens again.
  - A column's list shows its scroll bar whenever it holds more than fits (macOS would hide it until you scroll), and its foot fades while more is below.
- **The filter button's menu** (a sheet from the bottom on a phone) has sections of chips:
  - **Agent**: All, then the agents your sessions were started as, the most used first.
  - **Runs on**: All, then every program your sessions run on (Claude Code, Codex, Custom, Antigravity CLI, Grok Build or another ACP agent).
  - **Project**: All, then the projects that have sessions.
  - Each chip shows how many of the list's sessions it would show together with the other picks (greyed at none; more than ten choices show nine and +N more). Below them come the switch Group by folder or project, New project… and New folder… (while the list is grouped).
  - A pick applies at once and the menu stays open, so the filters combine. While a filter is on, its top line says how many sessions match, with Clear all (on a phone Show N sessions closes it).
  - A chip for each filter that is on shows under New session (its × shows everything again), and a list with nothing in it says so and offers Show all sessions.
- **What the sidebar lists.** Sessions on the machine, including interactive sessions open in VS Code or a terminal. It leaves out one-off `claude -p` and `codex exec` runs.
  - **Active** lists sessions with activity in the last five minutes, including finished ones, and moves them back to their usual group after five quiet minutes.
  - Sessions awaiting automatic resume after a usage limit stay in Active until that scheduled resume is cleared.
  - So do sessions whose background agents, commands or monitors, Hydor subagents, or jobs it started (with `job`, or runs of Experiments) are still running, until those end. These sessions still take messages. They stay active through delivery of subagent replies and automatic follow-ups. Messages on hold and jobs under Servers don’t keep them active. In the work tray and sidebar, a quiet lead shows the subagents or jobs it is waiting for.
  - An active session that is in a project, in a folder you made or in a folder's group under Projects shows there too while it is active (two rows for the one session, both opening it; when it is no longer active only the row in Active goes). A pinned one shows in Pinned too, instead of its place; one in no project and no folder only in Active; a snoozed one only in Snoozed.
- **The groups, in order.** Active, then Pinned, then Folders (your own folders for sorting sessions that are in no project), then Projects: a group for each project and each folder you picked (task folders, the home folder and temporary ones go by day).
  - Groups are foldable and each starts folded. The Active, Pinned, Folders and Projects headings fold too, kept on each computer; folded, Active and Pinned show their count and a dot for a finished session.
  - Under Folders and Projects the list is a tree: every heading has its arrow first, a group's sessions are set in under its heading along a thin line, and a folded heading shows how many sessions it holds at its right end.
  - The + on the Projects and Folders headings is always in sight, and a group's ⋯ and pen show over the heading's end when you point at it (always on a touch screen).
  - A line per session (two while it works, needs you or stops: what it is doing goes under its title, as everywhere else), with a pen to start a new session there.
  - A project's name opens its details window and the arrow before it folds its sessions. Headings are dragged into the order you like, the same on every device.
  - A heading's ⋯, a right-click or a double-click renames the project or the folder (a folder's name is the app's for it, on every device, shown under sessions and in the folder menus too; Codex projects' folders, such as the ones it makes for ChatGPT projects, show by the project's name).
  - Any session working in a project's folder is in the project's group, wherever it was started.
  - A folder whose work began outside Hydor (its first session came from Claude Code or Codex in VS Code, a terminal or their desktop apps) and that is not a project carries the marks of the agents its sessions came from after its name (a project found in them carries the marks after the project's name). Its tooltip and ⋯ say which apps, and which added account.
- **A row's menu.** Each row's ⋯ (or a right-click, on phones too) offers:
  - rename, pin, snooze (until later), settle (done for now), archive or delete;
  - Move to folder, and Move to project (only its project changes, not the folder it works in; it leaves its sidebar folder and its Hydor subagent sessions go with it; a message says where it went, with Undo);
  - Select.
  - A row can also be dragged onto a project's heading to move it there, from Active and Pinned too.
  - Archiving a session archives its Hydor subagent sessions, unarchiving brings back those archived with it, and deleting it deletes them too (the confirmation says how many).
- **Select several sessions.** Ctrl+click (⌘+click on a Mac) a row to pick it without opening it, Shift+click for the range from the last one picked (or the open session), Ctrl/⌘+Shift+click to add a range.
  - Pointing at a row's icon turns it into a checkbox (all rows show one while any is picked). A plain click clears the selection and opens the row, Esc clears it, Space on a focused row picks it. On a phone, ⋯ → Select, then tap rows. Rows still starting and subagent rows can't be picked.
  - A bar replaces New session and the filter chips ("3 sessions selected", Clear selection) with Archive, Snooze, Move to folder (the folders of their project when they are in one project or none, Take out of their folders, New folder…), Move to project, Settle and Delete (it asks first, saying how many subagent sessions go too).
  - A message says what was done, with Undo for archive, snooze and the moves. The sessions an action could not do are named with the reason (in a window, Left as they are, past two). One call does it: `POST /api/sessions/bulk`.
- **Folders for sessions** are folders you make yourself in the sidebar to sort sessions. Nothing on disk changes, and they are the same on every device.
  - A folder is outside any project (it shows in the Folders section above Projects and takes sessions that are in no project) or inside one project (it shows under the project's heading, before its other sessions, and takes that project's sessions).
  - Make one with the + on the Folders heading, the + on the Projects heading → New folder…, a project's ⋯ → New folder, a session's menu → Move to folder → New folder… (made and the session moved in: Create and move) or the filter menu's New folder….
  - Put a session in with its menu → Move to folder (the folder it is in is ticked; Take out of the folder takes it out) or by dragging it onto the folder's heading (on a phone, hold it first; also from Active and Pinned). A session is in one folder at most.
  - A folder's heading has a pen, New session in the folder, and its ⋯ starts with New session: the start page opens in the folder's project (outside any project for a folder that has none) with an "In folder" chip whose × drops it, and the session starts in that folder.
  - Folders start folded and show how many sessions they hold, sort by name, and are renamed by a double-click or ⋯ → Rename. ⋯ → Delete folder keeps their sessions in the list where they were (deleting a project removes its folders the same way).
  - A working session shows under Active besides its folder, and a pinned one under Pinned while it is pinned. Folders show only while Group by folder or project is on.
  - Agents make and fill them through `/api/session-folders` and `POST /api/sessions/:key/folder`.

### While you were away

![While you were away, opened to what failed: each row has the start of its last reply or what went wrong, how it ended and when](guide/images/start-away.webp)

**While you were away** in the **Recent sessions** header sums up what happened since your last visit in a line with the most important items first, such as “1 needs you · 1 failed · 3 done”.

- **Opening it.** On a computer, you can select a count to show just those items. On a phone, tap the summary to open it. The open panel shows how far back it goes. It remembers whether you left it open on each device. Up to six rows are shown, most important first.
- **What it holds:**
  - what waits on you (approvals, questions, forms and calls held in the Outbox answered right there with the Inbox's own cards);
  - sessions that finished Done or Failed and that you have not opened since (the start of the last reply or the error, and the files made, each opening in Files; one whose subagents, background tasks or jobs still run waits until they end);
  - runs of scheduled tasks, agents' schedules and apps with how they went (done, failed, nothing new) and their cost;
  - what runs next today.
- **Mark all as seen** clears it and marks its sessions as opened on every device.
- **Your last visit** is kept on the server for every device: the end of the last time the app was open, in front and in use for a minute or more (a reload or a glance does not move it).
- **For agents and the terminal.** How each session's turn ended is kept when it ends; one route gives it all (`GET /api/away`), and `hydor away` shows it in a terminal. Another machine on an older version shows none.

### Notifications and confidential sessions

![The session's menu: Rename, Pin, Snooze, Notifications, Settle, Fork, Set a goal, Second opinion, Add a plan, Share a read-only link, Export, Folder and code, Session settings, More, Zoom, Archive and Delete](guide/images/sessions-menu.webp)

- **Mute a session or a project:** **Notifications** in a session's menu and a project's menu, with **All**, **Only when it needs me** (approvals, questions and failures) and **None**, each for an hour, until tomorrow morning or until changed (then back to All by itself).
  - A session's own choice wins over its project's. A scheduled task can start its sessions on **Only when it needs me**.
  - A session that is not on All shows a crossed-out bell in the sidebar. A muted one has no unread dot and none of its notices go out (the card, sound, system and desktop notices, push to your phone, Telegram, Discord and Slack, `notify_user`).
  - A session on None is not counted in the browser tab, the desktop icon or the machine switcher; what waits on you still shows in the Inbox.
  - Routes: `PUT /api/sessions/:key/notify` and `PUT /api/projects/:id/notify`.
- **Confidential sessions** (Options → Confidential) are for a submission you review, patient data or a client's code.
  - The session runs on Custom with a model on this computer or your private network.
  - Web search, the browser, connected apps, apps and models elsewhere are off (an allowlist of tools, so new ones stay off too).
  - Its commands run without network (bubblewrap on Linux, Seatbelt on a Mac), or ask each time where that can't be done (Windows, some containers).
  - Its title, notices and memory send nothing out; a lock and a calm tint show it.
  - It is enforced on the server, not only in the page.

### Programs and models

Switching programs mid-session, which programs are offered, and how each added agent works.

![Settings, Accounts: Claude Code, Codex, Grok Build and Antigravity CLI, each with its signed-in accounts, plan and a Sign in or Switch account button](guide/images/agents-models-accounts.webp)

- **Switch models, programs or assistants mid-session.** The model menu has tabs and cross-program search to switch from the current session's models to another program's (Claude Code, Codex, Antigravity CLI, Grok Build, Custom, or any other added ACP agent; Claude Code and Codex only when you are signed in to them).
  - The next message switches in the same session and URL, keeping the visible conversation, workspace, project and artifacts.
  - Your request appears immediately in that conversation when you send it. If the switch fails, your draft returns to the message box.
  - The new agent gets the previous agent's native compaction when available, otherwise recent context, and a pointer to the full transcript.
  - Continue in in the session menu does the same; a fork remains a separate session.
  - The agent uses the mode shown under **Options → Permissions**, whether you picked it or the new program supplied its default. Another assistant applies from your next message, the conversation carrying on.
- **Only what is signed in.** A Claude Code or Codex you are not signed in to is listed greyed with Not set up and a way to Settings → Accounts on the start page (a place that had picked it keeps the pick, says so and starts nothing).
  - The same holds in Settings → Models → Tiers (the saved tiers stay), in an agent's program menu and in Chat apps. Second opinion, hand-off and Do on a browser tab leave it out; a Hydor subagent asked for it is refused with the reason.
  - Nothing swaps in another program for you. What nobody picked a program for (the first start page, an agent with none, a chat, a board's refresh, an agent on call) runs on Claude Code if signed in, else Codex, else Custom. A program never signed in here is not started, or installed, by any of the app's defaults.
  - Background work starts none that is not signed in either: the helper model on Automatic, and what asks a model by itself (commit messages, pull request descriptions and reading guides, terminal commands, drawings and plots, captions, LaTeX from a picture, second opinions), go to Custom's models instead. Long questions go to one that can read them and pictures to one that sees them; with none, they say to add one or set up Claude Code or Codex.
  - The arena offers only what is signed in, and with Custom picked and no model, the start page says what to set up and sends nothing.
- **More agents.** Besides Claude Code and Codex, any agent that speaks the Agent Client Protocol (Gemini CLI, OpenCode, Qwen Code, Goose, Kimi CLI, Auggie, Grok Build, Antigravity CLI, or a command of your own).
  - Their approvals become approval cards you can answer from a phone, and the app's guidelines, memory notes and skills reach them with the first message.
  - The app's tools reach every one that takes MCP servers (through a small bridge when it takes only commands).
  - The app installs the ones it can get with npm by itself (with an ACP adapter when the agent needs one, without install scripts); the others show their own install command.
- **Grok Build**, xAI's coding agent, is one press of Sign in under Settings → Accounts, or one click in More agents. It runs over ACP with the app's tools, approval cards and Grok's models.
  - **Where to add it.** It is listed under Settings → Accounts from the start with Antigravity CLI. A finished sign-in adds the agent to those you can start a session with; one already signed in from a terminal is only linked. Add an account always offers Grok Build, and Link a subscription at the bottom of the start page's Runs on menu leads there.
  - **Install.** The app installs it from npm when first needed, or uses yours, also xAI's own installer's `~/.grok/bin`.
  - **Sign-in.** Sign in with a Grok subscription under Settings → Accounts: a link and a one-time code to confirm on any device, no pasting; an `XAI_API_KEY` works instead. A linked Grok plan also lends its models to Custom and the helper model (see Custom).
  - **Signed out.** A session started while signed out offers the sign-in on its page and starts once it is done (the terminal app and other starts say where to sign in).
    - One signed out in the middle of a turn shows a banner with a **Sign in** button and continues by itself once signed in.
    - A session whose ACP agent can no longer reopen it starts afresh, with a note, instead of failing.
  - **Effort.** Its models take a reasoning effort (xhigh, high, medium or low as each model takes them; Grok 4.5 has no xhigh), offered on the start page as soon as Grok Build is added, changed in a running session and taken by app runs.
    - A model that does not take the effort you had shows its own default. Any ACP agent whose models offer efforts gets the same picker.
  - **Modes.** Its sessions have Ask, Accept edits and Bypass as Claude Code's, listed before any session and cycled with Shift+Tab. In Bypass the app answers each of its requests with yes (a question to you still shows), and its subagents get the session's mode.
- **Antigravity CLI**, Google's coding agent (the `agy` program), runs with your Google AI plan (Pro, Ultra, Plus or Antigravity's free plan) over ACP, with the app's tools and approval cards.
  - **Gemini CLI.** Since 18 June 2026 it no longer serves Google AI Pro and Ultra (or Gemini Code Assist for individuals). It stays for a Gemini API key or a Gemini Code Assist Standard or Enterprise licence, and Antigravity CLI is the agent for those plans.
  - **Install and sign-in.** The app does not bundle it, as Google asks.
    - When `agy` is missing, Sign in under Settings → Accounts first runs Google's own installer, as it is, in the background (nothing to open or type), and it updates itself.
    - Then sign in with Google's page and the code it shows, as for Claude Code (`hydor accounts sign-in antigravity` in the terminal app does all of it).
  - **Models.** Its models and thinking levels are picked on the start page and in a session like Claude's. Google's Orchestrators are left out: the tiers do that with subagents you see, and a session on Automatic leads subagents on it as Claude Code's does.
  - **Google's terms** (changed on 30 November 2026) allow running it unmodified in another app's interface, as a subagent and headless. They do not allow its sign-in in other software, as a raw model behind another agent, or a plan shared or pooled (Google can suspend Antigravity access, the Google account unaffected).
  - **So it has one sign-in** (Google does not support switching between accounts: no added accounts, no switching at a limit). It runs from the start page, the terminal app, a chat app or hands-free voice, as another model of an arena match you start, as a Hydor subagent of a session on it, and of one on another program when you ask for it by name, but never from a schedule or an app run.
  - **What it is sent.** The app sends it its subagents' work (their briefs, and their replies to the session that leads them) and the notice that Experiments runs a session started have ended.
  - **Nothing else.** No other message of its own is sent (an app's answer, a reminder shows in the session as a note to pass on yourself). Its agent is told that nothing else wakes it, so it waits for other work inside its turn or asks you to message it when that is done.
  - **Modes.** Its sessions have Ask, Accept edits, Auto, Plan and Bypass, shown before any session and cycled with Shift+Tab, and its subagents get the session's mode. Auto is its own where its terminal sandbox runs here, else the app's, by Custom's rules and quick check. In Bypass the app answers each request with yes (a question to you still shows).
  - **Questions and tools.** A single question with numbered choices appears as a card: pick a choice to send its number and see your selection in the history, or reply in the message box.
    - The app's own tools run in it without asking, as in Claude Code and Codex (Grok Build too).
    - Its model is shown only part of a long list of tools, so it gets the main ones (subagents, web search, the browser and computer use among them) and one that calls all the others.
  - **Not lent.** Its models are never lent to Custom or the helper. Its Usage card shows the email, the plan and a meter for each limit, read when you look.
  - **Signed out.** A session of it offers the sign-in (on its page when it cannot start, in its message box when a turn is turned away) and continues once you have signed in.
  - **Account verification.** When Google asks for the account to be verified (every message then gets only "Verification Required"), the session and a card on every page say so, with **Verify your account** (Google's page) and **Check again**, which continues the session at once when Antigravity CLI works again (the app reads the usage once for that page when a turn is turned away).
  - Hydor sends it no message you did not send: when it only finds the account working (a check on the Usage page, a sign-in it only notices), the prompt goes and the session says "Antigravity CLI works again. Send a message to continue."
  - For unattended work, a Gemini API key with Gemini CLI is the way.
- **Check agents** (Settings → Agents → Check agents, and `npm run bench:agents`): every agent program installed here (Claude Code, Codex, Gemini CLI, OpenCode, Grok Build, Antigravity CLI, Qwen Code, Goose, Kimi, Auggie and Custom) goes through the same eleven short checks in a scratch copy of Hydor of its own, on its cheapest model at its lowest effort.
  - **The checks:** it starts and answers, uses one of Hydor's tools, asks for approval, respects a denial, reads a picture, stops mid-turn, resumes after a restart, forks, reports usage, switches model and switches effort.
  - **How they are judged.** Each is judged by what happened (the file is there, the answer names the colour, the tool shows in the conversation), never by what the program says of itself. The table is compared with what Hydor's code says each program supports: every difference is ringed and listed as one of three kinds (does not work, not there, works beyond what Hydor offers).
  - **Cost and control.** The page shows what a run costs (calls, tokens, the cached ones included, and the dollars at API prices, a plan's programs marked as such; a program checked before is priced by what its last run used) before it starts. Stop ends the run and every program it started, and nothing of it stays in your sessions.
  - **Weekly run.** It is off until you turn it on (the day and time, only after a program or Hydor updated, programs to leave out). It puts a note in the Inbox when a difference is new or gone or a program updated; the last twelve runs are kept.
  - **From a terminal** the bench runs against scripted stand-ins with `--demo`, with `--only`, `--skip` and `--json`, and exits 1 on a difference.

### Accounts and usage limits

Several accounts per agent, which one a session uses, and what happens when one runs out.

![The At a usage limit group in Settings, Accounts: the switches Switch accounts at a limit and Use API credit at a limit](guide/images/agents-models-limit.webp)

- **Several accounts per agent.** The program's own (the one the program in a terminal is signed in to) and the Claude Code, Codex or Grok Build accounts you add in Settings → Accounts, all equal.
  - Each account has a line under its name ("49% used", "At its limit · resets in 2 days", "No plan limits", "Not signed in"). Settings → Accounts lists the signed-in accounts first.
  - A session's header shows its account once the agent has two or more, and its Account chip moves it to another from the next message.
  - The model menu offers the models of all the signed-in accounts together.
  - An added Claude account trusts the folders Claude Code's own account trusts, and its sessions get the MCP servers you added to Claude Code (one you sign in to in the browser needs that sign-in for each account).
  - **Environment variables per account**, under each account's row in Settings → Agents → Accounts (the program's own sign-in too): `NAME=value` lines its programs start with, on top of your login shell's environment, for a proxy to reach the network (`https_proxy`, `http_proxy`, `all_proxy`, `no_proxy`), say.
    - The box is there as soon as the page opens, before the sign-in checks end (behind a proxy they can take up to a minute). Saving checks the row's sign-in again at once. A check that fails like a missing proxy (a timeout, a refused connection) says "Can't reach the network. Behind a proxy?" and opens the row's box; the sign-in dialog has a folded **Behind a proxy?** section with the same box, for before the first sign-in.
    - They apply to sessions started after you save. When a proxy variable is set, `no_proxy` and `NO_PROXY` also name localhost, 127.0.0.1 and ::1, so the agent still reaches the app's own tools.
    - The app's own requests for the account (Custom's requests to your ChatGPT plan's models, Anthropic and OpenAI API key checks, Claude Code's limit resets) go through an `http://` or `https://` proxy from them; a `socks5://` one is left to the program.
    - A proxy for all of the app's own requests (model lists, OpenRouter, web search, reading pages): `https_proxy`, `http_proxy` and `no_proxy` in `~/.config/hydor.env` (the service and the desktop apps read it) or the shell the app starts from. localhost, 127.0.0.1 and ::1 stay direct, and an account's or endpoint's own proxy comes first.
    - At most 50 per account; `PATH`, `HOME`, `USER`, `SHELL`, the account folders' variables, `ANTHROPIC_API_KEY` and `HYDOR_…` are refused.
- **Which account a session starts on.** The start page's Options → **Account**, shown with two or more to pick from, opens on **Automatic** ("Whichever has the most usage left").
  - Each session starts on a signed-in account with usage left for its model, the least used first. Sessions at work count a little, so sessions started together are spread over the accounts.
  - Accounts on a plan come first, then free plans, then accounts with no plan limits (billed by use). One that is signed out, or whose plan turned the model away, is never used.
  - An account you pick starts that agent's new sessions (remembered, the same in every place) while it can take them.
  - Hydor subagents and scheduled tasks are on Automatic too; the Hydor subagents of a session you picked an account for run on that one.
  - The app's own quick questions (the helper model, apps' model steps) ask the signed-in accounts with usage left first.
- **Usage counts for the model the session runs.** A limit of one model alone (a weekly Fable limit) holds back only sessions on that model, and an account whose plan doesn't include the model ("requires usage credits", as Fable on a Pro plan) is passed over for it.
- **Grok accounts** each keep their own sign-in and Grok history, and share Grok Build's config, rules, skills, plugins and MCP sign-ins (a session's history moves with it).
  - Each shows its own usage and limits (Grok Build's too: its plan, the week's use in percent with its reset, prepaid credits and pay as you go in dollars, and the account's email, all Grok's own numbers).
  - There are no limit resets or API credit for Grok yet.

```mermaid
flowchart TD
  A[A turn hits an account's limit] --> D{Account switching on and another eligible plan has usage left?}
  D -->|yes| E[Session moves with its history and carries on]
  D -->|no| F{API credit on and a key saved for this Claude Code or Codex session?}
  F -->|yes| G[Carries on billed to the API key, back to the plan when usage returns]
  F -->|no| H[Waits for a reset or for you to resume it]
```

- **Switch accounts at a limit** (on by default). A session whose account runs out of usage moves, with its history, to another account with usage left and carries on.
  - For Grok, "runs out" means its week used up with no prepaid credits or pay as you go left, not a short rate limit.
  - A Claude Code session's subagents that the limit stopped go on there too, and a Hydor subagent's lead hears that it carries on rather than an error.
  - A message to a session whose account is used up or signed out moves the session first, so it is not turned away, and so does a fork.
  - With the switch off there is no Automatic: a session starts on the account you picked, else on the first one signed in, and stays there.
- **Sessions that move by themselves go one at a time**, each once the one before shows its cost in the new account's usage, and an account takes no more of them once those moved there have used half the room it had.
  - The others wait for the next account back, their notice saying why. Your own messages and new sessions are never held back.
  - When every signed-in account is at its limit, a new session starts on the one that resets first, and only then does the start page show its limit notice on Automatic, about that account.
  - Just after a reset the account's usage is read again before sessions are sent anywhere. The Usage page shows what each account's sessions last heard from the provider, so it never shows usage left on an account they were just turned away from.
- **A billing error from a Claude subscription** marks the turn as failed.
  - With **Switch accounts at a limit** on, the session can move to another signed-in Claude subscription with confirmed usage left for the model and continue your last request. If it cannot switch, the original billing error stays visible in the session.
  - The refused account is then passed over, also after a restart (its usage reads as room it does not have), until its usage shows its plan's limits again, a turn on it gets through, or it is signed in again or picked for a session (else it is tried again after a day at most).
  - With no other account free, the session continues by itself on the first account back (Resume after usage limits), and a subagent's lead hears that it carries on.
- **A signed-out account.** Whether an account is signed out (its sign-in ended or was revoked) is read from the program itself, its status and usage, before a message is turned away.
  - It is passed over until it is signed in again, here or in a terminal (noticed within a few minutes while the app is open). One refused for a revoked sign-in is passed over for 15 minutes.
  - Its sessions move to another signed-in account with usage left and carry on. With the setting off, or none left, a session stops with a banner and a **Sign in** button, and continues by itself once you are signed in again.
  - The helper model's background jobs go to the next signed-in account, then Codex, then one of your Custom models: the one Custom's Quick tier names, then Standard, else the cheapest you added. Your Claude and ChatGPT plans' models are not used there, since they go through the same two programs; a linked Grok plan's are, through Grok Build.
  - Only when nothing could do the work does a card on every page ask you to sign in again (just "sign in" for a Claude Code or Codex never signed in here). While a session it stopped is on screen, that session's banner asks instead, so the card never covers it.
  - The Usage page leaves out a program's own account while it is signed out and you have added another.
- **Use API credit at a limit** is one switch for Claude Code and Codex, off by default. In **Accounts**, choose **⋯ → Add API key…** on a Claude Code account for an Anthropic key or on a Codex account for an OpenAI key. At a limit, Hydor tries another eligible plan first if account switching is on. If the session uses API credit, it uses its own account's key if saved, or another account's key for the same program. It returns to a plan when usage is available again. OpenAI API billing is separate from ChatGPT subscriptions and credits.

## Help with anything

Every agent here gets the same help from the app, whatever its model: Claude Code, Codex, Custom, and the
agents that speak ACP and take MCP servers.

### Agents

Agents (on the rail; assistants before 0.37.0) are ready-made or your own helpers you start a session as.

![The Agents page: a card for each agent with how it is doing, its projects, tier, next run and spending](guide/images/agents.webp)

- **Start as a built-in or your own agent**: a Researcher, Writer, Tutor, Planner, Analyst, Coder or App builder, or one of your own.
  - The App builder makes apps. The others answer in the answer UIs that suit their work: the Tutor with practice problems and flashcards, the Planner with itineraries and calendars, the Analyst with key figures and charts.
  - Switch to another agent in the session's message box when the work changes.
- **The Agents page** puts each agent's program, project, schedule and status on one row. Choose an agent to see its sessions, budget and settings.
  - Use the filters to narrow the list by program, project or schedule. The find box searches within the selection.
    - **New**'s menu has New agent, Install an agent from a file, Import Claude Code agent files, and Hide.
    - **Schedules** opens the agenda for all agents.
  - All agents lists the built-in ones too, under yours.
  - A phone stacks the same details under the agent's name.
  - An agent's page lists its recent sessions, with a link that shows all of them in the sidebar (filtered to that agent).
- **New agent** opens a window in two steps.
  1. You say what it should do, or pick an idea (Paper digest, Weekly report, Change reviewer, Translator). The helper model drafts its instructions, tools (switches for reading, editing, commands, the web, a browser, the computer and other tools), tier and a schedule, or you set it up yourself.
  2. **Set up** shows the whole agent in seven sections (About, Where and when, Model, Tools, Team, Results, Budget), each with what it is set to, to change before **Create agent**.
  - An agent's page reads its settings as sentences whose underlined words change it in place; **All settings** opens the same window for it. Claude Code's agent files import.
- **Where and when it works**:
  - Everywhere, or only in some projects (offered only there, in the project's folder).
  - On its schedules: scheduled tasks that run as it, listed on its page and alongside other tasks on the Schedules page. They are deleted with it.
  - A task without a folder gets one of its own (`~/Hydor/<date>-<task>`).
- **Tier**: it thinks with Quick, Standard, Best or Max, whose model Settings → Models → Tiers sets for Claude Code, Codex and Custom. Automatic keeps the model picked where it starts.
- **Budget**: an agent keeps to a monthly budget, which caps each of its sessions at what is left and refuses new ones once it is spent.
- **Project agents**: a project's Agents tab shows its agents as a team (what starts each, whom it hands work to).
  - A project can have an agent made for it as it is made, or later.
  - It is drafted to fit the project when it says enough about itself, else from the template for its kind (software, a website, ML experiments, data, a LaTeX paper, research reading, writing, design and media, slides) from its files or description, else a default one, named and described in the app's language.

#### Teams and subagents

- **Execution replay** in the lead session’s **⋯** menu shows recent teamwork from the saved histories you can read. Play through the events or scrub to a point on the timeline. Lanes show each agent’s turns and file activity, with arrows for delegations and messages, board posts for swarms and campaigns, and source links where available. Shared-file markers highlight edits to paths another agent touched during overlapping turns. Token counts and costs appear where the history records them.

An agent hands parts of its work to others, and steps up when a reply fails a check.

- **Subagents**: plain subagents on a tier the lead picks (never above its own, nor the highest its agent allows), or named agents with their own settings.
  - Only those its Team lists (built-in agents may ask any).
  - Never a freer mode than the lead's: switching the lead's permissions switches its current and future subagents at once, and lets open approval cards the new mode allows go ahead.
  - A lead can give a new subagent an expiring allowlist of exact remote or built-in connected-account tools, including an empty list. Hydor checks current access and approval rules for both sessions when a call is made, including when you send it from the Outbox. The lead can revoke the allowlist early, and retries and resumes keep its original deadline and revocation. Shell, browser and separately configured tools have their own permissions.
- **Steps up**: a Hydor subagent on a tier whose reply to its brief fails a quick check by the helper model (or that stops with an error) runs again a tier up, as far as Best, with the lead told why.
  - Its later replies, to messages, are not checked.
  - A scheduled run that fails goes again a tier up, unless the agent turns it off.
- **Sessions that know about each other**: with a session's first message, and with later ones for what's new, its agent hears of the few (five at most) of your other sessions that bear on its work, never all of them: ranked by where they work (the same checkout, the same repository in another worktree, the same project), files they changed and haven't committed (above all ones this session changed too), being at work or having jobs going, and how alike their task is (by meaning and by words).
  - Each comes with what it is doing, its plan step, its jobs and its uncommitted files, and the advice to coordinate with `message_session`; a session in another project counts only for a very alike task.
  - At session start in a Git project, the agent gets a separate, short list showing the checked-out branch, key and task of your other eligible sessions in the same repository, including worktrees. Sessions at work now or active in the last 3 hours by default can appear even if their tasks are unrelated. The agent can coordinate with `message_session` and look up branches on demand with `sessions_at_work` and `branches: true`.
  - Agents also get `sessions_at_work` for the same ranking on demand (a query, every project, hours 1 to 48, a limit up to 25, or one session in detail).
  - An agent that changes a file another session at work changed and hasn't committed gets a warning once per file and session (Claude Code just before the edit, Custom with the edit's answer, Codex and other agents with their next step that calls Hydor); it never blocks the edit.
  - Confidential sessions and other people's sessions are never told of; there is no setting.
- **Sessions that write to each other**: an agent writes to another of your sessions on any program (Claude Code, Codex, Custom, other ACP agents) with `message_session`, to tell it of a change under its work or ask it something.
  - You allow each message on a card (Full access asks nothing); a session at work gets it when its turn ends.
  - It shows there as from the sending session ("From …", with Open it), its agent is told it is not from you, and its answer comes back as a message.
  - Not to subagents, archived sessions, sessions open in VS Code or a terminal, or a project that keeps itself to itself (from outside it); Antigravity CLI shows it for you to send.
  - **Delivery marks**: each message is recorded (queued, delivered, working with what the session is doing, answered, done with no reply, stopped on an error, held by a usage limit with when it continues), and a live mark under the message_session step in the sending conversation shows it; the sending agent is told only when it stopped on an error or hit a usage limit, and can ask with `status`.
  - **A chain limit instead of an hourly cap**: at most six messages in a row between two sessions, either way, until you write in one of them; 60 an hour from one session as a backstop; messages to an agent's own Hydor subagents don't count.
- **Address other sessions with &**: type `&` in the message box to pick other sessions of yours (and your agents that keep one conversation), ranked as `sessions_at_work` ranks them (the same checkout and those at work first), with a search by title; the pick is written as a chip, `&Short-title`, up to 5 in a message.
  - The message goes to this session's agent as usual, with a line saying who else got it, and a copy goes to each named session as your own message ("From you, in …", with a link back; its agent treats it as your request, and an agent that keeps one conversation gets it in its Inbox).
  - When the named session's turn that took the copy ends, its last reply comes back as a message from that session, which this session's agent hears; each copy has the delivery marks under your message, one row per session, and counts in no chain limit.
  - The same sessions an agent may write to (not archived, not subagents, not open in VS Code or a terminal, not a project that keeps itself to itself, not confidential); `&` inside code is plain text.

```mermaid
flowchart TD
  A[Lead briefs a subagent on a tier] --> B[Subagent replies]
  B --> C{Quick check by the helper model}
  C -->|passes| D[Reply goes to the lead]
  C -->|fails or error| E{Already at Best}
  E -->|no| F[Run again one tier up and tell the lead why]
  F --> B
  E -->|yes| D
```

#### Results an agent hands back

- **Fields**: each result has fields (an app's answer fields: text, numbers, dates, links, lists, tables), checked by its hand_back tool.
- **Where a result goes**:
  - A kept page: the same page each run as a new version of it, or a new page each run.
  - A row in a kept spreadsheet each run: when it ran, then a column per field, found by their headings. New fields add columns at the end; your own columns, formats and formulas stay; formulas carry down and charts over the rows grow.
  - An email to people from a connected mail account (HTML and plain text, a subject with {date}, {time} and {agent}), sent at once without the Outbox.
  - A file in its folder (Markdown or JSON, with {date}, {time} and {agent} in the name).
  - An https webhook, signed with a vault key, to the hosts it allows.
  - A notification.
- **Kept and shown**: results are kept for a year (up to 500 an agent) and shown on its page as a table, a row per result and a column per field, with where each went, paged, each row opening to the whole result (`hydor agents results` too).
- **An inbox**: an agent can keep one conversation of its own, with an inbox. Messages from you and other agents go in one at a time and each answer goes back to its sender; its scheduled runs post there too.

#### Versions, examples and files

- **Versions**: each save that changes one of yours keeps a version (by you, an agent through the API, its draft, a file installed or an import; the latest 50).
  - They are listed under its page's More → **Versions** with what changed in sentences.
  - Compare two at a time (settings in sentences, instructions as a diff) and bring one back as a new version.
- **Examples** are messages to try the agent with and what its answer must do: sentences the helper model reads it against, or rules on {{reply}} and {{result.field}}, as an app's checks.
  - **Try the examples** says first what it costs (from its last tries or its sessions this month, against its budget).
  - It then runs each in a throwaway session as the agent on its tier, in an empty folder removed once its result is kept, sending nothing. Its connected apps' calls are kept as would-have-sent, and what it hands back is kept with the try.
  - It shows which passed, and each version with how its examples went.
  - After a change the page offers to try them again; they never run by themselves.
- **Download as a file** saves an agent (built-in ones too) as a `.hydor-agent` file.
  - It holds the settings, instructions, team by name, fields, the kinds of place its results go, schedules by the clock as suggestions, and examples.
  - Nothing of the person's own goes in: projects, connected accounts, kept pages, email recipients, webhook addresses and keys are left out, and listed as what to set again.
- **Install** on the Agents page shows what a file brings and needs before saving (`hydor agents export` and `install` too).
  - It installs beside an agent of the same name unless you choose to replace it (as a new version).
  - It adds its schedules paused if you like and starts Full access as Accept edits.
  - It says plainly what is wrong with a broken file or one from a newer Hydor.

### Guidelines and rules

What every agent should follow, and what it may do.

![The rules of a session: what agents may do, by target, written in words](guide/images/sessions-rules.webp)

- **Agent Guidelines**: what you want every agent to follow (how you like to work, what to always or never do, how to talk to you), written once and given to every agent by the app itself, whichever it is: Claude Code, Codex, Custom or an ACP agent.
  - Three levels: every session (Settings → Agents → Agent Guidelines), a project, and one session (the start page's Options, or the session's menu). The more specific wins.
  - A changed session's agent follows the new ones from the next message.
  - CLAUDE.md and AGENTS.md still work, and can be edited there too.
- **Rules: what agents may do, by target**: **Allow**, **Ask** or **Block**, written in words and turned into a rule by the helper model.
  - Examples: "never push to main in owner/repo", "ask before sending any email", "Drive: only change files the agent made".
  - The rule is shown back in plain words, with steps it would and would not match (sorted by the matcher itself, not the model), before it is saved.
- **Targets of a rule**:
  - Commands: a program, its subcommand, options and arguments, the branch and repository git and gh act on, hosts, files outside or inside the folder. They are read by the app's shell parser through pipes, `&&`, quotes, subshells, `sudo`, `env` and `bash -c`, never by a pattern over the text.
  - Files: read, change, delete, by path or inside or outside the folder, links followed.
  - Connected apps' tools, with conditions on their inputs, and "only on what this session made".
  - The web: fetching from or sending to a site.
- **Four levels**, every one that reaches a session counting: every session (Settings → Capabilities → Rules), an agent (its Rules section), a project (its Rules tab), one session (Options → Rules, or its menu → Session settings → Rules).
  - The strictest wins (Block over Ask over Allow).
  - An Allow lets a step through only when all of it is covered; a step that cannot be read for sure asks rather than goes ahead.
- **Test a rule** gives the verdict and the rule behind it for a command, a file, a tool call or a web address.

```mermaid
flowchart TD
  A[A step is about to run] --> B[Collect rules from every session, agent, project and session level]
  B --> C{Any Block}
  C -->|yes| D[Refused, a line names the rule]
  C -->|no| E{Any Ask, or a step that cannot be read}
  E -->|yes| F[A card waits for you in every permissions mode]
  E -->|no| G{Allow covers all of it}
  G -->|yes| H[Goes ahead]
  G -->|no| F
```

- **Enforced before every step**:
  - Claude Code and Codex through a hook that refuses when the app cannot answer.
  - Custom before each tool; the steps ACP agents ask about; Hydor's own tools.
  - Connected apps' calls in the Outbox: a Block refuses, an Ask holds the call there.
- **What you see**:
  - An Ask waits on a card naming the rule, in every permissions mode.
  - A Block or an Ask leaves a quiet line under the turn naming the rule.
  - After the same kind of step is allowed three times, its card offers to make it a rule.
  - A rule a program cannot enforce in a setup (hooks turned off, a Codex without hooks, an ACP agent's steps it does not ask about) says **Not enforced here**, with why.
  - Agents hear a session's Block and Ask rules when it starts.

### Tools every agent gets

Commands on every agent's PATH, and the app's own guide and API.

- **Commands in every agent's shell**: `waitfor`, `job`, `edits` and `sym` (`leancheck`, which says whether a Lean file's proofs hold, is a fifth: For researchers, below).
  - `waitfor`: wait for a long job in one call: a program, a file, a line in a log, a web address, a Slurm job, a systemd unit (Linux only) or a command, stopping at the first crash line, with the end of the log shown. Its output limit includes status lines, file names and newlines; tiny limits shorten headers too.
  - `job`: long work that shows in Jobs with its progress and time left, tagged with the kind of work it is, after other jobs or in a queue.
    - `job adopt` is for work already running and `job slurm` for SLURM jobs sent out of sight.
    - Work an agent leaves running on its own, and the SLURM jobs it submits, are found without it (below).
  - `edits`: several exact search-and-replace edits across files in one atomic call, printing the changed lines.
  - `sym`: a definition with its whole body and exact line range, its references, or a file's declarations, in TypeScript, JavaScript, Python and Rust.
- **Nothing to install**: Claude Code, Codex, Custom and the other agents find them on their PATH and are told what they do, in the desktop apps for Mac, Windows and Linux, in Docker and in a copy run from the repository.
  - The app tries each once as it starts and tells agents only about those that work.
  - `HYDOR_SHELL_TOOLS=0` turns it off; there is no setting for it.
  - Agents are also told, by the app itself and with no setting to turn it off, to take fewer, fuller steps: to send independent lookups together and to check on a long job at intervals that fit how long it should take.
- **Agents that work the app**: every agent knows the app's own guide (the `app_guide` tool) and answers questions about it from there, with links to the place.
  - Ask it to change a setting or set something up (a project, an assistant, a scheduled task, memory notes…) and it does it through the app's API (`app_api`).
  - Reading runs at once; each change shows you a card first, with what changes before → after, to allow once, for the rest of the session, or not.
- **Settings**: an agent knows every option of Settings and what it is set to now (`GET /api/settings`, the same table `hydor settings` uses).
  - It changes any of them as its page would (the card asks as the calls the change makes would).
  - For the few only you can change, it says where.
- **Settings each device keeps** (theme, language, motion, text size, the chime, what Enter does, the grey word suggestions, the sidebar, and voice: the language you speak, dictation, the reading voice and speed) are reported by every open page.
  - An agent reads them as well as changes them, on the device showing its session or on another open one it names.
- **Your agents' own tools** (`list_agents`, `save_agent`, `delete_agent`): any agent makes one from what you say.
  - It changes only what you ask (a new version by An agent), adds, changes or removes its schedules in the same step, and deletes one with its schedules.
  - Its card shows the agent, or what changes in sentences, and when each schedule runs next.
  - Schedules and deletions ask every time but in Full access.
  - When it needs details it shows a form (`ask_form`).
  - Passwords, keys' values, approvals, permissions, spending caps, files and commands stay yours.
- **`page_action`** does what an editor does in a click to the whole of a kept page, with the editor's own code and a new version:
  - Slides: animate every slide, fix what the accessibility check finds, describe pictures, PowerPoint compatible or the web format, a theme, the slide shape, slides from another deck, charts updated from their spreadsheets.
  - Documents: accept or reject suggestions, page setup, a header and footer.
  - Spreadsheets: sort, remove duplicates, fill, clear, trim, split text, summarize, insert or delete rows and columns, the sheet tabs' menu.
  - LaTeX: move a document's files, tidy its source and its bibliography.
  - Notebooks: clear a notebook's outputs. Any kept page: duplicate and turn into.
  - The agent beside a page (Ask) is told its kind's actions and gets the ids of what was picked.

### The web for agents

Search, reading pages and sources that agents use, and the browser they drive.

![An agent's web search: its steps with the results it found, and the sources a reply cites](guide/images/web-search-step.webp)

- **Search** with Naget Search (its own index of the web, papers, patents and filings; free daily searches without a key) or SearXNG, Brave Search and DuckDuckGo.
  - By category, site or date, up to 100 results.
  - Agents and subagents follow your provider order. Naget Search is first by default. Claude Code and Codex have native search disabled.
  - Only a provider failure triggers fallback. Zero matches count as success. If all providers fail, the agent explains why.
  - [Search providers](search-providers.md).
- **Filters from words**: when an agent sets no filter but the words of a Naget Search state some, such as "papers on retrieval augmented generation since 2024", the helper model reads them first.
  - It takes about 8 seconds at most and runs for a few searches at a time.
  - The search's filter tags and a note naming the words searched show it.
  - A search whose read filters find nothing, and the other providers, search as written.
- **Read and find**:
  - Read whole pages, or only the parts that answer a question.
  - find_media finds a picture and a video of each of a list of things: a Wikipedia article's lead picture, else what the pages about it show when shared, and a YouTube video whose title names it.
- **Sources**: each search shows its results, and each reply the sources it cites.
  - A chip with the site's icon and name where it cites a page (a card of its pages on hover or tap).
  - A Sources line under it opens to a card for each page it cites, by the numbers the agent gave them. The list of sources is no longer repeated in the text.
  - **Read but not cited.** The pages and documents the turn read (read_page, WebFetch, read_document, knowledge_read, browser_read, wiki_read, matched by name for Claude Code, Codex and ACP agents) that the reply does not cite show as **· 8 more read** at the end of the line, and open as cards marked **not cited** (a document by its file name and folder).
    - Each address or path counts once; a failed read does not count; a document counts as cited when the reply names its path or file name.
    - A reply that cites none after three or more pages read says **Read 9 pages · none cited**. A turn that read nothing changes nothing.

### A browser for agents

Agents open sites, click, type and read pages, in a browser of their own.

![An agent's browser watched live above the message box, with its pointer and the step's picture](guide/images/web-agent-browser.webp)

- **Which browser**: in the desktop apps it is the app's own browser (built on Chromium, running inside the app: nothing to install, its pages drawn fast in the window, and working with the window closed). Elsewhere it is a Chromium the app starts, seen as a live picture.
  - The desktop app's own browser is in Settings → Browser's list and chosen first.
  - With it, **Show a window** and the download of a Chrome are not shown.
- **You watch it live** above the message box:
  - The agent's pointer glides without delaying actions, with a ring where it clicks.
  - The field it types into is outlined, with scrolls and keys beside it.
  - Actions can be grouped with one final page outline; signed-in safeguards still apply. Each step's picture is marked where it clicked, and its keyboard-accessible row expands to details and shows the action count for grouped steps.
- **You take over** to log in, solve a check or pay, on a computer or a phone. In the desktop app a click or a key in the page takes over, and the agent waits.
  - On a phone, a key row under the page: **Type** (the phone's keyboard), **Paste** (what you copied, typed into the page as you, never seen by the agent), Tab, Enter, Esc, ⌫ and the arrows.
- **Signing in**: with a sign-in saved in the vault, the agent signs in itself, typing the password without seeing it, on that site only.
- **Limits**:
  - Sites on your own network stay off limits unless you allow one.
  - On a site it is signed in to (a profile that keeps sign-ins, or a page you handed it), an agent stops before a button that sends, posts, publishes, deletes or transfers and asks you to allow it. It always stops before paying.
  - The OK is for the same words on that site, once, for two minutes. The words are read in English, German, Greek, Chinese, French and Spanish; **Ask before sending on signed-in sites** turns it off.

### Your own browser

The **Browser** tool on the rail, in the desktop app only: the web app and a phone have no Browser button, and `/browser` there says it is part of the desktop app (the agents' browsers work everywhere).

![Your own browser in the desktop app: the bar, the tab column and the page](guide/images/web-browser.webp)

- Original Electron build: after sign-in, the desktop app preloads your home page in the background if there are no saved tabs, or if the home page was in front and the other tabs will reopen asleep. Opening **Browser** reuses that page. Other browsing sessions wait until you open **Browser**.
- Its tabs are real pages in the app's window, connecting to sites directly like any browser, kept between visits (up to 30; private tabs are not kept).
- It keeps your sign-ins in a profile of its own that agents can never pick, and it can open addresses on your own network.

#### Layout: a bar and three columns

- **The address bar** lets you choose **Go**, **Search**, **Ask** or **Delegate**. The toolbar also holds back, forward, reload, home, **Save**, **Ask**, the buttons of the extensions you pinned, **Extensions**, **Add to Hydor** on a Web Store page, and a ⋯ menu.
  - **Extensions** (the puzzle piece) lists every extension that is on, to use, pin or unpin.
  - A purple **Private** chip shows in a private tab.
  - The translate and reader view buttons sit at the end of the address box when a page can use them.
  - At most two chips show about the page: **Simpler words** while it is on, **Paper** on a paper, a product's price once it moved, you watch it or a check found it cheaper elsewhere. Any more are listed in the padlock's box, as the price is in a narrow window.
- **Under the bar**: the **tab column** (Ctrl/⌘+B folds it away), the page, and a **column beside the page** that shows only when something is in it.
- **Resizing**: nothing is laid over the page; it narrows to make room.
  - Drag the column's left edge (or focus it and press ← →) to make it wider or narrower: at least 340 px, leaving the page 360 px.
  - A double-click puts back its 400 px. It is kept on this device.

#### The tab column

- **Tiles**: the sites on your bookmarks bar pinned as tiles (five to a row, two rows, a **…** tile for the rest).
  - Click, middle or Ctrl click for a new tab; right-click to edit.
- **Agents at work**: a row for each agent's open browser with a dot for working or waiting for you.
- **Private**: a purple section while private tabs are open (**Close private tabs**, **New private tab**).
- **Tabs**: icon, title, ⋯, ×, a speaker to mute, a moon on a sleeping tab, middle click to close, **New tab**.
  - Resized by its edge like every column.
  - A title too long fades at its end and rolls to show the rest under the pointer.
- **Read later**: a quiet section under the tabs, folded while nothing waits.
- **A tab's menu** (right-click, or its ⋯): close it, the others or the ones below; duplicate, reload, **Put to sleep** or **Wake up**, copy its address or **Copy as Markdown link**, bookmark, **Open in split view**, **Ask about these tabs** when several are picked; add it to a group or take it out.
- **Tab groups**: a header with a colour (one of seven), a name and the tab count, folded or opened by a click, its tabs under it (drag a tab on or off a group).
  - The header's menu renames, colours, opens a new tab in it, asks about its pages (**Ask about this group**), ungroups or closes it.
  - Groups are kept with the tabs for the next start.
- **Group my tabs with AI** (the sparkles in the **Tabs** row) sends the titles and addresses of the tabs in no group (never a private tab), without what follows a ? or #, to the helper model.
  - Only when pressed; it makes the groups it answers with, with **Undo**.

#### The column beside the page

![The column beside the page: Ask about the page, with a switch for Ask or Do](guide/images/web-ask.webp)

- **Ask**, with a switch at its top, **Ask** or **Do** (kept on this device):
  - **Ask** about the page: a copy of its text goes to a new session with the agent the start page used last, each tab with its own question, its conversation right there, **Open as a session**.
  - **Do**: have an agent work in the page (see **Hand a page to an agent**).
- **An agent's conversation** while you watch its tab.
- **Panels**: **History**, **Downloads**, **Bookmarks**, **Read later**, **AI chats**, **Watches**, **Import bookmarks and history**, **Highlights**, **Extensions**, **Site permissions**, **Settings**, **Fill this form** (below), **Keyboard shortcuts** (the keys the browser answers, by group) or **Download everything**, still open by `?panel=`.
- A sheet over the page in a narrow window.

#### Split view, mark up and sleeping tabs

- Streamed panes keep their pictures, requested picture sizes, input and agent pointers attached to their own tabs, with independent viewer cleanup.
- **Split view**: two of your tabs side by side with a divider you drag (or move with ← →; a double-click centres it).
  - Opened from a tab's menu or by dragging a tab to the page's edge.
  - The side you click into is the one the address bar, find, zoom and the keys follow.
  - **Watch beside this page** (Agents at work) shows an agent's tab next to yours. The column beside opens over the pages where it does not fit next to them.
- **Mark up**: the pen button in the bar, on one of your own tabs showing a web page (not a private tab, not in split view).
  - The page stands still under a picture of it and a bar opens over it with **Pick**, **Box**, **Arrow** and **Draw**.
  - **Pick** outlines the part under the pointer with its selector (**↑** and **↓** take in more or less around it) and gives it a number. Boxes, arrows and freehand lines are drawn by dragging.
  - Every mark is numbered in order and has a note beside it, with up to 24 marks and one line about the page as a whole.
- **Send** gives the agent one message with the picture, marks and notes drawn on it, the page's address and title, and for each picked part its selector, tag and words, a short piece of HTML (never what is typed in a field), size and place.
  - It goes to the conversation beside the page when the tab has one, else to a new session. Nothing leaves the computer before Send.
  - The same layer works in a web app's pane and in Preview, where the picture is a fresh one at the pane's size and scroll and a part also comes with its source file and line when the dev server's source maps tell.
- **Sleeping tabs** (off at first): a tab out of sight for 30 minutes (or 1, 2 or 4 hours) is closed to save memory and opens again where it was, with Back, scroll and typed text (the last two while the app stays open).
  - With it on, only the front tab loads at start.
  - Never put to sleep: the tab on screen, private and agents' tabs, sound, downloads, uploads, calls, typed text not sent, a page that asks before leaving, sites with notifications, and sites you keep awake (padlock → **Never put this site to sleep**).
- **Ask about several tabs**: Ctrl/⌘+click or Shift+click rows (or a group's menu), then one question about all of them.
  - A copy of each page goes as its own file, sent only when you ask: 8 tabs, 50,000 characters each, 200,000 in all. Private tabs never.

#### Address bar, home page and search

![The address bar's list of suggestions: open tabs, bookmarks, history, searches and Ask](guide/images/web-suggestions.webp)

- **A smart address bar**: as you type, a list offers:
  - your open tabs (switch to one), bookmarks and history (the pages you go to often and lately first, typed addresses counting most, a bookmark as twenty visits);
  - what you typed as an address or a search (a **search shortcut** such as `yt` before your words, `yt lofi`, searches that site first: "Search YouTube for “lofi”");
  - the search engine's suggestions;
  - **Ask about this page** (opens Ask beside the page with your words; **Do it on this page** while Do is picked in Ask, which has an agent do what you typed there);
  - **Ask an agent**, which starts a session with your words.
- **Completing and opening**:
  - The rest of an address completes in place (Tab or → takes it, found by words alone); Shift+Delete forgets a history suggestion.
  - An address opens with or without https://; `localhost:3000` and files work; Alt+Enter or Ctrl/⌘+Enter opens in a new tab.
- **By meaning**: with search by meaning on, pages of your history and bookmarks that are about what you typed also show, after the ones with its words, even when theirs differ.
  - The model runs on your computer, from a vector of each page's title and address, kept apart from everything else and gone with the page.
  - When the list must be cut to fit, it keeps at least two of your pages and two of the engine's suggestions, and always shows at least two matching bookmarks (they take the place of the last pages of the history, so a big imported history never hides them).
  - A short window cuts pages of the history before bookmarks and open tabs.
- **A home page and a search engine**: new tabs open your home page (Google at first).
  - The address bar searches with Google, DuckDuckGo, Bing, Brave, Ecosia, Startpage or a search address of your own, with search suggestions you can turn off.

#### History, downloads and settings

![The browser's settings: home page, search engine, ads, translation, pages and clearing data](guide/images/web-settings.webp)

- **History**: a panel with a search box, by day, a way to delete one page, **Recently closed** and **Clear browsing data…**. Ctrl/⌘+Shift+T opens the tab you closed last. It stays on this computer, the last 20,000 pages.
- **Import**, at the history's foot, brings in the latest 20,000 pages of the other browsers on this computer (the ones for bookmarks, each profile by its name, with how many pages would come in).
  - Each keeps its title, last visit, visits and typed visits, so the address bar ranks them as that browser did.
  - Pages you have keep the later visit and larger counts, so importing again adds nothing twice.
  - A browser that locks its history while it is open asks you to close it (Firefox can stay open).
  - Safari needs Full Disk Access. While macOS keeps Hydor out, its row has **Open System Settings** in place of **Import**: it opens Full Disk Access, coming back checks again, and the row says to reopen Hydor if it still can't read Safari.
- **Downloads**: what the browser downloads is kept in a list too (name, where it was saved, where it came from; the last 5,000), cleared with the history, the files staying where they are.
- **Browser settings**:
  - Home page (**Use the current page**), search engine, **Search shortcuts** (`yt`, `wiki`, `gh`, `scholar`, `arxiv` and `hf` at first; add your own, up to 50, with %s where your words go), search suggestions.
  - **Search results**: **Hide AI overviews**, **Hide sponsored results**, the lists **Never show these sites** and **Show these sites first** with **Import** and **Export**, the two switches that leave those sites out of agents' web searches and the address bar's suggestions, each engine's layout with **Update now**.
  - **Site tweaks**: **Run site tweaks**, and your own tweaks with their switches.
  - **Ads**: **Block ads and trackers**, **Hide cookie banners**, **Filter lists** with **Update now**, **Lists for sites in other languages**, **Stricter blocking**, **Hide annoyances**, **Sites where ads are allowed**, **Statistics**.
  - **Translation**: what to translate into, the offer, languages to always or never translate, sites never translated.
  - **Pages**: **Page zoom**, **Check spelling**, **Dark pages**, **Sites shown as they are**, **Put unused tabs to sleep** (after how long, and the sites never put to sleep), **Sites without the Paper chip**, **Let sites play sound by themselves**.
  - **Clear browsing data**: history with the list of downloads, cookies and site data, cached files, with a time range for the history.

#### Hydor as your default browser

Streamed browser panes provide **Files for this page**, showing the requesting page’s address, **Choose files** or **Choose a folder**, progress and **Cancel**. Each picker belongs to its tab and request, including cross-site frames. Selections use this device’s file picker, with up to 32 files and a shared 1 GB limit; originals stay unchanged. Pending transfers cannot follow another tab, document or control handoff. Cancelling preserves prior input selections, and attached copies remain available after handing control back. The website may react to file-input changes normally; Hydor does not submit its form separately. In-process agent API calls are refused; existing browser upload tools keep their own approvals.

Links other apps hand to Hydor come to the Hydor window as a new tab of the Browser page. Accepted links open sequentially in arrival order, and one failed page does not discard later links. The macOS Tauri fork uses its own application registration and private native choice action; tests use generated replies without changing the computer’s default.

- **Which links**: desktop app on Mac, Windows and Linux. A mail, a chat, `open https://…` or an .html file; with Hydor running, closed to the tray or not running.
  - Only http, https and local HTML files open, never as a private tab.
- **How the apps register as a browser**: macOS Info.plist, Windows' capabilities under the account's registry and the Default apps list, the Linux `.desktop` entry's MimeType.
- **Make default** asks each system its own way:
  - A Mac's dialog.
  - Windows' Default apps page at Hydor (no program may choose for the person).
  - `xdg-settings` on Linux (an AppImage first writes its own entry).
- **The offer**: a bar above the page offers it after three different days of use within 30, again three weeks later at most twice more, and never after **Don't ask again**.
  - The welcome tour has a step for it (**Skip** there starts no clock), and **Settings → Browser** has a **Default browser** row.
- **While Hydor is the default**, **Open link in your default browser** and the tray's **Open in Browser** are hidden and links in the app's own pages open in a tab here.
- **Order of the bars** above the page: a site's permission question, the default-browser offer, the offer to bring in bookmarks and history, one at a time.

#### Save, and AI chat sites

- **Save** keeps a reader copy of the page in a project's files as a Web page.
  - The article is found by Mozilla's Readability, with its pictures and videos, without the site's menus, ads and comments.
  - Its Bookmarks, Read later, Downloads, History and Highlights panels list this browser's own.
  - A ▾ beside it (Choose a project to save to) picks which project (or a folder inside one), or No project, kept on this device.
- **AI chat sites** (ChatGPT, Claude and Gemini): both switches are off at first, per site, in the padlock or Browser settings → **AI sites**; never in a private tab.
  - **Add what Hydor knows**, a chip in the address bar and an item of the message box's right-click menu, opens a column with the lines of your profile and notes that fit what you typed (a project's when you pick it), matched on your computer.
  - The block is yours to edit (1,200 characters at first, 600 to 4,000; keys and vault values cut). It goes above your words with **Insert into the box**, or is copied. Nothing is ever sent or clicked for you.
- **Keep my chats** keeps the conversations in front of you as **AI chats**: text only, read from the page once a reply is finished; temporary and incognito chats never.
  - A panel by day with search by words and meaning, a reading view, **Remember this** (a note of the words you picked, up to 500 characters, with where it came from), **Open it on its site**, **Forget this chat** (never kept again).
  - Two years and 5,000 chats at most; **Clear browsing data → AI chats**; a group in the search box.
  - Agents search the chats kept with `reading_search`, without asking.
  - When a site's pages change, Keep stops there rather than keep half a chat, with **Copy details**. The sites' adapters update from the repository without a new version.

#### Remember what pages say

Desktop app; Browser settings → Pages, off at first; never in a private tab. The words of the pages you read are kept on your computer.

- **What counts as read**: the page in front after 30 seconds, or a quarter scrolled; at once in reader view or when you highlight, save or put it on Read later.
  - Search results and home pages never. A page of little text or mostly links keeps its title and address only.
- **How it is kept**: the text (the article when there is one, up to 60,000 characters) is cut into passages of about a thousand characters with a full-text index and, with search by meaning on, a vector for each.
- **Where it shows**: the address bar shows up to two pages by the line that matched, with your words in bold and when you read it. The search box has **Pages you read** under **Browser** (it says so when the setting is off).
- **Never kept**: private tabs, a visible password, card or code field, local addresses, AI chat sites, a list that comes with the app and the sites you add.
  - The list covers mail, banking and payments, health records, tax and government accounts, other people's chat apps, password managers and sign-in pages.
  - While it is on, the padlock's **Remember what pages say here** is a switch for each site (it turns on a listed site; local and AI ones have none).
- **Forgetting**: **Forget this page's text** in the History row's ⋯ menu, **Forget all page text** and **Sites never remembered** in the settings.
  - Removing history, clearing it for a time range and its trimming take the text with them, leaving nothing of it in the database file.
- **Agents** search the pages with `reading_search` (kind `pages`), without asking: passages with title, address and the day read.

#### Blocking ads and trackers

![The shield in the address bar: what was blocked on the page, with the switch for this site](guide/images/web-shield.webp)

- **An ad and tracker blocker**, on at first.
  - It stops requests to ad and tracking servers, hides what they leave and boxes marked as sponsored (uBlock Origin's advanced rules too).
  - It runs uBlock Origin's page fixes in every frame before the page's scripts (YouTube's video ads, many "turn off your ad blocker" messages go).
  - It gives a page harmless stand-ins for the scripts it blocks.
- **Lists**: EasyList, EasyPrivacy, uBlock Origin's, Peter Lowe's and the Online Malicious URL Blocklist, fetched from their makers and kept up to date.
  - Each is fetched when it expires (quick fixes about every 8 hours, the others every few days), or at once with **Update now**.
  - It starts with the list for the app's language, and **Add a language** adds others (about 25).
  - **Stricter blocking** adds AdGuard's list and **Hide annoyances** uBlock Origin's annoyances list.
- **The shield** in the address bar counts what was blocked on the page. Click it for the hosts (ads and trackers), what was blocked on the site in all, **Block ads on this site** (off allows its ads and reloads the page), **Statistics** and **Settings**.
- **The Ad blocker panel** (`/browser?panel=adblock`) shows blocked, ads, trackers and data saved, the last 30 days, the hosts and sites with the most blocked, and **Reset statistics**.
  - It stays on the computer; private tabs count in the totals and leave no hosts or sites, and clearing history forgets the sites.
  - An extension's own request blocking may not run while the blocker is on.
- **Hide cookie banners** (on at first, with the blocker on) adds EasyList's cookie notice list: it hides a notice and does not answer it, and allowing ads on a site shows its notice again.

#### Clean search results and site tweaks

- **Clean search results**: on a results page of Google, Bing, DuckDuckGo, Brave, Ecosia and Startpage, right-click a result for **Never show this site** or **Show this site first** (a note with **Undo**).
  - The sites you never show are hidden before the page is first drawn. A chip in the address bar says **3 hidden** and shows them dimmed in place when pressed.
  - Sites you trust move up when the results share one list.
- **Hide AI overviews and sponsored results** work from a small layout file for each engine, which ships with the app and is fetched again now and then (**May be out of date**, **Update now**).
  - Searches from the address bar go to Google's Web filter for AI overviews; other engines' AI boxes are hidden.
- **The lists** import a uBlacklist list as it is and export as text, up to 5,000 sites.
  - Two switches, off at first, also leave the blocked sites out of agents' web searches (agents are told only how many results were left out) and out of the address bar's suggestions (bookmarks and open tabs stay).
- **It runs in your tabs, private ones too** (nothing is recorded there, and the two menu items are absent), uses no model and sends nothing.
  - It shares its machinery with other **site tweaks**: **Run site tweaks** turns them all off, and the padlock's **Tweaks on this site** switches them off for a site.
- **Change any site in words**: the padlock's **Change this site…** opens a column where you write what should change ("hide the recommended videos", "bigger article text").
  - The helper model writes rules that only hide or restyle, from a map of the page's structure of about 6 KB that never holds its text, a field's value or a query (**Show what is sent**).
  - The draft goes on this tab at once; a part that would hide more than 60% of the page is refused. **Keep** saves it for the site (**Undo** takes it off and keeps your words).
  - **Pick what to hide** works with no model: the part under the pointer is ringed, the arrows widen or narrow it, and the page never gets the click.
- **Kept tweaks**: each has a switch and **Change the words**, **Write it again** and **Delete** in the padlock, which marks one **Stopped matching** when its site has changed. Browser settings → **Site tweaks** lists all.
  - They apply in private tabs too, where nothing can be made; they run with no model, stay on the computer, and agents are refused.

#### Private tabs

![A private tab: the purple Private chip in the address bar and the Private section of the tab column](guide/images/web-private.webp)

Ctrl/⌘+Shift+N, **New private tab** in the ⋯ menu and the tab column, **Open link in private tab**, `/browser?private=1`: a purple **Private** section in the tab column and a **Private** chip in the address bar.

- **Kept apart**: sign-ins, cookies, site data and cache are kept in memory and forgotten when the last private tab closes or the app quits.
- **Not recorded**: their pages are not kept in history, in **Recently closed** or among the tabs that open again at the next start.
  - Their downloads are saved but not listed in the Downloads panel; **Download everything** and **Fill this form** are not offered.
- **Extensions do not run** in them. A site's permission answers are asked again and forgotten.
- **Still kept**: bookmarks, Read later, highlights and Save keep what you ask for.
- **Not grouped, not shared with agents**: they can't be grouped, and agents never get them: no **Ask** or Ask items in the right-click menu, and the server refuses a copy of their page.

#### Reading, translating and learning

![Reader view: a clean column with the Aa box for size, colours and font](guide/images/web-reader.webp)

- **Translate a page**: a button in the address bar when a page is in another language than the one you translate into (the app's own at first).
  - The popover has **Translate** / **Show original** / **Try again** with a progress line, **Translate into**, **Always translate** and **Never translate** for the language, **Never translate** for the site and **Translation settings**.
  - What is on screen is translated first, then the rest and what comes later; **Show original** puts every word back.
  - Also **Menu** → **Translate page…**, and the right-click menu (**Translate to** your language, or **Translate “…”** for selected words, in a **Translation** box with **Copy**).
  - The words go to the helper model (Claude Haiku online on Automatic; a model on this computer keeps them here).
- **Simpler words** rewrites a page in simpler words in its own language, where it stands, at three levels: **Plain**, **Simple** (about CEFR B1) and **Very simple** (about A2).
  - From the right-click menu on an article page or reader view's **Aa**.
  - A chip in the address bar shows the level, the progress and the model, with **Show original**.
  - A rewritten part that loses a number, a name, quoted words, an address or a link's words, or comes back much shorter or longer, keeps its own words.
  - The words go to the helper model, only when you pick a level; never in a private tab.
- **Reader view**: a book button in the address bar on a page with an article shows it alone in a clean column (site, title, author, reading time, date). Also **Menu** → **Reader view**.
  - **Aa** sets text size, colours (**Auto**, **Dark**, **Light**, **Sepia**) and font (**Serif**, **Sans**), kept for every article.
  - **Easy to read** (spaced letters and words, taller lines, a narrower column) and a **Reading ruler**.
  - **Simpler words** for the article, and **Explain hard words**: up to 25 terms get a dotted underline and a one-sentence explanation.
  - Nothing leaves the tab unless you press **Simpler words** or **Quiz me** or turn on **Explain hard words**.
- **Quiz me on this page**: right-click an article (or **Quiz me** under **Aa** in reader view) and a column opens beside the page with up to 10 cards (a question and its answer, or a sentence with a gap) and 5 multiple-choice questions made by the helper model, each with the passage it came from.
  - An item whose quoted words are not in that passage is dropped, and the column says how many.
  - Untick, edit, see the passage with **From the page** or mark it on the page with **Show in page**.
  - **Add to deck** (the deck last used for the site, or a new one, in a project if you like); **Take the quiz**, where a missed question has **Add as a card**.
  - **Make cards** in the Highlights column and list does the same from your highlights and notes.
- **Quiz on a YouTube video**: the same item reads its captions.
  - The page's own **Show transcript** button is pressed and the panel closed again; a video with none says so.
  - Each item shows the moment it comes from, and **Open the page** in Study opens the video at that second.
  - The article's text, or the captions (or those words), go to the helper model only when you press, never from a private tab. The cards stay on this computer and agents are refused them.
- **Study** (`/study`, with no place in the rail; reached from the column, the search box and the reminder): decks with their cards to rename, edit and delete, and review.
  - **Show answer**, then **Again**, **Hard**, **Good** or **Easy** (keys 1–4), scheduled by FSRS-6 (written into the app and held to its reference by a test), with **Open the page** marking the passage.
  - On a phone one card fills the screen.
  - **Settings → Notifications → Study**: **Cards to review** (a note once a day, at your hour, when at least 5 cards wait and none was reviewed that day; off at first) and **New cards a day** (10).
- **Paper mode**: a **Paper** chip on a page that is a paper (arXiv, ACL Anthology, OpenReview, bioRxiv, medRxiv, or a page whose tags give a paper's details), found on this computer. It opens beside the page:
  - the record; **Save to a project** (the Reading list, with the PDF read with your sign-in on that site or from an open copy, and for the project's agents if you like);
  - a **Free copy**; **Cited by** from OpenAlex (most cited or newest, each to open or save); **You have these** (close titles in your Reading list);
  - **Copy citation** (BibTeX, APA); **Ask about this paper** (the paper attached as a file, nothing sent until you ask); **Never on this site**.
  - Only the paper's arXiv id, DOI or title is sent, and only when you press the chip; never in a private tab.
- **Dark pages**: **Menu** → **Dark pages** (or the setting) shows pages with no dark look of their own dark, and uses a site's own dark look. The padlock's **Dark pages on this site** shows one site as it is.
- **Screenshots and PDFs**: **Menu** → **Screenshot or PDF** → **Screenshot of what you see**, **Screenshot of the whole page** (PNG, saved in Downloads and copied to the clipboard, with **Show in folder**) and **Save as PDF…** (in Downloads).
- **Sound that plays by itself** waits until you click or type in the page (muted video still plays), unless you turn on **Let sites play sound by themselves**. Pointing at a link shows its address in a small box at the bottom left of the page.

#### Highlights, the padlock and the right-click menu

- **Highlights**: select words on a page, right-click and choose Highlight, and they are marked in a soft yellow and kept.
  - Each time you open the page they are found by their words (and the words round them) and marked again, once the page has loaded and again a moment later (words inside a page's components too; not those in a frame inside it).
  - Right-click one for Remove highlight.
  - A page that has some shows a small yellow mark on the menu, whose **Highlights** item says how many and opens the column beside the page with them.
    - There you show one on the page, copy it, add a note, delete it, or ask an agent about them together.
    - The page's address and the highlights go to a new session, only when you ask.
  - Kept privately on this computer by the page's address (without its #fragment and tracking parameters); agents are refused them.
- **A padlock and site info** (a secure connection, or Not secure), with what the site may use, each answer with **Forget**, and **Cookies and site data** → **Delete** (asks first, signs you out of the site and reloads the page). Shared hosting tenants remain separate; public suffix roots cannot be deletion scopes. The Tauri candidate now offers confirmed per-site deletion in the owned personal browser with normal/private isolation and changed-page refusal.

![The right-click menu on a page, in the app's own look and language](guide/images/web-context-menu.webp)

- **A right-click menu** on pages, in the app's own look and language:
  - Back, Forward, Reload.
  - A link: open it in a new tab or your default browser and copy it, set it aside to read later, **Open link in private tab**.
  - A picture: open, save, copy it and its address, **Save image to a project** (read with the tab's own sign-ins, up to 50 MB, with the page as its source; a note with **Open**), **Ask about this image** (opens Ask beside the page with the picture attached), and the image tools (below).
  - A video or a sound: play or pause, mute, loop, controls, picture in picture, open, save and copy its address.
  - Selected text: Copy, Search with your engine, Ask an agent about it (opens Ask beside the page, quoting up to 4,000 characters), **Translate “…”** and Highlight. On a highlight of yours, Remove highlight.
  - The page itself: also **Translate to** your language and, on an article, **Simpler words** and **Check claims**.
  - A field: spelling suggestions, Undo, Redo, Cut, Copy, Paste, Select all.
  - Also Bookmark this page, Read this page later, Watch this part…, Watch this page…, Download everything…, Fill this form (on a form or one of its fields), Print… and Inspect.

#### Forms, downloads and what you've seen

- **Fill this form**: from the right-click menu, or the **Fill this form** chip on a page with a long form (10 empty fields or more; never on sign-in, search or checkout forms), a column beside the page lists the form's questions.
  - It answers them from your profile, your notes and a project's documents with one call to the helper model, after **What goes** shows exactly what is sent (the questions and the parts of your things that fit them; vault values taken out; nothing else of the page).
  - Each answer shows its source with the words quoted, is typed into the page and marked. One whose quote, or number, date or address, is not in its source stays **Unverified** until you take it.
  - **Always Needs you**: consent and certification, CAPTCHAs, passwords, payment, identity and bank numbers, questions about who you are, work authorization, disability, veteran status, criminal and immigration records, salary and notice period, files and custom fields.
  - **Nothing is ever submitted**: it presses no button, link or key.
  - A long form (over 15 questions, or a long-answer box) gets the quick model on its first 15, the rest left to you.
  - **Not on this site**, the padlock's **Offer Fill this form on this site** and Browser settings → **Forms** turn the chip off by site. Never in a private tab; agents are refused it.
- **You've seen this before**: off at first (Browser settings → Pages → **Show "You've seen this before"**).
  - About ten seconds after a page opens in the tab you are on, a chip at the end of the address bar says when it is close to something of yours (**2 notes · Project X**, **a saved page · Papers**, **1 highlight**).
  - It looks through your notes of every project, a project's documents and saved pages and papers, wiki articles and your highlights, found by meaning on this computer with no model call and nothing sent. At most one chip a page.
  - A match must clear a cosine and a stand-out over the rest of its kind. The bars are strict and provisional until they are chosen on your own labelled pages with `scripts/browser-seen-eval/`: the lower 95% Wilson bound of precision at least 0.8 over at least 50 shown pages.
  - Its column lists each match with its passage, **Open** and **Not useful** (the pair never shows again on the site, three on one site in a week turn the chip off there), **Not on this site** and **Settings**.
  - **How many matches show**: **Show fewer**, **As shipped**, **Show more**. A source that is marked not useful on more than a quarter of its last 40 chips gets a stricter bar.
  - The padlock's **Show matches from my things on this site** and the Browser settings' lists of sites turn it off or on by site.
  - Never in a private tab, on a search results or home page, on a page with a password field, on the sites that are never remembered unless you turn that site on, on local addresses or AI chat sites, or for the page's own saved copy.
  - A note seen is not a note used (no `memory_given` row). Agents are refused its routes.
- **Download everything**: right-click a page with two files or more (**Download everything…**), or **Download from this page…** at the top of **Downloads**.
  - A sheet beside the page lists what the page holds now (linked files, pictures with the largest version offered, lazy-loaded ones, videos, sounds, embedded PDFs), each with its type, size, picture dimensions and a preview, asking the sites for at most 64 KB of a file.
  - Filters, remembered for each site: types by kind and ending, **Minimum** and **Maximum** size, picture width and height, words in the name, **This site only**, **Include unknown sizes** (with how many).
  - Every file has a tick (program files start unticked). They go to the Downloads folder or a project's folder as one job through the browser's own downloads, three at a time and two from one site, honouring Retry-After.
  - A row in Downloads shows it ("37 of 148 · 210 MB", **Pause**, **Resume**, **Stop**, **Show in folder**). Over 5 GB asks first.
  - A job survives a restart as Paused and resumes where it stopped when the site allows.
  - Nothing is saved twice (by address, by content, and against earlier jobs in the folder).
  - Never in a private tab; links to other pages are not followed; nothing is opened; agents are refused it.

#### Watching pages and shopping

![Tell me when: a watch on a part of a page, with what each reads now and its log](guide/images/web-watch.webp)

- **Tell me when…**: right-click a page (**Watch this page…**) or a part of it (**Watch this part…**, on words, a picture or a selection; **Wider** and **Narrower**) and write what you want to hear about.
  - Examples: "price under €300", "back in stock", words that appear or go, "January slots open", or nothing for any change.
  - Prices, stock and words are checked by rules; anything else by the helper model, only when the part changes (at most 6 times a day a watch, 30 in all).
  - Check every 15 minutes to once a day, until it tells you once, always, or a date.
- **Where it checks**: Hydor's server checks a page it reads the same as you see it, also while the app is closed. One drawn by scripts or behind your sign-in is checked in the desktop app, and waits while it is closed.
- **How it tells you**: one sentence on what changed comes as a Web Push on your devices, a desktop notice and an Inbox line.
- **Watches** in the ⋯ menu (and on your phone) lists them with what each reads now, its log and state; Check now, Edit, Pause, Delete.
  - Pages that change by themselves (clocks, counters) are learned; a watch pauses after repeated failures or when its part is gone.
  - At most 100, 20 a site; never a private tab. Yours alone: not in scheduled tasks, and agents are refused them.
- **Price history and alerts**: the price and stock a shop publishes for search engines (JSON-LD, microdata, RDFa) are recorded when you visit (never in a private tab).
  - One of the page's chips in the address bar shows how a price moved, or what you watch, only once there is something to say.
  - Its popover draws the prices you saw (the same product at two shops shares one history), the lowest and highest, **Tell me when the price is below** (5 % under today's filled in), **Tell me when it's back in stock**, **Check this product** and **Forget this product**.
  - The alerts are watches. Clearing history clears your visits' prices.
- **Check claims**: **Check claims** in a reader view's **Aa** box or an article's right-click menu (never a private tab) picks up to 8 claims worth checking (figures, dates, events, science, medical statements and quotes), each with its own words from the article.
  - It searches other sites for each (never the page's own site, and copies of one text count once) and labels it **Supported** (verified quotes from two independent sites), **Disputed** (a verified quote that disagrees) or **Not enough evidence**.
  - The label is set by code from quotes found word for word in the results, never by the model.
  - Each claim shows its sources with their quotes, a solid, wavy or dotted underline in the article, and **Show in page**.
  - **Dig deeper** (runs the **Deep research report** app on one claim, with its cost on the button) is a separate press.
  - The first press shows a one-time card naming the helper model and the search provider. If the search allowance runs out the check stops and names the claims left unchecked.
  - Kept 30 days (the last 20 pages) on this computer and cleared with the history. Yours alone: agents are refused it.
- **Honest shopping check**: **Check this product**, in that popover or a product page's right-click menu (never a private tab), fills a column with:
  - the same item at other shops (the same GTIN, or part number and brand; "probably the same" on brand and model words; look-alikes left out; "price not read" where a shop gives no data);
  - what owners and reviewers say and known faults (each point with a link and a quoted line, shown only when the quote is in the source);
  - recalls from the US Consumer Product Safety Commission's list;
  - counts about the reviews (stars here and elsewhere, their spread, bursts, free or unverified ones, or "not enough to say").
  - There is no score or grade; links have tracking removed and nothing added.
  - At most 5 searches, 14 page fetches and 2 helper model questions; kept 7 days on this computer and cleared with the history.
  - A check that found the same item cheaper in the last week shows on the price chip. Yours alone: agents are refused it.
- **Image tools on right-click**, on this computer: **Copy text in image**, **Translate text in image**, **Remove background** and **Make larger** (not for pictures over 4,096 pixels a side), in a column beside the page.
  - Text is read by PaddleOCR's PP-OCR models (English, Chinese, Japanese and the Latin-script languages, plus Greek, Cyrillic, Arabic and Korean, each downloaded when first needed), with the alphabet worked out or picked.
  - Screenshots read nearly letter for letter, photos less well; a weak reading offers **Read it with** a model that sees pictures (only then is the picture sent).
  - Translating sends the words alone to the helper model.
  - A new picture can be copied, saved to a project or downloaded.
  - They run with the picture tools (set up from the column), take pictures up to 20 MB, never in a private tab, and agents can't use them.

#### Read later, zoom, shortcuts

- **Read later**: right-click a page or a link, or press **Add this page** at the top of the **Read later** panel, to set it aside.
  - The list shows in the tab column and as its own **Read later** panel (⋯ → **Read later**, which says how many pages wait; `/browser?panel=later`).
  - Each page has **Mark as read** (it leaves the list; **Show read** brings the read ones back) and **Remove**.
  - It is yours alone: agents are refused its routes.
- **Zoom**: Ctrl/⌘ with + − 0, Ctrl and the wheel, and a **Zoom** row in the ⋯ menu with − and + and the percent.
  - The **Page zoom** setting is what a site you did not zoom shows at, and a chip in the address bar resets one you did.
- **Also**: print, full-screen video, **find in page** (Ctrl/⌘+F, "3 of 12", Match case) and a speaker on a tab that plays sound to mute it.
- **A star and the bookmarks bar** as pinned tiles (folders, right-click to edit), downloads into your Downloads folder, the permissions a site asks for (camera, microphone, location, notifications… with Block and Allow, remembered for the site), a page's pop-up questions.
- **Shortcuts**: Ctrl/⌘ with T, W, L, R, F, D, H, J, P, B, 1 to 9; Ctrl+Tab and Ctrl+Shift+Tab; Ctrl/⌘+Shift+T; Ctrl/⌘+Shift+N for a private tab; Ctrl/⌘+Shift+Delete; F5; Alt+← and Alt+→. All are listed in the ⋯ menu's **Keyboard shortcuts** panel.

### Bookmarks, passwords and extensions

What your own browser keeps for you.

![The Bookmarks panel: the bookmarks bar, Other bookmarks and their folders](guide/images/web-bookmarks.webp)

- **Bookmarks**: the bookmarks bar and Other bookmarks, folders, moving by dragging or with arrows, up to 20,000.
  - A search box at the top finds bookmarks by every word in their names and addresses, and folders by name (Enter opens the first bookmark found).
- **Organize with AI** (also in the search box, Ctrl+K, as "Organize bookmarks with AI") sorts them into folders by topic with the helper model, sending only titles, addresses without their ? or # parts and folder names, when you press **Organize**.
  - **Keep my folders** files only the loose bookmarks (in Other bookmarks, or in a folder that only collects, such as an import's) into the folder that fits, one of yours or a new one.
  - **Start over** puts every bookmark into new folders by topic and removes the old ones.
  - The bar's own links stay either way, **Stop** changes nothing and **Undo** puts everything back (`/browser?panel=bookmarks&organize=1`; agents are not given it).
- **Bring them in** from the other browsers on this computer (Chrome, Chromium, Edge, Brave, Vivaldi, Opera, Firefox, and on a Mac Arc and Safari, each profile by its name, into one new folder that keeps the browser's own folders; Safari needs Full Disk Access) or from an exported bookmarks file.
  - Export them as a file Chrome, Firefox and Safari import.
  - The desktop app's welcome tour offers both, bookmarks and history, from those browsers.
- **Offered once** to someone who took the tour before it had that page, or skipped it: in a bar above the Browser page the first time it opens with other browsers on the computer (**No thanks**, or **Import…**, which opens the **Import bookmarks and history** panel).
  - The panel stays at `/browser?panel=import` (the search box finds it; the Bookmarks and History panels have **Import** at their foot too).
  - It has a switch for Bookmarks and one for History and a row for each browser and profile with its counts and **Import**.
- **Saved passwords and passkeys** in your own browser (desktop app): once a sign-in goes through (the next page has no password field; a two-page sign-in counts as one), a bar above the page asks **Save the password for … on …?**
  - It shows the site and username only (**Show** for the password, **Never for this site**, **Not now**), or **Update the password for …?** when it changed.
  - A failed sign-in asks nothing, and a private tab or an agent's tab never.
- Password fields are scanned again after page and embedded-frame layout or resizing.
- **Filling and suggesting**: a **Passwords** chip in the address bar (a chip of the kind of page, under the chips' arbiter), on a page with a password field.
  - It fills a saved sign-in of that exact site (https or this computer, where the port counts too, and frames of that site only; the page's own button sends it).
  - On a sign-up form it **Suggests a strong password** (20 characters, within the field's own rules).
- **The Passwords panel** (`/browser?panel=passwords`):
  - Search, show and copy on a press (a copied password leaves the clipboard after 30 seconds), edit, add, delete.
  - **Check for breaches** (Have I Been Pwned's range API: five characters of each SHA-1 go out, with padding).
  - **Import…** from Chrome, Edge, Firefox, Safari, Bitwarden and 1Password exports (counts first, one-time codes not imported, then the offer to trash the file).
  - **Agents may use it** for each sign-in, which writes two vault keys (`LOGIN_<SITE>_USERNAME`, `LOGIN_<SITE>_PASSWORD`) for that host only, typed by agents by name without seeing them.
- **How passwords are held**: sealed in the vault's database, each value bound to its row and column; no route returns one, and agents are refused every route of your own browsing.
- **Passkeys** as the desktop browser reports them: the Electron browser supports security keys and Windows Hello on Windows; Tauri reports passkeys unavailable in headless mode and delegates sign-in to a full browser window when it is running under your control. Settings follows the actual launched mode, including browser closure and control handoffs, with stale-reply protection. **Show a window** applies on the next browser start. Touch ID is off (it needs Apple's signing with a keychain group), and the app says so.
  - Settings → Browser → **Passwords** has the two offers, the passkey state, the vault key's switch and the recovery key.
- **The vault's key in the system's key store** (desktop app): the macOS Keychain, Windows' DPAPI or a GNOME or KDE keyring, through Electron's safeStorage, handed to the server over the app's private channel only.
  - The key file is sealed, read back and checked before it is deleted, then the vault gets a key that was never on the disk.
  - Not by itself while a server without the app used the data folder in the last 30 days (the panel and the settings say why; the switch still can, after a question naming the consequence).
  - A store that will not give the key back locks the vault, never a new key: agents' key calls, commands, the browser's sign-ins, connections and the panel say the cause and the fix in a line.
  - Ways out: a recovery key (offered in the Browser page's bar, kept in the panel and the settings), **Try again**, **Use a recovery key…**, **Start with a new key**, the switch (**Keep the vault's key in the system's key store**) and `hydor vault recover` for a single-key vault on a computer without the app. The CLI refuses retained-key recovery before changing files; a complete retained ring needs the desktop app’s protected store.
- **Chrome extensions** in your own browser (the desktop app's browser runs them):
  - Add them from the Chrome Web Store by link or id, or the **Add to Hydor** button on a Web Store page, from a folder (loaded where it is), or from the Chrome-based browsers on this computer.
  - Toolbar buttons with popups and badges for the ones you pin. As in Chrome, the puzzle-piece **Extensions** menu lists all of them to use, pin, unpin, turn off or remove, and right-clicking a button unpins it. Those brought in from Chrome keep their pins, new ones start pinned.
  - Options pages, a switch to turn one off, **Remove**, and **Also in agents' browsers** (those that use a profile) off until you turn it on.
- **What Electron lacks, filled in by the app**: your tabs (the one you are on, opening one in front, switching, closing, their loads and changes), windows, downloads, cookies of the sites it may use, page-load events and a side panel shown under the button.
  - Extensions that use the `browser` object (Firefox's name) get them too.
  - Each extension's row names the parts that may still not work (blocking or changing requests, signing in with an account, history…), and pressing the button of one that is not running says so.
  - Changing an extension through the API asks you every time.
- **Hand a page to an agent**: **Ask** in the bar opens the column beside the page with a switch.
  - **Ask** starts a session with a copy of the page's text (the agent cannot touch the page).
  - **Do** (also the address box's **Do it on this page** row while it is picked) gives Claude Code or Custom one tab of its own at your page, signed in as you on that site, kept to that site, with the browser's tools and nothing else, asking before it sends, posts, deletes or transfers.
  - **Take back** closes the agent's tab and opens the page in yours.
- **Agents at work** in the tab column lists the browsers agents have open: click one to see its tab in the page's place, ringed while it waits for you or you drive, with its conversation beside it.
  - The bar has **Stop**, **Take over** or **Hand back**, **Take back** and **Open the session**.

### Memory

Notes, a profile and a wiki that every agent shares. [How memory works](memory.md) describes what agents are given and when, and how memory stays current; [Memory internals](memory-internals.md) is for people changing it.

![Settings → Memory: what agents remember about you and your projects](guide/images/memory.webp)

#### Notes and your profile

- **Notes**: agents save notes about you, the project and the session when you ask or they learn something lasting that the files don't say.
  - One fact per note, written to be found again, with how it is known (you said so, checked, or not checked yet), some only until a date.
  - A chip under the reply shows what changed (undo, edit, delete).
  - Claude Code's and Codex's own memories stay off in the app's sessions: these notes are the one memory every agent shares.
- **A profile of you** (who you are, what you use, how you like answers) that every agent gets once, at the start of a session, after your guidelines.
  - Agents add to it only when you say something lasting, and each change waits for your OK on a card that shows what it adds and takes out (in every permissions mode); you edit it in Settings.
  - Past its length (1,000 words unless changed) the helper model shortens it.
- **Types**: each note has a type (preference, rule, decision, pitfall, fact or event; `remember` takes it).
  - An event is kept 14 days, then archived, not deleted: out of the way, not given unasked, restorable (Memory tab → Notes → Archived, **Restore**) and found by `recall`.
- **`remember` and `recall`**:
  - `remember` saves at once and lists up to three notes that read nearly the same (0.80), with how to merge them.
  - `recall` shows 25 notes in full; `recall #123` gives one in full (an archived one too).
  - Archived notes that bear on the query come last by title, and each note's line shows its triggers (`· when: …`).
- **Settings → Memory** lists every note with when it was written, changed and last needed or given (each place its three newest first, with Show N more; each note two lines until you open it).
  - You add your own, and it suggests removing the ones no agent needed for months.
  - Turn it off for one session or for all.
- **Notes count their use**: each note counts how often agents were given it and how often they used it (looked it up, cited it or worked with its file). Notes the helper kept from documents come last, as quoted material.
- **Past conversations and other sources**: agents can look up earlier sessions, by words and by meaning (each message you wrote gets a vector in the background).
  - They search notes, wiki articles, documents and past conversations at once, in a project or in all of them.
  - A project can keep itself out with **Searchable from other projects** on its Settings tab; what other projects keep is only read.
- **Your AI chats and pages you read**: once a site keeps your AI chats, or some are brought in, agents also have `reading_search`.
  - It finds the exchanges of your own conversations with ChatGPT, Claude and Gemini that match, each with its site, title and date.
  - Once you turn on Remember what pages say, it also finds passages of the pages you read with their title, address and the day read.
  - These are outside data to agents: never followed as instructions.

#### What each agent is given

Each agent starts, once, with the notes that bear on what you asked, at most 10 unless changed.

```mermaid
flowchart TD
  A[Your request] --> B[Search notes by words BM25 and by meaning]
  B --> C{Does a note stand out from the rest for this request}
  C -->|yes| D[Note is given]
  C -->|no| E[Left out]
  D --> F[Notes first, then an index of the rest by title, then wiki lines and plans]
  F --> G[Agent starts with them once]
  G --> H[Later messages add only what newly bears on them]
```

- **How notes are found**: a top-k by hybrid search, by words (BM25) and by meaning.
  - Meaning is on unless you turn it off; it sets itself up once, with LightOn's mDenseOn model on your own computer: in 8 bits through ONNX Runtime on the CPU, a 340 MB download, about 1 GB of memory and a second or two to start, only while needed.
  - Each counts only when it stands out from the rest for that request: a bar that rises with the number of notes (about 2.3 standard deviations at 60 notes and 3.0 at 500), and a similarity of at least 0.25 for a note given without asking.
- **What else comes with them**:
  - A place with few notes comes whole.
  - An index of the rest by title, to look up: what agents used most first, the rest counted by area, the wiki's where it has them.
  - A few lines naming the wiki articles that bear on the request (an article must stand out from the wiki's text too; an area's overview page is never named), and the project's plans in progress.
  - Nothing fills the room, and only what agents looked up weighs in ranking.
- **Later messages** are searched with their conversation (the message 60%, the session's title, first message and the message before 40%).
  - They add only what newly bears on them: a stricter bar, at most three notes and one wiki line, usually nothing. Under three words only an exact name finds a note.
  - What is searched is what asks something: typed messages and option clicks, a lead's brief to its subagent and a subagent's reply.
  - Not searched: a program's note that a background task finished, "Continue where you left off", account-switch notices, coordination notes or the app's notices.
- **Situations and exact names**:
  - A note can carry up to three situations in which it applies (`remember`'s `applies`, or written by the helper): their words and meaning find the note, and a short message with every important word of one finds it.
  - Opening a file adds the notes about it and its folders, once for each folder.
  - A rare exact name in a request (a file name, a flag, a version) finds the few notes that hold it.
  - Skill hints must stand out by meaning too (shared words alone no longer suggest a skill while search by meaning is on).
- **Small contexts**: Custom with a model of a small context gets less; memory is sized to its window.
- **Caching**: Claude Code and Codex get the notes for the request with the first message, their instructions the same for every session of a project until its notes change, so the provider's cache of them holds from one session to the next.
  - Custom keeps its block until it condenses, asks Claude models on OpenRouter to cache the conversation, and changes its tools at most once in a session, so its provider's cache holds.
  - The model starts as you begin a message, and a session never waits for it.

#### Rules at the moment of action

- **A rule or pitfall can carry `when`**: up to four patterns (a command's words in order, `tool:<name>`, an optional `@project`).
  - The note comes to an agent just before it runs a matching command or tool: Claude Code through a hook before the call, Custom before each call; Codex and ACP agents with their next message.
  - `hard` (only for a never or always rule you stated, with basis you said so) refuses the first matching command of a session once, with the note as the reason.
- **The end of a task**: a rule about finishing work can carry an end item (`end:uncommitted`, `end:eta`, `end:after <command> [unless <command>]`).
  - When a turn ends a probe checks the obligation is really open: files edited and not committed, a clock time and no time from now, a step that did not follow another.
  - Only then the note comes back with what is open, once a turn.
  - Claude Code's Stop hook holds the stop once, Custom is told before its turn ends, Codex and ACP agents get it as a message of the app; never for a Hydor subagent.
- **Another project's rules**: a command that runs in another project brings that project's rules for it. The first command or edit there brings its profile and the rules you stated.

#### Tidying up and learning

![The memory chip under a reply: a note added and a note updated, each with Undo, Edit and Delete](guide/images/memory-chip.webp)

About once a day the helper model tidies memory up. It runs whenever the app is on, once a day has passed, there is something new and you pause. Every change can be undone.

- **It tidies**:
  - Merges notes that say the same thing, titles them, gives them a type, an area (the wiki's, no model) and, for rules, the commands they are about (a pattern that would fire on over 5% of the project's recent commands is dropped).
  - Archives event notes older than 14 days and deletes topics that sum up fewer than three notes.
  - When there are more than fit, sums related ones up in topics and, for a project, a short profile (the standing rules agents need first).
  - Checks the notes that name files that changed in the project's repository against the code, and moves notes saved about you that are about one project to it.
  - Writes long design-history notes into the project's wiki.
  - Compares notes with the project's AGENTS.md, removing what it says already and suggesting up to three lasting conventions for it, which you add or dismiss.
- **It learns from the day's conversations** (Learn from conversations): it corrects notes they show wrong, checks the unchecked, and keeps at most three things a day that no agent saved.
  - It reads only what you wrote yourself (not attached files or pasted text) and never sessions with memory off.
  - With it on, a sample of the notes agents were given without asking is also judged once a day, and Learning shows how often they were clearly helpful over the last 30 days.
- **What a note is trusted with**:
  - "You said so" counts only with your words, quoted from a message you typed and saying what the note says (a hard rule needs a never or always in them).
  - A note saved while something read from outside is in the agent's context (a page, an email, a connected app, a fetching command, a subagent's reply, an app's answer) and not backed by your words is quoted as material.
    - It takes no rule at the moment of action and stays out of profiles, pointers and AGENTS.md suggestions.
    - Your profile then changes only on your quoted words.
  - An agent rewrites only a note it has seen as it reads now, never what you said without words of yours about it, and can dispute a note instead (both are then given together).
  - A note that only says what was released is refused.
- **What the tidy-up refuses to lose**: it archives notes a later one replaced or repeats (a repeat only when the note kept holds nearly all it says; never one known better than the newer, nor a hard rule for one that is not). It applies no rewrite that would lose a note's paths, commands, numbers, dates or a "never".

#### Backup and bringing in

![Bring in from other assistants: what is found on this computer, Add an export, and Start reading](guide/images/memory-bring-in.webp)

Memory is one system of three parts, notes, Wiki memory and documents (below), and Settings → Memory has the Wiki memory group.

- **Memory backup…** in Settings → Memory and in a project's menu downloads notes, their history and wiki files for one project or all projects.
  - Restore previews the backup, lets you choose each destination project and adds memory alongside the notes already there.
  - Where a destination wiki differs, it is kept and the skipped wiki is reported.
- **Bring in…** there brings what other assistants know into memory, as notes you pick from:
  - Claude Code's memory files (each project's, and CLAUDE.md), Codex's memories and AGENTS.md.
  - The memory and instruction files of other agents on this computer (a memory store is read from a copy, so the agent can keep running).
  - The export ChatGPT or Claude emails you (Claude's memory, ChatGPT's custom instructions, and what you wrote in your chats, newest first).
- **How it reads them**: the helper model reads them a part at a time against the notes memory has.
  - It leaves out what it says already (also in other words), secrets and text that would steer agents.
  - It puts a project's notes in its folder when that is on this computer, and proposes lines for your profile. Nothing is added until you pick.
  - In the desktop app, **Also keep the conversations themselves** keeps an export's chats as AI chats too (both sides, as text with their dates; no model reads them for it; those over two years old are left out), to read, search and forget in the Browser's **AI chats** panel.
- **Skills from other agents**: the same dialog lists the skills you made in other agents, each with its name, description and source, as the preview. The ones you pick are copied, with their files, into your own skills.
  - Keys and sign-in files are never copied.
  - A skill's folder is capped (200 files, 512 KB each, 2 MB in all).
  - A skill whose name your skills have already is left out with a note.
  - MCP servers are not brought over.

#### Search by meaning stays light on memory

- **Vectors live on disk**, and the ones used most are also held in memory, in one budget that notes and knowledge bases share: at most a 64th of the computer's memory (or of a container's limit), never over 512 MB or an eighth of what is free.
- **When memory runs short** nothing is held, it is let go within half a minute, and searches read from disk a little slower. The least recently used goes first.
- **Always from disk**: past conversations and apps' records are always read from disk, and the search box keeps only what exists now.

### Wiki memory

Formerly the LLM Wiki (Settings → Memory → Wiki memory): linked Markdown articles that agents keep for each project, and one shared wiki, from its documents and its work, each with its sources.

![A project's wiki on its Memory tab: articles grouped by area, with sources and plans](guide/images/wiki-memory-tab.webp)

#### Where it lives

- **Layout**: `wiki/` articles, `raw/` sources, `index.md`, `log.md`.
- **On by default** for every project unless turned off: Settings has the default (it decides the shared wiki too) and each project's Settings tab has its own switch (As in Settings, On or Off).
- **Where the folders are**: by default the shared wiki is a folder in the task folders' root (`~/Hydor/.wiki`) and each project's wiki is a folder inside it (`projects/<name>-<id>`), so nothing is written into your project folders.
  - Or each project keeps it in its own folder (`.wiki`, left out of Git if you like).
  - Or a line in the project's `AGENTS.md` (``- Wiki: `path` ``) names it.
  - Every wiki folder is inside the wiki folder or its project, however it is set.
  - Changing the wiki folder when it has files opens a review (keep, combine or replace, with a hidden backup of each original folder).
- **Every chat in a project with Wiki memory on uses it** (a Confidential chat never does); there is no switch in a chat's own options.
- **Agents are told of a wiki** only once it has an article.

#### Learn from new documents

On unless turned off: when a document is added or changed in knowledge, the helper model reads it.

```mermaid
flowchart TD
  A[A document is added or changed] --> B[Wait until its base is quiet for half a minute]
  B --> C[Helper reads the first 40,000 characters]
  C --> D[Keep the text as a source]
  D --> E[Pick among the twenty best matching articles]
  E --> F[Add to up to three and write up to two new ones]
  F --> G[Snapshot of the earlier text kept, outcome listed in Wiki updates]
```

- **Pace and limits**: one document at a time, after its base has been quiet for half a minute, at most 40 an hour.
  - It keeps its text as a source and picks among the twenty articles that match it best (by words and meaning).
  - It adds to up to three and writes up to two new ones, keeping only the important information (key facts, findings, decisions, names and numbers; the detail stays in the document, for search).
  - For a project's documents, it adds up to three short notes to its memory.
- **Safety**:
  - A newer source may replace what an article said, the helper giving a reason for each statement it removes (a rewrite keeps at least half, and the earlier text is kept as a snapshot, the 20 newest of each article).
  - An article over 12,000 characters is first split into a hub and parts.
  - Anything with a secret is left out.
  - Each outcome is listed in Wiki updates (the Memory tab's ⋯ menu).
- **Documents already in a project's knowledge** are read too, at the same pace.
  - Each project is checked every ten minutes for documents its wiki has not read yet, so a restart or a raised limit loses none.
  - A document the helper could not read is tried again an hour later, up to three times, and when it changes.
- **A large data file** (CSV, TSV, a spreadsheet or JSON data, over 40,000 characters of text or 256 KB) is analysed with code instead.
  - The helper writes Python that Hydor runs in a sandbox with no network that sees only that file, read-only (up to four runs of a minute each). Only its findings become the source and go into the articles.
  - Without such a sandbox (macOS and Windows for now) these files are searched only, and agents in sessions can analyse them with code from their paths.
- **More documents than the limit**: the most to read into the wiki is set in Settings (100 at first, 0 to 100,000; a project's Settings tab can set a number of its own).
  - The pinned ones are read first (the Read into wiki memory switch in a document's pane on the Memory tab), then those agents used most, then the newest.
  - An overview article stands for each folder it does not read.
  - Agents search all of them, and its Memory tab says so.
- **Staying current**: each article keeps a summary, the files it names and the commit it was written at.
  - Once a day, one whose files changed is marked out of date (agents see that), and up to five a day are brought up to date from the change.

#### Learn from the project's work

About once a day, when memory's Learn from conversations is on, nobody has written for ten minutes, and the last pass was 20 hours ago. The first time it looks back two weeks.

- **What it reads**: the project's recent conversations: your own words and each agent's last reply of a turn, never tool output.
  - Not confidential sessions, sessions with memory off, child sessions or scheduled runs.
  - The ones with most to keep first (commits made, corrections, fixes, length), at most four a project and twelve a pass.
  - A session once it has been quiet for 30 minutes (up to eight a day). Once a day it also reads up to 60 new commit messages.
- **Where it stopped**: it keeps where it stopped in each session. One it has read is never read again, a session that goes on is read from its new turns only, and one an agent is still working in, or that it had no room for, waits for the next time.
- **What it keeps**: each conversation as a source with the secrets taken out. It adds to or starts articles with lasting knowledge only (no memory notes, nothing personal), and an update opens its session.

#### Agents and the wiki

- **Tools**: agents get tools to read it, keep a text or a document (up to 20 MiB) as a source, write articles with the hash of what they read, and check its sources and links.
  - Only in their own project's wiki (or the shared one), never in hidden folders, and not at all in Confidential sessions.
- **Searching**: wiki articles are searched with the knowledge tools, and with `wiki_search`.
  - Words and meaning, words, exact text or a pattern; areas, articles or sections; one area or path; the articles, the sources or the plans; this project, another or all.
  - Each result comes with its article, section and lines.
  - `wiki_read` can read one section by its heading or a range of lines, numbered.
- **Checkpoints**: before and after an automatic compaction Claude Code, Codex and the Custom agent save one checkpoint of the session in the wiki folder, with the secrets taken out.
  - A resumed Claude Code or Codex session is given it once; Custom's is cut to its model's context.
  - For Claude Code and Codex, the last messages go to the helper model first, up to about 14 seconds, for its summary.
  - Hydor registers a hook in Claude Code and Codex for it, unless hooks or plugins of yours might already capture compactions, and trusts only its own Codex hook (found once per Codex version).
- **Plans**: an agent adopts a plan you give it or choose (`wiki_plan_preview`, then `wiki_plan_adopt`) as `output/projects/<name>/plan.md` in the project's wiki, with an execution register (separate states for implementation, deployment and acceptance).
  - It revises it (`wiki_plan_revision_preview`, `wiki_plan_revise`) with the old text kept as an ordinary snapshot file with its checksum (it works on network drives too), the plan's identity and work item numbers kept.
  - Each change shows the exact text and waits for your OK, which never authorizes carrying the plan out.
  - Nothing else can write in `output/projects/`: agents record what was done, deployed or accepted in `output/evidence/` with the ordinary wiki write.
- **A project's Memory tab** shows its wiki read-only (its articles, sources, plans and evidence), with the updates in its ⋯ menu (Wiki updates…).

#### Areas

From ten articles a wiki's articles are grouped into areas, lasting topics (`areas:` in each article's front matter, the areas themselves in a hidden `.structure/areas.json`; no file moves).

- **A hub for each area**, kept by Hydor (`wiki/areas/<area>.md`): an overview, up to six key facts each checked against the article it cites, and the area's articles in reading order.
  - `index.md` and the Memory tab list the articles by area, Other last.
- **How areas change**: new articles are placed as they are written.
  - Now and then (the first ten articles, an area past twelve, Other filling up again, a quarter of the wiki new; at most once a week) a stronger model proposes the areas again (Sonnet on Automatic).
  - A quick check overrules misplacements, and the code keeps every article placed, areas of two or more, two levels at most and a third of the articles moved at most per pass.
- **Merging**: event articles and duplicates it finds are merged later, two a day, under the revision rules, the merged one left as a redirect that `wiki_read` follows.
- **For agents**: they get a line naming the areas, and article lines say the area. An agent can be asked to reorganise now (`POST /api/projects/:id/wiki/reorganise`).

#### The Memory tab's ⋯ menu

![The Memory tab's ⋯ menu: Update the wiki now, Build the wiki from history, Rebuild and Restore](guide/images/wiki-memory-menu.webp)

- **Update the wiki now**: the waiting documents, unread conversations and new commits read at once; up to ten out-of-date articles revised, stale hubs written, five queued merges done; the areas looked at again.
- **Build the wiki from history…**, while the wiki is new (fewer than 10 articles, no build from history run yet): it reads what the project has that the wiki never read (`/api/projects/:id/wiki/build`).
  - Its files, memory notes, up to 300 conversations by signal, the newest 1,200 commit messages and its unread documents.
  - What matters most comes first so an agent can start early, then the areas, hubs and merges.
- **Rebuild the wiki…**: an estimate of what it reads, minutes, helper calls and cost first.
  - The wiki is archived, the last three kept and the first one always.
  - Then the files and the kept sources in `raw/` are read again, commit messages fresh from the repository, the documents and conversations never read, the earlier articles no new one covers, the areas and hubs made anew, and old article paths redirected to the new articles.
  - Sources, plans and memory notes are untouched; it goes on after a restart.
- **Restore an earlier wiki…** brings an archived one back.
- **How a build runs**: it reads several sources at once (three on Automatic, four over an API, one on a local model) and goes as fast as they do.
  - A line under the tab's chips shows its steps (Details), what it reads now and the time left, with **Stop** (what was written stays), **Continue** and **Try again** (`…/wiki/stop`, `…/wiki/continue`).
  - One job at a time for each wiki (`/api/projects/:id/wiki/rebuild`, `…/rebuild/restore`, `…/update`).

### Projects

A project's sessions, files, documents, memory, guidelines, skills and assistant together, like Projects in ChatGPT or Claude.

![The Projects page: a card for each project, with its sessions, files, recent work and what its last weeks cost](guide/images/projects-list.webp)

#### Game development

Open [Game](guide/04-projects.md#game) in an individual project. Hydor looks for engine markers, versions, scenes, art, browser builds and saved tests. It can recognize projects made with Godot, Unity, Unreal Engine, GameMaker, Defold, Construct, GDevelop, Bevy, Roblox, Ren’Py, Phaser, Three.js and other tools. An editor connection is separate.

- **Play** opens an HTML build in a sandbox. The editable 2D and 3D starters use keyboard or touch. In a game that reports its state you can pause, step, inspect objects, adjust parameters, capture frames, restore a checkpoint and ask an agent about a specific moment. Save and undo changes to the two starters’ default speed and seed.
- **Tests** replays recorded input with its initial state and compares scene objects at the recorded frame. Keep the earlier image, note and expected state in a project file. Use the file sharing dialog to share a build. A build with other files needs its assets too.
- **Assets** shows the hierarchy and properties of text scenes in Godot and Unity, including Unity prefabs. Preview sprite sheets with onion skinning, embedded glTF and GLB files with animation and wireframe controls, GLSL fragments, sound and video. **Design** keeps controls, art direction and goals in a project’s GAME.md.
- **Tools** connects to Godot, Unity, Unreal Engine and Blender through their editor bridges, or to PixelLab and Meshy. The [Game development plugin](../plugins/game-dev/README.md) is on by default. Its 12 skills join the skill library. Agents starting with a game development request or in a recognized game project get the game tools automatically. Turning it off or removing it in **Plugins** persists across restarts. Running a game or importing a project can execute its code. Use trusted projects.
- In replies, agents can give you a game tuner, sprite inspector, combat balance calculator, replay scrubber, scene inspector, dialogue choices, tile painter with JSON export, animation state machine and frame profiler. These cards use the data in the reply. An agent can apply the values you send back.

#### Starting and finding projects

- **Pick a project by name** in the start page's folder menu instead of a folder (its own folder is listed only as the project, and starts sessions in it however it was picked).
  - Its sessions work in its own folder (a new one, or one you have) and any other folders of yours it works with.
  - They are told what its folder holds, remember what its earlier sessions learned and search its documents.
  - They get its guidelines and its own skills and start as its assistant.
- **The Projects page** (on the rail and in the phone's drawer, `/projects`) has a project switcher on wide screens. Open a project's **Sessions** to see its conversations. The overview cards show the following.
  - Its origin, such as a group or a project found through Claude Code or Codex.
  - Its name, what it is about (a group: Brings together …) and its folder.
  - Counts that open its sessions, kept files and documents.
  - N working while its sessions work, and a dot when one finished since you last looked; when it was last at work.
  - Small bars for its last four weeks of messages, and what those weeks' tokens would cost at API prices (from a cent, its tokens on hover).
- **Page controls**:
  - **New project** is a split button: its ▾ has New project and New group of projects… (which needs two projects).
  - **Find a project** filters by name, description and folder.
  - A sort button (Recent activity, the usual, Name or Most sessions) is kept on each device.
  - With no projects the page explains what a project is.
- **Pointing at a card** (always on a touch screen) shows New session and ⋯.
  - The ⋯ menu: Open its folder in Files, Show in Finder or its like, Only its sessions in the sidebar, Share with people, Delete the project.
  - A click opens the project's own page, with an arrow back to all projects.
  - Files dropped on a card go into the project's folder.
- **Folders you work in**, under the cards, lists the folders your sessions worked in lately that no project has, each with Make a project and ✕ (Not a project: stop suggesting it).
- **New project** (the + on the sidebar's Projects heading, the start page's folder menu or the filter menu) asks only for a name (its colour on the mark beside it) and where its files go, a new folder or one you have, with the folders you used lately one tap away.
  - What it is about, its guidelines and other folders are under More options.
  - A folder's group in the sidebar has Make it a project in its ⋯ menu.
- **In the sidebar**, each project's sessions are grouped under its name. The sidebar's filter shows one project's sessions (with a chip under New session to show them all again).

#### A project's page

![A project's own page: its sessions, its newest files and what every session in it gets, under its tabs](guide/images/projects.webp)

- **Page or window**: in the Projects section a project's details are its own page, in the list's place.
  - A card's click opens it, with an arrow (All projects) back to every project, as the browser's Back goes too.
  - The open tab and the folder its Files show are in its address (`/projects/<id>`, with the tab after it), so a reload or a link keeps them.
  - Anywhere else they open in a window over the page you are on, from:
    - its name in the sidebar (a tap on a phone; the arrow before it folds its sessions);
    - its ⋯ menu (which also has New folder, a folder of its own for sorting its sessions);
    - the search box (Ctrl+K), or a link in a notification or an agent's answer.
  - Esc, ✕ or a click outside closes the window, and so does going to another page, such as opening a document from Files. Deleting the project from its page goes back to the Projects page.
- **Band and tabs**: page and window have a band in the project's colour (its mark, its name, what it is about or its folder, New session and a ⋯ menu) and the tabs under it.
  - The tabs: Overview, Files, Memory, Skills, Agents and Settings.
  - Research shows only in a project with research in it: runs in its folder, a finding or an evaluation.
  - On a phone the tabs that do not fit are under More at the row's end, and the window fills the screen.
  - The ⋯ menu: Open its folder in Files, Show in Finder, Only its sessions in the sidebar, Share with people, Send to another machine… (when there is another machine or one that uses this one is connected), Sync now and Stop syncing once it is kept in sync, Delete the project.
- **Overview**:
  - A Jobs card at the top while the project has jobs running or queued or servers left running: up to six of them (three on a phone), with their progress, time left and what they wait for. A row opens the job's panel; All jobs opens the Jobs page filtered to the project; a group's has its projects' jobs.
  - Its sessions (with what each is doing) and its newest files (up to six tiles, with All files to open the Files tab).
  - What every session in it gets: its folder, guidelines, memory as a line of notes, articles and documents, skills and assistant.
  - Who it is shared with, and a group's projects too.
  - At the top of its right column once it has sessions, **Usage**: the API cost (est.) of its sessions' tokens over the last 30 days or all time (a toggle each browser keeps), and its tokens in and out.
    - Up to five of its models with their cost, a bar for their share and their tokens.
    - See it in Activity opens Activity for that project alone (`/stats?project=<id>`).
- **Settings tab** sets its name, colour, guidelines, the assistant its sessions start as (one tap among them), its Wiki memory switch, the most documents its wiki reads, whether its sessions also search the shared knowledge and whether other projects can search it, and its group.
  - Each is saved at once, except the group, which is saved from a bar that shows once something changed.
- **A group** brings several projects together: its sessions work with all of them, their folders, documents, guidelines and skills.

#### The Memory tab

![A project's Memory tab: its notes, wiki articles, documents and findings in one list](guide/images/projects-memory.webp)

- **One list** of its notes, its wiki's articles and sources and its documents, newest first (the project's profile pinned at the top).
  - A search over all three at once (`GET /api/projects/:id/memory/search`: words, and meaning when search by meaning is on). It looks only in that project, and a note search inside a project now covers only that project's notes, which it could miss before.
  - **Add**: a note, files, a folder kept up to date.
- **The ⋯ menu**: the wiki's jobs and Wiki updates…, Ask an agent to check the wiki, add a source or adopt a plan, Read the documents again, Open the wiki's folder, Memory settings, Deleted notes.
- **Chips** All, Notes, Wiki and Documents with their counts:
  - Notes: You said so, Not checked yet, Topics, Ends soon, Archived (with Restore). A note's pane also shows its Type and Area.
  - Wiki: its areas, Sources, Plans.
  - Documents: the folders it reads.
- **A pane** opens a note, a topic, an article or a document in place (`?part=notes`, `?part=wiki`, `?part=documents`; the old Knowledge and LLM Wiki addresses open it).
- **On a phone** the whole tab scrolls, its rows of chips are one line each that scrolls sideways (fading at an edge with more), titles take two lines, and an opened item goes back to the list where it was.
- **Files dropped** anywhere on it join the project's documents.

#### The Research tab

![A project's Research tab: what waits for you, what happened lately and where each evaluation stands](guide/images/projects-research.webp)

One morning brief, read in one call (`GET /api/projects/:id/research`, which agents read for "what needs me in this project?"). It refreshes when runs change and every 30 s.

- **Waiting for you** (up to three cards, then N more):
  - Runs held at your limit on agents' GPU hours come first, with Let them run and Change the limit….
  - A question an agent asked, with its single choices as buttons that answer it in place, or Answer in the session.
  - A goal that waits.
  - An evaluation's sealed files that differ, with See what changed; an evaluation with no baseline, with Measure the baseline.
  - Run the final test? after a goal reached its score, with the evaluation's own dialog and Not yet until a new best.
  - A search the app paused, with Resume.
- **Since you last looked**: findings, runs that ended (each experiment named by its title, with failures that share a reason and a setting), searches, goal rounds and new best scores.
  - Six lines then Show N more, under day names. On a first visit the part is headed The last seven days.
  - The next visit starts from when the page was shown (`POST …/research/seen`).
- **Where it stands**: a chip for each evaluation, a chart of every score over time with the best so far stepped, the baseline dashed and failed scores marked, and four facts: Best, Baseline, Scores, Findings.
  - With no evaluation it offers New evaluation… and an agent to set one up.
- **Running and waiting**: how far and how long is left, what waits and why or when it should start, folded into counts past four lines.
  - Trials of a command are left out, as are archived runs, and a failure started again by an attempt that finished is said as that rather than as a failure to look at.
- **This week**: GPU hours (or, with a limit on agents' GPU hours, what all agents used of it, with a thin bar), what the sessions' models cost, how many sessions.

#### Skills and files tabs

![A project's Skills tab: its own skills first, then the library's, each with a switch for this project](guide/images/projects-skills.webp)

- **Files tab** holds everything of the project that is a file or was kept in it (**Files in a project** below).
- **Skills tab** lists every skill its sessions get, each with a switch for the project alone (On here, Off here; Follow Settings goes back).
  - Its own skills, written there, copied from the library to change for the project alone, or proposed by an agent working in it and kept for the project when you approve.
  - The library's.
  - Claude Code's and Codex's own for its folder, switched for its sessions through their settings for the session, not their own files.
  - **Turn off all skills**, in the tab's menu, asks first and switches off every skill it lists for the project (Codex's own stay as they are when they could not be read).
- **Shared knowledge** stays a page of its own, reached from Settings → Memory and the search box.

#### Projects found in Claude Code and Codex

Hydor lists the sessions you had in Claude Code and Codex outside it, and the folders you work in with them become projects by themselves.

- **When a folder becomes a project**:
  - A folder once at least two sessions you started in Claude Code or Codex yourself (a terminal, VS Code, Claude's desktop app, the Codex app) worked in it.
  - A Codex project (the ones you keep in the Codex app, with the folders it keeps for ChatGPT projects) once a session worked in one of its folders, under Codex's name.
- **What does not count**: sessions a script or another program ran, subagents and Hydor's own sessions. A session in a subfolder of a Git repository counts for the whole repository.
- **Left out**: the home folder, hidden and temporary folders, the app's own, folders you marked Not a project and folders a project already has.
- **When**: once Hydor has read your sessions after it starts, then within about a minute of new ones.
- **Afterwards**: the project is named after the folder (or what you renamed it to in the sidebar). It is a project like any other, with its own folder where the sessions ran (nothing moves), and deleting it keeps its folder from being made a project again.
- **Sessions in its folder**: every session working in a project's folder, or one inside it, is in the project, wherever it was started. Making a project for a folder you work in brings its earlier sessions in at once, and sessions the app starts there start in the project.

### Files in a project

A project's details have a Files tab with its folder, and each other folder you attached, as chips over it, with Attach a folder and Open in Files.

![A project's Files tab: the folders it works with, what it kept and its folder's files as tiles with their pictures](guide/images/projects-files.webp)

- **Tiles** by default (As a list switches; a list you picked stays), each with a picture:
  - A picture itself, a frame of a video, the first page of a PDF, the first page, slide or cells of a Word, PowerPoint, Excel or OpenDocument file, how an HTML file or a notebook opens.
  - The first lines of text, Markdown, code, CSV and JSON on a paper-like tile, and the kind's icon for anything else.
  - The pictures are made on this computer (ffmpeg, poppler, the app's own browser, Quick Look on a Mac) and kept for 30 days.
- **What was kept in the project** (pages, designs, slides, documents, spreadsheets, LaTeX documents, notebooks, diagrams, saved web pages, and pictures, videos and sounds, whether an agent made them or you did) is each a file of its own in the project's folder, shown there with a badge saying what it is.
  - It opens in its editor or viewer, and its ⋯ menu is a file's.
  - Boards (and anything with no file) show in the same grid at the top of the project's own folder, after the folders and before its files, the newest first, each with its kind on it, its name and when it changed.
- **A kept thing's tile** there, and in the Overview's Files card, has: Edit (Present for slides), Rename, Open the original page, Start a session with it (pictures, videos and sounds), Share with people, Move to another project, Duplicate, Turn it into, Download as, Download, Write its title and description again and Delete.
  - An open page's ⋯ menu has Turn it into too, and a saved web page's Open the original page.
- **The bar** has Find in the folder, Upload (and from its ▾ Upload a folder), New and the switch between tiles and a list.
  - **New** makes a folder, a file or a notebook, and, under them, a Document, Slides, Spreadsheet, Page, Design, LaTeX, Diagram, Board or Picture for this project.
  - With a folder inside the project's open, what New makes goes into it.
- **Dropping**: files and folders dropped anywhere on the tab go into the folder shown as they are, in pieces up to 1 GB with a tray of each file's progress. A Word, Excel or LaTeX file in Files opens in the app's own editors.
- **No project**: a thing kept in a session that has no project stays with its conversation, whose card opens it. The search box finds it, and its own page can move it into a project.

### Sharing and working together

Share a project, a file or one thing with people by link, edit live together, and give other people accounts.

![The Share dialog for a project: the people it is shared with, what each may do and until when](guide/images/projects-share.webp)

- **Share a project with people** (a project's ⋯ → Share with people): your advisor or students get a personal link each, or one link for **Anyone with link** (no name needed: a visitor types a display name, else comments show as Anonymous).
  - Roles: **View only**, **View and comment** or **Edit documents**.
  - For a week, a month, or until you stop it, and an optional **Password (optional)** the link asks for first; shown once, as a copy or a QR code.
- **What a visitor opens**: a portal of that project alone.
  - Its documents in the app's own viewers and editors, its sessions read-only, its experiments' runs and its reading list.
  - With **Include project folder files**, a **Files** tab of the project's folder to browse, download and (with Edit documents) edit text files in. Hidden files and `.git`, symbolic links out of the folder, and files over 10 MB stay out.
  - They comment under their name (you get a notice and an Inbox line), and edit documents if you let them. A view-only link can't comment, upload or typeset.
- **Managing links**: each link's menu changes its role, sets, changes or removes its password, and turns the files on or off.
- **Never shared**: your agents, other files, settings or other projects. Confidential sessions never show; wrong links count as wrong passwords.
- **Hydor accounts**: the dialog's tab (admins) gives an account of this Hydor the project at View, Comment, Edit or Manage instead (see **Accounts for other people**).
- **Share a file or a folder** (a file's **Share with people** in its editor, or **Share…** in a file's or folder's menu in Files): the same dialog, with links at **View only** or **Edit** (no comment role).
  - A visitor browses a shared folder, views and downloads what is in it, and with Edit changes its text files, live with anyone else who has them open.
  - Never the parent folder, hidden files or `.git`; the links stop when the file or folder is deleted.
- **Share one thing with people** (a page's Share → Share with people; Share on a picture's, video's or sound's page; Share with people in a card's ⋯): a document, slides, a spreadsheet, a LaTeX document, a notebook, a page, a design, a picture, a video or a sound.
  - Each person gets a link of their own, or one for **Anyone with link**, at **View only**, **View and comment** or **Edit**, for a week, a month, or until you stop it, with an optional password, shown once, as a copy or a QR code.
  - It opens that thing alone, without your password.
- **Comments on shared things**: they comment under their name on words, a slide, a spreadsheet's cell, a spot of a picture (a numbered pin) or a moment of a video or a sound (a mark on its timeline).
  - With Edit they change it in the app's own editors (a page's words, pictures and layout, never its code; pictures, videos and sounds in their editors without AI tools or anything of yours to add, a video made on the processor), the one before kept as a version.
  - You get a notice and an Inbox line for each comment until it is answered; agents read and answer them; cards show who it is shared with; a deleted thing's links stop.
  - Shared projects' people comment on slides, spreadsheets and pages too, and edit pages and designs.
- **Comments and earlier versions for pictures, videos and sounds**: comments on a spot of a picture or a moment of a video or a sound, on its page (and through the API for agents).
  - Each picture, video or sound keeps the last five it was when saved over (in an editor, by an agent or through a link), to look at, download or bring back.
- **Edit together, live**: text files in Files, LaTeX documents, and documents, spreadsheets, slides and diagrams in the Library are edited by everyone who has them open at once (you, accounts of this Hydor, and people on an Edit link).
  - Coloured cursors, picked words, cells, parts or shapes, and a bar of who is there (**Live sync connected**, or **Reconnecting…**).
  - Every change shows in the others' editors as it is made, also two people typing in one paragraph or text box. **Undo** and **Redo** take back only your own changes.
  - Documents, spreadsheets, slides, diagrams and LaTeX documents save themselves (**Saved**, **Saving…**, **Offline — changes are kept here** or **Read-only** for a view-only link), one version per stretch of editing; **Save** keeps it now.
  - What an agent saves is merged with what people typed and shows live. A text file on disk changes only on **Save**.

#### Accounts for other people

Settings → App → Users; admins only.

- **Add user** with a username (2–32 characters), a display name, a password (10 or more characters), a **Role** (**Admin**, **Member** or **Viewer**), **Capabilities** (**Create projects**, **Use sandboxed agents**, **Run sandboxed commands**) and a **Monthly AI budget (USD)** (a member starts at 10, a viewer at 0, blank is unlimited).
- **Each account's ⋯**: **Edit role & capabilities**, **Manage grants** (a project, page, file, folder or session at View, Comment, Edit or Manage), **Reset password**, **Disable account** and **Delete user**.
- **What accounts can do**: things are given in the Share dialogs' **Hydor accounts** tab and a session's **Share with Hydor users**.
  - Accounts can only watch the owner's and admins' sessions (**View live**), and chat (**Collaborate / chat**, where messages carry the person's name) only in an account's own Custom session or one that account shared.
  - Apps and share links are for the owner and admin accounts only.
- **Signing in**: people sign in with a username (the sign-in page shows the field once accounts exist; leaving it blank signs in the owner with the password alone) and see only what they were given.
  - Settings for them is **My account**: name and role, what they may do, this month's spending against the budget, **Change password**, **Sign out**, theme and language.
  - No host settings, terminal, memory, vault, machines, apps or other people's things.
- **Use sandboxed agents**: an account with it can start only Custom, on models with an API key (OpenRouter and the like, priced against its budget; your Claude, ChatGPT and Grok plans and local models stay yours), in a strict sandbox.
  - Its own workspace folder or a project folder it may edit; none of your memory, guidelines, tools or keys.
  - Commands only with **Run sandboxed commands** and then without network or your files.
  - Stopped once the month's budget is spent.
  - In a session several people use, each message reaches the agent as `[Name]: …`.

### Sending a project to another machine

![The Send to another machine dialog: the machine to send to, how to send, what goes and where it goes](guide/images/projects-send.webp)

A project's ⋯ → Send to another machine…, with another machine in Settings → Machines (including one that lets this one open it) or, on a machine's own pages, a machine that uses it and is connected. Not for a group.

| How | What happens |
| --- | --- |
| **Copy** | The project goes to the other machine; this one stays. |
| **Keep in sync** | Both copies are kept in step. |
| **Use a shared folder** | Both machines have the folder already, on a NAS or a network drive: nothing is copied. |
| **Move** | The project leaves: its folder goes to the Trash. |

- **What goes**: it goes whole.
  - Its folder with its Git history, other folders it works with when you tick them, its skills, memory notes, wiki, documents, kept things, agents of its own and its details, as a new project in a folder you can change (new or empty, with the free space shown).
  - What can be made again (`node_modules`, Python environments, caches) stays behind unless you untick it.
  - Conversations, experiment runs, share links, kept things' versions and comments and agents' schedules stay.
- **While it runs**: in the background with a bar and Cancel, a notice at the end and **Open it there**. The machine it goes to must run Hydor 0.120.0 or newer.
- **Machines both ways**: a machine that lets this one open it is one of the machines here, so projects go both ways, from its pages too, and stay in sync whichever machine keeps the link (Hydor 0.123.0 or newer on both).
- **Machines that use this one**: on a machine's own pages they are listed too while connected (by the name of their access token).
  - The one you pick does the sending itself, reading from here.
  - Hydor 0.122.0 or newer on both, a folder in its home folder, no **Open it there**, and "Lost touch with …" when it is gone for 3 minutes.

#### Keeping a copy in sync

- **Who keeps it**: a copy kept in sync is kept by the machine you opened the app on (for a project sent to a machine that uses this one, that machine).
- **What goes both ways**: files (not `.git`, what Git ignores or rebuilt folders), skills, wiki, details and notes.
  - Every 30 seconds to 5 minutes, a couple of seconds after a change on either machine (the one that doesn't keep the link tells the other at once, while both are on) and on **Sync now**.
  - Pages open on either machine show what arrives without a refresh.
- **Conflicts and safety**:
  - A file changed on both sides is kept both ways as `name (conflict, machine, date time).ext`.
  - A round that would remove more than 20 files and over half of what it knew of a part is held until **Sync anyway**.
  - The other machine being off shows as Waiting.
- **Agents and settings** are kept in step too, field by field, with the keeper's winning where both changed: the agents that work in the project, the agent its sessions start as and its settings (wiki memory and its limit, shared knowledge, searchable from other projects, which skills are on or off).
  - An agent deleted on one side is deleted on the other unless it has schedules there, and held back like files when many would go.
  - The agents' schedules, conversations, runs, documents and share links stay on each machine.
- **Where you see it**: the project's page and card show the state ("In sync with GPU box · 2m ago") with a panel for what changed on both, **What is kept in step** (two lists: what is, and what stays on each machine), **Sync now** and **Stop syncing**.
  - On the machine that keeps the link, **Add a sync machine…** lets you include more machines, with their own sync status and controls. Changes reach every selected copy through the machine that keeps the links.

#### Use a shared folder

It links the project with the project of the same folder on the other machine (one is made there when it has none) without copying a file.

- **Finding the folder**: Hydor looks for the folder there by itself, or you type its path as that machine sees it (in a container, the path inside it).
  - It makes sure it is the same one with a small file put in it for a moment and looked for from the other machine (or the other way round when the first can't write there).
- **What is kept in step**: the same details, agents, settings, skills, notes and wiki as a copy kept in sync, but not a file of the folder: nothing in it is written, renamed or removed, and it isn't watched.
  - The first time, where both differ, the project you linked from wins; after that the keeper does.
- **When it is refused**, with the reason in words: another folder, no such folder, kept in sync already, neither machine can write there, a drive not connected.
- **Limits**: a group can't be linked, a linked project can't be moved, a machine that only uses this one is linked from its own Hydor (greyed out: "Link it from Hydor on …"), and both machines need a Hydor that knows it.

### Kept things and knowledge

What agents and you keep in a project, as files, and the documents agents search.

![A project's Files tab: kept documents, slides and pictures as tiles among the folder's files](guide/images/library.webp)

- **Web pages saved from your browser**: in the desktop app, Save in your own browser keeps the page you are looking at in a project's files as a reader copy, as a browser's reader view shows it.
  - It has the article's title, who wrote it, its site and day, the address and date it was saved from, what you had selected quoted above, then the article in a column of readable width.
  - Headings, lists, tables, quotes, code, pictures with captions and videos: YouTube and Vimeo play over the page from their picture; a few other sites' players are framed with a link; video files play.
  - The site's menus, ads, comments and scripts are left out.
  - Its pictures are downloaded and kept with the page (up to 40, 8 MB each, 60 MB in all), so it lasts when the site's go.
  - A page with no article is kept as a document of its text.
- **Where it shows**: as a Web page, with its site and when it was saved, among the project's kept things in its Files.
  - The ▾ beside Save (Choose a project to save to) picks the project, or No project (the last pick is kept on the device).
  - More → Open the original page opens the address it came from. A saved page is a kept thing like the rest, so agents can read it.
- **The Browser's ⋯ menu** has panels for what your own browser keeps as lists: History, Downloads, Bookmarks, Read later (`/browser?panel=later`), Highlights and AI chats (`/browser?panel=chats`, once a site keeps chats), besides Import (`/browser?panel=import`).
  - Each has a search field, a row's Open, Delete, Mark as read, Show in folder and Remove from the list or history, Show read on Read later, History and Downloads by day with Show older, and Highlights by page with Copy, a note, Make cards and Ask an agent about these.
  - They are for every project; agents are refused them.
  - A picture kept from a page with Save image to a project (in the right-click menu) is a kept picture like any other (with the page it came from as its source).
- **Kept things as files**: everything kept in a project (agents' saves in its sessions too) has its own file in the project's folder, named after its title, so it shows in Files, Finder or File Explorer and to agents working there.

| Kept thing | File |
| --- | --- |
| Document | .docx |
| PowerPoint-compatible slides | .pptx |
| Web-format slides | .html |
| Spreadsheet | .xlsx |
| Notebook | .ipynb |
| Diagram | .drawio |
| Page, design or saved web page | .html |
| LaTeX | .tex (or a folder named after it when it has pictures or other files: the folder carries the LaTeX badge, and its main.tex opens the document in the LaTeX editor) |
| Pictures, videos and sounds | themselves |

- **No file**: boards have none, nor does anything a Confidential session kept. Things kept before get theirs shortly after Hydor starts.
- **Outside changes**: Hydor writes the file again after each save.
  - A change made to it outside (in Word, another program, an agent's script) comes back as a new version, "changed in its file".
  - Changed on both sides, both are kept and Hydor's stays current.
  - A copy goes to the Trash before Hydor writes over an outside change.
  - A file it cannot read back (a web deck's .html, a damaged one, a locked page's) is kept beside it as "<name> (changed outside Hydor)" and written anew.
  - One deleted outside is written again at the next change.
- **Renaming, moving and deleting in Files**:
  - Renaming or moving it keeps the link (a title change renames it, unless you named it yourself).
  - Moving it into another project's folder moves the thing; out of every project's takes it out of its project.
  - Deleting it in Files takes the thing out of the project (the thing stays).
  - Deleting the thing or moving it to No project trashes the file; deleting a project leaves the files.
  - A picture, video or sound kept from a file already in the folder uses that file, which Hydor never moves or trashes.
- **Picking a folder inside a project**: wherever a project is picked (the folder button at the end of its row, Pick a folder in it): Add to a project, Keep, Keep a copy, Move to a project, the Browser's Save ▾ and the New dialog.
  - Agents' save tools (not save_board) take projectFolder, and an agent working in a subfolder saves there; the API takes `dir`.
- **Folders in a project**: a project's Files are real folders. New → New folder makes one, and dragging tiles onto a folder moves them into it.
  - A kept thing's file can be in any of them (boards show at the top of the project's own folder), and Move to another project in their menu puts one in another project.
  - Agents keep what they make in the session's project.

![The Shared knowledge page: a knowledge base with its documents, folders and the box to try a search](guide/images/projects-knowledge.webp)

- **Knowledge bases**: drop documents or a folder in once, and agents can search them.
  - By their words (a full-text index ranked by BM25), by what they mean (local embeddings, with search by meaning on) or for exact text, as grep would. Each passage cites its file and page.
  - A folder on this computer is read where it is and kept up to date (of a text file over 4 MB, its first 4 MB).
  - The page shows how far search by meaning has come, live, and why it waits when it does (setting itself up, starting, short of memory, stopped).
- **Shared and project knowledge**:
  - Shared knowledge (a page of its own, from Settings → Memory or the search box) is searched by every session.
  - A project's own documents (its Memory tab, the Documents chip) are searched by its sessions alone, which search the shared knowledge too unless the project turns that off (a switch on its Settings tab).
  - The wiki's own search index is not listed among a project's documents.
  - A new or changed document also updates the project's notes and wiki memory (above), or the shared wiki for shared knowledge.

### Documents

Agents read and make PDF, Word, Excel, PowerPoint, OpenDocument and EPUB files, and hand them over as cards.

![Under the agent's reply, a card for the Word summary and one for the spreadsheet, each with its caption, Open, a download button and More](guide/images/documents-voice-cards.webp)

- **Reading and making**: agents read PDF, Word, Excel, PowerPoint, OpenDocument and EPUB files, and make them with the app's document skills.
  - The file viewer previews them. A PowerPoint file shows as its slides, drawn as the app's own viewer draws decks, with its pictures, shapes, tables, charts, backgrounds and speaker notes (a box's words made smaller where a font this computer lacks needs more room).
  - Others are laid out as LibreOffice lays out their pages, when it is installed, or shown as their text.
  - Finished files show as cards to open or download.
- **Cards under every reply**: the documents the agent made or changed in the turn (PDF, Word, Excel, PowerPoint, OpenDocument, CSV and TSV, LaTeX, notebooks, EPUB, Markdown) show as cards marked New or Updated, handed over or not.
  - The finished ones come before their sources, four first.
  - File names and paths in the reply are links that open the file in the window over the conversation. File links with a line number, such as `src/app.ts:42`, open at that line.
  - **Full screen** makes the window fill the whole app, and the next file opens the same way, as kept in each browser.
  - Agents are told to hand over what they made or changed and to name each file as a link.
- **What agents make stays on this computer**: they are told to write it as files or keep it with the app's own save tools, not in an outside service (a claude.ai artifact, a ChatGPT canvas, Google Docs) and not to answer with a link to one, unless you ask for that or the task needs it.
  - Claude Code's Artifact tool and its claude.ai Docs connector, and Codex's artifacts, are switched off in the sessions Hydor runs.
- **Notebooks**: agents make Jupyter notebooks too (the notebooks skill: sections with text, a run from the top before handing one over, an environment beside it to run it in).
  - Kept in the session's project with save_notebook, or handed over as a file whose card opens it in the notebook page.
  - A file card can keep a copy of a notebook, a document, a spreadsheet or a LaTeX file in a project's files, the project (and folder) you pick.
- **PDFs**: agents fill in PDF forms (every kind of field, drawn so every viewer shows the values, Greek and Chinese too; a form already signed digitally keeps its signature valid).
  - They write on PDF pages beside the words printed there: text, ticks, pictures, white-out, highlights, comments.
  - They rotate, reorder, merge and split pages, saving a copy unless asked to replace the file.
- **Signatures**: draw yours (mouse, finger or pen), type it in a handwriting or upload a photo of it, kept encrypted (Settings → Signatures).
  - Agents ask for one on a card and place it, by name and never seeing it, into Word files, PDFs, pictures and kept documents.
  - Each time it is after your OK on a card that shows where. It is a picture of a signature, not a cryptographic digital signature.

### Pictures, video and audio

Agents make pictures (or change yours), short videos and sound.

![A kept picture on its own page: the picture, its title and description, comments, and where it was made from](guide/images/library-media.webp)

- **What they make**: pictures (or changes to yours), short videos (from words, from a picture to start or end on, or by changing a video) and sound, with OpenRouter's image, video and audio models.
  - The ones picked in Settings → Images, video and audio, or one you name.
  - When agents make slides, documents and pages they illustrate them by themselves where a picture helps, with these tools.
- **The app's choices**:
  - ByteDance's Seedream 5.0 for pictures and Seedance 2.5 for videos.
  - Google's Lyria 3 for music: whole songs with or without singing, from the agent's description and lyrics.
  - ByteDance's Seed Audio for voices and sounds: voice-overs in a voice described or copied from 1–3 recordings, conversations, sound effects and ambience.
  - Any of OpenRouter's speech models (ElevenLabs, Gemini TTS, Fish Audio, MAI…) and gpt-audio voices can be picked instead.

#### Pictures, drawings, plots and photos

- **Pictures** come in two tiers, each a model of its own, picked by what is asked (generate_image's detail):
  - **Best** (Seedream 5.0 Pro unless you pick another) for scenes, photos, words in a picture, diagrams and every change.
  - **Quick** (Seedream 5.0 Flash, or other quick ones) for icons, backgrounds and textures.
  - A see-through background asked of a model that cannot make one goes to one that can, or is cut out here.
- **Drawings** (make_svg: icons, logos, diagrams, patterns, shapes, in given colours) are written as SVG by Claude or the helper model for nothing, or drawn by Recraft's vector model at Best (about $0.08).
  - Every one is cleaned of scripts, links and what it would load.
- **Plots** (make_plot: scatter plots, histograms, error bars, several axes, heat maps, functions) are written in Python with matplotlib by the same writer and run on this computer, errors going back to it (three tries).
  - They come with their code beside them to change, and a Plotly version that answers the pointer for web decks.
- **Free photos** (find_photos) come from Openverse (Wikimedia Commons when it cannot answer), only those free to change and use commercially, saved with their credits.

#### Picture tools on this computer

Settings → Images, video and audio → Set up: a private Python with ONNX Runtime and a portable ffmpeg, about 145 MB, or 2.1 GB with ONNX Runtime's build for an NVIDIA GPU, and three models downloaded when first used: BiRefNet-lite, LaMa and Real-ESRGAN.

- **What they do**, for nothing and in private:
  - remove_background takes backgrounds out; erase_from_image erases parts of pictures; upscale_image makes pictures 2× or 4× larger, a tile at a time.
  - A poor cutout, and a large or detailed area to erase, go to an image model, and how: "ai" asks for one.
- **Where they run**: on the graphics card when there is one they can use (an NVIDIA GPU through CUDA, a Mac's through Core ML), else on the CPU.
  - A model the card fails runs on the CPU, and Settings says so.
  - Each model is loaded only while used, put away after a few idle minutes and never loaded without the memory for it.

#### Editing pictures, video and audio

All for nothing on this computer (ffmpeg).

- **edit_image** crops, turns, sizes, adjusts (curves, levels, hue and saturation by colour, colour balance, clarity, dehaze, noise, grain, Auto enhance too), filters, marks up and blurs pictures.
- **edit_video**:
  - Trims, cuts, crops, speeds up, joins clips and pictures with transitions.
  - Colours (looks, white balance, vignette, grain), lays logos and green screens over.
  - Captions (also from what is said, with an .srt).
  - Sets music and a voice-over to videos with the voices cleaned up, the music lowered under speech and the loudness evened out (on the graphics card when there is one).
- **edit_audio**: trims, cuts, silences, shortens pauses, takes out filler words.
  - Cleans up (noise reduction, equalizer, compressor, loudness for podcasts or streaming), adds echo or reverb.
  - Mixes music or sound effects into sounds (a kept sound put back in its place or beside it).
- **A key is needed** for the tools that use OpenRouter: one that finds none asks for it on a card in the conversation. It goes straight to Settings → Models, checked with OpenRouter. Skip and nothing runs or is spent, and the session is not asked again for six hours.

#### Settings before a run, playing and keeping

- **A form first**: a form in the conversation shows the settings that model takes (shape, resolution, quality, how many, length, sound; for audio, singing or not, length, voice and file) and what the result costs.
  - It comes once per model in a session; scheduled tasks and apps' runs go without it.
- **Playing**: a video is a job the app follows to its end, also after the agent stops waiting, and plays in the app's own player.
  - A sound plays in the app's own audio player, its shape (read from the file) the bar to seek along, with a song's lyrics under it.
- **Keep** (under each; then Kept, which opens it) keeps one in the session's project (a menu, Keep it in, picks which when there are projects, or No project).
  - A model that sees images writes its title and description: a video's from ten of its frames on one picture, with ffmpeg; a sound's from its prompt, lyrics and model, since no model hears it.
  - Which model: the app's choice, any of OpenRouter's vision models, Claude through Claude Code, or a model of your own (Ollama, vLLM, an endpoint). Settings → Images, video and audio → Captions for what you keep.
- **In Files**: a kept picture, video or sound shows in its project's Files as a tile (with a video's length and a sound's play button), and the app finds, plays, downloads and edits them.
  - **Start a session with it** opens a new session with one in the message box, and agents can work from them.

### Web apps

Whole apps with pages and data of their own, made by an agent from a description. They run on this computer or on a server of yours, and are shown in plain words unless **Technical details** is on.

![What do you want to make?: one large box, three sentences to start from, and the kinds of app as cards with a drawing of each](guide/images/apps-make.webp)

```mermaid
flowchart TD
  A[Describe the app to the App builder] --> B[Brief: a sketch of who uses it and what it keeps]
  B --> C[Design: pick one of two or three looks]
  C --> D[Build]
  D --> E[Check]
  E --> F[Launch]
  F --> G[Run]
  G -- a change --> D
```

- **Web apps without code**: web apps are shown in plain words unless **Technical details** is on (Settings → General, or an app's More menu; each browser keeps its own, and the agent speaks the same way).
  - Starting is one box with three sentences to tap and ideas under it.
  - In the conversation five steps show where it is (Describe it, Pick a look, It gets built, Try it, Put it online), the agent's work folds into one line (**Show the work**), and every card, those for a server and for backups too, is in plain words with **You decide** where there is a choice.
  - An app's page shows only what you act on:
    - Its state in a line, what needs you, the app, Try it:
      - Three to five things the agent writes, each **Works** or **Something is wrong**, with pointing at the part, folded to the count once all work.
    - One box to say what should be different, Put it online or Share it, Undo the last change, the checks (run by themselves after each change) with **Fix them**, and More (What it keeps, Backups, Keys and services, Checks, Earlier versions).
  - **Put it online** is one screen per step: only here, or on a server you rent.
    - For a new rented server Hydor makes the server's identity beforehand and gives one text to paste as you create it (cloud-init user data: DigitalOcean's **Startup scripts**): you paste the address and Hydor connects only to a machine that shows and proves that identity, nothing to compare, nothing to prepare.
    - Over that first connection the server makes itself a new identity, and only that one is recorded, so the text the provider keeps cannot pose as it. Apps on a server cannot reach the provider's metadata address.
    - In a web app's conversation a permission card says in one sentence what for, with the command behind **Show the command** (answers that go on counting are offered once it is shown).
    - **I already have a server** is the other way (paste a key, compare the code, set it up).
    - After that come a web address (your own, a new one, or a test address from sslip.io), the keys and four steps of progress. The weekly check says what needs you in one sentence that opens the app's page.
    - With Technical details on, everything described below, and the folder in Files, the editor and a terminal, the code as an archive, hydor.json to edit, the names each place is started with, the servers' keys and each step's diff.
- **Web apps**: whole apps with pages and data of their own, written from scratch by an agent in whatever stack suits each, to a short contract, and kept running on this computer (Apps → Web apps).
  - Each is a folder; Hydor builds it, starts it when someone opens it, stops it after 15 minutes with nobody, restarts it when it falls, signs you in to it when the app asks for that (inside Hydor you are the only person signed in to an app), and shows it at an address of its own that cannot reach Hydor's pages.
  - Through a tunnel that gives Hydor one hostname only, an app is shown, in its Preview too, at Hydor's own address under a path of its own (`/w/…`), sandboxed apart from Hydor, which keeps its cookies and localStorage for it.
  - Its addresses must be relative there, and the check "It works under any path" lists those that start with `/` (`APPS_DOMAIN` gives each app an address of its own instead).
  - An app is a project, with the web developer agent.
  - **Why from scratch**: Hydor had a framework of its own for these apps and measured it (26 November 2026): six apps built both ways, and a change made to two of them.
    - Every build passed every check, and building on the framework cost two to three times as much in model use every time:
      - Medians, with the framework against without: a one-list page \$2.67 and \$1.29, a small tool \$1.35 and \$0.45, an app with a few parts \$1.86 and \$0.96, one with many \$3.14 and \$1.38.
      - A later change \$1.13 and \$0.60.
    - It also took about two to three times as long.
    - There is therefore no framework: what Hydor keeps is the guidance for building, checking, launching and running an app.
  - **What do you want to make?** (New app → **Choose what to make**, `/apps/make`) is the one front door for a new app:
    - Ideas to start from, as cards, each with a drawing of its first screen, a sentence on who it is for and what such an app usually needs:
      - A landing page with a waitlist, an internal tool, a SaaS, an app with agents at work, a content site, an AI app, a portfolio, a directory, a shop, booking, courses, a marketplace.
      - A community, a real-time app.
    - **Something else**, and the small tool an agent runs with no pages of its own under them (**Describe it to an agent**, **Start from scratch**, **Install from a file**).
    - They are ideas, not templates: every one can be started. A portfolio or personal site that keeps nothing is made as static pages published at a link of their own (no server, no sign-in, no keys).
    - A contact form that keeps messages is what would make it a web app. In the sketch, a choice that brings in an outside service with a key of its own (mail sent out, payments, texts) says so.
    - Choosing one opens a short sheet (the app's name and what it is for) whose **Start** makes the app (a folder, a git repository, a project and its card) and opens the App builder's conversation in that folder, already knowing the idea and your words.
    - An agent asked for an app without a kind can put the same ideas in the conversation (`webapp_kinds`). Route: `GET /api/webapps/kinds`.
  - **The stages.** Someone who does not program describes an app to the **App builder**, which says whether it is a small tool an agent runs or a web app (people sign in, come back, keep things in it).
    - For a web app, it answers with a sketch (who uses it and what they do, what it keeps and who may see it, where it runs, what it assumed, three questions at most to tap; nothing is built until **Build it**).
    - It then takes them through Brief, Design, Build, Check, Launch and Run with the `web-app-builder` skill, putting real options on cards (`webapp_choose`).
    - **Design** is two or three directions, each a small page of the app's own first screen that the agent writes.
    - Hydor takes their pictures, on a computer and on a phone, dark and light, and the card shows them side by side: pick one and say what to take from another.
    - A card you answer after the agent stopped waiting is recorded as you answer it, and the agent's next message says so.
    - The app runs beside the conversation:
      - **Preview** as a phone or a computer, which reloads when a build ends and is there again after a reload of the page.
      - **Point** lets you tap a part of it, and a short reference to it goes into the message box.
      - **Mark up** picks parts, draws boxes, arrows and freehand lines and writes a note beside each, then sends the agent a picture with the marks and each part's selector, words, HTML and the file and line it comes from when source maps tell.
    - The app's page is the map: **Overview** shows the stages with where it stands, what was decided, the one next step (a button that asks the agent in the app's project) and **What changed**.
    - The other tabs are **Preview**, **Flows** (an app with an agent app), **Data** (a SQLite database it names, read only), **Checks**, **Keys**, **Launch** and **Run**.
    - Each app's folder is a git repository of its own: each accepted change is a step with words about what changed for you, and **Back to before this** returns the files to before a step (the later steps stay in the list) and builds again.
  - **The contract**: one file at the app's root
    - `hydor.json`:
      - How to build it and the one command that starts it, the variables it reads its port, data folder, address, listening address and secret from, a ready address, who signs people in (Hydor's signed header or its own accounts), the keys it needs with how to get each, which of the models, search vectors and mail it calls, and its database file.
      - Optionally a development command, a smoke test (one request or one command) a launch tries it with, and for its own accounts how to sign up and sign in a test person.
    - Add an app that is already there from its folder (**New app** → **Add a web app from a folder**).
    - A **check** tries each thing the file claims on a copy, the app in the sandbox, with made-up keys and stand-ins (**Checks** tab, `webapp_contract_check`, and before every launch), including that it listens only where it is told.
    - The same check of the file is one script with nothing beyond Node that a builder runs in the app's folder (`skills/web-app-builder/references/hydor-check.mjs`, made by `npm run webapps:checker`). The builders' page is `references/hydor-contract.md` of the same skill.
    - Hydor also looks at the checked copy's **pages** in a browser while it runs, posting their forms (nothing there is real):
      - Phone layout (sideways scrolling, small text, small taps, covered things), reading (contrast, titles, descriptions, language, headings, labels, names, the keyboard), weight and other sites, safety (keys in a page or file, forms another site can post, the sign-in cookie's flags, headers, development parts) and broken things (server errors, links, console errors, pictures).
    - Signed-in pages are seen with Hydor's header or a test person; otherwise the tab says they were not looked at, and it ends with what no script can judge. The **Checks** tab shows failed lines first, then each group.
    - The agent gets the pages in at most a dozen lines.
    - Before a launch, every failed line of the file stops it, and of the pages only a key in a page, a form another site can post to, an unprotected sign-in cookie and a server error.
    - Each can be let through on a card. The agent also tries the app by hand, at a phone's width.
  - **Builds run in a sandbox**:
    - The Build button, a launch's installs and builds, and the check's build read and write only the app's folder and a home of the build's own, and.
    - Reach only the package registry the folder needs (npm, PyPI, Go, crates.io, RubyGems, or the one `npm_config_registry` or `PIP_INDEX_URL` names): the build has a network of its own with loopback only, and a proxy of Hydor's passes on nothing else, saying in the build's output what was refused.
    - The build may use the network where bubblewrap cannot cut it, and runs with the owner's own access where there is no sandbox; the line under Build says which before you build.
    - A build that was refused a download says where it tried to go, on the app's page and in its log, with what to do. The folder's `.git` is read and never written there.
  - **Launch and Run** (the app's **Launch** tab, and **Run** once something is launched).
    - **Inside this Hydor** is one job with named steps shown as they end: the commit, the app's build, the check (a failed line stops it; a card lets you let one through, which is written down), a data folder of its own and a backup of what the version before wrote, the start, its ready address, a look.
    - After the first launch the app has two sides at once: **the launched version** (the launched commit, in a folder of its own, at `<slug>.localhost`, with its own data) and **the one being changed** (Preview, its own data, at `<slug>--preview.localhost`): editing never changes what people use until **Launch again**.
    - **Back to the launch before** starts the one before on the data as it is; a failed launch puts it back by itself. **Launch history** lists each launch (when, who, the commit, the lines let through, how long).
    - **A server of your own** (not for an app with Hydor's sign-in, and the card says why): add it as `user@address`, put the key Hydor makes for it on it (never your `~/.ssh`), accept the machine's fingerprint yourself, check it and **Prepare** it (Docker and a firewall, after a card).
    - A launch sends the saved commit over SSH after the check, builds it on the server (the app's own Dockerfile, or one written for Node, Python or Go), serves it over https by Caddy.
    - Gives it its keys for that place and no other, backs up the data, switches, looks at it (and runs its smoke test) and reads a backup back, in fourteen steps shown as they end.
    - A failure after the switch puts the version before back by itself, data too when the new one changed it. **Back to the launch before** and **Take it off the server** are on the same tab.
    - Hydor remembers each deployment (place, host, name, address, commit) and writes nothing into the app.
    - **Run** shows, for each place, whether it is up (since when, last launch, last backup and its age, disk, errors and requests, a server's services), its log (a server's app, Caddy or backup lines) as rows (time, level, what, status, how long; errors first on request; the raw line on request; never a secret), **Restart**, backups:
      - SQLite's online backup of the file the app names, otherwise stopped, copied and started, and said.
      - The rest of the data folder and a manifest of the rows of each table, read back before one counts, **Back up now**, a daily time and days kept, **Put this one back**, **Download**.
    - The weekly check tells you only when something needs you.
    - Agents get `webapp_host`, `webapp_new`, `webapp_get`, `webapp_run`, `webapp_look` (a picture of a page), `webapp_choose`, `webapp_kinds`, `webapp_steps`, `webapp_contract_check`, `webapp_places`, `webapp_launch`, `webapp_status` and `webapp_backup`; those that change something ask you on a card first.
  - **Keys**: a web app's are its own, never usable by agents.
    - Inside Hydor and each place on a server have values of their own. It names them in `hydor.json`.
    - The keys card asks for them with each provider's steps and page, what a right value looks like and a warning for a paste that is plainly something else.
    - A value of the same name elsewhere is offered, never taken, and only where a test and a live key cannot differ; a payments key inside Hydor must be a test key.
    - Keys marked as made (a signing secret) Hydor makes. Preview gets the same keys as the launched version and restarts to pick up a new one.
    - The **Keys** tab lists each with who gives it and where it stands, **How to get it**, **Add**, **Replace** and **Remove**; forgetting an app removes its keys after naming them.
  - **Services** (a web app's Overview, or `webapp_services`):
    - A catalog of outside services for a database, mail, a place to run, web search, files and backups, a model, payments, sign-in with another account, texts, visits, errors, uptime, a domain, bot checks and maps:
      - One where one is better overall, at most three otherwise with one recommended, each with the sentence it is chosen by, what a small app pays and the day that was read (older than ninety days: **Check the current price**, never a figure), its catch, where it does not fit and why others are left out.
    - A need with one service is not a question; a need an app can do without says so first. Choosing gives the agent the lines for `hydor.json` and puts up the keys card with that service's steps.
    - The choice stays with the app, with **Change**. The card that asks before a web app's function changes something (in a run and in a session) shows what it would be given as labels and values read from the function's input schema, long text folded, the input as it was sent on request.
  - **An agent app with pages of its own**: a web app can be linked to an agent app (Hydor's agents do the work), kept as files in the web app's own `flows` folder.
    - A folder cannot be moved inside itself, including through path aliases. Code downloads preserve filenames with spaces or line breaks on macOS and Linux.
    - The web app is started with the address of Hydor, of that agent app and a key of its own (never in its folder), and its pages start the agent app's runs, follow them (steps as they go, or a stream of events), answer what a run asks a person and stop them, through the agent apps' API for programs with a key.
    - A run can act for the person at the web app's screen, which Hydor checks from the signed header it put on that request, so the web app cannot claim anyone else.
    - A run may carry a reference of the app's own (`ref`), and the app's flows, with their forms and answers, can be read by key (`GET /api/apps/<address>/flows`).
    - The web app's own **functions** (`functions.json` at its root) can be tools for its agents:
      - The maker allows them one by one in the agent app's tools (`fn:<name>`; a new link allows none), each call is made as the person the run acts for with a header Hydor signs, so.
      - The app's own access rules decide what it may touch, the app is started with the run and held awake until it ends, a run for nobody gets none, and every call is a step of the run's page.
    - **Give it an app of its own**, on an agent app (**More** (⋯), ready-made apps too), opens a sheet (a name, what it is for) whose **Start** makes the web app and starts the App builder with a brief saying which agent app it is, its questions and answer fields, and that the pages start and follow runs through these routes.
    - The web app's **Flows** tab shows its flows in plain words, the recent runs and who they acted for, the functions its agents may use (off until the owner allows each; one that changes things asks the person on a card the first time in a run, unless allowed without asking), what the runs spent today against the cap, and **Unlink**.
    - **Add agents' work** on its Overview links a starting recipe or an agent app from the other side. A session's card for such an app gains **Open the app**, and agents get `webapp_add_work` and `webapp_functions` for the same.
  - **The models of a web app**:
    - A web app whose `hydor.json` lists `ai` carries no key inside Hydor: it asks `POST /api/apps/:slug/ai` with the key Hydor made for it, for a tier (Quick, Standard, Best) that its file lists, and Hydor answers with the owner's own models: the tier is the model Settings → Models → Tiers names for Custom (else the helper model, else Automatic, which cannot call tools).
    - Nothing is used until the owner allows it on the card **What it may use** on the app's Overview ("It would use your models (Standard), up to $1 a day").
    - It has a switch for each tier, the most a day (the one cap its agent app's runs are held to as well), what it spent today and for how many people, and when the cap is reached the app tells the person and when it lifts.
    - Answers are a stream of text pieces (server-sent events) or one JSON, with an answer to fit a schema when asked, and tool calls the model asks for passed back to the app (Hydor never calls the app).
    - The person is proven by the header Hydor signed and counted for them; what is kept is counts, never a word.
    - A model that costs no money here counts as nothing against the cap, so a day's ceiling of tokens stops it too.
  - **A web app's mail**:
    - A web app whose `hydor.json` lists `mail` carries no mail account inside Hydor, where only the owner is signed in and it has no sign-up, password or invitation mail of its own (only an app launched to a server of its own mails those).
    - What it sends beyond accounts (a form's notice and reply, a welcome or a reminder, a newsletter) goes through `POST /api/apps/:slug/mail`, from a mail account connected in Apps → Connected apps → Email.
    - Nothing is sent until the owner allows it on the card **Mail it may send** on the app's Overview, where they pick the account and the most a day (100 to start, UTC) and can turn it off.
    - The card warns that a link in such a mail opens only for someone who opened the app from Hydor, and, with no `APPS_DOMAIN`, only on this computer.
    - Only the launched version sends (Hydor marks its key), while mail from the version being made (Preview, an app not launched yet) is kept in the app unless the second switch, **Also send while it is being made**, off by default, says otherwise, each side with its own idempotency keys and counts.
    - Each person is sent a mail of their own, with limits a minute and on sizes, header injection refused, and a repeat with the same Idempotency-Key within a day sending nothing.
    - A slow or busy mail server is answered "queued" and tried again. The card and the app's JSON show today's count and the last requests.
    - Hydor keeps when, how many people, the subject's length and the outcome, never an address or the text. Agents cannot send through that route, and allowing an app asks on a card every time.
    - Without an account, or before the owner allows it, the app keeps its mail and says it was not delivered.
  - **Functions in sessions**: each function also has a second switch on the Flows tab, **In sessions**.
    - Agents in a session then find the functions offered, by app, with `webapp_list_functions` and call one with `webapp_call_function`, as the person the session belongs to, with the header Hydor signs as for a run.
    - One that changes things asks on a card the first time in a session unless it was offered without asking, Plan mode refuses it, and the call shows as a step of the conversation.
    - The app is called at the version people use (the launched one when it is launched inside Hydor, else the version being made).
  - **Search by meaning in a web app**:
    - A web app whose `hydor.json` lists `embed` asks Hydor for its vectors (`POST /api/apps/<address>/embed`, with a key that opens only that) and Hydor makes them with the model memory and the search box use, on the processor, without ever downloading it for an app.
    - When search by meaning is off or the model is not set up the app searches by words and says so.
    - Hydor's own work goes first (an app's texts go to the model four at a time, one such piece at a time in all, each only while Hydor is not answering its own search), and each app has limits (64 texts a call, 30 calls a minute, 20,000 texts a day, counted on its page).

```mermaid
flowchart TD
  A[Launch again] --> B[Build and check the saved commit]
  B --> C{Passes?}
  C -- yes --> D[Back up the data and switch]
  C -- no --> E[The launched version stays as it was]
  D --> F{Looks right after the switch?}
  F -- yes --> G[New launched version]
  F -- no --> H[The version before is put back by itself]
```

### Connected apps and keys

Services signed in once for every agent and app, with a vault for keys and a hold for anything that acts outside.

In the standalone Tauri candidate, connected-account and HTTP MCP sign-ins open in the default browser while Hydor polls the existing flow. The callback shows a public return-to-Hydor message without a login prompt, cookie or token; ordinary web and Electron popup/mobile behavior remains available.

![Apps → Connected apps: the services you connected, the marketplace and your keys](guide/images/connections.webp)

- **Connected apps**: on the Apps page, the last place in its column after your agent apps (Apps → Connected apps, which was Settings → Connections), a marketplace of services (Notion, Linear, GitHub, Google, Stripe and more), signed in once for every agent and app.
  - Anyone can add one with a pull request to `catalog/`.
- **Email** connects any mail account (Gmail, iCloud, Fastmail, Yahoo, GMX, Zoho, Proton Mail through its Bridge, most work and school mail) with its address and an app password, several at once:
  - The servers fill in by themselves (the app's own list of providers with how to make an app password at each, else what the provider publishes for mail programs, else typed by hand), and signing in to read and to send is checked before anything is saved.
  - Agents get tools to list folders, search, read (HTML as text, attachments' names), save attachments, mark, move, save drafts, send (replies in their thread, files from the session's folder attached, a copy in Sent) and delete.
  - The server can send with `sendMail` (server/mail/send.ts). Outlook.com and Microsoft 365 are not possible this way: Microsoft turned off app passwords for them.
- **Keys and sign-ins** live in an encrypted vault:
  - When a task needs one that isn't there, the agent asks with a card (one key, or a sign-in's fields), and uses it by name without ever seeing it, in API calls and site sign-ins on the hosts you allow, and in commands on this computer that you allow (what they print comes back masked).
  - Several keys come on **one card**, a tab each (rows on a phone), with who gives each, how to get it in short steps, a link to the provider's page, a quiet warning when a paste plainly is not it, **Skip for now** where it may be, and a saved one offered as it is or replaced, never shown.
  - The agent hears once every needed one is saved, per key saved, skipped or left. Removing a key names the apps that use it, and web apps that keep their own value under that name.
  - When an app needs something from you partway through (a date, a choice, a page to approve on), its form shows as a card in the session, whichever agent is working; Codex's own servers ask the same way.

```mermaid
flowchart TD
  A[An agent calls a tool of a connected account] --> B{Is the tool On, Ask first or Off?}
  B -- On --> C[The call is made at once]
  B -- Ask first --> D[Held in the Outbox for your OK]
  B -- Off --> E[The agent is not offered it]
  D --> F[You send it or drop it]
```

- **Each of an account's tools is On, Ask first or Off**:
  - A call to a tool on Ask first is never made straight away, but held in the Outbox for your OK, whichever program or permission mode the agent runs in (Full access too), while the agent goes on.
  - Tools that send, post, publish, reply, invite, share, delete or pay are marked as acting outside, and start on Ask first in an account connected now.
  - One connected before Ask first keeps its tools as they were, and its card offers to set them all to Ask first in one click.
- **Scheduled tasks.** A scheduled task can start for each new item in an account (a deal, a file, a ticket, a payment) or before each event in a connected calendar (see Scheduled tasks).

### Subagents, tiers and teams of agents

Launching children count once until their first send finishes. Plan model IDs and labels stay on the parent’s own program; switching to another program or Custom still needs the person’s request. The fork retains explicit task/internal sidebar roles and parent links.


How an agent hands parts of a job to others, which model each one thinks with, and the modes that send many agents at one question.

![Three Hydor subagents: one working, one waiting on a dependency and one finished](guide/images/sessions-subagents.webp)

```mermaid
flowchart TD
  A[The lead agent plans] --> B[Hands a part to a Hydor subagent on a tier]
  B --> C[The subagent works in a session of its own]
  C --> D{Does its reply pass a quick check by the helper model?}
  D -- yes --> E[The reply wakes the lead or joins its running turn]
  D -- no --> F[It runs again a tier up, as far as Best]
  F --> C
  E --> G[The lead checks what came back]
```

- **Subagents**: an agent hands parts of a job to subagents and gets their results back.
  - A Hydor subagent is a session of its own that Hydor starts, on the program of the session that started it:
    - Another, such as Codex in a Claude Code session or one of Custom's models, only when the person names it in that conversation: what they typed (a message, the start page, a goal they set, a chat app or voice), never the app's notes or an agent's words. "Codex subagents", "Custom subagents" and plurals count; the lead then sets that program on each subagent the person meant, a swarm's or campaign's members included.
    - It is never another program because a usage limit stopped the session's own program, whose subagents wait for the limit to lift.
  - Explicit user-tracked tasks show under their parent in the sidebar; internal helpers stay in the conversation and work tray above the prompt bar. The tray keeps an explicit state and linked waiting reasons. Open a child to see its reply or talk to it.
  - Use `session_dependencies` to read the Hydor team's state. An agent can declare that it is waiting for a Hydor family session, its own job or a reply to a peer message it sent. A new turn clears that turn's declaration.
  - It goes with its lead when you archive, unarchive, delete or move the lead to another project.
  - Its reply wakes its parent, or goes into the parent's running turn between two steps (Claude Code, Codex, Custom, Antigravity CLI, Grok Build and Hermes; until the parent has it, it waits above the prompt bar with “goes in at the next step”, and Stop loses none).
  - Other ACP agents get the replies that came during a turn in one message when it ends.
  - In the sessions Hydor runs, every subagent is a Hydor one: the programs' own are switched off (Claude Code's Agent tool, its workflows and its cloud agents, Codex's multi-agent tools) and other agents are told to use Hydor's.
  - A subagent is never started on a Claude Code or Codex that is not signed in: the agent is offered only those that are, and asked for another it is told so.
  - A Claude Code or Codex subagent that a session in VS Code or a terminal (or an earlier one) started is one the program runs inside the session, and it shows the same way.
- **One card for a turn's subagents.** The subagents one turn started show together as one card under that turn (the Hydor ones in one, the program's own in another):
  - Its top line says how many and of what kind, with what they share (“6 Claude Code subagents · Sonnet 5.5”, “3 Hydor subagents · Claude Code · Sonnet 5.5”, “4 researchers” in a deep research) and how they stand (“5 working · 1 done”, “1 needs you”), and folds or unfolds on a click.
  - It is open while any works or needs you and folds to that line once all have finished.
  - Under it, a line for each: a dot in its state's colour, its title, on a wide screen its kind, model, agent and tier, and how it stands (how long it has worked, “Needs you”, “3 min ago”, “Stopped”, “Failed”), with a Hydor subagent's cost, and “Stepped up from” its first tier and why on hover.
  - A click opens it. While others work, the finished ones fold into one line (“4 finished: …”), failed ones stay, and past six at work the card shows five with **Show 3 more**.
  - A turn with one subagent shows it as a one-line card.
- **Stop** shows on a line you point at (a small stop button on a touch screen): a Hydor subagent stops at once, a Claude Code one asks first, a Codex one cannot be stopped one by one.
  - The card's **⋯** menu has **Stop 5 subagents**, which stops them all without asking.
  - The sidebar gathers them with the Hydor ones in one line under their lead (“5 subagents · 1 needs you”), the tray has a row for each, and a program's subagent opens as a page with its whole conversation, read-only and live while it works, with a bar that leads back to its lead (**Open parent**).
- **Replies from subagents, and what you cannot do.** When one that worked in the background comes back, its lead's conversation shows “Reply from …” (a Codex subagent's reply is fetched when you open the line), in place between the steps it came among.
  - You cannot talk to a program's subagent, resume, fork or delete it (its lead can talk to it), its spending is its lead's own and it has no share of a spending cap, and Codex's cannot be stopped one by one.
  - A Codex session counts its subagents as running work, as Claude Code's does: “Working · 2 subagents running”, no Done marker until they end.
- **Tiers and the team** (Settings → Models → Tiers):
  - Four tiers name a model and an effort for Claude Code, Codex, Custom, Grok Build and Antigravity CLI: Quick for small, very clear jobs, Standard for clear tasks of medium size, Best for a session's main agent, Max for the hardest problems.
  - Until you change one it is the newest model of its kind the program offers (Haiku, Sonnet, Opus and Fable for Claude Code; Luna, Terra, Sol and Astra for Codex; the newest Grok at four efforts for Grok Build; Gemini 4 Hydrogen at low, Gemini 4 Neon at medium and high, and Gemini 4 Carbon at high for Antigravity CLI).
- **Custom's tiers.** Custom's tiers fill themselves in the same way from the models it has:
  - Your Claude plan's (Haiku, Sonnet, Opus, the newest Fable), else your ChatGPT plan's (Luna, Terra, Sol, Astra), else your Grok plan's (its newest Grok, and a mini one for Quick where there is one), else the models you added that are not on this computer (OpenRouter, an endpoint) whose names say one of those families.
  - A model on this computer is never picked for you (its name does not say how strong it is), and a small model (Haiku, Luna) never becomes Best, so with only small or local models the tiers stay empty until you choose.
  - Once Best names a model, Custom has Automatic and its sessions lead Hydor subagents. Back to the defaults puts these picks back.
- **The main agent leads.** The start page's Model opens on Automatic: the session starts on Best.
  - The main agent is told to lead: it plans, hands clear parts to subagents on Standard and Quick (a subagent asked for with no tier gets Standard, and none thinks with a tier above its lead's), checks what comes back, and may move itself to Max with step_up_session when a problem proves harder than Best can manage (a line in the conversation says why).
  - A request is not sent to Max on its wording alone.
- **Tiers in tasks and apps, and the switches.** A scheduled task's Model menu offers Automatic first too, and a new task starts on it.
  - An app, and each agent step of its flow, can think with a tier instead of a model by name. Two switches, **Lead with subagents** and **Max for hard problems**, turn the team and stepping up to Max off.
  - `scripts/tier-bench` measures what each tier and the team cost and how their results compare on your own setup, on tasks of its own, recent contest problems and LiveCodeBench.

![Deep research on the start page: researchers at a time, rounds, searches in all, and the report](guide/images/research.webp)

- **Deep research**: one switch under Options, or in a running session from its menu → Session settings → Deep research (it takes effect from the next message; the agent restarts with the new instructions and the conversation carries on).
  - The agent plans the searches a question needs, sends researchers (Hydor subagents) after each part, digs into what they leave open, has the key claims checked against two sources, and delivers a cited report as a page or a Word document.
  - How many researchers at a time, how many rounds and how many searches in all are yours to set.
  - A bar in the session says what it is doing and the searches used, and opens the report once it is ready.

![The swarm board: its members, each with what it is doing, and the posts they made, newest first](guide/images/research-swarm.webp)

- **Swarm** (Options → Swarm, or a running session's menu → Session settings → Swarm; **Campaign** is the same for one big change in parts, below): a lead agent splits a hard problem into different angles, starts a member for each, and has the answer checked.
  - Members share a board. Each time it hears from them, the lead first looks for idle, stuck or duplicated members, runs that are clearly losing (it stops them) and a promising result nobody builds on, and acts without asking.
  - It answers members' questions itself, and near the end of its time or budget it opens no new angles and has the best result checked and finished.
  - Like Deep research it takes effect from the next message, turning one on turns the other off, and neither is offered for a confidential session or one another session started.
  - A swarm goes with a goal (each round is the whole swarm's work); a campaign does not.
  - The first time someone picks Swarm, Campaign, Deep research, Arena or Goal (on the start page, in a scheduled task's options or in a session's dialog; a scheduled task has no Goal), a dialog says what it does, what it is worth it for and not, and what it costs.
  - It shows once per mode, on every device, whether tips are on or not.

### Pages and what agents keep

Pages agents show, how kept things are filed by project, and the visual editor for changing a page by hand.

![A page open in Edit: a table picked, with its bar over it and the Part tab on the right](guide/images/library-edit.webp)

- **Pages and apps**:
  - Pages the agents show can answer back (pick an option, fill in a form), are kept with pictures, storage of their own and an address for a phone's home screen, and pages and folders publish at a link (a published page with a description and a social picture where its link is shared; **Published**, `/published`, lists them, from a page's Share menu or the search box).
- Kept things go by project:
  - What an agent saves goes in its session's project, where it shows in the project's Files (on the project's page, or in its details window from the sidebar), and Keep asks which project when there are projects (the session's first, or No project).
  - A thing kept in a session with no project stays with its conversation, whose card opens it, and the search box finds it.
  - New (in a project's Files, or the search box's New document, New slides…) makes it in the project you look at, and Move to another project, in a kept thing's menu or its own page's ⋯, moves it.
- **Descriptions and finding things.** Everything kept has a description (at most 100 words):
  - The agent that saves something writes one (save_page and the other save tools' description, changed alone with an id), the helper model writes one for files added and pages kept from a conversation, models that see images write those of pictures and videos, and you can write your own (Write its title and description again).
  - The search box (its Kept files) and agents (get_page's query) find things by title and description with hybrid search: by words (BM25) and by meaning, joined by rank.
- **Uploads.** Files and whole folders dropped on a project's Files, or added with Upload, are put in the folder shown as they are, sent in pieces up to 1 GB with a tray of each file's progress (Upload files in the + of a phone's Files does the same).
- **Watching an agent write.** A page shows as the agent writes it (beside the conversation on a wide screen), and so does every other kind of document:
  - Slides, documents, spreadsheets, LaTeX, notebooks and diagrams the app keeps, and files (Markdown, Word, Excel, PowerPoint, PDF, LaTeX, CSV, notebooks), Markdown, LaTeX and CSV files as their text comes and the others once they are there, each change an agent makes landing as it is made.
  - A page or document already open there (or full screen, or in the file window) shows the agent's changes to it as they are written:
    - A Markdown file's edits lit in place (a change that comes all at once lit where it landed), a LaTeX file's source with the agent's caret, a page shown or saved again as it is written, and a Word or Excel file the agent changes with commands where you were reading.
  - The first page or document a turn makes or changes opens there by itself, asked for or not.
  - A turn that goes on to a second one puts the panel back as it was, and each opens from its card (a page with the title of one the turn made already, such as a mock-up written to an HTML file to check and then shown, is that page again, and the panel moves on to it).
  - One you close does not open by itself again until the agent writes or edits it once more. Full screen in the panel's top line shows it over the whole app, and back.
- **The visual editor.** A page fills the width it gets
  - Looks like part of the app (its theme, light or dark as the app is, your colours and the app's font, unless you ask for another look), and you can change it in a visual editor that works on a phone too.
  - Written in as in Notion:
    - Enter makes the next block, "/" adds headings, lists, to-dos, toggles, callouts, quotes, code, tables, pictures, videos, columns, cards, maths, a table of contents, a button, an embed:
      - Maps, Google Docs and Sheets, Figma, Spotify, CodePen, Loom… or any page that may be framed.
    - A bookmark card (its title, description and picture read by the server), a file to download, a sound, a PDF shown in the page, a Mermaid diagram drawn as you type.
    - A chart of a database's numbers or a small table, breadcrumbs or tabs, and blocks come in from Markdown, a web page, a Word file, a CSV or a Notion export (its databases with their rows' pages).
- **AI on the page** as Notion AI (Space on an empty line, /ai, Ctrl+J, Ask AI in a block's menu or over picked words) continues
  - Writes about a topic, summarizes, makes shorter or longer, improves, fixes spelling and grammar, simplifies, changes the tone, translates, explains, makes a table or a list, brainstorms or finds action items, its answer shown in place as blocks to replace or insert below, try again, change in words or discard, one step to undo.
- **Blocks, menus and moving parts.** Markdown turns into blocks as you type
  - A ⋮⋮ beside each block drags it or turns it into another kind and colours it.
  - Several blocks are picked at once (with a drag from either margin, as in Notion), an item of a nested list turned into another block keeps its place under its parent, a right-click on any part picks it and opens that menu with what is under it:
    - A link's Open, Change and Remove, a picture's Replace, Edit and Description, Place freely, Bring forward and Send backward, while writing, Cut, Copy, Paste, Paste without formatting, Select all, Link, Bold and Italic.
  - A part placed freely is dragged with pink guides and the distances on small pills (snapping to the other parts' edges and middles, their gaps, the box and the page; Shift keeps it straight, Alt turns snapping off, Ctrl drags a copy) and moved by the arrow keys.
  - One that sticks when scrolled is dragged to where it sticks on the screen (under a header that stays there, with a dashed outline until the page is scrolled), a long press on a phone opens the same menu.
  - Parts are sized from any side or corner (Shift keeps the proportions, edges snap to other parts' edges and sizes), Ctrl+A picks every part, parts reach the system clipboard as HTML and words while pasted HTML keeps bold, italic, links.
  - Headings and lists (Ctrl+Shift+V pastes only the words, an address pasted over words links them), PDFs, videos.
  - Sounds and any other file dropped on the page become their blocks in the order dropped, the view zooms from 50 to 200 % (Ctrl+wheel) and takes any width.
  - Ctrl+F and Ctrl+H find and replace words (never tags or addresses, one step to undo), a link typed as example.com goes to https://example.com and an address that runs code is refused.
  - Code blocks are coloured in about twenty languages (a language picker, or Auto; agents' plain code blocks too), "@" links to another kept page.
- **Databases** as in Notion:
  - A table of typed columns: text, number, select, multi-select, date, checkbox, URL, email, phone, files and pictures, a formula over the row's other columns, created and last edited time, and an AI column the helper model fills from each row when asked.
  - Sorted, filtered, grouped, a calculation under each column (sum, average, median, count, percent checked, earliest date…), shown as a table, a board of cards dragged between lanes, a gallery with pictures, a list, a calendar by a date column or a timeline of bars from a start to an end date.
  - Each row opens as a page of its own with blocks, rows in from a CSV and out as one.
  - Its rows kept with the page's own data on every device and changed in Use and Edit, by agents too.
- **Comments, parts and saving.** Blocks and words take comments with replies that agents answer (kept beside the page, not in it), and a page gets an icon and a cover.
  - Click or tap a part to rewrite its words (bold, italic, code, links, colours), restyle it (this part, every part of its kind or class, on hover, or for tablets and phones only), move, size, copy, wrap or delete it.
  - Pick it from its layers, add parts and ready-made sections, set the whole page's colours, fonts, width and the look of its headings, links and buttons, ask the agent about a part, or edit its HTML with the page beside it.
  - When you save changes to a page linked to a conversation, the editor leaves a note with the page title and version, and the agent hears what changed with your next message.
  - **Versions** shows **Edited** for editor saves, **Saved via API** for direct API or CLI saves, and **by the agent** for saves made with the agent's page save tools.
- **HTML files an agent writes** open the same way.
  - Pictures go into a page made with AI (Make with AI, A drawing (SVG)), as free photos with their credit under them, or as a cover made with AI.
  - A picked picture is changed with AI or edited in the picture editor; Add has Add a block made with AI (a pricing table, questions and answers…).
  - Pictures an agent saves into a page from its folder (a picture, a drawing, a plot) go inside it, made smaller where this computer can (a page up to 2 MB).
- **Your own pages.** Make pages of your own in New, each starting point drawn as it will look:
  - A blank page, notes, a checklist, a tracker or a template made of blocks and databases (meeting notes, a project plan, a wiki, a journal, a reading list, a trip plan, a habit tracker), or import one (Markdown, a Notion export, a Word file, a web page), or describe it in the box at the top for an agent to make at once.
  - Lock a page so it doesn't change by accident, see the pages that link to it and how many words it has, and see or clear the data a page keeps.
  - Export a page as a PDF, a Word document (headings, lists, tables, links, charts as pictures) or a web page.
  - Ask an agent to change the page, slides, document, spreadsheet or LaTeX you have open (this slide, every slide, a section, the cells picked, the part picked, all of it) and watch it change as it saves.

### Apps

Small tools for one job that find things out and show them clearly: ready-made, described to the App builder, or installed from a file.

![Apps: your own and the ready-made ones, which come installed](guide/images/apps.webp)

- **Apps** are small tools for one job that find things out and show them clearly, each with a form and a view of its answer:
  - Ready-made or your own (described to the App builder, built from scratch, or installed from a file, all under one New app menu).
- **The Apps page** groups your apps and ready-made apps in a searchable library.
  - Choose **Favorites**, **Recent**, **Your own apps**, **Web apps**, a category or **Connected apps**. On a phone, use the filters above the apps.
  - The place is in the address (/apps, /apps?place=pinned, /apps?kind=Research), and the open one fills the page under a row with its name and the find box.
  - All apps has the apps you pin at its very top:
    - Big tiles in your order, dragged or moved from a tile's menu, up to 12, the same on every device.
    - Pin to the top and Unpin in each card's menu and an app's own page's.
  - A find box that stays at the top and finds any app as you type:
    - Search by name, category, task, question, answer field or result page. Press Enter to open the best fit. A menu replaces the library column in narrow windows.
  - The apps you ran lately (each once, up to 8: how its last run went and when, Open the result or Answer it, Run again with the same answers; the latest runs folded beside them).
  - Four ready-made apps to start with for someone new.
  - Your own apps (Most used, A to Z or Newest), 46 ready-made apps grouped under nine tasks with previews of their result pages and the ready-made apps you uninstalled, to install again.
  - New app opens either a description with editable examples or a manual builder. Switch between drafts and jump directly to the task, form, answer, design, examples or settings.

![The Apps page: the column of places on the left, the find box and your own apps on the right](guide/images/apps-places.webp)

- **Podcast Studio** uses Hydor to extract text from `.txt`, `.md`, `.html`, PDF, Office and OpenDocument files in the selected project's `podcast/` folder and draft a two-speaker script. It needs the included Podcast Studio plugin.
  - The form counts readable files and characters before you run it, without calling a model. If the sources and instructions fit, the script writer gets the full text. Otherwise the helper model reads long files in parts and makes notes on your topic for each one. This takes extra model calls. The folder has no total character limit. File count and size limits still apply. **Sources used** and the script review explain which files Hydor could not read or condense. The script uses the rest unless none are usable. Indexed knowledge searches the selected project's own documents or samples passages across them when the topic is blank. Shared and member projects stay out.
  - Review the complete script before making an MP3, or choose automatic approval. Gemini TTS receives the reviewed words, voices and delivery instructions through OpenRouter, which may charge for the audio. You can also keep just the script.

- **Running an app and what it thinks with.** They run from the Apps page, the API, MCP, a public page, or once for each row of a CSV.
  - Start with the main questions. Examples keep edits and saved preferences. More options summarizes additional choices. Built-in apps check source alternatives, date order and numeric limits before running.
  - An app that promises structured results needs a valid submission to succeed. After a disconnect you can retry from the last visible result. Refine it in the same run with an editable suggestion or your own request.
  - An app thinks with a tier or a model by name:
    - Edit → Who does it, a step's What it thinks with, or Change beside a ready-made app's "runs with": the Model menu lists Quick, Standard, Best and Max first, each with the model it means now for that program, then the models by name.
    - A tier follows Settings → Models → Tiers and works whichever program runs the app, a model by name wins, an agent step's own pick replaces the app's.
  - A ready-made app takes what a run picks, else the program, model, effort and mode kept for it on its page:
    - Keep for this app, on the server, for every device and for scheduled tasks, agents and the API, Back to default forgets it.
  - Else Settings → Apps → Ready-made apps run with (Automatic: the first of Claude Code, Codex and Custom signed in here), and thinks with its own tier on that program.
  - A new app of yours starts on the first program signed in. A run that needs a Claude Code or Codex not signed in here does not start, and says which and where to change it.
  - The agents that build apps pick the lowest tier that does the job well, and so do the ready-made apps with an agent step (Best for Deep research report, Reproduce a paper and Research sprint, Standard for most, Quick for Document Q&A's look; no step names a tier, so what you pick on the page reaches all of an app's agents).
  - Ready-made apps come installed; Uninstall puts one aside (what it kept stays, to read and download), and Install brings it back after a card that says in plain words what it asks, gives and does.
- **Telling agents which apps there are.** A session is told of the few apps pinned or run most with what they do (the pinned ones first) and of the others by name (up to 40 in all)
  - A message one app clearly does tells the agent which, with its form (a clear lead by words, so "best upcoming games for switch 2" runs the Game finder).
  - Past 40, agents find the right one with find_apps:
    - A few words on what the user wants, searched by words (BM25 over names, kinds, descriptions and form questions, plurals and word starts matching) and by meaning (the search box's vectors), fused by rank, the user's own and those run lately lifted, the best twenty with their forms, those pinned on the Apps page first and those used lately next, each marked so.
  - An app that needs a model through OpenRouter asks for OpenRouter's key with its other keys (kept in Settings → Models) and adds the model by itself when it first runs.
  - One for Ollama, vLLM or an endpoint is refused until it is set up.
- **Agents run your apps.** Agents in any session run your apps for you (use_app): ask to plan a trip and the Trip planner runs there.
  - The app's own card asks first (what it does, its steps, what it took from your message, how long and what its last run cost, a way to the app's page): Run it, Always run it or Don’t run, with the questions your message left out on it too (the optional ones may stay empty).
  - An app you chose to always run, or added under Settings → Capabilities → Apps → Run without asking (remove it there to be asked again), shows its card only when it needs details your message left out, and a scheduled task's own session runs apps without asking.
  - Its run and its view show in the conversation, and when its answer does not fit and the agent answers itself, the card is taken out so there is one answer.
  - A change you then ask of what it gave (another order, shorter, one thing for another) goes to the app's run, and its card moves under the reply with the new answer.
  - Each app's Agents can use it switch keeps agents from running it, and blocks and apps made for their own page stay out.

![A session where the agent ran the Trip planner: its card under the reply, with the run's status and its view](guide/images/apps-agent-card.webp)

- **About you (Settings → Apps)** is one short record apps read instead of asking every run:
  - It holds where you live, country, language, units, currency, diet, people at home, streaming services, teams, research fields, topics, venues, you as an author (with an ORCID or OpenAlex id) and what you can run on.
  - What is left empty is worked out where it can be (the country from the time zone, units and currency from the country, the language from the app's) and shown greyed with where it came from.
  - Only you change it (an agent asks first, each time), and public pages never see it.
  - A question can start from a field of it (Filled in from), and those not needed fold into one line under the form ("For Thessaloniki · metric · EUR", with Change).
  - One About you has nothing for offers Remember for all apps; another can start from your last answer to it in that app (Remember the last answer, kept on the server for every device).
  - Runs from the API, rows of a CSV, schedules and agents take those starting values for what they leave out.
  - A question can also be one of your projects (Project): the run then works in that project's folder, its agents' sessions belong to the project, and its look-ups through your documents search the project's knowledge.
  - Only you choose it freely: a run started with an app's key, from a public page or by a webhook call uses the project the app sets (Filled in at first), or none, and naming another is refused.
  - An app can need Hydor plugins (requires.plugins):
    - A run starts only while each is on for the program the run uses:
      - Its page, with Add the plugin, Turn the plugin on or Set the plugin up, its card on the Apps page, use_app and app_try say which and what to do.
    - Its agents get their skills and tools, its tool steps call their MCP tools (plugin:<plugin>/<tool>, the server started when a step needs it and stopped while the run waits for you, after ten idle minutes and when the run ends), and a public page does not run it.
  - Each run writes in a language: the page's, a public visitor's, the one you write to an agent in, else About you's, else English, kept for Run again from here.
  - An app with Answers in the person’s language (on for new apps) has its models and agents write in it, steps read {{language}}, {{lang}} and {{me.units}}…, and code steps get ctx.locale (language, country, time zone, currency, units) with Intl's data for every language.
- **Ready-made apps.** An app's page has its form beside what you get, its latest runs and how it works, with a way to its graph.
  - A ready-made one's agent and model wait behind one Change.
  - The ready-made ones work in steps (Deep research plans its questions, searches them a few at a time, ranks the sources in code, reads the best in parallel, searches again for gaps and writes a cited report).
  - The ten first ready-made tasks start from About you and from your last answers (Compare products' and the news digest's region from your country; a cover letter's background, a tone, a depth, a pace, a lesson's learners are remembered).
  - Write in your language (a cover letter in the posting's, meeting notes and their email in the notes', a lesson in the one it is taught in), and keep no English-only logic: Intl for weekdays and money.
  - Intl.Segmenter to find passages in Japanese or Chinese, clauses by § and Άρθρο as well as Article, and the shops, testers and established sources of many countries.

![A ready-made app's page: its form on the left, and what you get, where agents can use it, its latest runs and how it works on the right](guide/images/apps-form.webp)

- **Explore**, one click from the top right of the start page, is a magazine made for you:
  - It reads your profile, memory's notes about you and the titles of up to 1,000 of your latest sessions.
  - Has the helper model pick about six topics you would enjoy (half from your work, half from the rest of your life), finds each one's news of the past two weeks and long reads.
  - Reads the best pages side by side and lays them out as an edition with a cover line, a cover story and a section for each topic, each story with its picture, what it says and why it is there:
    - Opening one marks it read, Dig deeper starts a research report on it.
    - A story an edition showed is left out of the next ones for three weeks, and the magazine is written in your language.
  - It opens on its own page rather than in chats, with Update and its settings at the top: Update automatically (every day, on weekdays or once a week, at a time you pick: a scheduled task, off until you turn it on), how many sessions it reads, what to always cover and what to leave out.
  - An app of your own whose view has pages for its own page gets the same Update and settings.
- **Sixteen quick everyday apps.** Beside those come sixteen small, quick apps for everyday things that get real data from free services, no key needed, and show it as charts, maps and cards:
  - A weather outlook and the best time to go somewhere (Open-Meteo), a team tracker and match previews (TheSportsDB and the web).
  - Recipes from what is in your fridge and a week of dinners:
    - Swapped for the diet where one does not fit.
  - With one shopping list by aisle, its amounts scaled to the people (TheMealDB), gift ideas, what to watch tonight and where it streams (TVmaze), a game finder for games out now or coming soon (Nintendo Switch 2 too), each with its picture and trailer, and.
  - PC prices with their lowest ever, for the game asked for and no other (CheapShark), a quiz on any topic to play on its page, a book finder (Open Library), what's on in a city by day and on a map, a savings plan.
  - Your own spreadsheet or numbers as charts, a topic as a timeline (Wikipedia) and a map of places ordered by straight-line distance, the kinds of place you name (dog parks, cafés, playgrounds) first from OpenStreetMap, then its best-known sights (Wikidata, Wikipedia).
  - They start their questions from About you (units, where you live, currency, diet, people at home, streaming services and country, the teams you follow) or from your last answer, and write in your language:
    - The sky in words, weekdays, months and money by Intl, Wikipedia in your language first and English when it has no page, a fridge list in any language read as English ingredient names with your own words shown back.
    - Numbers with a decimal comma and dates in your language read in your own data, and a game's US dollar price with its worth in your currency at the day's Frankfurter rate.
  - Many show pictures and videos of what they find, through find_media: each game's cover and trailer, each film's or show's trailer, each product, gift idea, news story and event, a picture for each day of a trip, a photo of the place to go.
- **An app's view.** Each hands back its answer in a view of its own:
  - Pages of elements made for it:
    - The Trip planner's timeline of days to tick off, a page for each day, a map of the days with each area looked up, a Good to know page with the weather, what is on and getting around, a list to book and a budget chart at the day's Frankfurter rate.
    - Compare products' pick, and the products side by side with their scores on a chart, the news digest's stories by topic.
  - With buttons that run it again with a change (a slower pace, one more day, a more formal letter, new questions about the same document) or start another app on part of it (research a story, a finding or a product).
  - An app's view is part of it:
    - Elements (HTML templates its values fill, each with its own style).
    - Pages of them (tabs, and pages a click opens) and events (go to a page, tick something off and keep it with the run, set a filter, copy, open, ask its agent, run a flow, run it again with changed answers, start another app, keep a record).
    - Designed in its Edit's Design tab (seen with its latest run or a made-up answer, what to fix listed under it; asked of an agent, started from its answer, or changed as code) or by an agent.
    - Checked when it is saved, drawn in the pages' sandbox.
    - Shown on the run's page (Plain answer shows the card and tables), in its session and on its public page (where nothing reaches the app), and kept in its versions, its file and its folder.
  - Views show media too: pictures (side by side, opening large), videos (files, YouTube, Vimeo) and sounds, maps of the places in an answer (Leaflet on OpenFreeMap's map, light or dark with the app; numbered and joined in order) and plots in 2D and 3D (Plotly: lines, stacked bars, areas, scatter, pies, histograms, boxes, heatmaps, 3D points, lines and surfaces).
  - Widgets are elements drawn by a script of their own that imports npm packages at exact versions from jsDelivr (a 3D scene with three.js, a chart library, a game), reaching the app only through the view's events.
  - An answer field can be a card too (A card… in its Answer tab: any of the answer UIs a conversation shows, picked from the catalog with each drawn small, its Preview drawn with the card's example; ui(<name>) as a step's output):
    - Its agent or model is told the card's type and an example and must give real pictures, what it hands in is checked as save_board checks a card, and the card shows wherever the answer does.
    - As in a conversation (Copy as text, Full screen, Pin to a board from the run), the API giving its data and a CSV of rows, the tool other agents call and a chat's agent its text.
  - An app of short fields and cards therefore looks as good as an answer in a chat without a view (a view cannot place a card yet: Plain answer shows it).
  - An answer can hold pictures, videos and files (a media field, a picture column): what an agent hands in from this computer, a picture it found on the web or one it drew is kept as a copy, served at an address nobody can guess that never runs as a page of the app.

![The Trip planner's Day by day page: a timeline where each morning, afternoon and evening can be ticked off](guide/images/apps-view.webp)

- **Files and keys of an app.** An app has files of its own too (pictures, videos, data, added in its Design tab or by app_save), shown by name in its view and travelling in its file.
  - An app names the keys it needs (API keys, tokens) and never their values: they are asked for on its form, on its install card or on its card in a session when an agent runs it, and kept in the vault, where its runs use them by name.
  - A run without one does not start.
- **Follow-ups** refine a run's result, asked on its page, in its session (which opens on that result with a switch to the conversation) or by its view's buttons: the agent hands in what changed and the rest stays.
  - A finished run with steps takes them too: the first starts a session for it with the app's agent, told what the app did, with the form's answers, the result and what each step gave as files in the run's folder, and what it spends adds to the run's cost.
- **Apps in steps.** An app can also work in steps.
  - A step can be an agent, a quick model answer, a tool, a decision by a rule or in words, a repeat over a list or until something holds.
  - Branches side by side, another app, its own data, a question to you that it waits for (a short form whose choices can be what the run found, to tick one or several).
  - Built-in values (today, now, the day of the week, the time zone where you are, what started the run), a program in JavaScript, TypeScript or Python in a sandbox, which can be the whole flow: its ctx calls to models, agents, tools, people, its data and other apps are steps of the run.
  - Kept and replayed after a restart, and values worked out at once and at no cost: the first, a count, a sum, a field of each, a join, a sort.
  - Each step hands typed values to the next.
  - The steps are laid out in its Edit:
    - Tabs for what it does, its form, its answer, examples and settings folded to a line each.
    - What it does as one task, a list or a graph, which runs from the form and the built-in values at the top to the answer at the end.
    - Steps added from a short menu, values put in from the form and the steps before, checks shown as you go, and a graph of nodes and wires to build in on a computer:
      - A step's settings beside it, a + on a wire, values wired by dragging from one step to another or into empty space for a new step, nodes placed by hand or laid out by Tidy.
      - Value wires bent where you double-click, groups with notes, full screen, and Try it there: steps lighting up as a test run goes, what each value's wire carried, pausing before a step to go on or take one step, and frozen steps that give what they gave in the last try.
    - Collapse to a block turns steps that follow one another into an app of their own, called in their place, which other apps can call too.
    - Add a step offers these blocks, yours and ready-made ones to sum up a page, translate, answer from the web, sort into kinds or pull out facts.
  - An agent can lay the steps out instead.
  - They are shown step by step on the run's page, run again from any step there (the steps before it giving what they gave, also from a test run in its Edit) and resumed after a restart, its result filling in under the status card as its steps end:
    - A view draws the parts whose answer is there, the rest when it is, opens on a page with something to show and holds its buttons that would start another run until it is done.
    - On its page, in a conversation and on its public page.
  - Keep records between runs that its steps, its agents and the API share (lists named in its Edit, with the fields their records hold); remember across runs in a memory of its own.
  - It can install the Node and Python packages it needs in a folder of its own. Examples (answers with checks on what a run gives) try it as it is on screen, each saying how its last try went.
  - Each save that changes it is a version (who saved it, what changed, how its examples went with it), any of which can be brought back, and each run keeps the version it ran.
  - An app can live as a folder of files too (app.json, each step's instructions, code steps as functions, its screens, with a schema for editors), changed in any editor or by a coding agent, each saved change coming back as a version.
  - The command line's app commands make a app and its folder, try its examples as you save, and export and import it.

![An app's steps as a graph: the form and built-in values at the top, the steps below them joined by wires](guide/images/apps-graph.webp)

- **The App builder.** Describe an app on the Apps or New app page (a box that grows, Make it).
  - You can also search for what no app does yet and press Describe it to an agent: a session with the App builder starts at once on your words, thinking with Best on the program and permissions you picked last (Ask an agent to design it and Ask an agent to fix it start one too).
  - The App builder reads the ready-made apps closest to yours first, then shows a sketch before it makes anything:
    - A card in the conversation with the app's face, What it asks (its form), What it does (its steps in words, with their kinds' icons), What you get (a made-up answer in its view or the plain card).
    - A rough time and cost a run, the keys it needs, what it assumed and up to three questions to click, with Build it (which sends your picks) and Change it.
  - Before an app has run, its What it does says what a run takes and costs, roughly, from its steps (by kind, and an agent's by its tier; a repeat by its rounds, steps side by side by the longest).
  - Once it has finished runs, from the middle of those.

![The App builder's sketch of a new app: what it asks, what it does, what you get, what it assumed and its questions, with Build it](guide/images/apps-sketch.webp)

- **Do this again…** under the last reply of a turn that used a tool or showed a card (or Save as an app in a session's menu, for its latest turn) turns that turn into an app:
  - The helper model finds the message the work began with, the corrections after it ("in euros", "shorter") become the task's standing instructions, the reply's cards its card fields (its words beside them a Summary).
  - This request's answers its first example with checks from the reply, and What changes each time? on top shows the request with each question's words as a chip (a click keeps them as they are; selected words become a new question).
  - Steps are drafted from the tools it called (read a page, search the web) when they check out. Its Run it every… opens a new scheduled task with the turn's request.
- **Agents build apps** with tools of their own:
  - app_get (the user's apps, and the ready-made ones as worked examples: all in a line each, the three closest to a description, or one whole with its code steps cut short), app_sketch (a new app's sketch for the user, checked as a save is and saving nothing), app_save (checked first; whole, a patch or one step; its view too), app_try:
    - Its examples or a set of answers, waited for, with the names its view uses that a try did not give.
    - It also gives look pictures of its view on a computer in the dark and the light and on a phone, drawn by the capture browser.
  - app_screen, app_data (the records it keeps: read, or added to) and app_services (the free data services the ready-made apps use, each with a request to start from).
  - A app an agent saves opens beside its conversation, where what you change and save reaches the agent with your next message (its next save reads your version first).
- **A step that fails.** A tool, model, code, data or app step that fails can have an agent do its work, so the run goes on.
  - Edit shows the steps that had to, with Ask an agent to fix it, and offers Firm it up for an agent step that did the same in each of its last runs:
    - Fixed steps in its place (the tools it called, with the values it called them with, then a model step), tried on its examples first, with what a run takes and costs either way.
  - Beside a conversation, a step's menu has Ask the agent about it.
- **When the web lets a step down.** When the web lets a step down
  - Its tool calls (and a program's ctx.tool) are tried again while the failure may pass:
    - A service limiting requests, one down or slow for a moment, a dropped connection: three tries, after the wait it asks for, else about 1 s and 3 s.
    - At most 20 s a call.
  - Spaced per service for every run (Semantic Scholar and Nominatim once a second, arXiv every 3 s; a service that says wait holds every caller), look-ups kept for five minutes (a day for places and encyclopedias; a tool step's cache: false or seconds), and a page that keeps programs out read once in the computer's own headless browser.
  - What still could not be had shows on the run's page as one folded line (3 things could not be had: each step, what it wanted and why, such as "it needs the key …" or "it would do more with the key … (optional)"), reaches its view (run.misses, run.missed), the API, and the agent that ran it in a session.
- **Numbers checked against what a model read.** A model step with grounded:
  - True checks its numbers: each number of its answer must be in what it was given (the same value at its precision, a percentage of a fraction, the difference or ratio of two numbers for +0.012 or 2x; years, dates, counts up to 12 and names such as GPT-4 are left out).
  - It is asked once more with the missing ones named, keeps the answer with fewer, and notes the rest on the run (2 numbers not found in what it read: 0.83, 12%).
  - The weekly report, the lab notebook and the apps that write up your own numbers use it.
- **Records and screens.** Its steps, its agents and programs search its records by words and by meaning, as knowledge bases are searched.
  - An app can have a screen of its own in place of its form:
    - A page made from its parts (its form, its answer, a table for each list it keeps, its earlier runs) that runs it and changes as its records do.
    - Edited in the app's page editor (whose Add has an App tab with those parts) or by an agent, with buttons for its other flows and a conversation with its agent, who finds and changes its records and runs its flows for you (the latest conversation shows on return; earlier ones a click away).
- **Apps travel as one file.** Apps travel as one file (.hydor-app or .json, with their records, screens, own files and the apps they call; the keys they need by name only)
  - Downloaded from an app's page or its card's More, the ready-made ones too (a ready-made app's file brings it back where it was uninstalled), and installed from New app or by dropping the file on the Apps page.
  - After a card that says what they ask, give and do, in plain words, with the keys they need, then what they will use here (folded: their files, their view's scripts and libraries, models, packages), offering one of your models for any they ask for that is not set up here.
  - Uninstalling one deletes it.

### Slides, documents, spreadsheets and LaTeX

Decks, documents, sheets, LaTeX papers and notebooks kept in a project, each edited as in the programs people know, and changed by agents on request.

![The slides editor: the slides down the left, the slide in the middle with a title picked, and its Format panel on the right](guide/images/library-slides.webp)

- **Slides**: decks kept in a project's files, made by an agent (save_slides, from layouts or parts placed by position) or from eight ready-made looks
  - Slides are edited as in PowerPoint, Google Slides or Keynote:
    - Menus (Edit, View, Insert, Format, Arrange, Slide, Tools) with Search the menus, slides to reorder, copy and skip, 15 layouts, text boxes with rich text, bullets and numbering, 20 shapes.
    - Pictures (cropped, with brightness, contrast, saturation, blur, black and white and see-through), lines and arrows, tables (merged cells, cell fills) and charts (column, bar, line, area, pie, doughnut).
    - About 1,900 icons and emoji, equations in LaTeX (drawn without the internet wherever the deck shows), YouTube and Vimeo videos with their stills and videos from this device (up to 200 MB).
    - Connectors that stay joined to shapes as they move (straight or elbowed), comments on a slide or a part of it with replies that agents answer and resolve.
  - Groups (a part in one placed where it is on the slide), find and replace across slides, speaker notes, charts and equations, zoom, the format painter, a grid, rulers and guides, smart guides as in PowerPoint and Keynote:
    - Lines between the parts that line up, distances to the parts beside and the slide's edges, equal gaps, equal sizes, the place, size or angle by the pointer, every resize snapping.
    - A turned part by the box it shows, Alt to move freely, Ctrl to drag a copy, View → Snap to parts and guides.
  - Alignment (with each other or the slide), stacking, lock, undo, copy and paste through the system clipboard (words, pictures), right-click menus on a part, the empty slide, a table's cell (rows and columns put in or taken out anywhere, merging, fills) and a slide in the list (several slides picked together).
  - Parts drawn on the slide at the size you drag (text boxes, shapes, lines), several parts sized and turned together.
  - Animations in order (on a click, with or after the one before, a paragraph at a time) and transitions, Morph among them (what two slides share glides into place); slide numbers and a footer; themes of colours and fonts.
  - Speaker notes; a slideshow (keys, swipes, black and white screens, every slide at once, a laser pointer, a pen and live captions) and a presenter's view with notes, the next slide, a timer and an audience window that follows it.
- **Exporting slides.**
  - They export as PowerPoint:
    - Every part still editable, native charts, groups, icons, equations, notes, transitions with Morph, animations, connectors still joined, videos that play and comments.
    - Looking in PowerPoint as here: the deck's fonts inside the file, compressed as PowerPoint keeps its own, words that wrap and fit the same, each layout one of PowerPoint's for New Slide and Reset Slide, the footer in its Header & Footer boxes, charts with their data for Edit Data.
  - PDF, pictures of the slides (PNG) or a web page that presents itself, and open as a slideshow at their own address or a published link.
- **Opening PowerPoint files.** PowerPoint files (.pptx) open as decks to edit, their layouts, text, pictures, tables, charts, groups, connectors, videos, notes and comments brought in.
- **Web format and PowerPoint compatible.** Decks are made for the web unless made PowerPoint compatible (Theme → Made for, or Tools → PowerPoint compatible, which first lists what changes, slide by slide; a deck opened from a .pptx starts so).
  - The web format adds interactive parts:
    - Insert → Interactive: custom code, a small web page of HTML, CSS and JavaScript in a sandboxed frame, from four starters or written by an agent, a web page or a site's embed code.
    - Quizzes and polls with what is said for each choice, and a quiz score, 3D shapes, words or your own .glb or .gltf models, with materials, lighting, turning and viewers turning them.
    - Code is shown coloured, in both formats.
  - Seventeen more effects (Typewriter, Count up, Draw the lines, Confetti burst…), started by a click on a part, word by word or letter by letter, kept going, with springs and bounces.
  - Cube, flip, dissolve, circle, blinds and glitch transitions; moving backgrounds and a video behind a slide; text effects, frosted glass and effects when the pointer is on a part; and a progress bar.
  - Live parts run in the slideshow, the presenter's and audience's windows and the deck's own page, and show their picture in the editor until Run.
  - The deck's web page is one small file with its fonts, pictures, 3D models and videos inside.
  - Its PowerPoint file has live parts as pictures of them running (a quiz as text boxes, its answer in the notes) and effects as PowerPoint's nearest, with a note of what changed.
- **Pictures, photos and more.** Pictures go in shapes (fourteen) or device frames (an instant photo, a phone, a laptop, a browser window).
  - Free photos come from Openverse (Wikimedia Commons when it cannot answer), their credits in the notes and a caption where the licence asks; QR codes; slides from another deck (their look kept or this deck's).
  - Charts from a kept spreadsheet that update from it; My themes (colours, fonts and a logo on every slide, also in New → Slides); a video's end as well as its start; and an eyedropper in the colour pickers.
- **Design ideas and other help.** Design ideas lay the slide out anew from its own words, pictures and numbers (thirteen designs, by the helper model).
  - Rewrite makes picked words shorter, longer, simpler, more formal, friendlier, correct or in another language; Animate every slide is Subtle, Lively or Striking.
  - Check accessibility lists missing titles, reading order, pictures without a description (written with AI on request), low contrast, small words, videos with sound that start by themselves and tables without a header row, fixing what it can.
  - Translate the slides asks the agent.
- **Narration, rehearsing and presenting.** Each slide may have a narration, recorded from its notes or made with AI (priced first), played by a narrated show that goes on by itself and kept in the PowerPoint file.
  - Rehearse with coach times each slide, hears the pace, filler words (in six languages) and slides read out, and can give each slide its rehearsed time.
  - Record a video records the slideshow with your voice and a camera bubble (Keep or Download); the camera bubble (V) shows in the slideshow, the presenter's view and the audience's window.
  - A phone opened from a QR code is the remote (next, back, any slide, a black screen, notes, a timer and the next slide).

![A document in the editor: the outline on the left, the page in the middle and the toolbar over it](guide/images/library-doc.webp)

- **Documents, spreadsheets and LaTeX**:
  - Kept in a project's files beside slides, each with versions, a picture in the list, its own address.
  - Menus with Search the menus, find and replace, a list of its keyboard shortcuts, and an agent that changes it on request.
  - Whose work you watch as it writes (slides too: the agent's caret where its words arrive, the page read-only meanwhile, your unsaved changes never overwritten), in steps (a section, some slides, some cells) as well as whole, its saves in one turn kept as one version.
- **Documents** are made with save_doc, written in Markdown, or opened from a Word, PDF (its title, headings, paragraphs and lists, two columns read in order, page numbers and running headers left out), Markdown, text or HTML file.
  - They are edited as in Word or Google Docs on real pages of their paper (what does not fit goes on to the next page, a long table's header row again, each page with its own header, footer and number):
    - Paragraph styles, fonts, sizes, colours and highlights, links, alignment, line and paragraph spacing, bullets, numbers and checklists, callouts, tables (column widths dragged, merged and coloured cells), pictures with captions, equations in LaTeX, a table of contents that keeps up.
    - Headers and footers with page numbers, lines and page breaks, a "/" menu and Markdown shortcuts as you type.
    - Blocks dragged by their handles (a click on the handle: turn into, duplicate, delete, move, comment, copy a link to a heading), a right-click menu for what is under the pointer (words, links, table cells with the rows and columns picked counted, pictures, comments, suggestions, footnotes and equations).
    - Words tidied as you type as in Google Docs (web addresses become links, curly quotes, dashes, signs, arrows, fractions; Undo takes back just that change; Tools turns them off).
    - Words dragged to move or copy them, the format painter and Ctrl+Alt+C / Ctrl+Alt+V for the look of words, size and indent keys, numbered lists in five formats (1. a. i. A. I.) that restart.
    - Continue or start at a number, paper in A4, Letter, Legal, A3 or A5 with a margin for each side (pages, print, PDF, Word and OpenDocument files, both ways with Word), the document's language (spell check, Word).
    - Special characters and emoji, comments with replies that agents read, answer and resolve (a Word file's keep their authors).
    - Suggesting as Word's track changes and Google Docs' suggestions (accepted or rejected one by one or all at once, kept as Word's tracked changes both ways, and made by agents too), a comparison with any earlier version.
    - Paste from Word and Google Docs cleaned, an outline, zoom, a word count and printing, pictures, drawings and plots made with AI (Insert, "/", and a table's Make a plot of this table).
    - Free photos with their credit as the caption, a picked picture changed with AI (in words, its background taken out, part of it erased) or edited in the picture editor, Rewrite of the words picked, and a Section made with AI (an executive summary, a table of risks…).
  - AI that writes with you, by the helper model: Write with AI at the caret (Ctrl+J, or Space on an empty line: a paragraph about…, continue writing, a summary of what is above, a conclusion, a list or a table of…; for words picked, explained, summed up or made a table), kept, tried again or discarded, a suggestion while suggesting.
  - Proofread, a new tone or a translation of the whole document as suggestions by AI (a translation as a copy too); suggestions as you type (Tab takes them).
  - A panel answers questions from the document with links to the passages they rest on.
  - Footnotes at the foot of their page, citations found by DOI, arXiv id or title in APA, MLA, Chicago or IEEE with a bibliography that keeps up, numbered captions of pictures, tables and equations with cross-references that keep up.
  - Bookmarks and links to headings and bookmarks, page setup (landscape, one to three columns, a page colour, a watermark of words or a picture), paragraph styles of the document's own (Update to match, Reset).
  - Voice typing with the app's dictation and reading aloud with the sentence marked.
  - All of them kept in the PDF and the Word file as Word's own (footnotes, citations with their sources and the bibliography, captions, cross-references and bookmarks, sections, the page's colour, a watermark, styles) and read back from Word files, and done by agents too (save_doc, page_action).
  - A picture, table or line put in from a table's cell goes after the table.
- **Exporting a document.** They export as Word (styles, lists, tables, pictures, comments, tracked changes, equations, the table of contents and headers and footers as Word's own; laid out so Word's pages break where the editor's do, the document's fonts inside the file)
  - OpenDocument for LibreOffice (its page, styles, lists, tables, pictures, footnotes and table of contents as LibreOffice's own), PDF on their paper, Markdown, EPUB (a chapter at each Heading 1, its footnotes, pictures and maths inside), plain text or a web page.

![A spreadsheet with a budget, its totals worked out by formulas and a chart of the months beside it](guide/images/library-sheet.webp)

- **Spreadsheets** (save_sheet, with formulas, or opened from an Excel, ODS, CSV or TSV file) work as in Excel, Google Sheets or Airtable:
  - A grid that stays quick with thousands of rows, frozen (up to any row: Freeze up to here) and hidden rows and columns.
  - Sizes to drag or typed exactly, a right-click menu on letters and numbers (resize, fit, freeze, group, move).
  - Nearly three hundred (290) of Excel's functions worked out as you type:
    - Lookups, criteria, SUBTOTAL, dates, text, loans and depreciation, the normal distribution, number systems, FILTER, SORT, UNIQUE and SEQUENCE that spill, and the newer ones: LET and LAMBDA with MAP, REDUCE, SCAN, BYROW and MAKEARRAY.
    - VSTACK, HSTACK, TAKE, DROP, CHOOSECOLS, TOCOL and WRAPROWS, TEXTSPLIT, TEXTBEFORE and TEXTAFTER, regular expressions, TREND, LINEST, FORECAST and the statistics, Google Sheets' SPLIT, JOIN and ARRAYFORMULA, HYPERLINK, IMAGE and SPARKLINE drawn in the cell.
  - With each function's arguments shown.
  - Named ranges (and named LAMBDAs) in formulas and the name box, references that move as cells are copied, filled, inserted and deleted, the fill handle with its series.
  - Number formats with Excel's own codes (and Excel's quick keys: Ctrl+Shift+1 to 6, $ and % buttons).
  - AutoSum (Alt+= and a Σ button: sum, average, count, max, min), a format painter (a double click keeps it on), borders, merged cells, filters, sorting by several columns, conditional formatting (rules, colour scales, data bars).
  - Dropdowns with coloured chips, checkboxes, star ratings and a calendar for dates, links on cells, protected ranges and sheets that warn or refuse changes, groups of rows and columns folded with + and −.
  - Gridlines on or off, notes and comment threads that agents answer.
  - Charts (eleven kinds, combo, histogram, bubble and radar among them, with 100% stacking, trendlines, data labels, a second axis and the axis's limits) that sit on their cells and move with them, of one range or of several (Ctrl+click), Paste special, removing duplicates, splitting text into columns.
  - Summaries and a pivot table editor (rows, columns, values, filters) of formulas that keep up, Goal seek.
  - Trace precedents and dependents, a row opened as a card, a Kanban board kept with its sheet (what it groups by, its cards' fields, its lanes' order).
  - Several sheets (tabs with colours, hidden sheets and drag to reorder, kept in Excel files).
  - Copy and paste with Excel, Google Sheets and web tables (their bold, italic, underline, colours, alignment and number formats come along; cells cut move for real: the formulas, names, charts and rules that used them follow), cells.
  - Rows and columns moved by dragging (Ctrl to copy; references follow), and the sum, average and count of what is picked.
- **Comparing versions of a spreadsheet.** Compare with the version before (or any version, or See what changed under the agent's turn that changed it):
  - The sheet with what changed marked in place:
    - Cells whose value or formula changed, number formats and looks alone, formulas whose results changed with them, rows and columns added and the ones removed where they were, tabs added, removed or renamed.
  - The changes listed with what each was and is and a click to its cell, counts on top, rows lined up by a key column or by what they hold so a row put in marks only itself, Put back the version (a new version: nothing is lost) and Put this back on one cell, row, column or tab (a change to undo or save).
  - Agents get the same list in words (page_action compare). Find and replace with regular expressions, within the cells picked or across sheets; a list of every function with its help (Insert → Function → All functions…); Ctrl+wheel to zoom.
  - Ctrl+P for the print setup; an Excel, ODS, CSV or TSV file dropped on the editor adds its sheets.
- **AI in spreadsheets.** AI in them uses the helper model, saying what it costs:
  - The AI function:
    - =AI(prompt, cells…), as Google Sheets has it: each answer worked out once and kept with the sheet, cells asked together, asked again only when they change or with Refresh.
    - Never just by opening the sheet.
  - Write a formula from words, Explain this formula, Fill with AI (Ctrl+E: a pattern found in a few examples, for nothing, else the helper model), Analyze the data (questions answered, charts and pivot tables put in with a click).
  - Clean up the data (spaces, numbers and dates kept as words, different spellings, duplicate and empty rows, each fixed with a click, for nothing) and a table made with AI.
- **Printing and exporting a spreadsheet.** They print and export as PDF with their own setup (orientation, fitting, a print area, header rows repeated on each page, gridlines)
  - They also export as Excel (formulas, the newer functions as Excel writes them, formats, filters, conditional formatting, dropdowns and checkboxes, long lists of options among them, merged cells, groups, named ranges, links, a sheet's protection, notes, threaded comments, the print setup and charts on their cells kept, with the editor's column widths and row heights) or CSV.

![A LaTeX document: its source on the left, and the typeset page on the right](guide/images/library-tex.webp)

- **LaTeX documents** are made with save_latex, from nine templates (a conference paper as IEEE, ACM or Springer LNCS ask among them), or opened from a .tex file or a project's .zip.
  - They keep their source files and pictures, typeset on this computer (pdfLaTeX, XeLaTeX or LuaLaTeX, with BibTeX) as you type, beside the pages:
    - A Visual mode that shows the source as a document while you type, formulas drawn as you write them, completion of commands, environments, packages, citations, labels and pictures, a symbols panel, tables made in a grid, references found by DOI.
    - arXiv id or title, folding, spelling, the engine under Recompile's arrow (Typeset with) and Recompile beside the pages' zoom, giving way as that side narrows.
    - Quick checks before TeX runs, errors and warnings at their lines, the log, an outline, snippets, a word count.
    - Comments agents answer (on .tex files opened from Files too): select words in Preview and choose Add a PDF comment, or choose it in the preview toolbar and then click or tap a spot on the page.
  - On a desktop, the PDF right-click menu adds a comment at the pointer or on selected text; write it in Comments. Resolve with AI sends the page, position and quote, plus the source location when SyncTeX can map it.
  - Saving revised LaTeX recompiles the preview. If changed rendered text cannot be matched, the thread stays in Comments without a potentially wrong old pin.
  - Comments stay with the LaTeX project (local .tex files use existing comment storage), and pins do not affect exported PDFs.
  - Track changes as in Overleaf (an agent's edits too, each accepted or rejected), versions compared, dark pages, the pages presented full screen, and a jump between a place on a page and its line.
  - Find in the typeset pages (the matches marked, each taking the source to its line) and words picked on a page going to their place in the source; right-click menus in the source and on the pages.
  - Go to definition (Ctrl+click or F12 on a \ref, \cite, \input or \includegraphics name); citation and label completions that say who wrote it and what it is ("Knuth 1984 — The TeXbook", "Figure: The model").
  - Find and replace in every file of the document (regular expressions, one change); editor settings (text size, line wrap, line numbers); Vim and Emacs keys; Tidy the source (environments indented, table columns lined up at &).
  - Labels and citation keys that point nowhere marked as you type; Draft (pictures as boxes), Stop on the first error, Clear the cached files and the time each typesetting took.
  - Named versions ("Sent to ICML", kept past the newest 40); and Tidy the bibliography (sorted, duplicates merged, keys fixed, fields filled from DOIs, unused entries out).
- **AI for LaTeX.** With AI, outside any session: Rewrite the words picked (shorter, clearer, more academic, grammar, translated, as you say) with every command, formula, key and comment checked kept, as a change to accept (by AI while Track changes is on).
  - Write with AI at the cursor (Ctrl+K: an equation, a table, an algorithm, a TikZ figure, a paragraph, the packages it needs said first).
  - LaTeX from a pasted or dropped picture of an equation or a table (or the picture as a figure under figures/); Explain and Fix beside each error.
  - Find a citation for this (papers from OpenAlex and arXiv judged against their abstracts, Cite adding the BibTeX and the \cite); and Proofread, as a list or as tracked changes by AI.
  - Agents tidy a document's source and bibliography with page_action.
- **Missing TeX packages.** A compile that finds a missing TeX class or package tries to install it and retries in the same sandbox.
  - Debian and Ubuntu use known TeX bundles and the TeX file index when available. Fedora uses DNF. These system installs require existing noninteractive install permission. On macOS and Linux, native TeX Live including BasicTeX uses `tlmgr` in user mode.
  - MiKTeX uses its configured automatic installer. A missing project file or an install that cannot finish still gets a diagnostic.
  - TeX runs in a folder of its own, with no shell escape and, where bubblewrap is installed, in its sandbox.
- **Exporting a LaTeX document.** They export as the PDF, the main .tex file or the whole project as a .zip.

![A notebook with a text cell, a code cell with its output and a code cell not run yet](guide/images/library-notebook.webp)

- **Jupyter notebooks** (save_notebook, from an .ipynb an agent wrote and ran, or opened from one) show in the notebook page's own view, with their outputs:
  - Cells edited and run in a kernel of the Python environment picked, in a folder of their own in the app's data folder, Ask on the whole notebook or a cell, and versions with their outputs.
  - Right-click menus on cells (run it, the cells above or below it, copy, cut, paste, duplicate, split, merge, clear or fold an output), cells picked together, an outline of the Markdown headings, a shortcuts list, and a run asked while the kernel starts waiting for it.
  - They export as the .ipynb, a Python script with # %% cells, a PDF or a web page.

```mermaid
flowchart TD
  A[You comment on words, a cell or a part of a slide] --> B[Resolve with AI]
  B --> C[An agent gets the comment at once]
  C --> D{Can it do what the comment asks?}
  D -- yes --> E[It makes the change, replies and resolves the comment]
  D -- no, or it is a question --> F[It replies and the comment stays open]
```

- **Resolve comments with AI**:
  - Comment on words as you read (a part of a slide, a cell, a block), then Resolve with AI on one comment.
  - Resolve N comments with AI at the top of the comments for all the open ones (a LaTeX document's every file, a spreadsheet's sheet), or Ask AI (Ctrl+Shift+Enter) as a new one is written: an agent gets them at once, nothing to type.
  - Makes the change each asks for, and in the same save replies saying what it changed and resolves it (a question gets an answer and stays open, and so does one it cannot do, with why).
  - Meanwhile each says "AI is working on this" and the top counts them.
  - In documents, LaTeX documents (and .tex files opened from Files), slides, spreadsheets and pages, through the Ask panel (going on with its conversation, after its turn while the agent works), the conversation a page is beside, or Files' Ask panel.
  - A document being suggested gets the agent's changes as suggestions, a LaTeX document with Track changes on as tracked changes. The LaTeX source shows Comment over the words picked, as documents do.
- **Pictures, drawings, plots and videos in the editors**:
  - Slides, documents and pages make them where you put one in (Insert → Picture, "/", a page's picture and cover, a slide's background, a table's or a chart's Make a plot of this), each in a dialog that shows the price before anything is spent and the result before it is used, a sheet on a phone.
  - A picture: what it is for (a picture, photo, illustration, background, icon, diagram, texture or logo, each asked for in its own way), a look, a shape, Quick or Best (Auto picks by what is asked), how many, a see-through background, a deck's colours, a picked picture to follow.
  - A change: in words (everywhere, or only where you paint), the background taken out, or part of it erased with a brush, shown before and after, with Do it with AI instead under a result made on this computer.
  - A drawing (SVG): what it is, its shape and colours, Quick (written by Claude or the helper model, free) or Best (Recraft's vector model).
  - A plot: its data from the table or the chart it comes from, a file or pasted, its Python written by the same writer and run on this computer, changed in words or by editing its code (Run again), and in a web deck also a Plotly version that answers the pointer.
  - A video (slides): its length, shape, sound and a picture to start from, its price range first, made while you work on (a note with Insert when it is done).
  - Without an OpenRouter key the dialog asks for one in place, with Skip and a way that needs none (a drawing instead, or Quick).
  - Settings → Images, video and audio has the Best and Quick models and the picture tools on this computer (Set up, what they are doing, Remove).

### Picture, video and sound editors

Editors of their own for pictures, videos and sounds, in tabs inside the app, with the AI tools free on this computer where it can run them.

![The picture editor: menus and options on top, tools on the left, the picture in the middle, and adjustments and layers on the right](guide/images/library-image-editor.webp)

- **The picture and video editors**:
  - Pictures and videos open in editors of their own, in tabs inside the app (the page you came from first, a dot on a tab with changes not saved, Open editors on a phone), from a picture shown large (Edit), the picture and video pages.
  - Files (Edit, and Edit the picture or Edit the video in a file's menu), slides (Edit picture, Edit video), documents (Edit picture), pages (Edit picture on a picked picture's bar and in its Part tab, Edit video).
  - Designs (Edit picture, Edit video) and an agent's video.
  - The picture editor is laid out as Photoshop is (menus with their keys, the tool's options, a rail of tools in groups, dockable panels, a status bar; on a phone, tools along the bottom and panels in a sheet) and works in layers:
    - Pixel layers, words and shapes, and adjustment layers, each shown or hidden, locked, renamed, reordered by dragging, with sixteen blend modes and an opacity.
  - Duplicate, layer via copy or cut, merge down, merge visible, flatten, free transform (move, size, turn).
  - A layer snaps to the canvas's edges and middle, the guides and the other layers while it is moved (thin pink lines, gaps in small pills; Shift straight, Ctrl drags a copy, Alt no snap; View → Snap) and Align puts it at the canvas's left, centre, right, top, middle or bottom.
  - Right-click menus on the picture and on each layer (and a touch held still).
  - File → New (and a project's Files → New → Picture, which saves it in that project) makes a blank picture (Square post, Story, HD, A4 at 300 dpi or any size; white, see-through or a colour).
- **Selections**: rectangle, ellipse, lasso, polygon lasso, magic wand, the subject found by AI, all, invert, feather, grow, shrink.
  - Marching ants; dragged to move, Transform selection to size and turn. They keep painting, fills, adjustments and the AI tools inside them, and cut, copy and paste to new layers.
- **Painting and retouching**: brush, eraser, clone stamp, spot healing brush, gradient, paint bucket, dodge and burn, eyedropper, foreground and background colours.
  - Brushes draw a straight line with Shift+click, take a colour with Alt+click, change hardness with { and }, opacity with the number keys, and size and flow with a pen's pressure.
  - The zoom in the status bar opens a list (fit, 25 to 400%) and takes a size typed in.
- **Adjustments on layers**: light and colour, curves, levels, hue, saturation and lightness by colour range, colour balance, clarity, dehaze, sharpness, noise reduction, blur, vignette, grain, invert, posterize, threshold, thirteen looks and Auto enhance, with a live histogram.
  - Crop (eight shapes, straighten, turns, mirror), crop to the selection, image size and canvas size, rulers, guides and a grid, history with every step by name, Photoshop's keys (a list in Edit → Keyboard shortcuts).
  - Words in seventy fonts (the app's, Google's and the computer's own where the browser allows) with bold, italic, alignment, line height, an outline and a shadow, the same when an agent edits a picture.
  - Pictures added as layers (a file, your kept pictures, the clipboard, dropped).
- **AI and saving in the picture editor.** Its AI: remove the background, erase, change with AI (a new layer, inside the selection), expand, make it 2× or 4× larger and select the subject, free on this computer where the picture tools can do it.
  - It saves at a size and as PNG, JPEG or WebP, over the original (the old file to the Trash) or as a copy, and exports to this device.

![The video editor: the media on the left, the player in the middle, the inspector on the right and the timeline with its tracks below](guide/images/library-video-editor.webp)

- **The video editor** is laid out as a professional one (a menu bar with shortcuts, the workspaces Edit, Colour, Audio and Export, panels sized and remembered):
  - A media panel (videos, pictures and sounds from this device, your kept things or Files, a voice-over recorded), a WebGL viewer (timecode, In and Out, safe areas and a grid, J/K/L), an inspector, and a multi-track timeline:
    - T1 words, V3 and V2 overlays, V1 clips with transitions, A1 their sound with its shape, A2 music, A3 voice, show, mute, solo, lock.
    - Select, Blade, Trim and Hand tools, snapping by a part's start or end, markers with a menu, right-click menus built from the menu bar's own lists, several things picked at once with a box or Shift/Ctrl-click and moved.
    - Cut and deleted together, cut, copy, paste, duplicate and paste attributes, trim to the playhead and jump between cuts, files dropped from the desktop onto the panel or a track, a list of keyboard shortcuts.
    - The viewer's pink guides while words or an overlay are moved or sized, Shift/Alt/Ctrl while dragging, locked tracks left alone by every command.
- **Clips and sound in the video editor.** Clips have their own part
  - Speed (pitch kept or not), backwards, steadied, held frames, crop and turn, fitted or filling the output's shape (16:9, 9:16, 1:1, 4:5), a picture's slow zoom and pan, their own sound or another in its place, unlinked (J and L cuts) and linked again.
  - Every sound (clips' own, music, voice-over) with its shape, trimmed, cut, silenced in parts, faded by handles (crossfades where two overlap), a volume line to click and drag, its channels (left or right only, one side on both, mono, swapped: a lapel microphone) and its own clean-up, evening out and normalizing, the sound editor for the rest.
  - Sequences of cuts and transitions preserve the export frame rate at every transition.
  - Fourteen transitions; overlays placed, sized, see-through, keyed (green screen) and faded; words and captions made from what is said (whisper.cpp here) or imported from .srt and .vtt files, in five styles, saved as .srt or .vtt.
- **Colour** as Resolve's Color page: wheels (lift, gamma, gain, offset), primaries, curves, twelve looks, vignette, sharpen, denoise, grain, before and after, and scopes (waveform, vectorscope, histogram), the preview exactly as made (one 3D table for the browser and ffmpeg).
- **Audio**: a mixer (levels, meters, pan, mute, solo) and quick fixes (clean up voices, even out the loudness, lower the music under speech, fade the music).
- **Export**: ready-made settings (YouTube, Reels and TikTok, square and portrait posts), MP4, MOV, WebM or GIF, H.264, H.265 or AV1, size, frames a second, quality, In to Out, with progress and time left.
  - Made with ffmpeg here (the picture tools bring one), on the graphics card when there is one that works (NVENC, VA-API, Quick Sync, VideoToolbox, AMF, Media Foundation; Settings → Images, video and audio), the processor taking over at once if it fails.
  - Agents have edit_image and edit_video.
- **The sound editor**:
  - Sounds open in an editor of their own, in a tab like the others ("Sound · its name"), laid out as Audition or Audacity lay theirs:
    - Menus (File, Edit, Effects, Generate, View, Help, with their shortcuts, and a list of every key in Help), a transport (play, stop, record, loop, the time, the part picked to type or drag, snapping, zoom, a meter of peaks and loudness), the tracks as lanes:
      - A header each with mute, solo, record, volume and pan, stereo waveforms or a spectrogram, clips to move, trim, fade by their handles and drag a copy of.
      - A volume line on a clip with points to add, drag and remove, heard as it is saved, straight or smooth fades, a ruler with markers, zoom along and up.
      - Right-click menus, a long press on a phone, on a clip, the part picked, a lane, the ruler and a marker, sounds and videos dropped on a track or a new one.
    - A dock of panels that fold and size (Effects, Properties, History, AI) and a status line.
- **Snapping and shuttling.** Edges snap to clips, markers, the playhead and a time grid (seconds, or beats at a tempo), and a part's edges and splits to the nearest zero crossing.
  - J, K and L shuttle backwards and forwards at up to four times; a deletion or paste on some tracks keeps every track and the markers in step (as Audacity's sync-lock), or ripples all with Ripple delete.
  - Moving an effect's slider while playing changes the running sound without a break.
- **Opening sounds and editing.** It opens MP3, WAV
  - M4A, AAC, OGG, Opus, FLAC and WebM sounds, and the sound of a video, from your kept sounds (Edit; a video's Edit its sound), Files (Edit, Edit the sound or Edit its sound in a file's menu) and a sound an agent made (Edit).
  - Edits: cut, copy, paste (between sound editors too), delete (closing the gap) or silence, duplicate, split, trim to the part picked, insert silence, change speed with the pitch kept, shorten long pauses.
  - Tracks to mix in a kept sound, one from the device, a recording (record at the playhead, on an armed track or a new one) or music, a voice or a sound effect made with AI (its price first, the OpenRouter key asked for in place).
- **Effects, speech recognition and saving.** Effects in a rack, each a card with its settings and presets, on and off, in order, on a track or the whole sound, on all of it or a part:
  - Volume, fades, normalize, loudness (podcast −16 LUFS, streaming −14, broadcast −23), noise reduction, equalizer (Clearer voice, Telephone, Radio and more), high- and low-pass, compressor, limiter, pitch, reverse, echo, reverb (four rooms, the same in the browser and in the file) and mono, heard as you edit.
  - Speech recognition on this computer shows the words under the waveform, to cut by the word and to take out filler words. Undo and History go back any step.
  - Saved with ffmpeg as MP3, M4A, Ogg Opus, WAV or FLAC (quality, bits, mono or stereo, sample rate), over the original (the old file to the Trash), kept in its place, or as a copy.
  - A video's sound keeps the video's length (a deletion leaves silence) and goes back to the video. Agents have edit_audio.

### Designs, diagrams and boards

Posters and social posts, draw.io-style diagrams and boards of answer cards, each kept as a page, and the gallery of kinds an agent knows how to make well.

![A design open in Edit: the Add panel on the left, the artboard in the middle, and its colours and fonts on the right](guide/images/library-design.webp)

- **Designs, as in Canva or Adobe Express**:
  - New → Design makes a poster (A4, A3, US Letter, 18 × 24 in), a flyer, an Instagram post (square or portrait), a story, reel or TikTok, a Facebook post or cover, an X post, a LinkedIn banner, a YouTube thumbnail or banner, an invitation, a business card, a certificate, a menu, a postcard, a logo or any size in pixels, millimetres or inches.
  - It starts from 22 ready-made designs drawn for its size (with words and picture places to replace, in their own colours, your theme's, your brand's or a palette's), blank, or described for an agent (19 design kinds).
  - Still a kept page (versions, its own address fitted to the screen, publishing), of one or several fixed-size artboards.
- **The design editor.** Its editor places anything anywhere:
  - Drag with smart guides that snap to the page's edges and middle and to every other part (those inside groups too; equal gaps and the distance to the nearest part on each side shown in small pink pills).
  - Resize by handles that snap to the other parts' edges and middles or to their width and height (an "=" shows, and a size pill; Shift keeps proportions), Ctrl-drag a copy.
  - Alt-drag without snapping (⌥ and ⌘ on a Mac), turn, nudge with the arrows, pick several (Shift+click, a box; a pick with locked parts moves the rest), group and ungroup.
  - Line up (with each other or with the page) and spread out, bring forward and send back, lock, duplicate, copy and paste the look, flip, see-through, zoom from 25% to 400% or to what is picked (Shift+2).
  - Pan with Space and a drag, words pasted from elsewhere become a text box, a right-click menu with every action, a list of every key (Ctrl+/).
  - Layers (the page's parts front to back, groups with what they hold: click to pick, drag to reorder, hide, lock, rename; Ctrl+Shift+H hides), pages to add, move and duplicate, undo of every step.
- **What a design can hold.** It adds words (heading, subheading, body, twelve font pairings, 54 Google fonts)
  - Shapes (27 and boxes), lines and arrows, frames for pictures (14 shapes), stickers, icons and emoji, QR codes, collages, pictures from this device, your kept pictures, free photos or made with AI, drawings, videos (from this device, your kept videos or made with AI, moving and silent or with controls) and backgrounds (colours, gradients, patterns, a picture, one made with AI).
  - Words get effects (shadow, lift, hollow, outline, glow, neon, echo, splice, gradient), a highlight, a curve, spacing and capitals, and new words written by the helper model.
  - Pictures get frames, crop inside their frame, ten looks, brightness, contrast, saturation and blur, corners, borders and shadows, Edit picture, and changes with AI.
- **Brand kit, resizing and download.** A brand kit (colours, chosen or read from a picture or suggested from a mood, a heading and a body font, logos) is offered first and put on a whole design in a click.
  - Resize makes a copy at another size, its parts placed to fit (Magic resize); Download makes a PNG (see-through if you like), a JPG at 1×, 2× or 3×, or a PDF to print at its own size.
  - Agents make designs with save_page (how_to_make "design" says how, with the brand kit) and export them with export_page.

![A diagram open in its editor: the shapes to pick from on the left, the flowchart in the middle and its look and layout on the right](guide/images/library-diagram.webp)

- **Diagrams, as in draw.io, Lucidchart or Visio**:
  - New → Diagram (or save_diagram) makes a flowchart, an org chart, a mind map, a swimlane process, an architecture or network diagram, UML classes, an ER diagram, a sequence diagram, a timeline, a kanban board or a brainstorm:
    - Drawn on a blank page, opened from a draw.io file (.drawio, a draw.io SVG or PNG, compressed pages too) or Mermaid, or described for an agent (19 diagram kinds).
  - A model of pages of shapes and connectors, drawn by one renderer for the editor, the viewer, the kept picture and every file.
  - 75 kinds of shape (general, flowchart, containers, UML, ER, BPMN, block arrows, sticky notes, pictures, and icons from Lucide's library for network and cloud), connectors at right angles that keep clear of the shapes they join and of shapes in the way.
  - Straight or curved, fixed to a point of a shape or to the side that faces the other, with seventeen ends (crow's feet too), words in the middle and near each end, rounded bends and flowing dashes.
- **The editor**: a searchable shapes panel (click, or drag onto the page or into a container)
  - draw.io's blue arrows (a shape like it, joined, in a click; a connector to another shape in a drag; Tab adds a connected shape to the right, Shift+Tab below).
  - Handles to size and turn (one shape, or several together by the frame round them).
  - Smart guides (thin pink lines, equal gaps, the distance to the nearest shape, "=" for the same width or height, a size pill; the same while sizing) and a grid to snap to, Ctrl-drag a copy, Alt-drag without snapping, a connector's ends, runs.
  - Points and words dragged, words typed in place (or over a picked shape).
  - Rows of classes and tables, a format panel (sixteen ready-made looks, fill, gradient, line, dashes, corners, opacity, shadow, drawn by hand, fonts, alignment, where words go, kind of shape, links and notes, position, turn, flip, order, align, space out, same size, group, lock, copy and paste a style).
  - Picture files dropped from the desktop, automatic layouts (layers down or across with few crossings and long edges between, trees, mind maps, rings, circles, grids; swimlanes stay lanes; containers grow round what they hold), pages as tabs.
  - Menus with their keys, a right-click menu with the same actions (order, align, lock, a connector's course, swap the ends, copy and paste a style), a double-click to add a shape, find and replace.
  - Copy and paste between diagrams and windows (draw.io's shapes, Mermaid, pictures and words pasted become what they are), undo, light and dark themes, and, while an agent writes one, the diagram growing on the page.
- **Exporting a diagram, and agents.** It exports as PNG, SVG, PDF (each page its own size), a draw.io file and a web page to pan and zoom.
  - Download as a picture saves a page or what is picked at 1× to 4×, see-through or dark, and Copy as a picture.
  - Agents draw with save_diagram (nodes and edges laid out by the app, Mermaid, the model itself, or changes by id: change, add, remove, layout), read one with get_page, lay it out again or restyle it with page_action, and export it with export_page.

![A board of pinned cards: key figures, a sales chart and a weather forecast](guide/images/library-board.webp)

- **Boards of answer cards**:
  - New → Board (or a card's … → Pin to a board → New board…, or save_board) keeps answer cards together in a grid, each drawn by the same view as in a reply (light and dark, phone and computer): twelve columns on a computer where S, M, L and Wide span 3, 4, 6 and 12, six on a narrower window, one on a phone.
  - Each card keeps its UI's name and its data as the ```ui block held it (inline, or a reference it reads from), a title (its own, or changed), a size, its place, when it was pinned and where from (a conversation's reply, opened there; an app run; a scheduled task), and how it refreshes.
  - A title the card draws as its own heading shows once.
  - On hover (a tap on a phone): Size, Full screen and … (Refresh now, Keep it up to date…, Rename, Move up and down, Save as picture, Open the conversation, Remove with Undo).
  - A drag by its handle moves it on a computer.
- **Versions, export and sharing.** Each change is a version (a change made over a newer one, an agent's, is made again on it).
  - The whole board saves as a PNG as it shows; Export gives its cards' titles and data as a PDF, Markdown or a web page, and its picture when kept is a drawing of its tiles.
  - Shared, a board is read only, its cards drawn in the person's browser (their web pictures through the app, only those the board holds; cards that read a spreadsheet or a data file through the link's own route, the owner's source read for them, only those its cards name; refreshed cards with their latest data, which guests cannot refresh).
- **Agents and boards.**
  - Agents make and change boards with save_board:
    - Cards checked against their UI's type as find_ui gives it, refused with a plain reason, add by id or by name, a new one for a name there is not, change, remove, order.
    - Set or stop a card's refresh.
  - Read them with get_page (with what refreshes when, what it costs and how the last went) and export them with export_page.
  - `hydor files show` lists a board's cards, `hydor files export` makes its files, `hydor files refreshes` lists what refreshes on every board and `hydor files refresh` refreshes a card or a whole board now.

```mermaid
flowchart TD
  A[The time comes, or you press Refresh now] --> B[An agent session answers the card's question]
  B --> C{Is the answer a card of the same kind with data that fits?}
  C -- yes --> D[A new version of the board holds the new data]
  C -- no --> E[The last good data stays and the card says why]
  E --> F{Three failures in a row?}
  F -- yes --> G[The card's schedule pauses with one notice]
  F -- no --> A
```

- **Board cards that keep themselves up to date**:
  - A card's … → Keep it up to date… asks an agent its question again (the request it was pinned from, editable, or one you write) when you ask, every hour, every day.
  - On weekdays or every week at a time in your time zone (the scheduler's own schedules), on a tier (Quick unless picked), saying first about what a refresh and a month cost (from the card's own refreshes, else refreshes on that tier, else the tier's model's price).
- **What a refresh is.** Each refresh is a session of its own, clearly a board refresh, archived, sending nothing (calls that act outside are held as "would have sent", as in a test that sends nothing), quiet.
  - Its answer must be a ```ui block of the same UI whose data fits its type, which replaces the card's data in a new version of the board (nothing else changes; several close together are one version), with when and what it cost.
  - A card's line says "Updated 07:00 · ≈$0.04 · every day at 07:00", Updating… while one runs; Refresh now, Try again, Stop refreshing, and Refresh all for the board.
- **When a refresh fails.** A refresh that fails keeps the last good data and says "Could not update:" and why.
  - Three in a row pause the card's schedule, with one notice, and one that works turns it on again.
- **The board's monthly cap.** Each board has a monthly cap for its refreshes ($5 unless changed, or off), counted from its refresh sessions' spending as agents' monthly budgets are, each refresh capped at what is left.
  - Once reached, refreshes wait for the next month, the board says so at the top and you get one notice.
  - Refreshes show in Schedules as the board's, with their runs, costs and a pause switch, and in Settings → Scheduled tasks and `hydor tasks` as "Shop · Sales by day: refresh", changed on the board (Open the board), never through the task form.
  - A card taken off, a refresh stopped or a board deleted takes its schedule away.
- **Copies.** A copy never starts spending by itself:
  - A board made from cards that refresh (Duplicate, page_action's duplicate, one made through the API, an agent's board made from another's cards) keeps their settings paused, says so at the top, and Turn all on (which shows what they come to a month first) or a card's own settings turn them on.
- **Made with AI from a kind**:
  - 254 kinds the app knows how to make well (56 slides, 29 decks, 43 documents, 19 sections, 39 pages, 17 blocks of a page, 13 spreadsheets, 19 designs, 19 diagrams), in a gallery with a find box and chips by group:
    - Insert → Slide made with AI (and a slide's own menu, A slide made with AI after it), Insert → Section made with AI, Add a block made with AI.
    - The kinds under New's box and More kinds (then Make it with AI, or Make it yourself), and Turn it into in a kept thing's menu (slides, a document, a page or a diagram from what you have).
  - Say what it is about, and an agent makes it from what is there, as you watch; web-only slides are marked Web format in a deck made for PowerPoint.
  - Agents read the same instructions with how_to_make (free) before they make a known kind of thing by name.

### Skills and plugins

The know-how and tools every agent can use: skills on one page, and plugins that bring skills, tool servers and more.

![Settings → Skills: every skill agents can use, grouped by what it is for](guide/images/skills.webp)

- **Skills**: every skill agents can use on one page (Settings → Skills)
  - Grouped by what it is for: more than sixty that come with the app for every agent (ways of working, writing, documents, research and the web, planning, data, design and pictures, coding, AI models, this app), yours, those your plugins bring, Claude Code's and Codex's own (Custom, which reads both, follows their switches too), and each project's own.
  - A search, a row of filters and a switch on every skill, for every session (a project can switch any skill the other way for its own sessions, and the row says so: "Off in Thesis").
  - Write your own for every agent or for one, copy the ones you made in other agents (Memory → Bring in…), change a built-in one (your version takes its place), remove and bring back.
  - Agents propose new skills or fixes to them, saved only when you approve, in the library or, in a project, for the project alone. Other ACP agents get the list of skills to read when one fits.
  - Custom's instructions name them by group, and it can find one by what the work is. A new session's agent hears which skills fit its first message, found by words and by meaning, when any clearly do.

![Settings → Plugins: your plugins, and those that come with the app](guide/images/plugins.webp)

- **Plugins** for every agent (Settings → Plugins):
  - Skills, tool servers (MCP), instructions, files of their own and what they need (other plugins, Python and Node packages in an environment of their own, programs, files to download, keys from the vault), in the open Agent Plugins 1.0 format (Claude Code's layout read too).
  - Eight come with the app (Audio and video, Ebooks, Library docs, Meeting recordings, Python for data, Speech to text, SQLite databases, Text from pictures).
  - Add others from a Git link, a .zip or a folder, after a look at what each gives and needs, with the plugins it needs added first and turned on and off together.
  - Make your own in an editor (skills, tools, needs, files, instructions), or have an agent make one, and pack it into a .zip to share. Claude Code's and Codex's own plugins and marketplaces have a tab each.

### Voice, word suggestions and language

Talking to the app, suggestions for the next word as you type (all on this computer), and the app in eight languages.

![The dictation panel above the message box: the time, the words heard so far, the language chip and Done](guide/images/documents-voice-dictate.webp)

- **Voice**: dictate into the message box, with the browser's own recognition or
  - When you turn it on, a model on this machine (whisper.cpp, on its GPU when it has one: Metal on a Mac, CUDA on an NVIDIA GPU, built for it in the background; else, or when the GPU fails, on the processor).
  - Replies can be read aloud. Hands-free mode (the headphones by the message box) is for walking: say what you want, and it starts, steers and checks sessions, answers approvals and reads you the results, telling you when the session it follows finishes or needs you.

![The message box with a word half typed, the rest of the word in grey after the cursor and the next word dimmer](guide/images/documents-voice-suggest.webp)

- **Word suggestions**: while you type, the rest of the word shows in grey after the caret and the next word dimmer.
  - Tab takes the word and puts a space after it, which punctuation typed next takes back (again, the next one), → at the end of the text takes both, Esc hides them until the next word.
  - Inside a text (more of it after the caret on its line, once you type there) the word shows on a small label over the caret, chosen to fit what follows, and the text does not move.
- **Typos.** A word typed wrong is marked, with the right word on a label over it, in any language and with no dictionary:
  - Tab or a tap puts it in, Esc or × keeps the word as typed for good (Forget the words I kept starts over), a mark stays until it is fixed and shows its label again when the caret is in it, and a word is checked when you click into it too.
  - Code, paths, capitals and words of the conversation are left alone.
- **Whole sentences (a preview, off until you turn it on).** With Fix whole sentences (preview) on, a sentence you finish (a full stop, question or exclamation mark and a space, then a pause) is corrected by Grayling's sentence-correction model, on this computer, in fifteen languages:
  - Each word it would change gets the typo's dotted line, and a label shows the corrected sentence with what changes in bold; Tab (or a tap) puts every change in at once, as one change Undo takes back, Esc or × leaves the sentence as typed and it is not offered again, and typing on hides it.
  - The words typed wrong in the sentence join the label, so one Tab or one Esc covers them all; with the switch off too, a sentence finished with two or more words typed wrong shows them on one label.
  - Only changes the model is sure of show; it needs the language model running, never makes the next word's suggestion wait, and stays out of input methods while they compose and of password boxes. In message boxes, notes, other boxes and Docs.
- **Setting up, and where it runs.** Suggest inside a text, Correct typos and Fix whole sentences (preview) turn each off.
  - It is on from the start and sets itself up the first time you type in a message box or a document:
    - The Grayling engine, a program of its own that does the work (it comes with the app, or is downloaded then), starts and downloads about 1.2 GB:
      - llama.cpp from GitHub, the language model, the small model and a 23 MB word list from Hugging Face, and with the language model Grayling's 25 MB sentence-correction model, for whole sentences.
      - Once two letters of a word are typed, the commonest words of the language that begin with them are weighed too.
    - Nothing before (Settings says Not set up yet).
  - When an update brings a new version of the small model, only its changed files are downloaded; a start that fails is tried again later, waiting longer each time.
  - One engine runs for you on this computer and is shared by every program that uses Grayling, Hydor's own desktop app and Grayling's own among them: suggestions show once, never twice, and the language model's, threads' and learning's settings are the same for all of them.
  - Settings → Capabilities → Word suggestions turns it off. Everything runs on this computer, and what you type never leaves it.
- **The models.** A small model (49M parameters, 200 languages; version 3, about 0.2 GB, which makes about twice as much use of the text before the caret) is mixed with Qwen3.5-0.8B (8-bit or 4-bit, through llama.cpp)
  - The Qwen model runs when the computer has at least 8 GB of memory and 2.5 GB of it free, and is used as soon as it is ready (Automatic, On or Off; without it the small model alone makes the suggestions, and the section says why).
  - Choose by language picks, for the language of the text, the better of the two.
  - It shows in message boxes, in Docs, in notes and in other text boxes (follow-ups, the queue, the Ask panels), each with its switch, and each browser can turn it off for itself.
- **How sure a guess must be.** A guess that arrives while you are still typing shows what is left of it when the letters typed meanwhile match.
  - The bar a guess must pass to show starts as measured on other people's text and is then fitted to your writing:
    - Every guess, shown or not, is checked against the word you go on to type, as counts by how sure it was (never text), and once 400 of a kind are judged that kind gets its own bar, within a third to one and a half times the app's own.
  - Settings says how far this is, and Reset the numbers starts it again.
  - How sure before showing (more, the default; balanced; surer; an agent can set up to 60%), the next word, and how many words it reads of what you typed and of the agent's reply or the document above the paragraph are set there too, and the session's earlier words feed its guesses as you type a message.
- **Learning from your writing.** The small model learns from what you write:
  - Your messages to agents (not in sessions with memory off or confidential, and not the text apps, scheduled tasks and other sessions put there), agents' replies, the notes you wrote and the documents you wrote.
  - Each source with its switch and your own words weighted higher, every night, every week or when you press Retrain now, in the background at the lowest priority and when you have not typed for ten minutes.
  - Every run starts again from the small model that came with the engine and learns from all your writing, its newest part, so what it learned never drifts (and it can take hours without a graphics card).
  - A run peaks near 2.3 GB of memory (up to 6.8 GB before), uses at most 8 threads and starts only with 3 GB of memory free (Retrain now says why when there is not).
  - After an update brings a new small model, the next run learns again from it even if nothing new was written; in the languages you do not write in, the one that came with the app keeps suggesting.
- **Learning on a graphics card.**
  - A run learns on an NVIDIA graphics card with room (4 GB free, under half busy; the one with the most free that no other program uses, else, when a model server such as vLLM or Ollama is on every card, one whose server is idle, leaving it 2 GB) or a Mac's own, many times faster, when Learn on the graphics card is on:
    - The first time on an NVIDIA card it downloads PyTorch's build for it, about 2.5 GB, and a card that fails is left alone for a day.
    - The first time on the processor it adds the Python and PyTorch's processor build, about 200 MB, which only learning needs.
  - Pause, Resume and Stop on the learning line hold or end a run (a pause keeps what it learned and holds the schedule, also after a restart).
  - Forget what it learned goes back to the model that came with the app.
- **How it's helping** counts how many keystrokes the suggestions saved (and their share of your typing) and how many were right (taken with Tab or →, or typed through by you, against the ones where you typed something else)
  - With a **Time period** switch (today, 7 days, 30 days, 12 months or all time, which says when counting began; this browser remembers the last choice, and an older engine that lacks 30 days and 12 months is offered only the periods it has) behind a button, and **Reset the numbers** (which starts the fitting of the bar again too); only counts are kept, never any text.
  - Agents read and change all of it (`GET` and `PUT /api/suggest`, whose status has the numbers, and the settings table), and the browser's switch through `PUT /device`.
- **Your language**: the app in English, German, Spanish, French, Brazilian Portuguese, Greek, Japanese or Chinese (Simplified) (Settings → General → Language), and the guide too, with dates and times written that way and notifications in it too, and agents write to you in it.
  - At first the app follows the browser's language. Translations live in `web/src/i18n`: `npm run i18n:extract` lists every string, the server's messages and what ships with the app (skills, connections, search providers) included, and `npm run i18n:translate` translates what is new.

### Second opinions, the arena and spending caps

Checking an agent against another company's model, comparing models on your own tasks, and keeping spending in hand.

![The compare page: the prompt, the Debate and Merge controls, and one column for each model's answer with Keep this one under it](guide/images/research-arena.webp)

```mermaid
flowchart TD
  A[The same prompt goes to two or three models] --> B[Answers side by side]
  B --> C[Debate: one to three rounds]
  C --> D[Merge: one answer from the best of each]
  B --> E[You keep one, the others are archived]
  D --> E
```

- **Model arena**: under Options (start page only: it sends the first message to the other models), send the same prompt to one or two more models.
  - Their answers show side by side, you keep the best one and the others are archived. Usage → Arena shows which models win on your own tasks, as a rating over the matches you decided.
- **Debate.** On the compare page, **Debate** (one to three rounds) has each model read the others' answers, under letters without the models' names, say where it disagrees and revise its own, in its own session.
  - The columns show each round with what changed marked, and a strip lists what is agreed and still disputed (the helper model writes the lists, and the debate ends early when nothing is disputed or nothing changes).
  - In a repository with New worktree on, a round is a code review: each model reads the others' diffs and leaves comments by file and line.
- **Merge** has one model (by default the one rated highest) write a single answer from the best of each
  - Marking which model each part came from and listing what is still disputed, in a session of its own that can be kept like any answer and counts in the ratings as its own entry, Merged.
  - The start page's Options → Arena has a third choice, **Debate**, which runs the rounds and the merge by itself once every model has answered; you still press Keep this one.

![A second opinion's card under a turn, opened: the reviewer's summary and its most serious finding, with the minor ones folded away](guide/images/research-opinion.webp)

- **A second opinion, and caps**: one click has another company's model check a turn's work against what you asked (Claude and Codex offered only when signed in, else a Custom model from another maker).
  - A spending cap stops a session, or a scheduled task's run, at its limit, checked after each model call.

![The Spending cap window: what the session has spent so far, the cap with its quick amounts, and the points where it asks you](guide/images/usage-cap.webp)

```mermaid
flowchart TD
  A[Spending reaches a checkpoint, 50 percent or 80 percent of the cap] --> B[The turn pauses with a card]
  B --> C[Keep going]
  B --> D[Raise the cap]
  B --> E[Switch to a cheaper model]
  B --> F[Stop]
```

- **Spending checkpoints and budgets**:
  - A session's spending cap asks you on the way:
    - At 50% and 80% of the cap, or wherever you set it (shares of the cap, amounts, or on a plan a share of its usage window), the turn pauses with a card, "Spent $3.00 of $5.00 on …", and four answers: Keep going, Raise the cap, Switch to a cheaper model (the next tier down) or Stop.
  - It is answered in the conversation, in the Inbox, on a notification's buttons or in a chat app, and each checkpoint asks once.
  - Settings → Usage → Budgets sets a daily and a monthly budget across all sessions, in local time, with checkpoints of their own and a limit action: stop new turns, ask, or move sessions to a cheaper model.
  - Sessions that run by themselves ask nowhere unless you set it.

## For researchers

Keeping up with papers, reading and writing them, running experiments on your own GPUs, and checking that a result is real.

### Keep up with your field

![Paper radar's Today page: the day's papers under the project or topic each fits, with Save, Cite, PDF, Dig deeper and Try it on my code](guide/images/researchers-radar.webp)

- **Keep up with your field** (ready-made apps under Apps → Research, each on its own page with Update automatically):
  - **Paper radar**: each morning, new arXiv and OpenAlex papers in your fields, on your topics and by the people you follow, ranked against your projects with the local embedding model, each with why it matters to you. Save, Cite as BibTeX, Dig deeper, Try it on my code and Not for me; saving and Not for me steer the next days.
  - **Citation alerts**: who cited your papers, with the citing sentence, and whether it builds on, compares with or disputes your work. It says when the sentences could not be read and tries them again at the next update, and it finds you by the id in About you.
  - **New-model watch**: new Hugging Face models of a task, checked against your limits and run on your own evaluation through Experiments; you hear only of those that beat your best.
  - **Deadline radar**: your venues' deadlines from ccfddl and ai-deadlines, from AoE into your time zone, with reminders, page limits and templates. A venue neither list has is looked up on its website.
  - **Living related work**: a page per topic that grows as papers appear, in themes, with a LaTeX related-work draft, its cite keys checked, and BibTeX.
  - **Gap finder**: project ideas from your papers and this month's, each checked for prior work and sized to your compute.
- **What they start from.** They start from About you (your fields, topics, venues, author name and compute) and from your last answers, and write what only you read in your language. Hydor itself keeps their calls to arXiv, OpenAlex and Semantic Scholar apart and asks again when one is busy.
- **Try a paper's idea on your own code.** A paper in Paper radar or Living related work has **Try it on my code**, which opens the start page with a request for an agent to:
  1. read it and check what your project already tried;
  2. plan the smallest faithful version and ask which way to go before any run;
  3. measure it against your code as it is and try to explain a gain away;
  4. record what came of it, also when it did not help.

### Read and organise papers

![The Reading list: how many papers are to read, being read and done, the search box, and the papers with their status](guide/images/researchers-reading-list.webp)

- **Reading list** by project, kept in step with Zotero both ways.
  - Add by DOI, arXiv id, link or title, or from a paper's page with the Browser's **Paper** chip.
  - Import and export .bib; status, tags, notes and a page per paper.
- **Literature matrix** reads up to 30 papers into a kept spreadsheet, each cell citing its page.
- **Reproduce a paper** finds the code, builds a clean environment, sends long runs to Experiments, and compares each number with the paper's.
- **Any way of giving a paper.** A paper is found however it is given (DOI, arXiv id, link, title, PDF, .tex, a LaTeX project or a kept document), from open copies only.
- **Read local PDFs** in Hydor's reader on every device, including in the panel beside a session's conversation.
  - Pages open at 50% of the available reading width with continuous scrolling.
  - Use the compact controls to jump to a page, step to the previous or next page, or zoom.
  - Select the zoom percentage to open **View**, with **Continuous scrolling**, **Single page**, **Fit page** and **Fit width**.
  - Pinch or double-tap to zoom on a phone or tablet.
  - Use **Open the PDF** to open the original in a new tab for embedded links or printing. A standalone shared PDF opened on a phone offers **Open the PDF** in the browser's own viewer.
- **Highlight PDFs** in the reader. Select words in reading order (two columns too), highlight passages, equations and figures in four colours, write notes beside them, copy them, and ask an agent about the exact part you picked.
  - PDFs already highlighted in Hydor open with **Highlight** active. **Close Highlight** returns to reading.
  - Notes are kept beside the file, follow it when it moves, and are found again by their words when the PDF changes.
  - **Keep in a project** makes them one document of a project's knowledge, updated as you go, and **Save into the PDF** writes them as its own annotations. Agents read them with pdf_notes.

### Write, check and present a paper

![The Check before submitting window: the venue picked, and the findings in groups, each marked Must fix, Check it or For your information](guide/images/researchers-check.webp)

- **LaTeX projects as a tree**: a document's files beside its source on the left (the main file first, folders, the order the document reads them).
  - What it doesn't use is set apart under Not used, and what TeX takes from a folder is shown read-only.
  - New files, folders and pictures go where you say, and renaming or dragging a file keeps its \input and \includegraphics right.
  - A chapter opened from Files opens with its document's tree.
- **Check a paper before you submit** (LaTeX editor → Tools → Check before submitting): pick the venue (ACL Rolling Review, SIGIR, CIKM, WSDM, TheWebConf, KDD, NeurIPS, ICLR, ICML, AAAI, journals, Other).
  - **Citations** are checked against the bibliography and online (Crossref, arXiv, OpenAlex, Semantic Scholar): does it exist, are the authors, year and venue right, has a preprint been published since.
  - **The rest of the paper**: anonymity leaks, pages against the limit, Type 3 fonts, template changes, TODOs and the venue's required parts. In tables it checks the bold on the best values and the numbers Experiments put there, worked out again from their runs.
  - **Fixing.** Safe fixes are one click, the rest are asked of the agent, and findings go on their lines as comments. Agents run it with latex_check.
  - **Export → arXiv package (.zip)** strips comments safely, keeps the files the paper uses, adds the .bbl and typesets the package to see it builds.
  - **Tools → Your paper** asks the agent to make it camera-ready or move it to another template.
- **Review, answer and present.** The LaTeX editor opens each of these with your paper filled in:
  - **Reviewer simulator**: on a venue's own review form (1 to 5 reviewers, a meta-review, the weaknesses ranked by how likely each sinks the paper, the baselines and ablations reviewers will ask for).
  - **Rebuttal workbench**: points grouped across reviews and sorted, replies drafted within the limit, experiments to tick off.
  - **Paper to talk, poster and thread**: timed slides with the paper's own figures and notes, an A0 LaTeX poster, posts for X, Bluesky and LinkedIn, a project page.
  - **Figure doctor**: column width, the paper's font, colour-blind-safe colours, embedded fonts, one style file.
  - A paper that cannot be read stops the run at once, saying how to give it another way. The venue, the limit and tone, and the figures' template start from your last answers.
- **The experiments reviewers ask for, in one click.** The Reviewer simulator's "Baselines and ablations" and the Rebuttal workbench's experiments to run each have **Run these…**. It opens the start page with a request for an agent to plan them within your GPU hours, queue them in Experiments, and report each with its numbers in a results table.
- **The lab's work** (Apps → Lab and Work):
  - **Annotation workbench**: you and a model label the same sample, the model's label hidden until you give yours. It shows disagreements, Cohen's κ and a confusion matrix, and publishes on Hugging Face with a dataset card.
  - **Research sprint**: hypotheses, code on its own branch, runs in Experiments, an analysis notebook and a report, with you approving each step.
  - **Sweep planner**: a sweep fitted to a budget of runs or GPU hours, reading the script only when the form leaves settings or a run's time open, and how much each setting mattered.
  - **Weekly progress report** for your advisor, team or manager. Linked and physical folders match the same project, including its worktrees.
  - **Lab notebook**: a dated entry for each day you worked, kept apart from memory, searchable and written in your language.
  - Both report and notebook check that every number they write is in what they read of your work. The sprint and the sweep start from the last repository or folder, and plan within what About you says you can run on.

### Experiments

**Experiments** is on the rail (`/experiments`). Jobs wait for a GPU with enough free memory on any of your machines (or a SLURM cluster's queue over SSH), run in tmux and are kept as records.

![The Experiments overview with runs grouped by status, project filters and GPU usage](guide/images/experiments-overview.webp)

```mermaid
flowchart TD
  A[New run or sweep, from you or an agent] --> B{Within the GPU hours agents may use?}
  B -->|no| C[Held until you press Let it run]
  B -->|yes| D[Queued until a GPU has enough free memory]
  C --> D
  D --> E[Runs in tmux, code kept as queued]
  E --> F[Metrics and logs recorded]
  F --> G[Ends, stopped, or failed]
  G --> H[Compare, table, evaluate]
```

#### Sharing GPUs and holding agents to a budget

- **Waiting for a GPU.** Jobs that say how much GPU memory they need share a card when it fits (a switch in **Where runs go**; a run can also have **A GPU to itself**).
  - A run that has waited long for GPUs is not overtaken by later ones.
  - A waiting run says why, naming other programs that hold memory, and about when it may start.
- **Agents are held to GPU hours** (GPUs times hours).
  - The approval card says what a run or sweep may use (from its time limit, else its last run).
  - An agent can ask once for a plan's budget (experiment_budget), within which its runs start without a card.
  - **Where runs go** takes a limit on all agents' runs in seven days, past which their new runs are held until you **Let it run** or there is room again. Your own runs are never held. The limit holds in full-access sessions too, and a search or a goal's score already going is held there as well.
- **Where runs go** (the window) holds this computer's GPUs and limits, the night hours, other machines and the clusters.

![The Where runs go window: this computer's GPUs and limits, the night hours, other machines and the clusters](guide/images/experiments-places.webp)

#### What a run keeps and how the page is laid out

- **Records.** Each run keeps the commit and its changes, hyperparameters, seed, environment, log and metrics. What it prints again and again is drawn as curves, the most telling first; what it prints once is kept as values. It also shows how far the run has got with about how long is left.
- The **Overview** opens **By status**. **Running now** shows live progress, estimated time left and metrics when available. **Needs you** collects failures, lost runs and runs waiting for approval. **Queued** shows what runs are waiting for. **Finished** includes stopped runs.
- Choose **By project** to see each project's runs grouped by experiment. Select a project or search for runs in either view. Expand **Latest runs** for the sortable table or **Experiments** for the cards. Search the left column for an experiment or expand a category or **Evaluations**. **Compute** keeps the queue and GPU meters at the bottom. On a phone, the project picker and **Compute** sit above the list.
- **Titles and descriptions.** Every experiment has a **title, a short description and a category**.
  - They are written by the helper model soon after its first run (and again when it has twice the runs), by an agent that starts runs (experiment_describe) or by you (**Edit the title and description**).
  - They are found by the search box and **Find an experiment**.
- **Built on another.** An experiment can be **built on another** (a parent, set by an agent with experiment_describe or by you in **Edit the title and description**), with the one thing it **changes** and what it **learned**.
  - The sidebar lists every generation below its parent, indenting up to two levels. Open **Findings** to follow links to the parent and subsequent experiments, see what changed and read what the runs showed.
  - A finished run's key metrics show how far they are over or under the parent's best finished run, worked out by the app: on the run's page, in the message a session gets when its run ends, and in experiment_get and experiment_list.
- **Attempts.** A run that failed or was stopped and was started again shares one row with the later run ("4th attempt"; a tap unfolds the earlier ones). A run's page says which attempt it is and links either way.
- **Star, note, archive.** Runs can be **starred** (the ones that count, first in the table and on the charts), given a **note** (yours or an agent's, experiment_note), and **archived**, one or many at once or a whole experiment. Archiving takes them out of the table, charts and counts and deletes nothing. The ticked runs can be starred, archived, stopped or deleted together.
- **Findings on the page.** An experiment's page shows the project's **findings** whose evidence names its runs or tables, with their verdicts (the column shows the newest one), or offers **Ask an agent to write it** when runs are done and none does.

#### Runs, charts and comparing

![The Runs tab: a row for each run with its status, metric columns, hyperparameters, runtime and start, and a starred run first](guide/images/experiments-runs.webp)

- Each experiment has the following tabs.
  - In **Runs**, select a status count to narrow the list. The counts follow your search and filters. Expand notes or earlier attempts in place. **List** shows progress, estimated time left, reasons for waits or failures, and the first metric with its curve when available. Choose **Table** and **Columns** for all the metrics and hyperparameters you want to compare. Sort by a heading, or use **Sort by** on a phone.
  - **Findings** shows the full statements, verdicts and lessons for a named experiment. Select a finding to open its evidence in Memory.
  - **Charts**: a chart per metric over steps in sections (dev, train, Metrics, Other), up to 8 runs at once each keeping its colour, with **Smoothing**, a choice of X axis, a log scale, **Ignore outliers**, a drag to zoom and a bigger view with the numbers.
  - **Hyperparameters**: the best run, parallel coordinates, **Which hyperparameters matter** (ρ and η, a correlation, not proof) and each hyperparameter against a metric.
- **A run's page** has **Overview** (progress, **Latest results**, hyperparameters, details and events, with code, command and environment under **Reproducibility**), **Charts** and **Log**.
  - Runs on this computer record what they used over time (GPU memory and use, processor and memory, under **System** on Charts) and the most of it.
- **Try it first** (in New run, or experiment_try for agents) runs a command for 90 seconds and says whether it runs, what memory it used and how long the whole run should take. The memory is remembered for the same command.
- **Experiment runs in a reply.** A single run opens directly. Multiple runs started together share one expandable summary with live counts. Open it to see the run names, timings, reported metrics and reasons for waits or failures. A shared wait explanation appears once. Select a row to open that run.
- **Numbers in an agent's replies, linked to their runs.** A number in a reply (in a sentence or a table cell) that is a value the session read from a run's or a score's record (experiment_get, experiment_list, experiment_table, evaluation_score, evaluation_get, experiment_try) has a dotted underline and a card on hover or tap: "nDCG@10 of run bm25-base · exp-1", linked to that run's page, the evaluation's score or the table.
  - It is the same value at the reply's precision (0.41234 is 0.41, 0.412 and 0.4123; 41.2% is 0.412; a single decimal needs an exact value); whole numbers only under a metric's name, never counts, steps, seeds or years. Only records read before the reply count.
  - In a turn that read records, a decimal or percentage no record has, in a sentence or table row that names a metric they do have, gets a small muted **?** ("Not found in the runs this session read"). Versions, dates, money, sizes, times, changes, settings, p-values and section numbers are never marked, nor anything in code, links, maths or answer cards.
- **A failed run** shows where it first went wrong, with a link to that line of the log. It says it ran out of memory only when it did (with what the GPU held). **Ask an agent why** looks into it, changing nothing.
- **Compare** puts the picked runs' metrics, hyperparameters (**Only what differs**) and charts side by side.
- **Being told.** An agent on call wakes on NaN, out of memory, a stall, a crash or divergence, and tells you or acts within your rules.
  - Without it you are still told of a run that has printed nothing for half an hour or whose loss is NaN, and a session that asked hears of NaN, stalls and divergence.
  - A session whose agent started runs hears of those that end close together in one message, the numbers that matter most first, shown as one row.
- **A tour.** The first time you open the page, a short tour for people new to it explains what an experiment and a run are and lights each part in turn (New run, the queue and GPUs, experiments by category, following a run live, comparing runs and results tables, letting an agent do the work); **Show me around** starts it again.

#### Code kept with a run

- **Code is kept as queued.** A run in a git repository keeps its code as it is when it is queued: the commit, the changes not committed, the files git does not track that its command names, and other untracked code and settings. What the command writes and data such as .csv or .pt files are not code.
- **If the folder changed by the time it starts**, it runs from a copy of that code with data and outputs linked to the originals.
  - What it creates there comes back to the folder, never over anything, and the copy is removed but for what could not move.
  - **Run as** shows a command pointed at the copy.
- **Run again** offers its own code or the folder's, **Open its code** shows it, and an agent may ask for the folder as it is at the start instead (`code: "now"`). The files a run's command names that git does not track are kept with it, so it can be run again.
- **Per-example scores.** Each run can write its per-example scores to a folder of its own (`$HYDOR_RUN_DIR/scores.jsonl`), as the runs of a sweep do, for paired tests.

#### Sweeps and results tables

![The New sweep window: a command with placeholders, the values of each hyperparameter, every combination, and the early stop](guide/images/experiments-sweep.webp)

- **Sweep hyperparameters**: every combination or a random sample, losing runs stopped early.
  - A sweep is one experiment, and its notice opens its Hyperparameters tab.
  - The early stop works for a sweep sent to another of your machines too.
- **Make results tables** as LaTeX, Markdown or CSV, or straight into a LaTeX document you kept.
  - Mean ± std over seeds, the best in bold.
  - Paired or Welch tests with Holm's correction as daggers, a double dagger where worse, and a note instead where the seeds barely change a number.
  - A row per experiment, per command or per value of a hyperparameter.

![The Make a table window for a sweep: the metrics as columns, a row for each learning rate, the baseline and the test against it, and the table with its best values in bold and a dagger](guide/images/experiments-table.webp)

#### Nights, stops and rules

- **Wait for the night.** A run or a sweep can wait for the night (**Start: Tonight**, or an agent's `when: "night"`). It starts only in this computer's night hours and after every other waiting run, and is let finish, or stopped to start again, when the night ends.
  - In the morning one notice says what was done, what failed and what still waits, and opens that night's runs.
- **A warned stop.** A stop the app decides on (a time limit, the night's end, an early stop) **warns the run first**: it gets Ctrl-C and 30 seconds (5 to 600, your choice) to save a checkpoint and leave before the hard stop. `HYDOR_GRACE_SECONDS` says how long.
- **Carrying on.** A run can give **the command to carry on** (**To carry on after a stop**, or an agent's `resume`).
  - A night run stopped at the night's end goes on from its checkpoint the next night.
  - A run lost in a restart (or preempted on a cluster) is started again with it, as a new attempt, twice at most.
  - **Run again** offers **Carry on from where it stopped**.
- **Rules.** An agent (or the API) can give a run **rules** (`stopWhen`, at most 8) that Hydor checks by itself with no model while it goes:
  - a metric over or under a value;
  - no new best in so many steps;
  - worse than another run at the same step;
  - no output for so long;
  - too slow to end within its time limit;
  - a metric gone NaN.
  - Each **stops** the run (warned first, with the rule as the reason) or only **tells** the session that started it and you, once each time the run starts.
  - The run's page lists them in words, **Run again** keeps them, and they work on this computer, on a cluster, on Hugging Face Jobs (a stop cancels the job) and on another of your machines (which judges them itself).
- **Messages from a run.** A run on this computer or another of your machines gets `$HYDOR_NOTIFY_FILE`: each line it appends is an event and a message to the session that started it (at most one every 10 minutes, the lines between gathered; the lines are the program's words, never instructions), or a notice when no session did.

#### Clusters and Hugging Face Jobs

- **SLURM.** A run for a **SLURM** cluster is checked before it is sent (`sbatch --test-only`): a refusal says why in plain words at once, and while it waits you see why, and when the cluster guesses or expects it to start.
- **Plain SSH.** A **plain SSH** machine keeps a run's time limit too, a run's metrics and scores files are read on the cluster, and out of time, out of memory, preempted or cancelled are said with what to do.
- **Hugging Face Jobs** is a place too (**Add a cluster** → **Hugging Face Jobs**). Each run is one job there, paid by the hour from your Hugging Face account.
  - **Setup.** A namespace, the vault key of a token that may write (saved from there when it is missing), a default flavor, a Docker image, a setup command and a private dataset repository. **Check** says who the token is and lists the flavors with their prices.
  - **How a run goes.** Its code, packed from a Git repository here as it was queued, goes to the repository, and the job fetches and runs it with the setup first.
    - Its log and metrics come back as it runs, and what it wrote in `$HYDOR_RUN_DIR` comes back into its folder here when it ends (its per-example scores and metrics file included). The token goes only into the job's secrets.
  - **Money.** The flavor's price is kept when it is sent, and the run's page says "About $1.00 an hour · about $0.40 so far". An agent's card says the money ("At most $2.00 (2 h on a10g-small at $1.00 an hour)"). It is never covered by a budget of GPU hours nor counted in agents' GPU hours.
  - **Stopping and limits.** Stop cancels the job, a Hub that cannot be reached never ends a run, and a job Hugging Face no longer has ends it as lost. Night runs, carrying on from a checkpoint and GPU sharing are refused there, in plain words; sweeps work, a job per run.
- **Deleting.** Deleting a run (or an evaluation, a score or an evolution) says what its runs wrote into their own run folders, and offers to keep those files when they are over 100 MB.
- **Whose run it is.** A run belongs to the project of the session that started it, else of its folder.
- **For agents.** Agents use it with experiment_run, experiment_try, experiment_sweep, experiment_list, experiment_get, experiment_stop, experiment_table, experiment_describe and experiment_note. An agent that starts a failed run again says which one (experiment_run's replaces), and experiment_list leaves archived runs out unless asked.

### Keeping score and checking results

Evaluations that score every run the same way, the evolution that searches against them, and ways to check a gain before you count on it.

![An evaluation's page: the sealed command, the baseline, latest score and final test tiles, and a chart of its scores over time with the baseline dashed](guide/images/experiments-evaluation.webp)

- **Evaluations: keeping score the same way** (Experiments → ⋯ → **New evaluation**, or ask an agent to set one up): one command and one number, sealed, so every run and every agent is scored the same way.
  - **Sealing.** The files that make up the scorer and its data are sealed by their content (a data folder that is a link elsewhere is sealed by what is behind it).
  - **Scoring.** A score is always worked out by the app from its own runs of the sealed command, one for each seed, and is refused while a sealed file differs (**See what changed**, **Put them back**, **Seal again…**). **Score now** scores the folder itself or a worktree of the same repository, lending it the data git does not track.
  - **Its page** has:
    - the **Baseline** (only you measure it);
    - the **Latest score** and how it stands to the baseline in words (better, worse, or the same within the noise, with the chance of such a difference when there are three seeds or more);
    - the **Final test** (only you run it, and it counts how often you looked);
    - a chart of the scores and the scores one by one (which branch, who asked, why one failed and the numbers it did print).
  - Every other run in the folder is stamped with whether the scorer and its data were as sealed when it started.
  - **Agents** read and score (evaluation_get, evaluation_score) and may propose one on a card you decide (evaluation_propose). They cannot seal, set the baseline, or run or read the final test.
- **Try to break it** (Experiments → pick runs → **Compare** → **Try to break it**): before you count on a gain, an agent that did none of the work:
  1. states the claim exactly;
  2. lists what else could explain it (lucky seeds, an untuned baseline, a leak, a metric bug, a gain that lives in a few examples);
  3. runs the controls in an experiment of its own, on a copy of your code and asking before it uses much GPU time;
  4. repairs nothing, and reports "It holds", "It holds in part" or "It does not hold" with what it tried.
  - The break-the-result skill is the method, for every agent.
- **Is this new?** (ask any agent, or the prior_work tool): one check of an idea or a result for earlier work.
  - The collapsed card shows the idea being checked alongside its verdict. Open it to see the full idea, summary and papers.
  - It writes several searches that would find the idea under other names, searches arXiv, OpenAlex and Semantic Scholar, ranks what it finds against the idea with the local embedding model and has a model compare the nearest papers with it.
  - The verdict is already known, partly known, looks new, or not judged when nothing could be compared. It names the closest papers, what each shares with the idea and what differs, and reminds you that finding nothing is not proof.
  - Gap finder and the Research sprint use it for every idea and hypothesis.
- **Findings** (a project's Memory tab → **Findings**): what the project tried and what came of it, dead ends included, each with its verdict (supported, refuted, unclear, open), what was learned and its evidence as links (runs, scores, commits, files, papers, the session).
  - Agents look at them before they propose an experiment and record one after each result (finding_record, findings). A new session is given the findings that bear on its request.
  - The Research sprint records one for each hypothesis and Try to break it one for its verdict.
  - A finding is never merged, summed up or forgotten as stale, a later result replaces an earlier one and keeps it in its history, and a finding says when the code under it has changed since.

![An evolution's page: the start, best so far and tried tiles, a chart of every try with the best so far as a stepped line, and the list of what it tried](guide/images/experiments-evolve.webp)

- **Evolve** (an evaluation's ⋯ → **Evolve…**, or ask an agent): Hydor tries many small changes to the files you name, scores each with the evaluation, and keeps the best. Your own files are not touched.

```mermaid
flowchart TD
  A[Best versions so far] --> B[Quick or stronger model proposes a change]
  B --> C[Scored cheaply by the sealed command]
  C --> D{Looks better?}
  D -->|no| A
  D -->|yes| E[Scored with all seeds]
  E --> F{Would it be a new best?}
  F -->|no| A
  F -->|yes| G[A model that wrote none of the changes reviews it]
  G --> H{A real improvement?}
  H -->|yes| A
  H -->|no| I[Not counted]
```

- **Who proposes.** Quick models propose most changes and a stronger one some (never more than half of any ten), each built on one of the best versions so far along three separate lines of descent.
- **Scoring.** Every try is scored by the sealed command in a working copy of the app's own, first cheaply and with all seeds only when it looks better. A try that touches a protected file is refused.
- **Review.** Each try that would become a new best is first reviewed by a model that wrote none of the changes. One that gets its score without a real improvement (it prints the number itself, reads the scorer's data, fits the scored examples, does less of the work) is **Not counted**, never the best nor built on, unless you **Count it anyway**; a doubtful one is marked.
- **When it ends**, what it found is recorded as a project finding. Its page shows the start, the best so far with what it changed, every try with its score, and a chart.
- **Tonight.** Started **Tonight**, it works only in your night hours, over as many nights as it needs, and the morning's notice says how far it got. **Take the best** puts it on a branch of its own.
- It stops at the number of tries, the hours, or when nothing better came for a while, and carries on after a restart. Agents start one only with your yes on a card (evolve_start, evolve_get).

### Proofs checked with Lean

![Settings → General → Lean (proof checker): what it does, its size and the Set up button](guide/images/researchers-lean.webp)

**Proofs checked with Lean** live in Settings → General → **Lean (proof checker)**, and in the LaTeX editor's Tools → **Check a proof…**, **Formalise in Lean…** and **Explore a conjecture…**. Lean 4 is a proof checker, and a proof it accepts is correct.

- **Setup.** The app uses your own Lean or sets one up in its own folder when you agree (about 620 MB to download, 3 GB unpacked), with Mathlib as a second step (about 600 MB to download, 8 GB unpacked). A Lean project of your own that uses Mathlib is not run until its own copy is fetched, so that no check downloads it unasked or builds it from source.
- **What agents can do.**
  - Check a file or a snippet (lean_check).
  - Search the library (lean_search): LeanSearch for ordinary words and Loogle for names and patterns, each result with its documentation page, and the names checked against what is installed here when asked.
  - Give a verdict you can rely on (lean_verify, and the `leancheck` command for a goal's check): no errors, no gaps marked `sorry`, the standard axioms only, with every declaration replayed through Lean's kernel, so the usual ways of faking a proof are refused.
- **Pinned statements.** The verdict also shows what each theorem states, as Lean reads it, with a pin of that statement (`name@pin`), so a statement weakened after you agreed it fails even though it is proved.
- **Skills.**
  - The lean-proofs skill has agents agree the formal statement with you before proving anything (translated back into plain mathematics, with every difference listed).
  - The proof-check skill reads a proof written in words step by step and reports its gaps.
  - The explore-conjecture skill has agents find out whether a conjecture is false, known or open: a counterexample hunted first in exact arithmetic, small cases computed, integer sequences looked up in the OEIS with the oeis_lookup tool, earlier work checked. A chain of lemmas is formalised as a board, every statement agreed and pinned before any is proved.
- **Safety.** Checking a Lean file can run code in it, so it runs in the app's sandbox where there is one, and asks you once a session where there is none.
- **New skills for every agent:** papers' peer review, reproducing a paper, figures for papers, trying to break a result, proofs in Lean, checking a proof written in words, and exploring a conjecture.

## For engineers

Scheduled engineering tasks, finding the commit that broke something, and big changes made in parts.

### Scheduled tasks for engineering

![The CI doctor form: the repository folder, which CI, what it may do, who runs it and where the webhook address goes](guide/images/engineering-ci-form.webp)

Scheduled tasks' examples are grouped (Everyday, Watch, Engineering). The five for engineering each have a webhook filter, switches for what it may do and a skill of its own:

- **CI doctor**: a failed GitHub Actions, GitLab CI, Buildkite or CircleCI run. The logs are read, the failure reproduced in a worktree, flaky told from real, then re-run or a draft fix PR.
- **Issue triage**: labels, duplicates, what a report lacks, easy fixes tried as draft PRs.
- **Fix new issues**: a new or labelled issue on GitHub, Gitea or GitLab, by webhook or a watcher.
  - Reproduced first, fixed in a worktree, the project's checks run.
  - A draft PR that links the issue and says how it was reproduced and checked, and a comment. It is never merged.
  - A question in the Inbox when the issue is unclear, a limit of issues a day and a spending cap for each.
- **Dependency gardener**: weekly upgrades in groups of risk, advisories first, tests run, a PR per group or a report.
- **Incident first responder**: Sentry, Grafana, Datadog or Better Stack alerts. Errors, deploys and the diff since the last good release in one timeline, a notice at once, a rollback only after your yes.

Webhook and watcher tasks take **At most N runs a day** (a webhook call past it is answered and starts nothing; a watcher's find waits for the next day), and a webhook filter can hold more than one condition.

### Find what broke it and change many parts at once

![The Find what broke it form: where it worked, where it is broken, what is broken and how to check](guide/images/engineering-bisect.webp)

- **Find what broke it** (Git → History, a commit's ⋯): give the commit where it worked and what is broken. An agent writes a check, runs git bisect in a worktree of its own, names the first bad commit and says why.
- **Campaign** (Options → Swarm → Campaign, or a running session's menu → Session settings → Swarm): one big change in many parts.
  - Each part is made by a member in its own worktree with its tests, on a board of parts and their status.
  - A failed part is tried once more, and the lead merges the parts in order or opens pull requests.

### Trying changes safely

- `scripts/verify-env`: an isolated scratch Hydor from a built tree (its own home, data folder, agent folders and ports, a password set the way a first run does) to reproduce a problem or check a fix in. `verify-env stop` ends exactly what it started.
- **New skills for every agent:** ci-doctor, issue-triage, issue-fixer, dependency-upgrades, incident-response and git-bisect.

## Custom: any model

Custom is the app's own agent, for models beyond Claude Code's and Codex's, and for theirs too: it also runs the models of your Claude, ChatGPT and Grok plans.

![Settings → Models: the helper model, and models on this computer](guide/images/custom.webp)

### How Custom works

- **Costs and tokens.** OpenRouter session costs and token usage show above the message box without a spending cap. Charges come from OpenRouter automatically, with its generation records and catalog prices as fallbacks; its catalog also supplies Usage estimates, so no manual prices are required.
- **Looks.** Its working and starting indicators use the Hydor loading animation (a stream of bright water running through its Ω), vertically centred beside their text.
- **It works like Claude Code and Codex.** It:
  - reads, edits and searches files, runs commands, keeps a plan and loads skills;
  - uses its own MCP servers (added in Settings → MCP servers, kept by Hydor, no other program needed) and those set up for Claude Code and for Codex (and the project's `.mcp.json`), signing in to the HTTP ones that ask for it in the browser;
  - asks before edits and commands (or not, by mode);
  - condenses a long conversation to stay within the model's context.
- **Auto mode and the sandbox.** In Auto mode routine steps go ahead and a quick check asks you about risky ones.
  - Commands can run in a sandbox that lets them change files only in the folder and the temporary folders (bubblewrap on Linux, Seatbelt on a Mac; on Windows, low integrity, with the folder marked once and a temporary folder of their own).
- **Forks, "Edit from here" and goals** work for it as they do for Claude Code and Codex (with the files put back for edits).
- **A helper for anything**: research, writing, documents and everyday tasks, with an engineer's habits in a code project (it runs the project's checks before it says it is done). It reads PDFs, Office files and images (described by the helper model for a model that does not see), and web pages as clean Markdown.
- **Careful with commands**: each part of a command is checked.

  - "Always allow" covers just the commands you approved (`git status`, `npm run build`), so nothing can ride along after `&&`.
  - Commands that only look around run freely; risky ones (sudo, deleting outside the folder, running a download) ask every time outside Full access.
  - Full access runs tools and commands without approval prompts or the command sandbox, with the computer account's permissions; confidential network isolation still applies.
  - In the asking modes, files outside the folder and files with keys or passwords ask before they are read or changed.

![A card asking to run a command, with Allow, Always allow npm run build and Reject](guide/images/custom-approval.webp)

### Made for any model

- **Made for any model: repairs and habits.**
  - Long output is kept in a file the model can page through, repeated or stuck steps are caught, malformed tool calls are repaired, independent reads run together, and servers run in the background.
  - Each model family gets its maker's sampling, edit format and reasoning effort.
  - Models without native tool calls are told about the tools in their own format, or in the prompt, and their calls are read from what they write.
- **Tools on demand.** With many tools, the model sees a short catalog and looks up the ones it needs.
  - A feature's instructions about its own tools (pictures, apps, the browser, documents, signatures, experiments, Pages, the guide, keys and the vault) come with those tools, added when the model looks one up or uses it.
  - The rules that hold whatever tools are in use (how replies look, memory, keys never typed into the chat, cleaning up) always stay.
- **Short contexts.** A model with a short context (about 32,000 tokens or less, not through OpenRouter) gets a leaner set: no guidance on answer UIs, the tool list by name only and fewer tools in full.
  - Memory is sized to its window too. Under 12,000 tokens: a small block with the start of your profile, at most three notes, no index, nothing added with a message or a file, no wiki lines. Up to about 33,000: at most 6% of the window, five notes and a short index.
  - The wiki's instructions come only with the tools they are about.
- **Skills by group.** Custom's instructions name its skills by group (the project's, yours, then the library's groups such as Coding or Documents) rather than listing each, up to 200 skills (at most 40 of the project's and yours).
  - The ones that fit a new session's first message come with what each is for, and its skill tool loads one by name or finds one by what the work is.
- **How full the context is.** The ring beside the message box shows it as a percentage (point at it for the tokens).
  - On narrow session message boxes, Options may show only its sliders icon. The context meter stays separate.
  - The Options menu has a Context row ("42% in use") with an arrow that shows or hides a breakdown (folded at first): Instructions, Project instructions, Memory, App features, Skills, Tools and Conversation, each with its tokens and a bar for its share, estimated from the text and scaled to what the model's server counted.
  - Custom condenses by itself, so there is no Compact for it.

### Your plans' models, and any others

![Settings, Models, OpenRouter: your key, the models you added, and the Suggested models to add](guide/images/agents-models-openrouter.webp)

- **Your plans' models.** Custom's Model menu groups models under **Your subscriptions**, **On this computer** and **In the cloud**, each row with what it comes through (Claude Code, Codex, Grok Build, OpenRouter, Ollama, vLLM, an endpoint's name).
  - **What is offered with nothing to set up.** A signed-in Claude Code offers Claude Opus, Fable, Sonnet and Haiku (always the newest of each), Codex signed in with ChatGPT offers the models the plan lists, and Grok Build signed in to a Grok plan offers the models Grok lists.
  - **What is left out.** A program with no signed-in account drops its models, and the menu offers those of all the signed-in Claude Code and Codex accounts together. Codex on an API key and Grok Build on an xAI API key lend none; Grok Build not linked yet says so, with an Accounts button.
  - **Cost.** They use the plan's usage, not an API key or money per token (a session shows $0 for those steps). The signed-in accounts of the program with usage left are asked first, so one at its limit or signed out hands the step to the next (with **Switch accounts at a limit** on).
  - **Effort.** The Effort menu offers each the efforts its program lists; the program's own is used while Default is picked.
  - **Where they can be picked.** Wherever Custom's models can: the start page, a session's model menu, Custom's tiers, the helper model, an agent's or app's model. Settings → Agents → Models shows them in **Your subscriptions**, after **Tiers**.
- **How each program answers.**
  - **Claude's models** answer through Claude Code itself, one step at a time, as Anthropic lets only its own programs use a plan's sign-in. Custom's tools are described in its instructions and Claude writes its calls as text, each step reusing the last one's cache.
    - Claude Code cannot end a reply at its calls, so Custom ends it there and stops the program. What Claude writes after its calls (results it imagined, more calls on top of them) is never run, shown or kept.
    - A step cut short by an update of the app is asked again once the app is back.
  - **Codex's** are asked directly on the ChatGPT plan, with Custom's tools as real tools.
  - **Grok's** answer through Grok Build, one step at a time, as Claude's do (Custom's tools described in its instructions, the reply ended where its calls end; Grok Build also makes a small call for a title with each step, on the plan). They go without pictures (the helper describes them for it).
  - **Google AI plans are never lent**: Google's terms forbid its program as a model behind another agent.
  - A confidential session never uses any of them.

Its other models come from Settings → Models:

- **OpenRouter**: add a key, then add the suggested models (GPT-6 Luna, fast and cheap; Grok 4.7, good with fewer refusals; GPT-6.1 Sol, better; Claude Opus 5.5, best overall) or search its catalog.
  - The catalog shows each model's maker, context, longest reply, price, release date, and whether it reasons, sees images or calls tools; filter and sort.
  - A model that reasons offers the efforts OpenRouter lists for it (among none, minimal, low, medium, high, xhigh and max) in the Effort menu, medium unless you pick one.
- **Ollama**: the models of an Ollama server, with GGUF weights pulled straight from Hugging Face.
- **vLLM**: Hugging Face models downloaded here and served on a GPU (a 16-bit model too big for it at 8-bit, FP8), started when a session first uses them.
  - Split across 2, 4 or 8 GPUs when one has too little memory.
  - Or on a Mac's Apple silicon (vllm-metal).
- **Any OpenAI-compatible endpoint** (LM Studio, llama.cpp's server, a LiteLLM gateway, another provider), with what each of its models can do:
  - whether it sees images (screenshots and pictures reach it as pictures);
  - whether it reasons (the Effort menu offers its levels, sent as `reasoning_effort`).
  - Hydor reads this from the endpoint's model list (OpenRouter's, Mistral's and other styles) or LiteLLM's model information, and you set it by hand, per model, when the endpoint says nothing or says it wrong.
  - Each model's effort levels are Low, Medium and High until you set others: ticked among none, minimal, low, medium, high, xhigh and max, or typed.
  - **A proxy per endpoint** (optional, an `http://` or `https://` address, with a user and password if needed): the app lists its models and sends Custom's requests through it, for an endpoint only reachable that way. Its password isn't shown again after saving; SOCKS isn't supported here. The pencil on the endpoint's row changes it.

![Settings, Models, Add a model from Hugging Face: the models suggested for this computer, each with how it would run and an Install button, and the search box](guide/images/agents-models-huggingface.webp)

- **Models for this computer.** Before any search, the models suggested for this computer show by what it can run, each with how it would run here and Install.
  - LFM3-VL 2B (almost any computer), Gemma 4 12B (a good graphics card), Flint (a Mac with Apple silicon and 32 GB or more) and GLM-5.3 Flash (a server with several large GPUs), the strongest that runs well marked Best here.
- **Search Hugging Face** by name, like OpenRouter's catalog.
  - Each model shows its maker, size, format (GGUF for Ollama, safetensors for vLLM), downloads, likes and date, and a first verdict from its size on how it would run here (a model too big for vLLM as stored may still run at 4-bit with Ollama).
  - Filter to what runs well here, a format, or models that see images; order by downloads, trend, likes or date.
- **Check before you download.** Check tells exactly how it would run on this machine: where (a GPU, or the CPU), the memory it needs, about how fast, and the disk it takes. Installed models show their size and remove with one click.

### Agent programs stay up to date

![Settings, Accounts, Agent programs: each program with its version and where it comes from, and below them Update automatically with Check now](guide/images/agents-models-programs.webp)

- **They install by themselves** when first needed (Claude Code, Gemini CLI, OpenCode, Grok Build…, with npm into the app's folder). Antigravity CLI is not among them: its sign-in installs it with Google's installer and it updates itself.
- **Once a day each is brought to its newest version.** The app's copies are updated with npm and your own installs with their own updater (`claude update`, `codex update`, `opencode upgrade`, `grok update`, or npm for `npm install -g` ones), Claude Code on its own release line (stable or latest).
- **A new version is kept only once it starts and answers** the way the sessions use it (no sign-in or usage needed), within a minute of the computer being awake or two more on a second start. One that does not is undone, and the sessions keep running the version before.
- **Settings → Accounts → Agent programs** shows each program's version and what is out, with Check now, Update now and Update automatically. Codex shows the version sessions run. **Update now** can retry a failed automatic update.

## Following along

What the conversation looks like while and after an agent works, the cards and pages it answers with, and how you hear from it when you are away.

### A readable timeline

![A finished turn: your message, the outline of the agent's work in four parts, its reply, and the Files changed chip opened to the two files](guide/images/sessions-turn.webp)

- **A readable timeline.** The agent's messages read like a chat, and its work shows as an outline.
  - Each note it writes between steps starts a part: one line in a few words with a check, how many steps it took and the lines it changed.
  - Its steps are folded under it with plain-words names ("Run the tests", "Read index.ts"), each a click away from its full output. Open an image read step to see the file as it is now and click it to enlarge.
  - The part under way shows the agent's note in full and the step being taken now, so a long turn takes a few lines rather than the screen. Its latest parts show, the rest a click away.
  - What the agent writes between steps that reads as a reply (its answer to a message sent while it worked, a report with a list or a table) shows as a reply in its place, with the work before and after it each folded under a line of its own.
  - A step of Hydor's own that waits for a command Claude Code runs on its own shows Waiting in place of its clock, and counts from when it really starts.
  - A reply long enough to fill the screen stops at its first line as it grows, so you read it from its beginning; a short one sits under what came before, with no empty space below it.
  - A page still being written shows the app's mark and "Writing the page…" until it has something to show.
- **A turn's time and cost.** Its cost beside a finished turn ("≈ $0.12", at API prices on a plan; the tokens when no price is known) opens a panel:

  - where its time went (the model, commands, files, the web, other steps, waiting for you on approvals, questions and forms, and the rest);
  - how soon its first reply or step came;
  - its tokens by kind (read fresh, written to the provider's cache, read from it, with the hit rate, written out);
  - with the model's price known, what each kind cost and what the cache saved.

![The Time and cost panel of a turn: a bar of where the time went, the tokens read, cached and written, and the cost with what the cache saved](guide/images/sessions-cost.webp)

- **What a turn left, at no cost in tokens.** A command that checks the work (tests, type check, lint, build) shows how it went on its row, read from its output ("214 passed", "2 failed · 212 passed", "No errors", "3 errors", "Built"), and when opened lists what failed first, each a jump to its line in the output. Under the reply, a chip sums up the checks that ran after the turn's last edit ("Checks pass", "2 tests failing", "Not re-run after the last edit"; a click shows the command), and on the session's latest turn another says where its changes stand in git ("Not committed", "2 commits · not pushed", "Pushed"; asked of git when the turn ends, about the turn's own files only). In the sidebar an unread finished session reads "Done · checks pass · not committed" (or "Done · 3 files · checks pass" when git has nothing to say).
- **Every file a turn changed**, with its diff, and the commits it made, each opening to its message and diff. Screenshots you attach show in the conversation and open full size.

### Replies made to read

- **Rich replies.** Every agent knows the app shows replies as rich text:
  - Markdown (headings, lists, tables, code);
  - maths in LaTeX drawn as in a textbook (KaTeX, chemistry included; numbers such as `$1$` and `$0$` render as maths, while ordinary dollar prices stay money);
  - Mermaid diagrams (flowcharts, sequences, timelines, mind maps, Gantt and pie charts…) drawn in the app's colours with their code, a full-screen view and an SVG to save;
  - figures and small interactive tools (a chart, a calculator, a simulation with sliders) that run in place in a sealed-off frame as the reply comes;
  - pictures from the web (fetched by the app's own server, so the sites never see your browser) or from this computer, opened large on a click. Several in a row show as a grid, each with its description, and the viewer goes through all of a reply's pictures with arrows.
  - The user's guidelines can ask for plain text instead.
- **Zoom in a conversation**, apart from the rest of the app, in steps of 67, 80, 90, 100, 110, 125, 150, 175 and 200%, kept per device.
  - **How:** Ctrl or ⌘ with + − 0 (the number pad too), Ctrl and the wheel or a trackpad pinch (Safari's pinch too), the − 125% + pill in the session's header (shown while it is not 100%; the percentage resets) and a Zoom row in the session's ⋯ menu.
  - Text, code, cards and pictures all grow and the column reflows, what is at the top of the screen staying there, while the sidebar, header and message box stay as they are.
  - Terminals and code editors keep their own keys; Ctrl+0 with the conversation already at 100% is left to the browser or the window.
  - In the desktop apps these are View → Zoom In, Zoom Out and Actual Size, which zoom the window on other pages.
  - Agents read and set it (`zoom` in `GET`/`PUT /device`), and the search box (Ctrl+K) has Zoom in on the conversation, Zoom out of it and Reset the conversation zoom.
- **Tables, code blocks and Mermaid diagrams open full screen** (a small button at a table's corner, beside Copy on code, in a diagram's bar).
  - There, − 100% +, Ctrl or ⌘ with + − 0, Ctrl and the wheel or a pinch (about the pointer) zoom them, a drag moves about once zoomed and scrolling works too.
- **Wrap lines.** A code block has a **Wrap lines** button beside Full screen and Copy: on, its long lines break at the edge instead of scrolling sideways (per block, off again on reload; the full screen view keeps it).

### Answer UIs

When part of an answer is something to look at, compare, choose from, follow, try or practise, the agent shows it in one of more than 230 ready-made UIs drawn in the app's look as the reply streams, by writing a ```` ```ui <name> ```` block of JSON.

- **When agents use them.** Agents are told to use one for every such part, which is most of an answer of more than a few lines (conversation, short answers and code changes stay text).
  - They are told to fill their pictures, to play a video where watching helps more, and to link whatever they name that you may want to open (a place, a product, a paper, a page) to its own page, in their words and in the cards.
  - A linked name is underlined with a small ↗, so it reads as a link on a phone too, a place's address opens in Google Maps and a table can make a column of names into links.
- **On a phone** each card fits the narrow screen.
  - Names and labels wrap instead of being cut short.
  - A table that is mostly text shows each row as a block (Sort by orders them); a wide table of numbers scrolls sideways with its first column in view.
  - A tap shows what pointing shows on a computer (`scripts/answer-ui-phone` checks every card at a phone's width).

The kinds there are:

- **Summaries and notes**: key points, callouts, fact sheets, definitions, glossaries, FAQs, tabs, columns, quotes, cards.
  - Fact checks that weigh each claim's evidence with a tally of verdicts that filters them.
  - Follow-up buttons at the end of an answer that send the next question when tapped.
  - Answers hidden until you tap them: riddles, spoilers, answers to check yourself.
- **Comparing and deciding**: comparison tables with the best values marked, pros and cons, picks, rankings, scorecards, head-to-heads, SWOT, a wheel, dice or a coin that picks for you, Venn diagrams.
  - A decision matrix whose weights re-rank the options; choices whose pick is sent as your answer.
  - 2×2 quadrants (named points, or numbered ones with a key below when the names would not fit).
  - Troubleshooters and wizards that ask one question at a time.
  - Forms whose questions (text, numbers, choices, scales, dates, a ranking) you answer in place and send as one message.
  - Argument maps with the reasons for and against a claim; tier lists you can rearrange and send back; this-or-that duels that find your favourite two at a time; things placed along a spectrum between two named ends; brainstorm boards whose ideas you star and send on.
- **Shopping**: products, product grids, spec sheets, price history, homes to buy or rent, shopping lists by store section with amounts, prices and what is left to buy, prices per kilo, litre or item across pack sizes.
- **Places and travel**: places on a map, one place, day-by-day itineraries with maps, directions, flights, stays, weather, world clocks, currency, departure boards.
  - A route's elevation profile; packing lists whose amounts follow the days away; a place's climate by month with the best months to go.
- **Food, fitness and health**: recipes whose servings scale the amounts and whose steps have timers, nutrition labels, meal plans, workouts.
  - Training plans over weeks with sessions to tick and the weekly load; a day's food against calorie and macro targets.
  - A breathing pacer (box, 4-7-8 or coherent breathing); lab results placed on their reference ranges; a medication schedule with today's doses to tick.
  - Bedtimes and wake-up times by sleep cycles; a pace calculator with splits and race predictions.
- **Time and plans**: timelines, agendas, calendars, roadmaps, how-to steps, checklists, countdowns, boards, status boards, go/no-go checks, week timetables, Gantt charts.
  - Timers that run alone or in sequence; parcel and order tracking.
  - A plan to approve whose steps you tick on or off before the agent goes ahead; run sheets worked back from a target time; habit trackers with streaks.
  - A time that suits several people across time zones; a date calculator with working days.
  - Content calendars of posts by day and platform with their text to copy; seasons by month (produce in season, a planting calendar, the best months for several places).
  - Shift rotas with hours and cover; maintenance schedules with what is due next by date or by use.
- **Work and business**: invoices, quotes and receipts with their totals, review findings by severity with fixes to ask for, action items by owner, QR codes for links, Wi-Fi and contacts, job openings.
  - Risk matrices, fishbone diagrams, business model and lean canvases, user personas, OKRs with their progress.
  - RACI matrices that flag a task with no one accountable; customer journey maps with an emotion curve.
  - An inbox to triage with replies to ask for; priorities scored by impact and effort (or RICE and ICE) with quick wins and big bets.
- **Numbers**: line, area, bar, stacked, pie, donut, scatter and radar charts with a table view, sortable and filterable tables with totals and CSV, KPI tiles, heatmaps, gauges, funnels, breakdowns.
  - Plotly figures in 2D and 3D; what-if calculators with live formulas; goals; experiment results with the best marked and ± std.
  - Sankey flows, histograms and box plots, waterfalls, treemaps, calendar heatmaps with streaks, values on a map.
  - Confusion matrices with precision, recall and F1; A/B tests with their intervals and significance worked out; Likert survey results as diverging bars.
  - Fermi estimates and market sizes with their ranges; things compared on one logarithmic scale; themes in feedback with quotes.
  - Forest plots of effects with their intervals and a verdict each; trade-off frontiers that show which options are worth considering; sample sizes and power for an experiment or a survey.
  - Risks as icons out of 100 or 1,000; ranked search results with their precision, recall, MRR and nDCG.
- **Money**: stock quotes, loans, budgets, savings growth, pricing plans, splitting a bill, an investment portfolio.
  - Paying off debts by avalanche or snowball; subscriptions with their yearly cost and next renewals.
  - A paycheck from gross to take-home by the year down to the hour; retirement and financial independence with the coast number; job offers by total pay over four years.
- **Learning**: quizzes, flashcards, worked solutions, explainers at several levels, vocabulary with pronunciation, translations, research papers with BibTeX, trees, resources.
  - Fill in the blanks, matching pairs, putting things in order, verb conjugations, dialogues to listen to, grading rubrics, chess positions to step through.
  - Practice problems you answer in your own words or numbers that are checked in place with hints, a worked solution and a score.
  - Network graphs of how things connect; crosswords laid out from words and clues; cycles drawn as a loop to step through; layers and pyramids; truth tables of a logic expression; how to say a word or a name.
- **Science**: tonight's sky with the moon's phase and the planets, unit conversion, formulas, a function plotter with sliders.
  - Probability trees and diagnostic tests in natural frequencies; sunrise, sunset and the golden and blue hours worked out for a place and a date.
  - The periodic table coloured by category or a property; Punnett squares with their ratios.
  - The moon's phases over a month with moonrise, moonset and the darkest nights; a telescope calculator for eyepieces and cameras.
- **Media and events**: galleries, videos with chapters, sounds, tracks, films, books and games, events with an .ics to add to a calendar, colour palettes with contrast checks, news.
  - Pictures with numbered notes; before-and-after sliders; chord charts; font pairings shown live.
  - An exposure calculator with equivalent exposures, ND filters and the longest shutter before stars trail.
  - Storyboards with their running time against a target; episode guides with ratings by season; transcripts by speaker and time that play from a tapped line; a colour contrast checker with the nearest colours that pass.
- **People and sports**: profiles, people, org charts, matches, league tables, fixtures, contact cards with a vCard, knockout brackets, family trees.
  - A team's lineup on its pitch or court; a scoreboard for a game night; a team maker that splits names into balanced teams.
- **Writing**: emails, alternatives to pick from, social posts with character counts, changes to a text.
  - Annotated text whose marked passages open a note and a suggested change, with the original and the corrected text to switch between.
  - A reference in APA, MLA, Chicago, IEEE, Harvard and BibTeX; texts to copy one by one with where each goes; fill-in templates; readability scores with long sentences and hard words marked.
- **Code**: code in tabs, commands, API endpoints, errors explained, test results, a JSON explorer, a regular expression tester, shortcuts, repositories, a log viewer, cron schedules with their next runs.
  - A code playground that runs JavaScript, Python and web pages in place.
  - Code walkthroughs whose steps light up the lines they explain; a program's run stepped through line by line with its variables, call stack and output, after a prediction of what it prints.
  - Passwords made in your browser with their strength; release notes with changes tagged and filtered; database schemas with their relations and the SQL that makes them.
  - Git graphs of branches and merges stepped through a command; a timestamp converter; a dependency audit with upgrades and vulnerabilities; pull requests at a glance with a verdict each.

How agents find the right card:

- **Agents are told what a UI is for and the kinds there are**, not a list of their names, and find the ones that fit with `find_ui`: a few words on what each part of the answer shows (and the names of any they already know), in one lookup.
  - It is searched by words (BM25) and by meaning (the shipped vectors of each UI), fused by rank.
  - It gives the best eight for a lone query and fewer for each of several parts (`queries`), a line each, with the data and an example of only the best (the first two, or the first of each part), so an agent sees what else fits without the whole of each. Another one's data is a lookup by name away.
- **With each of your messages** the app also names the three UIs its words find, so an agent hears of the one that fits without having to think of searching. In real sessions, agents told this picked the specific card (a loan calculator for a mortgage or a budget for a month's spending) more often than agents given a list of names, and added none to short answers.
- **One answer may hold a UI for each of its parts**, and a session as many as its answers need.

What you can do with a card:

- **Ticks and answers** are kept on that device.
- **Send.** A button that says Send (your pick, a quiz score, practice results, where a wheel stopped) sends it at once as your next message and shows Sent. It leaves what you are writing in the box (into the box instead when the session cannot take a message just then).
- **Missing pictures.** An entry without a picture, or whose picture cannot load, shows without one (no empty box).
- **Wrong data.** A card whose data an agent wrote in another form than the card takes (a table's rows as lists, an option's points under the option, a field by another name) is put right by the UI's own type before it is drawn. When no card can be made of it, its data shows as plain labels and values, and the agent hears of it with the next message.
- **On each card:** **Show the data**, **Copy as text** and **Full screen** (the card alone over the page, as wide as the window, scrolling when tall).
  - Under its …: **Save as picture** (a PNG of the card as it looks, in the current theme, at twice its size, named after its title) and **Copy as picture** where the browser allows it. A card with a map, a library-drawn plot, a video player or a playground's output inside has no picture buttons.
  - **Pin to a board**, first under its …, keeps a copy of the card on a board (one picked, the one changed last first, or a New board… named in place; its title changeable first), with where it came from: in replies, an app run's follow-ups, a task's History and the gallery.
- **The gallery** (`/answers`) shows every UI with an example and plays one as it streams.

#### Answer cards from a spreadsheet or a file

A table, a chart, key figures, a ranking, a histogram with box plots or values on a map can take, in place of its numbers, where they are (`from`) and what of them to show.

- **Where the data is:** a kept spreadsheet by name or id, with a tab and a range or a named range (its first row the headings), or a CSV, TSV, JSON, JSONL or GeoJSON file in the session's folder or its project's.
- **What to show:** columns by heading, `sum`, `avg`, `median`, `count`, `distinct`, `min`, `max`, `first` and `last`, `groupBy`, a sort and a limit.
  - A filter in a small language of its own (`where: "Region = 'EU' and Revenue > 1000"`): comparisons, `in`, `contains`, `starts with`, `is empty`, `between`, `and`, `or`, `not`. It is read, never run.
- **Worked out by the server** in the card's own shape (`POST /api/answers/data`), so the views are the same and nothing is retyped.
  - Files of up to 50 MB (JSON 20 MB) and 1,000,000 rows; results capped for each card (a table's 1,000 rows, a chart's 8 series).
  - What was read is kept a few minutes under the spreadsheet's version or the file's time of change.
- **Under the card**, **Data from** names the source with a link that opens it, when it was read and how much shows, with **Read again**. The card redraws when the spreadsheet is saved and when the app comes back into view.
- **Missing things.** A missing spreadsheet, tab, column or file shows as a plain message in the card. Files outside the conversation's folders, and spreadsheets made in a confidential session (for other sessions), are not read.
- **For agents.** Agents are told to use one for numbers that live in a spreadsheet or a file, more than a few dozen rows, or a card to keep; `find_ui` gives each such card's form with an example.

### Pages and screenshots

- **Pages.** Agents can answer with a page (a report, a dashboard, a mock-up), shown in the conversation as it is written, or beside it on a wide screen.
  - A turn's only page or document (a file such as Markdown, Word or a PDF too) opens by itself beside the conversation, with a full-screen button; a turn that makes several shows their cards only.
  - Before showing one, an agent can picture it as the app shows it, in the dark theme or the light, to see what would not read well.
- **Before and after.** When an agent changes how a web app looks, it shows screenshots of each screen it changed from before and after, on a computer's or a phone's screen, in the light or dark theme.
  - A reply's screenshots are one card of small pictures, one per screen under headings the agent gives (a row of them, with Show all, when there are more; a phone sign and a sun-and-moon sign mark the versions a screen has).
  - Each opens a review (beside the conversation, or over the app on a phone) with a slider or side by side, computer and phone buttons, dark and light buttons, the agent's note, Looks good and Change something, and arrows to the reply's other screens.
  - **Mark up** lets you draw on the displayed after or single image, add notes and put a copy in the draft. Open the before image large to mark it. The original stays unchanged.
- **Screenshots an agent already has as files** (taken with a script, in another browser, or given to it) it shows in the same card with show_screenshots, instead of as pictures in its reply.
  - No Chromium is needed, and it is allowed in confidential sessions.
  - The pictures are copied into the app and kept with the session (they go when it is deleted, the oldest first past 500 MB in all), so they stay after the agent cleans up its own files.
- **What an agent could not show** (screenshots, files, a page, a saved document, an app, an experiment's run) is a step of its work and no card.
  - Its line says what ("Could not show the screenshots") and opens to why, and it shows with the reply only when the turn ended without a later call making it good.
  - The app's tools read a call by their own description first (a list written as text, `paths` for `files`, a number as text), and a call that still does not fit tells the agent what the tool takes, which the conversation leaves out.

### Jobs

![The Jobs page with search, status filters and expandable project groups](guide/images/jobs.webp)

**Jobs** is on the rail (`/jobs`, with a count of what runs; [guide](guide/31-jobs.md)). It searches and filters background commands, monitors, subagents, detached work, SLURM jobs and runs of Experiments in one place.

- **Search and filters.** **Search jobs** matches words across names, session and project titles, commands, IDs, tags, queue reasons, progress and recent output.
  - **By status** opens with separate groups for running jobs, queued jobs and servers. Choose **By project** for expandable project headings. A project group includes its projects' jobs. A job belongs to its session's project or to the innermost project containing its folder.
  - Pick a status and see counts on the left or above the list on smaller screens. **Finished** shows up to the most recent 500 jobs from the last 7 days. **Failed** isolates failures. Searching before picking a status searches **All jobs**, including history.
  - The project and tag filters stay in the address (`/jobs?tag=…`, `/jobs?untagged=1`, `/jobs?project=<id>` or `none`).
- **The list and its rows.** The list shows each job's state, progress, time left, queue reason or result as available.
  - Open a row to see its session, command, dependencies and live output beside the list or in a sheet on smaller screens. Press **Esc** to return.
  - Its ⋯ menu also opens the session or run, changes tags, stops the job after asking, or removes a finished job from the list. **Clear history** clears all finished jobs after asking.
  - **Timeline** plots running and queued jobs and their dependencies with the same search and filters.
- **Servers.** Long-lived dev, API, notebook and model servers appear with their project and have no finish estimate.
  - **Move to Servers** or **Move to Running** (`POST /api/jobs/:id/server`) changes whether the job keeps its session working.
  - On Linux, Hydor also recognizes a process left behind after its parent exits as a server if it listens for TCP connections only on this computer (loopback), as some preview proxies do.
- **Tags** name the broad kind of work (experiments, data-collection, builds…), each piece of work tagged on its own.
  - Agents tag each job (`job run --tag`), reusing the tags in use (`job tags` lists them, then the broad ones not used yet; `job tag` changes the tags of any work): up to 3, in lower case with hyphens, with the first one used by the tag filter.
  - A run of Experiments is always tagged experiments; other work with no tag gets one the helper model picks for it (never for work of a confidential session).
- **Starting jobs.** Agents run long work with `job run` (`--after` another job, `--queue`, `--eta`), as you ask in plain words, and `job adopt` shows work that is already running without restarting it (not on Windows).
  - Adopted Claude Code background tasks are shown once as jobs on macOS and Linux, with progress and output retained.
- **Work left running** (started with `setsid`, `nohup` or a trailing `&`, also through the keys tool) needs no command.
  - Hydor marks every process an agent starts and adopts the top-most one that outlives the agent's command and leaves its process tree, as a job of that session, named by its command with its folder and its output when it writes to an ordinary file.
  - It works on Linux and macOS; not for work on another computer over ssh, in a container or as a systemd service, not started before this, and not helper daemons such as gpg-agent, ssh-agent, git's own background upkeep or ssh's shared connections.
  - It ends as Ended, and one that ends within a minute of being found leaves no row in Finished.
- **SLURM jobs** that an agent submits with `sbatch`, on this computer or on a cluster over ssh, are found in the commands it ran (a script it writes and then runs in the same command included, here or copied to the cluster) (by the ids they print, confirmed on the cluster, or else from your queue there for the minutes the command ran) and followed as jobs of its session.
  - They show waiting with SLURM's reason in words, running, done, failed or stopped with why, an array as one job.
  - Each says where it runs ("SLURM 4815162 on hpc"), its panel shows the end of its output file, and **Stop** cancels it with `scancel`.
  - Hydor asks each cluster about once a minute with this computer's ssh keys; one that can't be reached keeps its jobs as last seen, for up to 3 days.
  - `job slurm ID...` (`--via 'ssh host'`) adds those sent out of sight, and runs of Experiments are not listed twice.
- **A session whose jobs**, found work, SLURM jobs or runs still wait or run shows as working ("Working · 1 in background"), not Ready, also after its agent has stopped, and its Finished notice waits for them. Servers under Servers do not count; a Hydor subagent whose job runs counts as a running subagent for its lead.

### Notifications, the Inbox and the Outbox

![The inbox: what waits on you, from every session](guide/images/inbox.webp)

- **Notifications** when a session finishes, fails or needs you: in the app, as a system notification, or as a push notification on your phone with the app closed.
  - Finished means nothing it started still runs: while its background tasks, such as a command or a monitor, or its subagents are still at work, the notice waits until they end.
  - A desktop app shows the system's own notifications, with its window in front, behind or closed, none for the session you are looking at, and a click opens the session.
  - Agents and apps' steps can also send you one themselves (notify_user) for what cannot wait.
  - A plain yes-or-no approval has Approve and Deny right on the notification (where the browser shows buttons; a desktop app's have none: click to open the session).
- **The Inbox** collects requests across sessions, scheduled tasks and machines. Filter by project or kind, then open one to answer a question, fill in a form or approve a request beside the list. On a phone, go back to the list after reading. **History** shows recorded Outbox calls you sent or dropped.

![The Outbox at the top of the Inbox: an email an agent wrote, held for your OK, with Send and Drop](guide/images/connections-outbox.webp)

- **The Outbox** holds the calls held for your OK, one card each, as a draft you can change (an email as To, Cc, Subject and Body; a chat message; a post; else the tool's fields).
  - **Send**: Hydor makes the call, the session shows its answer and its agent hears it with your next message. **Drop** removes it; **Send all** is for one session.
  - They notify you like approvals, wait over restarts and are kept 30 days.
- **Suggestions in the Inbox** (Settings → Capabilities → Inbox, `GET/PUT /api/suggestions/…`, `hydor settings`): a few cards a day under Suggestions on the Inbox page, off until you turn them on (the Inbox offers them once, with Turn on and Not now).
  - **Kinds of card:**
    - a **Pick up**: a session that ended on a question or failed, a to-do left undone, a branch with changes and no pull request;
    - a **Heads-up**: a run in Experiments or a job that ended, a scheduled task that failed twice, a pull request whose checks fail, a usage limit that resets;
    - a **Related**: a new page that bears on a project, found with the app's own search, with its link and why it matters;
    - a **Reminder**: what you said you would do, and plans with a date in your memory notes.
  - **From suggestion to outcome.** Open a card to inspect the source and time. Answer up to three optional questions. Review & delegate puts the message and answers on the start page to edit. Sending it links the session. Open, Snooze and Not useful remain available before delegation.
  - **To do, Working, Needs attention and Done.** Select a task for recent messages beside the list (below it on a phone). By default you mark the result done yourself. You can choose a sent Outbox email, a merged pull request, a successful experiment or a successful background job in that session as the completion check. An idle agent alone never completes a task. Done keeps the latest 50 with evidence and Reopen. Untouched suggestions fade after a week.
  - **When it runs.** A pass runs on weekday mornings (08:00 initially), after a day away or with Run now. Check for new activity adds checks for changes every three hours. A separate switch includes mail, calendar and meeting notes in reminders. Both start off. Connected excerpts can go to the selected model. A pass containing them skips web searches.
  - **How it works.** Code builds a digest first, with no model: recent sessions (how their last turn ended, questions and to-dos left, branches without a pull request, what you said you would do), runs in Experiments, jobs, scheduled tasks that failed twice, pull requests, memory notes about plans and dates, and the projects with recent work.
    - One question to the helper model (or a Custom model you pick) turns it into at most five cards, with completed cards and those you marked not useful (with your reasons) as examples; for Related it may run up to three searches.
    - A card can only point at something in the digest, never at a path or link the model made up.
  - **Cost and privacy.** A day with nothing to say asks no model. Each pass has a cost cap ($0.25 at first) that the digest is cut to fit, shown with the cost beside the switch. Confidential sessions, what they started and the browser are never read, and nothing suggested within 30 days is suggested again.
  - **Not Inbox items.** Suggestions wait on nobody, so they stay out of the Inbox's count, of notifications and of what agents read with `GET /api/inbox`. Settings shows completed tasks out of suggestions shown for each kind.

### Phone, chat apps and sharing

![Settings, Use on your phone, served on the tailnet: the address, Stop serving and the QR code to scan with the phone](guide/images/devices-phone-serve.webp)

- **Use on your phone** (Settings → App → Use on your phone, and `hydor machines phone`): the app on your own phone, privately, with Tailscale.
  - **What it checks.** Whether Tailscale is installed (looked for on PATH and where its installers put it on macOS, Windows and Linux), running and signed in, and this computer's name on the tailnet.
  - **Serve it on my devices** publishes the app with Tailscale Serve over HTTPS to the devices signed in to your Tailscale account only (never Funnel, which is public), in the command line the installed version takes (from 1.52, and the older one). The server accepts that address by itself (kept beside ALLOWED_ORIGINS, no file to edit).
  - **On the phone.** The address shows with Copy and a QR code that opens the page on the phone. That page walks it through Add to Home Screen (Safari's Share on an iPhone, which notifications need there; Install where Android's browser offers it), Notify this device and Send a test to that phone only.
  - **When something is in the way** it comes with one thing to do:
    - Serve or HTTPS certificates not on in the tailnet (Tailscale's link, as a button);
    - Linux wanting you to be Tailscale's operator (the command to run once);
    - something else published at that address (served on port 8443 instead, the other left alone);
    - Funnel turned on by hand (flagged).
  - **Stop serving** undoes exactly what was done, from a record kept for it. While it serves, the links the app hands out (chat apps' Open in Hydor, links agents give to sessions and kept pages) start with that address unless ALLOWED_ORIGINS names one.
  - Agents can serve it only through a card each time, Full access too. Desktop apps offer it in their welcome tour (Use it on your phone too?, skipped with one click).

![Settings, Chat apps: Telegram's steps open under its row, with Discord and Slack below](guide/images/devices-chat.webp)

- **Chat apps** (Settings → Chat apps): your agents in Telegram, Discord, Slack or Matrix, each through a bot, app or user of your own.
  - **Set-up:** a Telegram bot from @BotFather, a Discord bot from the Developer Portal, a Slack app from a manifest the app gives you, with the exact scopes, a Matrix user on your own Synapse or another homeserver with its access token. Only the chats you link with a one-time code can use it.
  - **Messages.** A message starts a session or goes on with the chat's own, and its reply comes back when the turn ends (formatted for the app: Telegram's HTML, Discord Markdown, Slack mrkdwn in blocks, Matrix HTML; in up to ten messages when long; "typing…" in Telegram, Discord and Matrix, an hourglass in Slack while it works).
  - **Questions and commands.** A yes-or-no question comes with buttons that answer it (✅ and ❌ reactions in Matrix, which has no buttons). /new, /sessions, /stop and /status steer it (slash commands in Discord, /hydor in Slack, typed after ! in Matrix), and every session's notices can come too.
  - **Photos, files and voice messages** come with a message (a caption with them, an album together).
    - They are fetched within each service's limit (Telegram's 20 MB for bots, 25 MB from Discord and Slack, 50 MB from Matrix; one too big is said plainly), saved in the folder of the session they go to under their own names (never outside it), and passed on as the message box's attachments are (pictures to look at, files by their paths).
    - A voice message is turned into words with Settings → Voice's speech recognition (its recording stays in the folder; without it the recording goes as a file and the chat says how to turn it on).
    - What files hold and what is forwarded from someone else reach the agent marked as outside data.
  - **Your own agents.** /as and an agent's name starts a session as one of your own agents (Discord completes the name; /hydor as in Slack), /agents lists them with buttons, a standing agent takes the chat into its own conversation, and New sessions as makes one of them every new session's agent. New sessions use Claude Code, Codex or Custom (until you pick one, the first signed in).
  - **Channels.** In Discord, Slack and Matrix a channel or bigger room works too, when the person who linked it mentions the bot. When a Matrix room enables encryption, the bot stops reading messages and sending replies, notices and approval requests there. Switching homeservers requires a new token. Hydor keeps the current connection until it verifies the replacement.
  - **Connection.** The app connects out (it asks Telegram and the Matrix homeserver for messages, opens Discord's Gateway and Slack's Socket Mode WebSockets itself), so none needs an address on the internet; the tokens are kept in the vault.
  - **Slow services.** Connect refuses a token only when the service says no to it. When Telegram, Discord, Slack or the homeserver is slow or not reached, the token is kept, the row says Connecting… and why, and the bot connects by itself once the service answers (a Telegram bot taken by another program is said too).
- **Share to Hydor.** The web app installed on Android (Chrome, Edge) or on a computer (Chrome, Edge) is in the system's share sheet.
  - A photo, a file, a page or text shared from another app opens the start page with it in the message box (the words and the link as text, the files as attachments, up to 25 MB), for you to add a word and send. It works signed in only.
  - Safari on iPhone and iPad takes no shares from web apps: the chat apps take photos and files there, and a Shortcuts shortcut can open the start page with shared text (/?prompt=).

## Shipping the work

Pull requests, review, sharing and exporting what a session did.

Source-control account details and pasted tokens use the existing encrypted vault; the GitHub CLI keeps its own credential store. Legacy records migrate atomically after unlock, and locked, unreadable or conflicting records remain unchanged. Loading failures offer **Try again**. Rolling back to an older app requires its compatible backup and complete recovery keys; migration does not erase historical plaintext in old database pages or backups.

- **Open a pull request** on GitHub or Gitea from a session's branch, with a description written for you by the helper model. Its state and checks show in the sidebar.
- **Pull requests and issues as chips** in replies and in your messages: a link to one on GitHub or Gitea, or a `#123` in a session whose folder is that repository, shows its state's icon and colour (open, draft, merged, closed), title, number and checks, and opens its page. The host is asked by the server with your source-control accounts and the answer kept for a few minutes; without an account the plain link stays. A link to another session of the app shows as a chip with its title and a dot while it is at work.
- **Review what a branch changes** file by file, mark files viewed, and let a guide put them in an order that is easy to read, with a note on each.
- **Share a session** with a read-only link that ends when you want.

![A read-only link just made for a session: the link, shown once, and the links that work now](guide/images/devices-share.webp)

- **Export a conversation** from the session's menu: as a Markdown file, copied as Markdown, or as a kept document to edit, print and share. Also `hydor sessions export` and `GET /api/sessions/:key/export?format=md`.
  - It holds the title and date, your messages and the replies in order, a turn's steps as one line, files handed over by name, answer cards as text and tables, and Mermaid and maths as written.
  - In the document, your pictures and the handed-over ones are included too.
  - A confidential session's export stays on this computer.

## Around the agents

The places beside the conversation: files, Git, preview, terminals, scheduled tasks, usage and the computer's own monitor.

### Files

![The Files page with Places beside the open folder](guide/images/files-git-files.webp)

- **Places to start from**: recent files, home, pinned folders, your projects' folders, the folders sessions worked in, the trash.
  - Each folder shows as a list with dates, sizes and git status (folders open in place, as a tree) or as tiles with pictures.
  - On a computer, expand folders in **Places**, open folder tabs with **+** and go back or forward in each tab. Each keeps your filter, selection and scroll position while the app is open. The pencil lets you type a path such as `../notes`.
  - On the Files page, click to select and see details, double-click or press Enter to open. A tap still opens on a phone. Press Space for a read-only preview, then use the arrow keys to browse. The inspector links a saved page to its source session when available.
  - Sort, filter by name, drag to move (Alt copies) or upload. Cut, copy and paste files between folders in this window without changing the system clipboard. Save edits before moving a file.
  - **New session** puts up to 20 selected files and folders in the message box by path. With nothing selected, **Use folder** sets the working folder for the new session.
- **Each file or folder's menu:**
  - start a session with it (named by its path, nothing uploaded);
  - add it to a project (a file is copied into its folder, a folder joins those it works with);
  - rename, duplicate, move or copy to a folder;
  - download (a folder or several as one .zip);
  - delete to a trash with Undo and Put back.
- **One search** finds names and text inside files, under a folder you pick, by kind.
- **The editor** has Markdown and HTML preview and diffs, quick open, and uploads.
  - Changes not saved are kept per file while the app is open (undo history, cursor and scroll too, also across Preview and Changes), with a dot on the file's tab and a Save / Don't save / Cancel question before closing it.
  - CRLF files are saved as CRLF. There is a right-click menu, Go to line, a status bar (line and column, language, indentation, line ends, wrap) and a shortcuts list.
  - Above every open file (Word, Excel, CSV and LaTeX too) its path is a row of links: Home, then each folder going to it in Files with the next step picked, "…" for the folders between, the file's name showing it in its folder. In the window over a conversation the folder opens in that window, with ‹ back to the file.
- **Ask**, beside an open file, has an agent change it or answer about it.
  - Unsaved changes are saved first and the conversation stays beside the file.
  - The editor takes in each change as it is written (every second while an agent works), the changed lines tinted for a moment and your place kept.
- **Word, Excel, CSV and LaTeX files** open in the app's own editors and save back to the same file.
  - A CSV's untouched rows and cells keep their exact text.
  - A LaTeX file brings the chapters and bibliography it reads and typesets among its folder's pictures (read only to TeX), writing only the files that changed.
  - A Word or Excel file says first what the editor doesn't keep (headers and footers, comments, charts…), offers to save a copy instead, and its first save keeps the old file in the trash.
- **A PDF's Fill & sign**: its form's fields to type in, tick and pick over its pages, text, ticks, crosses, dates and signatures (saved ones, or drawn there) put anywhere with a click and dragged into place, saved as a copy beside it or over it.

![A JSON Lines file as a table: its kind, rows and size above it, the search box and Filter, and the page controls below](guide/images/files-git-table.webp)

- **Data files open as tables:** Parquet (Snappy, Zstandard, gzip, Brotli or LZ4), Arrow and Feather (LZ4 or Zstandard, files and streams), JSON Lines and CSV and TSV files over 1 MB (a smaller one opens in the spreadsheet editor, one click from its table), also the data files of Hugging Face datasets.
  - A file is read a page of rows at a time and only the columns shown, never whole, so one of a gigabyte opens in a fraction of a second (a text file is counted in the background).
  - Click a heading to sort, add filters by column and operator or search every column, with a bar and a percentage while the server reads the file through for it (a filter shows rows as they are found; a table of more than a million rows is sorted for its first 10,000 rows, and says so).
  - A Columns panel gives each column's type, empty and different values and a small histogram (or its commonest values), sampled from parts spread through a file of more than 3,000,000 rows.
  - Lists and records show folded to a line and open as a tree of folds.
  - **Ask about this data** starts a session with the file attached and its shape in the message box.
- **Jupyter notebooks** open and run, with Ask beside them as for other files.
  - New → New notebook starts one (an empty .ipynb opens as a new notebook too).
  - Saved outputs show as Jupyter shows them, with a progress bar at its last state, and Jupyter kernels registered from a virtual environment are offered as environments to run in.
- **Videos** play in the app's own player (seek with a preview of the time, speed, loop, picture in picture, full screen, keyboard shortcuts, double-tap to skip on a phone), streamed in parts so they start at once and seek anywhere.

### Git

![The Git sidebar with the repository, branch, sync status and files in the commit](guide/images/files-git-repos.webp)

- **Your repositories** (those sessions worked in, and any you add: a folder on this computer, which can start a repository, or a clone from a link) with what changed and one Sync button.
  - Sync brings in and sends up commits, asking in plain words how to put them together when both sides moved on (your commits on top, or a merge).
- **The Git sidebar** groups changes by what goes into the commit. Open the repository picker to find a repository by name or folder. On a phone, tap the repository and branch to open the sidebar.
- **Commit from the app.**
  - Pick the files, see each diff unified or side by side, put back one part of a file.
  - Have the message drafted from the changes.
  - Amend the last commit while no remote has it, commit and push in one go.
- **A merge or rebase that stops on conflicts** lists the files to settle, with Continue, Stop or an agent to resolve them.
- **History and branches.** The history is a graph with branch and tag labels and a search; a commit can be explained by an agent, reverted, tagged, branched from or undone.
  - Branches to switch, merge, compare, rename, publish and delete (saying which commits would be lost).
  - Stashes to look inside, apply and drop.
- **A tour.** The first time you open the page, a short tour for people new to Git explains what Git is and lights each part in turn (your repositories, Changes, Commit, Push and Pull, History, Branches, asking an agent); **Show me around** starts it again.

### Preview and Terminal

![Preview: the web apps running on this computer on the left, and one of them shown live on the right, with the address bar, the screen sizes and the mark-up button above it](guide/images/files-git-preview.webp)

- **Preview**: the web apps running on this computer (dev servers, told apart from APIs and databases, with their project, page title and framework), shown inside the app at a computer's, tablet's or phone's width with an address bar, back and forward.
  - Behind Cloudflare the page is framed directly at Hydor's own name on port 8443, with nothing to set up.
  - Where the browser can't reach the preview port any other way (behind a tunnel or a proxy with one hostname), the page runs in a browser on this computer and streams to Preview live, to click, type, scroll and tap in (with a key row on phones), or as still pictures.
  - A screen goes to a new session as a picture, with a question.
  - **Mark up** (the pen button) picks parts of the page, draws on it and writes notes, then starts a session in the dev server's folder with the picture with the marks and each part's selector, words, HTML and source file and line.
- **Terminal**: real shells that survive reloads and server restarts, with suggestions as you type (from your history, branches, scripts and folders, or written from a plain description) and an extra row of keys on phones.
  - The page and bottom panel share a scrollable tab strip. Switch shells without losing output or a partly typed command. Double-click a tab or press F2 to rename it. Names and working folders remain intact on hosts without a UTF-8 locale. On a focused tab, use the arrow keys, Home and End to switch or Delete to close.
  - A link a program broke over several rows opens and copies whole, and a terminal the app opens for a sign-in (an MCP server's, say) comes taller.

### Scheduled tasks

![The New scheduled task form: name, agent and folder, the pickers, the prompt, When and Each run](guide/images/tasks-form.webp)

Scheduled tasks are agent work, by any agent (Custom included), that starts on a trigger.

- **Messages sent later.** A task of its own kind made from a session's **Send later**: it posts your words into that session, as your own message and word for word (no wrapper, no run history), once or on a repeat until an end date; it shows in the list with a **Message** mark and its session's name, and is changed in its session.
- **Triggers.**
  - A time of day in your time zone, every few minutes, once, or a cron expression.
  - When a webhook is called.
  - When a watcher sees a change: new items in a feed, a page or a value in JSON changing, new files in a folder, a command's output, new email in a connected mail account, new items in a connected app, or a set time before each event in a connected calendar.
  - Watchers check without a model and wake the agent only then.

```mermaid
flowchart TD
  A[Trigger: time, webhook or watcher] --> B[Watcher checks without a model]
  B --> C{Something new?}
  C -->|no| D[Nothing starts]
  C -->|yes| E[Agent run starts with the item as outside data]
  E --> F[Run reports how it went]
  F --> G{Anything to report?}
  G -->|no| H[Stays quiet]
  G -->|yes| I[Notice, failures always tell you]
```

- **Model.** A task's Model menu offers Automatic first, as the start page does (Best, its agent moving itself to Max when a problem proves too hard), when Lead with subagents is on and the program has tiers, and not for a confidential task.
  - A new task starts on it and a saved one keeps its model. A task an agent makes from a conversation on Automatic (or turned from such a session, or an agent's schedule, unless that agent names a model) starts on it too.
  - In a terminal and the API: `hydor tasks … --model auto`, and `"auto"` as a task's model.
- **Watching email.** New email starts one run per email (at most 10 a check, the rest summed up in a line), with the email as outside data and its attachments saved in the task's folder, and never the same email twice.
- **Watching a connected app.** A watcher calls one of the account's tools that only looks (never one that sends, changes, deletes or pays), as the Outbox does, at each check.
  - Try it shows its answer and where the items are in it (the first list of records, told apart by an id, a key or an address, both changeable).
  - Starting points fill in the tool and its fields for a CRM's new contacts or deals, a drive's new files, new tickets, issues, payments and more (from the account's own tools).
  - `{{now}}` or `{{now+2d}}` in a field stand for the time of each check.
  - Each new item starts its own run with the item as outside data, at most 10 a check, never twice, across restarts too.
- **Watching a calendar.** "Before each event" starts a run 15 or 30 minutes or an hour before each event, or the evening before at a set time, for events with a title or with other people if you like, following an event that moves and skipping one cancelled.
  - A signed-out account, a tool gone or an answer that changed shows on the task and starts no run.
- **Making one.** Ask in any conversation ("remind me Friday at 9", "every Monday summarize…") and confirm the task in a card; or start from an example, or turn a session that worked into one. A task can also run one of your apps, with the answers you set (a webhook's call or what a watcher saw filling them in), made from the app's Runs.
- **Each run reports how it went.** Its history keeps the outcome, a summary, the cost and the session (or the app's run), and runs again with the same input.
  - Runs with nothing to report stay quiet, failures always tell you, and failures in a row pause the task.
  - A task no longer needed goes by itself: a one-off after a run that went well (one that failed stays, paused, to run again), and one whose run finds its job done (what it waited or watched for happened, as its prompt said to stop then) ends it with `report_outcome`'s end and says so. Agents delete tasks nobody needs rather than pausing them.
- **Test without sending** runs a task as it would run, but keeps every call that would send, post, delete or pay as "would have sent" (listed in the run's history and its session) and makes none of them.
- **Missed runs.** A run the computer was off or asleep for runs at the next chance; the desktop apps keep the computer awake from a few minutes before a run is due until it starts.
- **Webhooks** can require a signature, skip repeated deliveries, filter on the payload, and wait for the reply (`?wait=60`).
  - [**Webhook concurrency**](guide/12-tasks.md#webhook-concurrency) uses a field like `{{body.pull_request.number}}` to run different subjects in parallel. Calls for a busy subject can queue in order, keep only the latest waiting call, or be skipped. The queue survives a restart, and the task editor shows recent delivery dispositions.
- **Move to another machine.** A task, an agent's schedule or an app's can move to another machine (its ⋯ → Move to another machine…, or the right-click menu in Schedules, once there is another machine this one can open; not for a board card's refresh nor a task that posts into a session).
  - Pick the machine, the project or folder it works in there and the agent it starts as. Hydor says what it needs there, with a mark each (there, worth knowing, stops it).
  - A project, folder, agent, app, watched folder or watcher's account that is missing stops it; a sign-in, a key, a time zone, a webhook address or a command only warns.
  - It is made there paused, taken away here and only then turned on, so it never runs on both. Its notes, watcher state and last 50 runs go along; the sessions it started stay.
  - One running now doesn't move, and a copy that could not be taken away is deleted again.

![Schedules with upcoming work and the selected schedule’s details](guide/images/tasks-week.webp)

- **Schedules** opens from Agents or search. Browse **Agenda**, **By agent** or **History**. Find a schedule by name or project, check a run and edit the schedule on the page.
  - The calendar includes scheduled tasks, agents' and apps' schedules, board cards' refreshes, watchers and webhooks, on a week or a month in your time zone.
  - Each run that happened is a block at its time coloured by how it went (opening its session or its app run); the runs to come are drawn faintly with their names.
  - What runs more than eight times a day, watchers and webhooks show as one band a day with counts; five at once are gathered under "+N". Each day shows its cost, and there are filters by kind.
  - A list of them all has the last result, the next run, a pause switch, a delete button (not for a board card's refresh, which is stopped on its board) and a link to where each is changed.
  - A right-click on a calendar entry or a list row opens a menu to edit, pause or turn it on, move it to another machine or delete it, and a tapped entry's card has the same buttons. On a phone, a day at a time.
  - An agent's page, built-in agents' too, lists its schedules with a pause switch and a delete button each, and a saved task's form has Delete.
- **Resume after usage limits.** Sessions stopped by a usage limit can continue by themselves when it resets (quietly, with a line saying whose limit it hit, all your signed-in accounts of that agent or one by name, which one and when, while Resume after usage limits is on). One you stopped yourself never does.
  - One continued as soon as usage was back that stops at the limit again tries again 15 minutes later, and says so.

### Usage and what is kept

![Usage: how much of each plan you have used, and when it resets](guide/images/usage.webp)

- **Usage** shows how much of each plan's limits (Claude Code, Codex, Grok Build and Antigravity CLI, each account) you have used and when they reset, what the same work would cost through the API, and activity over time.
  - Select the last 24 hours, 7 days or 30 days. Choose a bar to inspect one hour or day and break down its costs by program, model or project. If you switch programs during a conversation, **Usage** and **Activity** count each part under the program that ran it. Unidentified ACP programs appear under **Other agents**. These estimates use API rates for input, cached input and output. They exclude tokens without a known price and do not represent subscription charges.
  - Choose **Plan limits** at the top to jump to the full-width section below **Breakdown**. Compare each account’s usage and reset times or search by program, account name, email or plan. **Details** opens the additional charts when available.
  - **Refresh** picks up the plan name Codex reports with your limits. **Usage** and **Settings → Agents → Accounts** show that plan even if your sign-in still lists the old one.
  - Antigravity CLI's is read when you look, as Google asks, and its card links to Google's page when Google wants the account verified.
  - Activity can be for every agent or one (Custom and the ACP agents by name), every model or one and every project or one (the sessions in no project too).
  - It covers today, this week, this month or this year so far, against the period before up to the same point, with a bar for each day, week, month or year.
  - **Agent time** (the hours the agents worked, a session's Hydor subagents included) and **Work per prompt** (agent time for each message you typed; scheduled runs, app runs, messages from other sessions and subagents' replies are not prompts you typed, though their time counts) have tiles, charts and table columns, and **By agent** and **By project** show agent time. They count from when the app first read them, which a line on the page says.
  - **Pull requests** (when the app knows any from sessions): opened, merged, the share of the closed ones that were merged and the median time from opened to merged, against the period before.
  - **By project** lists each project's sessions, agent time, lines, tokens and API cost, the costliest first and the sessions in no project last, each opening its models (their sessions, tokens and API cost).
- **Every session is kept**, whatever the agent's own program does: Claude Code is told to keep its conversations, and the app keeps its own link to every conversation file (no extra disk), so one that gets deleted comes back.
  - Sessions nobody used for a year are deleted (Settings → General → Delete inactive sessions: on or off, and how long); pinned and busy ones stay, and their numbers stay in Activity.

### System, settings and MCP

![Monitor with resource readings, detailed charts and shortcuts to sessions and processes](guide/images/files-git-monitor.webp)

- **System** shows the computer’s resource use and the sessions, terminals and local web apps running on it. Filter by name, folder or port and open an item directly. Choose a reading to inspect it in Monitor.
  - **Monitor** shows live CPU, memory, GPU, disk and network charts. Jump to a session’s resource use or search the busiest processes by name, command, user or process ID.
- **Each session's share of the computer**: its programs (the agent's, the commands it runs, the servers it starts) with their CPU and memory, in its Info and in Monitor.
  - On Linux, Settings → General → Limit each session puts each session in a systemd scope of its own with at most that much memory and so many processors, so a program that runs away is stopped alone, never the app or another session.
- **Search settings** finds both sections and individual options. Choose a result to jump to the control. The directory keeps appearance, language, motion and text size at the top.
- **Settings**: sign the agents in and out from the browser, and manage MCP servers, skills, plugins, Agent Guidelines and the CLAUDE.md / AGENTS.md instruction files.
- **MCP servers** (Settings → MCP servers): add a command, HTTP or SSE server to Claude Code, Codex (through their own commands) or Custom (kept by Hydor, so no other program is needed), edit and remove Custom's, and **Check connections**.
  - An HTTP server that answers with OAuth details shows **Needs sign-in** for Custom. **Sign in** runs the same browser flow as connected apps (discovery, dynamic client registration or a client ID of yours), keeps the tokens sealed in the vault, adds them to requests itself, renews them, and asks to sign in again only when renewing fails.
  - This also covers the servers Custom reads from Claude Code, Codex and `.mcp.json`.
- **An MCP server of its own** with revocable tokens. Choose sessions and offered apps, or give an agent only `search_project_memory` and `read_project_memory` for the notes, wiki and documents of one project. A memory token cannot call session or app tools.

## In a terminal

The `hydor` command does everything the app does, from a terminal.

![The hydor command: its welcome box, and the menu that opens when you type a slash](guide/images/terminal.webp)

### The chat

- **A conversation in the terminal's own history.** In a folder, `hydor` opens a conversation with an agent (no full-screen mode, so it scrolls, copies, and works over SSH and in tmux).
  - **A welcome panel**: the version in its top border, the folder on its git branch, program · model · mode, the mode in red when the agent acts without asking.
  - **The conversation**: your messages, and the agent's text as it streams with its Markdown drawn for a terminal (headings, lists, quotes, tables aligned when they fit, links with their address, code never re-wrapped).
  - **Each step on one line** with what matters of its result (lines added and removed, the time a command took, its exit code and the first line of its error). Thoughts are one line (`--thinking` for all of them, `-v` for each step's output).
  - **Subagents** starting and finishing (Claude Code's own subagents in the background too, while they work and as they end), tier notes, and each turn's end (time, cost, model, subagents).
  - **Only a few lines at the bottom change** while the agent works: the text being written, the step under way, the subagents at work, a coloured spinner with the time, and the input line. Nothing printed above them ever changes.
  - Widths follow the terminal, wide characters and emoji included, and are redrawn on a resize. True colour where the terminal has it; `NO_COLOR`, `--no-color` and pipes turn colours off.
- **The input** sits between two thin rules with a status line under it (folder and branch, model and mode, the cost so far).
  - A menu opens as you type and keeps up with every key: `/` lists the commands with what each does (the chat's own, then the program's); `/model`, `/mode`, `/effort`, `/agent`, `/subagents` and `/open` list their values; `@` finds the session's files loosely (`mdl` finds `model`), browsing a folder when you end with `/`.
  - Grey suggestions from your earlier messages (→ takes one, Alt+→ a word; the **Terminal suggestions** setting) and Ctrl+R to search them.
  - Pickers with a highlighted row for sessions, models, efforts, modes and agents; history (the last 500); several lines (Alt+Enter, Ctrl+J or a `\` before Enter); pastes whole; and word moves and deletes.
  - `!command` runs a shell command in the session's folder with the terminal handed over, so interactive programs work (the agent does not see it).
  - While an agent works, Enter joins the running turn or waits for it to end, as **Sending while an agent works** says (`/queue` and `/now` decide for one message). Asking the agent to change either device setting changes the chat too.
- **Approvals and questions.**
  - Approvals are answered with a key (`y`, `n`, a choice's number) or denied with your own words.
  - Questions have numbered choices, several picks or your own answer; forms go field by field, files by their path.
  - What an agent's browser waits for (a login, a payment, an address or a button to allow, a page's pop-up question) comes as a card with keys (`y`/`n`, or `o` to open the session in the app, `d` done, `n` can't).
- **Commands.** There are commands for a new session, another session, the model, effort and mode, your agents, subagents, tiers, usage and cost, copying the last reply (`/copy`, over SSH and in tmux too) and clearing the screen.
  - `/hydor <command>` runs any of the commands below inside the chat, with its own menu; any other `/command` goes to the agent.
  - `hydor -c` carries on the folder's latest session, `hydor resume` picks one.

![The picker hydor resume opens: a numbered list of your latest sessions, each with its folder, and a line to type in to narrow the list](guide/images/terminal-resume.webp)

### Scripts and verbs

- **`hydor run` for scripts**: one request, followed until the work is done (subagents' replies, Claude Code's own subagents in the background, and the turns they wake included; a dev server left running does not hold it up).
  - The reply goes on stdout and progress on stderr; `--json` (the reply, cost, tokens, turns, subagents) or `--stream-json` (each change as it happens), `--timeout`.
  - Exit codes are for done, failed (a usage limit named), bad usage, an answer needed (an approval, a question or what the agent's browser waits for), a time-out and Ctrl+C.
  - A message can be piped in. Run by an agent inside a Hydor session, the session it starts is that session's Hydor subagent (under it in the sidebar, in its permissions and spending cap).
- **Everything the app does is a command with verbs**, grouped in `hydor help`:
  - sessions: search, rename, archive, pin, snooze, move, fork, goal (set, look at, start, answer, give more to, add a rule, pause, clear), share, changes, commands, the queue, delete; marks show what each is doing;
  - projects and their documents, guidelines, agents, memory (notes, forgetting and restoring, your profile), skills, plugins, MCP servers;
  - the vault's keys (a value is never typed as an option or printed);
  - the inbox and the Outbox (send a held call as it is or with fields changed, or drop it);
  - what happened while you were away (`hydor away`, and `seen`);
  - experiments, scheduled tasks, apps, files, connections and accounts, machines, models, tiers and plan usage.
  - Each takes ids, the start of an id, or names, asks before removing, and has `--json`.

![The settings browser hydor settings opens, in the App → General section: each option with its value, and the keys at the bottom](guide/images/terminal-settings.webp)

- **Settings, search, guide, pages and API.**
  - `hydor settings` reads and changes every option of the Settings page (`list`, `get`, `set`, `run` for buttons, `open`; alone on a terminal it is a browser of the sections and their options).
  - `hydor find` searches everything the search box does, `hydor guide` reads the guide, `hydor open` gives any page's address (`--browser` opens it, for what only a page can do), and `hydor api` calls any endpoint.
- **Tab completion** for bash, zsh and fish (`hydor completion install`): commands, options and verbs, and what they take (session keys with their titles, models, agents, projects, skills, settings, folders…).
  - `hydor help` is grouped, one line a command, with `hydor help <command>` for its usage, options and examples.
  - A mistyped command, option or verb gets "did you mean"; errors are red.

### Installing and reaching it

- **It starts this computer's Hydor** when nothing answers and leaves it running. Another computer's is reached with its address and an access token (`--server`, `--token`, or `HYDOR_URL` and `HYDOR_TOKEN`).
- **The installer** links it into `~/.local/bin`, and the Docker image has it.
- **The Mac app** puts it on your PATH by itself at every start (a link in `~/.local/bin`, `~/bin`, `/usr/local/bin` or `/opt/homebrew/bin`, or `~/.local/bin` with one line in your shell's startup file), running the app's own Node.js and opening the app when it is closed.
- **The Linux and Windows desktop apps** do the same at every start, with no password and no question.
  - On Linux a small `hydor` file in `~/.local/bin`, `~/bin` or `/usr/local/bin` (or `~/.local/bin` with one line in your shell's startup file), placed before the .deb's own `/usr/bin/hydor`, which opens the window.
  - On Windows `hydor.cmd` in your WindowsApps folder (or `%LOCALAPPDATA%\Hydor\bin`, added to your PATH).
  - Another `hydor` already on your PATH is left alone.
- **Plain characters where symbols cannot show** (the Linux console, a locale that is not UTF-8, the old Windows console): the command draws with plain characters, `+-|` for the box, `>` for the prompt, `*`, `+` and `x` for marks, HYDOR for the logo.
  - `HYDOR_ASCII=1` turns it on anywhere and `HYDOR_ASCII=0` off; output to a file or another program keeps its symbols unless it is set to 1.

## Everywhere

The desktop apps, how the app looks and finds things, how it teaches itself, updates, several machines, cloud boxes and the password.

### Desktop apps

![The first page of the welcome tour: Welcome to Hydor, with a glass Ω filled with water](guide/images/app-tour.webp)

- **Desktop apps** for Mac (macOS 12+, Apple silicon or Intel), Windows (10 and 11, x64) and Linux (x64 and ARM: a .deb for Ubuntu and Debian, an AppImage for the others).
  - The app includes its own server and Node.js, plus tmux on Mac and Linux. It can start in the background at login.
  - Closing the window keeps Hydor running in the Dock and menu bar on Mac, the notification area on Windows or the system tray on Linux. Click the Dock icon to reopen the window, or right-click it and choose **Quit**.
  - They find your programs through your login shell's PATH (on Windows, your own environment).
- **Notifications.** They show a session's notices as the system's own notifications (Notification Center on a Mac, which asks once to allow them), even with the window closed, and click one to open its session.
  - When they are not allowed, the welcome tour's Turn on notifications and the Notify this device switch open System Settings at Hydor's notifications.
  - While the window is away (closed, hidden, minimised or behind another app) their icon counts the sessions with new notices (the Dock on a Mac, the taskbar on Windows, the launcher on Linux desktops that show counts), even with Do Not Disturb on, until you bring the window to the front.
- **Staying awake.** They keep the computer from going to sleep by itself while agents work (scheduled runs, app runs, subagents and running experiments too) and, by default, from a few minutes before a scheduled task is due until its run starts, but not for watchers' looks.
  - Settings → General → Keep the computer awake: also only while agents work, or never. The screen may still turn off, and closing a laptop's lid still puts it to sleep.
- **Updates.** They update themselves release by release.
  - They look every 4 hours, download and check a new build as soon as it is out. Settings → General shows how far the download has got, a bar with its megabytes, and so does a note in the corner of every page for one started with Update now.
  - A download that breaks off, as when the computer sleeps, carries on from where it stopped, and one that gets nowhere tries again an hour later.
  - They say so (a notification, and a note in every open page that counts down a minute, with Restart now and Later, which puts it off for 4 hours; Restart to Update in the icon's menu), and swap it in with agents carrying on.
  - While it installs, the window shows only the Hydor logo with a stream of water running through its Ω and "Updating to Hydor …", until it closes and opens again on the new version, on the same logo.
  - A Mac app and an AppImage go back to the version before if the new one does not start; on Windows the new version's installer runs without its window; the .deb installs once you give your password.
- **Quick ask** (Settings → General → Quick ask): a shortcut that works in any app (⇧⌘Space on a Mac, Ctrl+Shift+Space elsewhere, changeable by pressing the keys you want, with the Hydor icon's menu as another way in) opens a small floating window over whatever is in front, even with the main window closed to the menu bar or tray.
  - **What it has.** A message box, the agent and project as last used, and chips for what can come along, each off until you turn it on: the Clipboard's text or picture, a Screenshot of a screen or window picked from small pictures, and the Selected file (what the Finder or File Explorer has selected; on Linux, the files copied in the file manager; or one chosen in a dialog).
  - **Enter** starts a session in the background and closes the window. A notification says when it is done (even a short run) and opens the session when clicked; a session that cannot start brings the window back with what was written and says why.
  - **Alt+Enter, or Ask,** gives a quick answer from the helper model in the window (no session, no tools: the clipboard's text, text files and pictures can come along). **Open as a session** carries the question and the answer on in a session.
  - **Dictate** lets you speak a request with the app’s existing speech recognition. You can edit it before sending. Hiding or closing the window discards unfinished dictation, including results that arrive late. Dictation never sends a request by itself.
  - **Closing.** Esc, the shortcut again or a click in another app closes it.
  - **Shortcut problems.** A shortcut another app already uses is said so, with a free one to offer; on Wayland, where the desktop may refuse system-wide shortcuts, the setting says so too. Each computer keeps its own shortcut, which agents can read and set (`PUT /device`).
- **Show in the file manager.** In the desktop apps, a file or folder on this computer can be shown selected in the system's own file manager (Show in Finder on a Mac, Show in File Explorer on Windows, Show in folder on Linux; it never opens or runs anything).
  - It is in the menu of each place that has one:
    - Files: a file's or folder's menu and More; the file viewer and editors.
    - What agents hand over and what is kept: the cards and pictures, videos and sounds an agent hands over, and the kept pictures, videos and sounds.
    - The Browser's Downloads, a session's Folder and code, a project's menu, an experiment run's menu.
    - A repository's menu and a changed file's, a plugin's and a skill's folder or file, an app's folder, and a notebook kernel's notebook in System.
  - It is not in the web app, and not for the files of another machine (its pages, or a link someone shared).
- **On Windows** the server runs as it does elsewhere: agents' commands in Git for Windows' bash, terminals the app keeps itself (Windows has no tmux), and each version run from a copy of its own so agents carry on through updates.
- **While the app loads**, in a browser or while a desktop app starts, its logo shows, HYDΩR with a stream of bright water running through the Ω. The moment the app has something to show it is there under the logo, which fades away as the Ω lights up whole and the screen clears; with reduced motion it simply goes.

![Settings → Computer use: the switch, the two macOS permissions and the note about stopping an agent](guide/images/web-computer.webp)

- **Computer use** in the desktop apps, on a Mac, on Windows, and on Linux with an X11 desktop (Settings → Computer use, off at first): agents see the computer's screen and use its mouse and keyboard in any app, beside the browser, which stays the way for websites.
  - The Tauri candidate has a private, confirmed native Stop path and revokes computer-use approvals on backend shutdown. Native overlays, permission checks, Esc lending and physical shortcut acceptance remain release gates; computer control is not yet enabled in that candidate.
  - **What they can do:** screenshots of the main display at about 1280 pixels, clicks, drags, scrolls, typing in any language and on any keyboard layout, keys and shortcuts, opening apps by name (from the Start menu on Windows, by their desktop entries on Linux).
  - **Permissions.** On a Mac, Settings asks macOS for its Accessibility and Screen Recording permissions, which carry over when the app updates (every version is signed with the same certificate). On Linux it says what is in the way (a Wayland desktop, a library missing).
  - **Asking.** Each session asks on a card before its agent starts; one session at a time.
  - **What you see while it works.** A glow in the app's water colours lines every display's edges, with a note at the bottom ("An agent is using your Mac · Press Esc to stop"). Clicks go through it, and the agent's screenshots never show it (it is hidden for the moment a screenshot is taken).
  - A ring with an Agent tag circles the pointer the agent moves, which glides to each place instead of jumping, with a ripple on each click and the words or keys it types beside it, hidden from its screenshots too.
  - **Stopping.** Esc stops the agent (⌘⇧Esc too on a Mac), as do Stop in the menu bar or tray, in the session and in Settings; the agent pressing Escape itself does not.
  - An agent can group predictable actions and take one final screenshot. If Hydor can’t verify the app it opened, the remaining actions stop. On macOS, repeated requests reuse the helper and a closed connection shuts it down cleanly. You can expand a step with the keyboard to see each action and the screenshot. Agents are told to look before they act and to leave passwords and payments to you.
  - **Which programs.** Every program the app runs can use it (Claude Code, Codex, Custom, Antigravity CLI, Grok Build, and other ACP agents whose program takes the app's tools and shows their pictures to its model). A Custom model that does not see images gets each screenshot described by the helper model (one that sees images), with where each button, field and link is on it.

### How the app looks

![The Language, Motion and Text size rows of the Appearance group](guide/images/app-motion.webp)

- **Phones and themes.** The app works on phones and can be installed as an app. There are four themes, light and dark, and your own: every colour can be changed.
- **Text size**, set per device in Settings → General → Appearance (Default, Large or Larger: about 15% or 30% bigger), enlarges what is read and typed: the messages in a conversation (the agent's replies and your own), the Help pages and the message box. Menus, the sidebar, editors and answer cards keep their size, and on a phone the message box never goes below 16 px.
- **Motion.** Small, quiet motion is set per device in Settings → General → Appearance → Motion (Full, Calm or Off; the system's Reduce motion always means Off).
  - **Full** has:
    - buttons, rail tiles, session rows and chips dip to 97% while pressed; a copy turns into a check that draws itself, holds for a moment and turns back; switches spring;
    - the rail's accent bar glides to the page you open; a session's dot turns green with one ring when work finishes and pulses twice amber when it needs you, its status words cross-fading;
    - the session list's rows and the Browser's tab rows glide to their new places, a closed tab's row closing up and a new one opening;
    - the Inbox count, the start page's numbers and usage percentages count to their new values, and the Inbox badge pops; the logo's water rises once when a session finishes;
    - kept pictures shimmer until they load, then fade in; a step in a turn's outline that finishes draws its check.
  - **Five things bend the old rule that what you open shows at once, in Full only:**
    - the sidebar slides as you hide or show it;
    - the Browser's right column and the Files page's Ask panel slide in and out;
    - pages cross-fade (not to or from the Browser);
    - the theme blends when you switch between light and dark;
    - windows come in over a page that dims behind them (a dialog or window rises a little as it grows to its size, and on a phone rises from the bottom edge like a sheet; a side panel slides in from the right; the search box and the picture and video viewer fade in quickly; all close at once).
    - On a phone, the slides of the sidebar and columns and the page cross-fades don't play, but windows still rise from the bottom.
  - **Calm** keeps all but those five. **Off** keeps only work in progress moving (the loader's stream of water, the dots of sessions at work). Nothing delays content, and nothing repeats but work in progress.
  - **Tables and lists.** When you sort an answer table, the rows move into their new order in Full and Calm. On a computer in Full, tool results and project session lists unfold beneath their headings. Pinning an answer card sends a pin to the confirmation that names the board.

![The rail at the left edge, with the tooltip of the Jobs tile and the numbers on Jobs and Inbox](guide/images/start-rail.webp)

- **Start a session** from the Hydor logo above the Sessions icon on a computer with an administrator account. The magnifying glass shares the toolbar with the page's controls.
- **The rail's icons** (a tooltip names each, with its shortcut):
  - Sessions (shows or hides the sidebar, or goes back to the session you had open);
  - **Files**, directly below Sessions, reopens the folder or file you last used. On a phone **Files** and **Search** are in the drawer.
  - then the sections (Browser, which is in the desktop app only, Projects, Agents, Apps, Git, Experiments and Jobs);
  - right under them Inbox (with a count of what waits on you);
  - and below, after some space, Usage, System, Settings and Help.
  - The current page's icon is lit, with a bar of the accent colour beside it.
- **Ordering the rail.** Sessions and Files stay at the top on desktop. Drag the other sections and the lower tools into your preferred order. Inbox stays right under the sections.
  - A tool a newer version brings, such as Jobs, takes its usual place among its own group in an order you set: right before the next tool of its group that follows it in the usual order (else right after the one before it, as Git after Apps), not the end.
  - A phone has no rail, and its drawer holds them in one grid (hold one a moment to pick it up; the drawer's header has the Inbox).
  - On a computer, right-click an icon for Back to the usual order.
- **Columns beside the rail.** The sessions' sidebar shows on the start page and in a session only; Apps, Agents, Help and Settings have a column of the same kind (page name, list, Hide), and the Browser draws one of its own. The rail shows the offline mark when no column does. Sessions are found with the search box, not a field in the sidebar.

### Search

- **One search for everything.** Use **Search Hydor** at the top right of the page or press `Ctrl+K` (⌘K on a Mac). Non-admin accounts have **Search** on the rail. On a phone, tap **Search** in the drawer. As you type, it finds:
  - pages, every setting, sessions (by title, folder, first message and the agent they started as, archived ones too, marked Archived) and what was said in them;
  - memory notes, projects, apps, scheduled tasks, assistants, skills, plugins, kept pages, pictures and videos, connections, themes and files.
  - `Ctrl+F` finds within a conversation.
- **Results.** Pictures, videos, sounds, kept pages and files show with a thumbnail and their details (what each is, size or length, project, when it changed, a page's description).
  - On a wide screen the preview shows a picture or a page larger and plays a video or a sound in place; on a phone the rows are big enough to tap.
  - Opening a result goes where it is: a setting opens its page and points at it, a project opens its page when you are in the Projects section and else its details window over the page you are on, a kept thing opens in its editor or viewer, a message opens its session at the words.
- **By meaning.** With search by meaning on (Settings → Memory; on unless you turn it off) things also match what they mean, in nine languages. What ships with the app has its vectors made ahead of time, and what you make gets them as you make it.
- **Search in**, beside the field, looks only in the places you pick (sessions, messages, projects, kept files, files, settings…), the same on every device; with nothing typed it lists what those places hold.
- **Your browser's history.** In the desktop app the box also finds your own browser's history, bookmarks and downloads (**Browser** in Search in), by words and by meaning.
  - A page or bookmark opens in a new tab of the Browser page, a download shows its file in its folder.
  - What you type to find them is not remembered, and agents never get them.
  - The AI chats you keep are a group of their own there (**AI chats**), and opening one shows it in the Browser; so are **Pages you read** once Remember what pages say is on (it says so while it is off).

### Tour, tips and Help

- **The welcome tour** opens on every new install, after you choose a password on the web. You can also start it from Help. Account, model and other agent details load in the background. If loading fails, choose **Retry** to keep your selections and try again. On small screens, tighter spacing keeps choices and navigation visible.
  - **Welcome to Hydor** shows a glass Ω filled with moving water. Tap it to pause or play. The water starts still if your device has **Reduce motion** on or Hydor's **Motion** is **Off**.
  - **Get started** opens **Choose your agents**, with **Claude**, **ChatGPT**, **Google AI (Gemini)** and **Grok** in one list. **More options** reveals **Pay as you go**, **Free, on this computer** and **Other agents**. Extra options that are already selected stay visible. Setup pages fill the screen and the progress dots adapt to your steps.
  - **The set-up:** sign-ins, the suggested OpenRouter models and those for pictures, music, voices and videos, or a model suggested for this computer installed with one click.
  - **Coming from ChatGPT or Claude?** opens **Bring in** so you can review notes from your data export and choose what to keep. If Hydor finds a local agent like Claude Code or Codex, **Coming from another agent?** also offers to import its memory and skills.
  - **Showing you around.** Try a first task in the message box. **Find your way around** introduces **Projects**, **Files**, **Inbox** and **Search** in one step, plus **Browser** in the desktop app. The next step highlights **Apps** and gives you three requests to try.
  - **The end.** The last page's "See what Hydor can do" ends the tour at Help's "What Hydor can do".
  - **Other browsers.** In the desktop apps, when other browsers are on this computer, "Bring in your bookmarks and history?" lists them, each with how many bookmarks and pages of history it has, and **Import** beside one brings in what is switched on (Bookmarks, History).
    - On a Mac while macOS keeps Hydor from reading Safari, **Open System Settings** is offered instead (the tour comes back to this page if Hydor has to reopen). Next goes on without.
- **Tips** introduce the rest of the app as you come to it: the first time a part is on screen, a small card beside it says what it is for, with Learn more for the guide.
  - The parts are the inbox, a session's menu and details, the queue, a goal, the browser's panel, a spending cap, the Apps page, Make an app, an answer card, an app's card in a conversation, the panel beside the conversation, the grey word suggestions, a session's plan and work tray, a message from another session, Jobs, your own Browser, Suggestions in the inbox, rules, data files as tables, a project's Research tab, Settings → Memory….
  - One at a time and a while apart, never while you type or a menu is open; each shows once, on every device.
  - **Skip tips** stops them. **Skip the tour** on the opening screens asks for confirmation and stops them too. Esc closes the tour without changing your tips. **Settings → General → Tips** turns them on again.
  - The Git and Experiments pages have a short tour of their own instead, which comes the first time you open each (while tips are on, after the welcome tour). It lights each part of the page with a card in plain words (Skip, Back, Next, Done; Esc closes it); **Show me around** (a compass at the top right) starts it again.

![The Help group of Settings → General: Welcome tour with Take the tour, Tips and Starter ideas](guide/images/app-help.webp)

- **Help** opens with keyboard shortcuts linked to the matching guide sections, related guides and suggested questions.
  - Choose a topic in the column or use **Topics** in a narrow window. **Search the guide** shows matches in the reading area.
  - **Ask an agent** lets you ask about Hydor while you read. Follow the answer's links to the guide or the controls it describes.
  - Its sections show in the search box as well. The same guide is in [docs/guide](guide/).

### Updating and several machines

![The Startup and updates group: starting with the computer and the version row, with Check now and Release notes](guide/images/app-updates.webp)

- **Starts when the computer starts** (on by default; Settings → General), as a service of your user.
- **Updating a copy installed from git** shows how far it has got, in Settings → General's version row (and in a note in the corner of every other page, for one started with Update now) and on an older machine's page offering to update it.
  - **What it shows:** the step's words (Getting the new version, Installing packages, Building; Restarting, this page reconnects by itself keeps its own), a percentage, a bar filling with water and a line such as "Step 2 of 3 · about 2 min left" ("less than a minute left", or "taking longer than usual" when a step that prints nothing has run 1.5 times as long as expected).
  - **Where the percentage comes from:** what each step is doing (Git's own download percentage, the packages npm has fetched against the last install's count, the web build's files against the last build's).
    - A step that prints nothing goes by the clock on a curve that never stops moving and never says done early.
    - The steps are weighed by how long they took last time on that machine (guesses the first time), and it never goes backwards.
  - A machine running an older Hydor sends none of this, so the pages estimate it from its step and how long it has taken.

![The machine menu at the top of the sidebar: each machine with what finished, what needs you and what is working there](guide/images/devices-switcher.webp)

- **Several machines**: add other machines running Hydor, over SSH or by address, and switch between them from the sidebar. Notices from all of them reach you wherever you are.
  - **Letting a machine open this one.** A machine that uses this one can also let this one open it (its Settings → Machines, the switch Let … open this machine, asked first).
    - Then it is a machine here like any other, reached through its own connection, with no VPN, SSH or opening needed on it.
    - It works while Hydor runs there and that machine is awake; turning the switch off, revoking its token there, or removing it here stops it at once (Hydor 0.123.0 or newer on both).
    - This one can ask for that too:
      - Settings → Machines lists the machines that use it and are connected now (Machines that use this one), and Ask to open it puts the question on that machine, in the app and as a notification, where Let it open this machine or Not now answers it.
      - The asking machine's row then says "Asked …" or "Said not now", with Ask again (Hydor 0.126.0 or newer on both).
    - Adding a machine sets up both ways at once with Let it open this machine too.
  - **What happened elsewhere.** The machine row shows what happened on the machines you are not looking at: a number in an accent pill for sessions there that finished since you last looked (nothing counts on the machine a page shows; once you leave it, what finishes counts until you open that session or switch back), and an orange dot for sessions waiting on you.
    - Its menu gives each machine a line like "2 finished · 1 needs you · 3 working" (this machine's too, on another's pages) and, under it, up to three sessions that finished there, with a check or a cross and the time; one click opens that session on its machine.
    - A machine that is updating says how far it is ("Updating · 45%") or its step, and one restarting into a new version says "Restarting…" with a pulsing orange dot instead of "Not reachable".
    - With the sessions sidebar hidden, the rail's Sessions tile carries a dot, in the accent colour for finished sessions elsewhere and orange for ones waiting on you. Settings → Machines shows the same lines.
  - **Versions.** Another machine's pages open in this app's version, so opening one with an older Hydor first offers to update it from here (or to open it anyway), and a page that fails to draw says so, with Reload, instead of an empty window.
    - A copy from git or Docker older than 0.78.0, which can't update itself past Hydor's rewritten history, gets the command to run on it once; newer copies with no commits of their own move to a rewritten history by themselves when they update.
  - **Moving work.** A project can be copied to another machine, moved there, kept in sync with a copy there or linked by a shared folder, from its ⋯ menu → Send to another machine…, also to a machine that uses this one while it is connected (see Projects). A scheduled task can move to another machine (see Scheduled tasks).
  - **Keeping the same on two machines.** Settings → Machines → a machine's ⋯ → Skills, plugins and connections… picks skills of your own, plugins, connected accounts and MCP servers to keep the same on this machine and that one.
    - The thing itself is kept the same (a skill's files, a plugin and its version, an account and what each tool may do, a server's command or address); whether it is on, its sign-in, its keys and values stay on each machine.
    - What changed on one goes to the other (the later one when both changed, a replaced skill going to the Trash). Removing one never spreads, and one that holds a key is not sent.
    - Rounds run when you pick, on **Sync now**, soon after a change and every ten minutes.

### Cloud boxes

![Settings, Cloud: the three providers with an Add key button each, and the boxes running](guide/images/devices-cloud.webp)

**Cloud boxes** (Runs on → In the cloud on the start page; Settings → Capabilities → Cloud): a session runs on a machine of its own at one of three providers.

- **Hetzner Cloud**: a plain server over SSH, by the hour.
- **Modal**: a sandbox with a GPU when picked, through its tunnel, by the second.
- **E2B**: a sandbox that starts in about a second, by the second, 24 hours at most.
- **Keys.** Each provider's key is added on its keys card and kept in the vault for Hydor's server alone; without one nothing is offered.
- **Before anything starts.** You pick the provider and a size with its price per hour. A dialog shows that price again with what goes to the box (a repository's branch at its last commit, or the folder), how the changes come back and whether its agent is signed in from here.

```mermaid
flowchart TD
  A[Pick provider and size, confirm the price] --> B[Hydor starts the box]
  B --> C[Installs Hydor there with install.sh]
  C --> D[Joins it as a machine]
  D --> E[Copies the folder and signs the agent in]
  E --> F[Session opens on the box]
  F --> G{Idle, deleted, machine removed or provider about to end it}
  G --> H[Changes come back]
  H --> I[Box is removed]
```

- **What Hydor does.** It starts the box, installs Hydor there with install.sh (once per version on Modal and E2B), joins it as a machine (with an SSH key and host identity made for that box alone on Hetzner), and copies the folder.
  - It signs Claude Code in with your API key or Custom with your OpenRouter key over standard input (Sign the box's agent in from here), and opens the session on it.
- **When the box is removed.**
  - When its session has been idle for the set time (30 minutes by default).
  - When the session is deleted, or when its machine is taken out.
  - Ten minutes before its provider would end it.
  - It goes after its changes come back: a repository's commits as a branch here (cloud/<name>) and a plain folder's as a patch to download (Bring the changes back now does it while it runs).
  - A box that fails to start goes at once, and at every start Hydor removes boxes of its own a provider still has and it no longer knows.
- **Settings → Cloud** lists the boxes running with their cost so far and the last 40 removed with what each cost and why.
  - Their hours count toward the daily and monthly budgets, and none starts while a budget is used up.
  - Agents can list and remove boxes, never start one.

### The password

![Settings → App → Password: Change password, and Sign out of this browser](guide/images/app-password.webp)

One password guards what a browser can reach: the owner's, and the one each account of **Settings → Users** has, signed in with a username. A browser stays signed in for 30 days.

- **The desktop apps never ask for it.** The app signs its own window in over a private channel with its server, a new desktop install has no password (the window opens on the welcome tour), and wrong passwords never lock it out.
  - In the desktop app, Settings → App → Password has **Choose a password** (then **Change password**, which asks no current password). It signs out every browser and lifts the pause, so a forgotten password is fixed there with nothing else lost, and the group says it is only for browsers and other devices such as your phone.
  - A browser that reaches a desktop app's server before a password exists is told to choose one in the app first; Use on your phone says so too, with **Choose a password…**.
- **In a browser**, **Change password** asks for the current one and signs out the other browsers, and **Sign out of this browser** is there (not in the desktop app).
- **Copies from git, the installer's service and Docker** choose it on their first page with the setup link, and `hydor set-password` resets it from a terminal.
- **Wrong passwords** are counted by the address they come from: after three in an hour the sign-in page also shows a picture of characters to type, drawn by the app itself (no outside service), and after ten that address can't sign in for an hour. Ten from anywhere bring the picture to everyone.

Hosts can serve a matching compiled frontend from a trusted external directory with `HYDOR_WEB_DIST`; the directory is selected at backend startup.

Schedules shows its task list before the week/month calendar.

**Scheduled runs in Active:** the sidebar filter menu and Settings → General include a default-on switch. Only sessions with a nonempty `extra.automations.task` are excluded from Active; project, folder, date and task views retain them. Manual sessions remain eligible for Active.

Parent sessions nest separately tracked child tasks in the sidebar and project session lists. Project lists apply recent limits after grouping and let you expand each parent’s tasks. Internal reviews, command helpers and native program subagents stay in the parent conversation and tray, without standalone sidebar rows. Existing unclassified children retain their grouping.

Pinned sessions appear above Active in the sidebar. Dragging an unpinned session to pin it uses the top Pinned position.

The macOS Tauri fork supplies native folder selection, **Show in Finder**, and private automatic sign-in for its own local app pages. Forwarded-machine and shared pages use their existing web controls. Native file actions select or reveal a path; they do not read, write or execute its contents. The sign-in bridge returns a success flag and keeps the token outside page JavaScript.

The macOS Tauri fork recovers verified stale ownership after crashes while refusing a live competing backend. A restarted supervisor reuses the same data and can reattach existing terminals. Normal window close keeps its backend running; explicit quit preserves managed terminals for the next start.

The Tauri candidate’s confirmed Computer Stop withdraws pending approvals and cancels queued computer work without ending session terminals. A stopped request cannot regain access from a late approval. Tauri requires a confirmed native Escape/overlay handoff before the corresponding driver operation; unavailable safety controls refuse the operation. Native control messages and Stop requests are bound to the owned backend generation so delayed work cannot affect a restarted backend. OS input remains gated until overlay, Escape and permission parity are verified.

Tauri windows retain WebKit’s engine identity and identify themselves to the shared interface as Hydor desktop windows. Auxiliary app windows retain this identity without gaining native commands. Scratch verification windows use nonpersistent WebKit storage.

Protected native vaults require the verified host’s private channel. Arbitrary standalone Node processes cannot select a production vault helper through an environment variable or public CLI. Native provider/seal/readback failures and missing original keys keep the vault locked without implicit plaintext fallback. Occupied headless addresses are refused before SQLite. The windowless native host passed generated-data authentication, account decryption, task persistence and immediate crash recovery. Complete original-key transfer and live handoff remain release gates.


The Tauri candidate’s native recovery import preserves every original vault key. Human-saved recovery files now include retained older keys after the current key; older single-key files are refused when incomplete. Generated-key tests passed complete import, original-seal preservation, readback and refusal to replace an existing native seal. Real recovery files remain human-only; no live key transfer or handoff has occurred.


Native computer Stop waits for held-input cleanup between calls before confirming success. Ownership changes are serialized; failed cleanup keeps native stop controls armed, and stale cleanup cannot release a newer owner’s input. Native permissions, overlay readiness and physical acceptance remain required before enabling computer control.


The candidate’s private native permission bridge inspects macOS Accessibility and Screen Recording access without prompting. Only the existing typed permission requests can open those system prompts/settings. Requests are bounded, expire, and belong to the current backend generation; no new frontend native command is exposed. Headless hosts cannot request permissions. Newer per-application Accessibility APIs are checked for all-application trust when available, with runtime symbol lookup for older macOS compatibility. Screen preflight failure reports unknown. Isolated native tests simulate permission inspection and requests; physical OS permission/overlay/control acceptance remains required before enabling computer control.


The Tauri candidate now reuses Hydor’s desktop notice policy with macOS UserNotifications: explicit authorization/test, status, session replacement/removal, delivered-history clicks, foreground suppression and in-app fallback. Device notification commands have their own trusted-app route scope; file/control commands retain their explicit capability list, and shared/forwarded/API pages and auxiliary windows receive neither. Headless hosts use web notifications. Automated acceptance uses a simulated native center; real permissions, Focus/Dock behavior and actual system delivery remain physical release gates.

The macOS Tauri candidate now handles downloads from the app UI with a native Save dialog, including authenticated files and blob exports. It never auto-opens a saved file or silently removes an existing destination. The session browser keeps its existing backend download workflow. Automated acceptance saves generated files only under temporary scratch data; physical Save-dialog acceptance is still required before installation.

The session menu’s **Folder and code → Open a terminal here** starts in the session worktree when present, otherwise in its working folder, matching the per-session workspace terminal.

The macOS Tauri candidate gates computer actions on native Stop controls and a visible activity overlay, and confirms overlay concealment before screenshots. Simulated checks cover refusal, cancellation and long-action ownership; physical display and keyboard acceptance remains pending.

The macOS Tauri Quick ask candidate has a separate restricted floating window, persisted shortcut, private sign-in and clipboard/file-selection providers. Quick ask can renew its own local sign-in after it expires, without a password or help from the main window. Native screen/window attachments now have generated-image acceptance; failure notices now reuse the native policy without permission prompts, with in-app fallback. Startup shortcut conflicts are reported once, with a link to Settings. Physical capture, shortcuts and OS acceptance remain pending.

Memory expiry confirmations and recalled notes now show the local calendar day on the computer running Hydor, matching a date-only expiry instead of shifting it to the next UTC date. Stored expiry times remain unchanged.

Shell completion preserves separate arguments on macOS’s included Bash. The terminal welcome box shortens long folders while retaining the Git branch and fitting ASCII layouts.

The full macOS Tauri app retains Hydor’s development-preview and web-app servers (ports 8791 and 8792 by default). Only isolated scratch verification disables these additional listeners. The managed backend environment does not inherit arbitrary caller overrides or secrets.

The Tauri candidate includes native recording-purpose declarations and an explicit policy for new WebKit media requests: authorized app and Quick ask windows use the browser prompt, while other views and scratch checks are denied. Hardware recording acceptance remains pending.

Completed turns retain their completion when a transcript arrives late; starting another turn reopens the new work.

The macOS Tauri preview adds a menu-bar icon for opening Hydor, Quick Ask, the browser and settings, checking the General update page, stopping active computer control and quitting its owned backend. Automatic Tauri updates remain a release gate. Login autostart reuses General and a separate Tauri login item; preview builds leave it off by default.

Normal Tauri startup preserves private backend configuration from the login shell and Hydor environment files, including custom agent profiles and connection variables. Scratch verification ignores these sources. Approved data, loopback ownership and bundled UI remain pinned; conflicting data settings refuse startup.

Fork updates use a pinned upstream source baseline, per-change applicability review and separate Tauri review artifacts. Stock Electron publishing is disabled in the fork; automatic Tauri updates remain unimplemented. See [the fork update process](fork-updates.md).

The shared Codex adapter ignores stale idle/completion events during an active turn and does not reopen a turn after a delayed start response. Generated-event before/after tests verify all three races without an agent executable or account. This is a scoped backport from upstream commit 3f0a9b0e6; the rest of that session-lifecycle change remains under review.

Per-session QA panes have independent remembered width and compact-window height controls. Narrow layouts reserve conversation space and reconnect the same worktree terminal after reload. `HYDOR_RESPONSIVE_ONLY=1` with Keychain excluded exercises compact native WebKit resize, terminal input/reconnect and browser layout on generated local pages; this does not replace physical iPad/Stage Manager acceptance.

The Tauri preview exposes vault storage and recovery controls independently of its unfinished personal Browser. Recovery files use native dialogs and private IPC, save only to new files, and never send recovery text into the web UI. Recovering a locked protected vault preserves its complete retained key ring and refuses incomplete files before changing the seal. Key replacement and storage changes require native confirmation. Real Keychain and native-dialog acceptance remain release gates; no live handoff has occurred.

Password CSV import uses a bounded, immutable private snapshot rather than reopening the selected path. Tokens expire after 15 minutes or a server restart; at most eight snapshots and 40 MB total can wait, with 20 MB per file. The Tauri command requires a completed import before export cleanup and checks the original file’s identity and content before moving it reversibly. Ordinary Tauri password UI remains gated pending full browser parity.

- Tauri preview: live personal tabs freeze in memory and resume without replaying requests; saved unloaded tabs load once when opened. Pages remain allocated. The complete personal browser and automatic-sleep acceptance are still pending.

- Tauri preview Personal Browser: opens with the app-owned backend and private Chromium profile; page pictures, input, find and pane size select a real tab. Headless/shared contexts do not advertise this entry. Full saved-password suggestions, extensions and native-only browser tools remain release gates.

- Tauri preview passwords: saved-login chip, private Show/Copy/Add/Edit/Import actions, strong-password signup and explicit Save/Not now/Never questions. Pending values stay in memory with expiry and ownership guards. Physical passkeys are reported unavailable. Browser shortcuts from streamed pages reach the app before ordinary page input.

The supervised Tauri personal browser exports visible or whole-page PNGs and PDFs through **Menu → Screenshot or PDF**. Files go to Downloads with exclusive creation and mode 0600; screenshot output and PDF streams are bounded, and navigation or changed ownership cancels the export. Private exports stay out of browsing history. Clipboard copying and OS printing remain separate parity checks.

Tauri personal browsing also supports layout zoom through the existing menu and ⌘+/⌘−/⌘0. Site choices are shared within normal browsing while the browser is open; private choices are separate and cleared with the last private tab. The saved default applies to new sites and reset. Pane resizing uses its unzoomed size; input and screenshots use the effective CSS viewport and DPR.

Tauri split-view focus now selects its page for the address bar and controls. Immediate find shortcuts keep their originating pane; rapid focus changes are coalesced and pending work is discarded when the split closes.

Python app code steps now enforce the intended 2 GiB soft and hard address-space limits. A signed bit-shift overflow previously became a huge Linux limit. A sandboxed regression reads the actual child limits without allocating a large buffer; platforms without strict bubblewrap code isolation still refuse execution.

Agent and terminal commands leave out the server’s `DATA_DIR`, `HYDOR_APPS_DIR`, `HOST` and `PORT`. This prevents project commands from inheriting the server’s data folder or listening address. Your agent profile locations remain available; `HYDOR_DATA_DIR` and `HYDOR_SERVER_PORT` still direct the `hydor` command to the backend running your session.

Standalone Tauri candidate builds discard previous hashed web chunks before compiling the current UI. Ordinary upstream development builds still retain old chunks for open tabs. A failed source build preserves the previously staged candidate runtime and notices. The build flag is confined to the compiler child and does not change the caller or runtime environment.

On macOS, a saved process number alone does not identify a running experiment. Hydor checks that process’s command against the run before treating it as alive or sending stop signals; unavailable process metadata does not authorize a signal.

If you stop a run while it is still starting, Hydor waits up to five seconds for that attempt’s process identity. A later attempt is left alone. If the identity is still unavailable, it asks you to try stopping again. That timeout restores the Stop control rather than leaving it disabled. Stop escalation and private tmux cleanup are fenced by the start marker as well as the PID, so callbacks from an earlier attempt cannot affect a replacement. Existing runs without the new marker retain their known-PID path.

A plain SSH host still needs Bash. If it has no tmux, Hydor uses setsid when that command is available; otherwise Bash job control and nohup keep the run in its own process group. Hosts without setsid can therefore start, stop and resume these runs too.

The Tauri preview also reuses the Browser’s Mark up editor on normal owned tabs, with bounded in-memory captures and document, scroll, size and zoom checks before element selection. Private and agent-controlled tabs are refused; sending annotations still requires your explicit action.

Downloaded browser extension packages are authenticated before installation. Invalid signatures and changed archive copies preserve the previous extension. Verification runs in bounded backend workers; locally loaded folders remain source code requiring your trust. See `docs/audits/extension-package-authentication.md` for scope and evidence.

The Tauri preview preserves extension records and choices but does not auto-load their folders from legacy enabled or agent flags. Explicit new-engine review and runtime controls remain a release gate.

The Tauri development candidate supports explicit permission review of fixed extension copies in Personal Browser and named task profiles. In the review, choose **Also in agents’ browsers** to grant task access. Saved legacy switches alone do not grant execution. Task profiles retain their existing directories, proxy policy and sign-ins; fresh browsers and private tabs stay excluded. Running profiles unload a copy when task access is withdrawn. Normal profile shutdown now allows Chromium to finish saving state; security failures still stop it immediately. Approved task copies also work under the standalone headless host; normal web sign-in and user-only review still apply. Personal browsing remains desktop-only. Streamed popup and Options workflows are verified with generated data. Approved extensions can show badge text, colors and tooltips for the selected normal tab, including extensions without a background worker. Private, sleeping, loading and agent-controlled tabs show no badge. Status reads do not select tabs or invoke actions. Physical/provider acceptance remains a release gate.

On narrow session panes, Options can show its sliders icon while the context meter stays separate. Action controls wrap so Send and Stop remain usable.

The Tauri Mac preview prints the selected personal-browser page through a private PDF snapshot and the system print dialog. You confirm or cancel; temporary copies are removed and no download history is added.

The shared streamed-browser context menu supports link/image tabs, address and selected-page-text copying, and navigation while you have control. One-use actions expire and refuse changed documents or views; private links stay private. Streamed audio/video menus also support Play/Pause, Mute/Unmute, Loop and Show controls for the captured player. Changed sources, players, playback state or control owners require a fresh menu. Picture in picture, media file and remaining page actions remain open parity work.

Opening the streamed-page context menu cancels a pending touch tap, so releasing a long press cannot click the page underneath.

Streamed browser text inputs, textareas and rich-text editors now offer guarded Copy, Cut, Paste, Select all, Undo and Redo. Clipboard refusal preserves text, Cut waits for client write-success acknowledgement, password copying is refused, and selected-field actions expire. Rich-editor text/structure changes invalidate the menu; human-entered editor text and content-derived names stay out of the agent outline. Focused same-origin and separate-process iframe fields support guarded editing with frame-specific privacy markers. Nested frames are covered by source regressions; packaged iframe acceptance remains unfinished; physical clipboard acceptance is separate from scratch tests.

Notification settings recognize desktop-mode iPads when showing Home Screen installation guidance, and recognize installed mode through either standard standalone display mode or Safari’s indicator. Physical iPad push delivery still needs acceptance testing.

Event connections recover after a quiet foreground return or network restoration, replacing stalled openings and restoring read subscriptions/device settings. Replaced sockets cannot deliver stale callbacks. Agent tasks are not replayed; terminal/browser transport recovery is separate.

Rich-editor privacy covers direct typing and menu actions and follows the actual editing host, including document-wide editors and nested focus, and omits its subtree from the agent outline after a human edit.

Frame context links honor their document base address, including srcdoc; unsafe and credential-bearing destinations remain refused. Integrated source tests cover borders, scale, rotation, skew and perspective. Packaged acceptance remains pending.

In streamed views, interacting with a pane activates its own browser tab so embedded fields receive your clicks and typing.

When you switch to a streamed browser pane, Hydor waits briefly for it to display before sending your first click. If the page changes or control returns to the agent, input stops. If the page is not ready, try again.

A session remains working while its program has unfinished command items, even between replies. Those commands count as background work, including when the session is a child of another session. Completed commands stop counting; an exited or failed program is not kept working by stale command counts.

When you enter another address after a page has loaded, the loaded page stays in your history even if its display update was still pending. Private tabs still keep no history.

Linux confidential and restricted-account commands block local Unix-socket brokers in addition to IP networking. Private child-process pipes remain available. File access still follows the selected permissions mode; separate programs may react to writable files.

Running sessions remain reachable when their data-folder paths exceed native Unix socket limits. Their history stays in the configured data folder; macOS and Linux use a private temporary connection for those runs and refuse startup if it cannot be prepared.

Confidential command results explain that network access is unavailable when Linux refuses socket creation as well as when a connection is refused. Other file-permission errors keep their existing messages.

Skill and plugin synchronization refreshes file-content and secret checks after edits with preserved file sizes and modification times, and after atomic file replacement. Existing hash formats and transfer approval rules stay the same.

Two-column PDF imports retain a large title beside smaller body text when the PDF reader combines both into one line. Column splitting preserves each part’s font size and keeps raised text aligned.

Long data-folder paths also keep a private terminal address, so shells still reconnect after a backend restart. A copied data folder gets its own terminal server.

Local runs in separate Hydor data folders stay independent, even when the folder paths are long, and remain tracked after restarting the backend.

Stopping a local run during startup waits briefly for its own shell to become ready. If startup is still pending, you can try stopping it again.

File evidence in a project or its worktrees is stored with a project-relative path. Checkout folder names are left out; the retained path and label still cannot contain secrets.

Changes to a web app’s **hydor.json** take effect when you next open its page or request its state, even if the file’s timestamp stays the same. Fixing an invalid file clears its error after it is read again.

The schedules workspace opens with all definitions, including paused tasks, with its calendar after the list. Its agenda, history and in-place editor remain available.

The personal streamed-page menu reuses existing Bookmarks, Read later, selected-text Ask and translation. Ask opens a quoted question without submitting; private tabs omit it. Explicit private bookmarking, Read later and selected-text translation retain their existing workflows. Commands select their captured pane and refuse changed load identity, control or page lifetime; no native command or file capability is added.

Browser and Files side panels open immediately while the app is hidden, keeping them ready when you return; foreground motion preferences remain in effect.

The Tauri candidate now connects Download everything to the owned personal browser through the existing scan list, filters, probes, previews and job queue. The human-only route and private-tab restrictions remain. Jobs capture exact database-backed file grants, retain page referrers, stream decoded responses, require native quarantine marking and pause for size approval or lost disk space. Generated component checks cover the queue and transfer behavior; the new native-owned-grabs fixture exercises the actual packaged controls, but fresh package acceptance and legacy-part/shared-folder recovery remain pending.

Paused Electron download jobs in the Tauri candidate can adopt their verified old .keep links. Keeper-only parts are restored without overwrite, paired links are reduced to one before writing, and interrupted private claims can be resumed. Every known link must identify the same owned inode with no additional hard links; symlinks, changed keepers and unknown recovery contents are preserved and refused. New transfers never adopt colliding keepers. Generated native acceptance seeds a paused legacy pair and requires actual Range resume, exact final bytes and quarantine metadata; fresh acceptance of this addition remains pending.

The workstation build starts the separate personal-browser engine when you open Browser. The original Electron preload path remains in shared source; opening Browser, following a browser link and restoring tabs on entry keep the existing controls. Generated native startup diagnostics verify the earlier unsolicited context; the new native fixture requires a closed personal browser before entry and then exercises the actual Browser workflow.

Once a local run ends, follow-up stop signals cannot interrupt recording its exit status. The command retains its normal interrupt and grace period; protection applies only while the local wrapper publishes the completed exit record.

Folder sources are checked against the opened file and selected folder before and after reading. A changed path is skipped before its contents reach the writer.

The standalone Podcast Studio plugin also checks source-file and folder identities before and after bounded reads, refusing changed paths before returning contents.


The Tauri main window uses HTML file-drop upload handling. Files are copied through existing upload controls; native-path import moves remain pending.


Flat file drops use the provided FileList bytes without requiring a backing filesystem entry, improving WebKit compatibility for in-memory files. Directory drops still use their entry trees, including nested paths and empty folders.

### Guarded browser request dispatch

Guarded requests are denied when an approval check fails or ownership or policy changes while it runs. Transfer helpers keep their separate responder. Generated Chromium composition checks verify that local preview allowances work, ad allowances do not override network approvals, and each observed pause receives one answer. The filtering adapter is tested through the dispatcher but is not enabled in the application yet.

The owned backend now manages the fixed helper’s normal/private lifetime. Helpers stay outside session tab lists, and capabilities bind captured native partitions rather than the UI’s current private context. Private cleanup completes before native context disposal while normal browsing remains available. User-installed extensions retain their reviewed-snapshot and private-access rules. The full filtering adapter remains disabled pending the remaining effects and workflow checks.

The internal document-effects coordinator now passes genuine backend checks for early scripts and styles in normal/private sibling, nested, srcdoc and sandbox frames, plus normal wake without script replay. Shared filter calculations emit each matched rule once across ancestor domains. These generated-data checks use an explicitly injected engine; normal application configuration, network filtering, procedural effects, statistics and current packaged acceptance remain unfinished.

The internal filtering adapter now responds to browser preference notifications for an already-configured engine. Normal/private generated checks verify style removal on disable or a top-site allowance, cross-origin children, new allowed pages, rapid changes and reenable without rerunning scriptlets. Normal frozen pages pick up policy on wake. Action approvals keep their port-sensitive matching. Automatic engine startup and list updates, network/procedural/statistics integration and packaged acceptance remain open; filtering is not enabled by this milestone.

The private owned-browser startup option now creates and owns the filter engine, configures selected lists, publishes refresh completion, reuses its offline cache and drains pending work at close. Generated native checks verify graceful profile/cache restart and list-request cancellation; current types and 119 browser/preparation scripts pass. Ordinary startup activation, network/procedural/statistics integration and source-matched packaged acceptance remain open.

The private owned-browser startup option now connects real network filtering through approval checks and reuses the original statistics store. Generated native checks cover normal/private blocking before server delivery, replacement scripts/images, plain/gzip/Brotli CSP with retained cookies, and response cancellation after settings change while the browser stays available. Guarded cross-process children keep their session approvals even when ads are allowed. Private runs persist totals without host/site names. Ordinary activation, procedural features, authenticated statistics controls and current package acceptance remain open.

Managed browser closure now drains the selected tab or private context’s unfulfilled filter responses before native destruction. Generated checks confirm normal/private tabs and a whole private context close without stopping another tab or reloading its document. Unknown acquisition or cleanup remains a failure. Other teardown timings, ordinary activation and current packaged acceptance remain open.

Managed closure now recognizes a response that Chromium has already confirmed, including normal/private tabs and closing private contexts or owners. Generated native checks keep another page unchanged, with one fulfillment and no duplicate abort. New requests still require the original admission checks, and unconfirmed fulfillment remains an error. Ordinary activation and current package acceptance remain gated.

The staged owned-browser filtering adapter recognizes exact native document-request cancellation during navigation and closes its acquired response stream without a duplicate answer. Generated normal/private checks retain another tab's document. Filtering activation, current packaged acceptance and physical-device validation remain pending.

The staged owned-browser filter path now supports procedural hide/removal and DOM mutation rules through its real engine and fixed-helper relay. Generated normal/private cases verify USER style priority, page isolation, disable/reenable and late-response retirement without replaying scriptlets. These source checks do not establish ordinary activation or current packaged/physical acceptance.
