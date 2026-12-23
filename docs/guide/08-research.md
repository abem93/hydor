# Deep research, second opinions and several agents

When one agent working alone is not enough, the app can put several on the job:

- **Deep research** sends researchers after every part of a question and hands back a cited report.
- **Subagents** take parts of a task off an agent's hands.
- **A swarm** attacks a hard problem from several angles at once.
- **A campaign** makes one big change in many parts.

You can also have another company's model check a turn's work, send one prompt to several models and keep the best answer, and cap what a session may spend so none of this runs away with your money.

| | Use it for | How it works | Where you turn it on |
| --- | --- | --- | --- |
| Deep research | A question that needs many sources | A lead sends researchers after each part, checks the claims and writes a cited report | Start page → **Options** → **Research** |
| Subagents | A clear part of a job | An agent hands it to a subagent, which works at the same time and reports back | Nothing to switch on: ask in plain words |
| Swarm | A hard problem with many possible routes | Members try different angles and share a board | Start page → **Options** → **Swarm** |
| Campaign | One big change across a codebase | Members make the parts on branches of their own, the lead merges them | **Options** → **Swarm** → **Campaign** |
| Second opinion | Checking a turn's work | Another company's model reviews it | Session menu (⋯) → **Second opinion** |
| Arena | Comparing models on one prompt | The same prompt goes to two or three models | Start page → **Options** → **Arena** |
| Spending cap | Keeping any of this affordable | The session stops at the amount you set | **Options** → **Spending cap** |

![Deep research on the start page: researchers at a time, rounds, searches in all, and the report](images/research.webp)


A launching child counts once toward the parent’s limit, including while its first message is still being sent. A plan model belonging to the parent’s program stays on that program when named by its plan ID or label; the program receives its native model name. Choosing another program or Custom still requires your request in the conversation. Explicit sidebar tasks remain nested under their parent; internal helpers stay in the conversation and tray.

## Run a deep research

A deep research is for questions that need many sources: comparing options, checking a claim, surveying a topic, finding what is known about something. The agent you start leads it. It plans the searches, sends researchers after each part of the question, digs into what they leave open, has the key claims checked against two sources, and delivers a report with every source cited.

### Turn it on

1. On the start page, open **Options** inside the message box and pick **Research**.
2. Choose **Deep research** ("Searches widely, checks the sources, cites them"). Its settings appear below it.
3. Set the numbers and the kind of report you want (see below).
4. Type your question in the message box and press **Start**.

The Research row now reads "Deep · 60 searches" (your search budget), and the Options chip names it ("Deep research"). Pick **Off** ("One agent answers, searching as it needs") to go back to a single agent.

On a phone, Options opens as a sheet from the bottom of the screen, and Research opens over it.

A deep research and a swarm (or a campaign) all work through a team of Hydor subagents, so you get one or the other: turning one on turns the other off.

The first time you pick **Deep research**, a dialog called "Before you use Deep research" explains what it does, what it is worth it for, what it is not worth it for and what it costs. Press **Use Deep research** to go on, or **Cancel** to leave things as they were.

It shows once for you, on every device, wherever you pick it (the start page, a scheduled task's options or a session's dialog) and whether tips are on or not; asking an agent to show the tips again brings it back too.

You do not have to decide on the start page. In a session that is already going, open its menu (⋯) → **Session settings** → **Deep research**; its hint reads "Off", or the number of searches ("60 searches").

- The dialog has **Off** and **Deep research** with the same settings as above (**Researchers at a time**, **Rounds**, **Searches in all**, **The report**); press **Save** when you are done, or **Cancel**.
- The change takes effect from your next message: the session's agent (Claude Code or Codex) restarts with the new instructions and tools before that message, and the conversation carries on where it was.
- Turning a deep research on turns a swarm off, and the other way round.
- The message box's chip beside the **+** (its **Options**) has the same **Deep research** row, below **Permissions**.

The entry is not there for a confidential session, nor for a session another session started (a swarm member, a researcher, a subagent).

A scheduled task can run a deep research each time it runs: its editor has the same **Research** setting ([Scheduled tasks](/guide/tasks)).

### Its settings

| Setting | Range | Starts at | What it sets |
| --- | --- | --- | --- |
| **Researchers at a time** | 1 to 8 | 4 | How many researchers search at once in each round, which is how wide each round goes |
| **Rounds** | 1 to 5 | 2 | How many rounds of research, each going after what the last one left open; one round of checking comes after them |
| **Searches in all** | 10 to 500, in steps of 10 | 60 | The web searches the whole research may use, the lead's and the researchers' together |
| **The report** | **Page** or **Word** | **Page** | What the report comes as (see [The report](#the-report)) |

This browser remembers the numbers for your next deep research. The mode itself is not kept: each new session starts with Research off, because a deep research costs several times what one answer does.

```mermaid
flowchart TD
  A[You ask a question] --> B[The lead plans sub-questions and searches]
  B --> C[Researchers search, one per sub-question]
  C --> D[The lead reads the reports]
  D --> E{Gaps or single-source claims left, and rounds left?}
  E -- Yes --> C
  E -- No --> F[Check the key claims against two sources]
  F --> G[The report, with every source cited]
```

### What happens, step by step

1. **Plan.** The lead works out what the question really asks and what a complete answer covers.
   - It splits it into sub-questions and writes a few searches for each, in varied wording, in other languages where that helps, and aimed at the sources that settle it (official data, papers, primary documents, reputable reporting).
   - If something crucial is unclear, it asks you once, briefly; otherwise it states its assumptions and goes on.
2. **First round.** It starts up to your number of researchers, one per sub-question.
   - Each researcher is a Hydor subagent with a brief of its own: the whole question, its part, the searches to start from, about how many searches are its share, and what to report.
   - The lead then waits; each researcher's report comes back to it as a message.
3. **More rounds.** The lead reads the reports and sends new researchers after the gaps, the contradictions and the claims that rest on a single source. It skips a round when nothing important is left open. After each round it tells you in a line what was found and what comes next.
4. **Check.** It lists the claims the answer rests on. Each needs two independent sources, or is marked as resting on one, or as disputed. A researcher (or the lead itself) opens the cited pages to confirm that each key claim and number is really there; what fails is corrected or dropped.
5. **Report.** It writes the report: a clear title, the answer in a few sentences first, then sections, a numbered citation after each claim, and the sources at the end (title, site, date and link). It says what is uncertain or disputed and why, and gives you a short summary in the conversation.

Researchers search with the app's own web search and read pages with its page reader ([Search and the browser](/guide/web)). So that every search counts against the budget, Claude Code's and Codex's built-in web search is turned off in a deep research.

When the budget is spent, a search is refused and the agent is told to write its report from what it has. In the same way, once the rounds you set and the checking round are done, the lead cannot start more researchers.

### Follow it in the session

A bar above the lead session's message box shows what the research is doing and how much of the budget is used ("12 of 60 searches").

![A deep research at work: the researchers' card in the lead's conversation, and the bar above the message box reading Round 1 of 2 with 12 of 60 searches used](images/research-bar.webp)

It starts with **Deep research** and then reads:

- "Planning" at first.
- "Round 1 of 2 · 4 researchers at work" while a round runs.
- "Reading the reports" between rounds.
- "Checking the sources" while researchers check the key claims.
- "Writing the report", and at the end "Report ready".

Once the report is there, **Open report** at the right of the bar opens it: the page, or the Word document. Point at the bar to see the research's settings and what the report will be.

Each researcher has a line in the one card the researchers share in the lead's conversation ("4 researchers") and sits under the lead in the sidebar, like any [Hydor subagent](/guide/research#follow-subagents).

- What each one reports back shows as a line, "Reply from" and its title, with the start of what it found: click the line to read it.
- Open a researcher to watch it work: its bar says "Researching for" and the lead's title, with **Lead** to go back.

### The report

- **Page**: the report is saved as a page you keep. It shows in the conversation and is kept in the files of the session's project (its details → **Files**), or stays with the conversation when the session has no project ([Pages, documents and pictures](/guide/library)).
- **Word**: the report is a Word document (.docx) in the session's folder, made with the app's **word-documents** skill, and shows as a file card you can open or download ([Documents, images, videos and voice](/guide/documents-voice#open-or-download-the-files-an-agent-made)).

A deep research runs many agents at once. Set a spending cap in the same Options menu before you start: it covers the lead and all its researchers ([Put a spending cap on a session](/guide/research#put-a-spending-cap-on-a-session)).

## Let an agent hand work to subagents

Any agent can hand a self-contained part of its job to a subagent, which works on it at the same time and reports back. In the sessions Hydor runs, every subagent is a **Hydor subagent**: a session of its own that Hydor starts, on the same program as the session that started it unless you ask for another.

A Hydor subagent:

- has a line in the conversation's subagents card;
- sits under its parent in the sidebar;
- has its own cost and its own share of the spending cap;
- can be opened and talked to, like any session;
- sends its reply back to the parent as a message.

The agents' programs cannot start subagents of their own there: Hydor switches off Claude Code's Agent tool, its workflows and its cloud agents, and Codex's subagents, so every part of a job shows, costs and stops the same way, and other agents are told to use Hydor's.

A **Claude Code subagent** (or a "Codex subagent") still shows when a session running in VS Code or a terminal, or an earlier one, started it. It has a line in the card and a page of its own that you can read, but you cannot talk to it, and what it spends counts as the session's own ([Subagents](/guide/sessions#subagents)).

There is nothing to switch on: ask in plain words ("have three subagents each research one supplier", "let Codex write the tests while you do the docs"), or let the agent decide when a job splits well.

A session's main agent is told to work this way by itself: it keeps the planning and the checking, and hands clear parts to subagents on cheaper tiers, so the job costs less (see [Tiers: a model for each kind of job](/guide/agents-models#tiers-a-model-for-each-kind-of-job); **Lead with subagents** there turns it off).

For each Hydor subagent, the agent picks:

- **The agent and model**: a Hydor subagent runs on the program you picked for the session that started it, with its tier's model.
  - A Claude Code session's subagents think with Claude's models, a Codex session's with OpenAI's, a Custom session's with Custom's own, a Grok Build session's with Grok, an Antigravity CLI session's with the models of your Google AI plan.
  - It starts on whichever account of that program has the most usage left; when you picked an account for the session that starts it, on that one, unless it runs on another program.
  - It runs on another program (Codex in a Claude Code session, Custom with one of its models from [Settings → Models](/settings?s=models), or another agent you added, such as Gemini CLI or OpenCode) only when you ask for it by name in that conversation, as in "let Codex write the tests".
  - The agent never picks another program by itself, not even when a usage limit stops the session's own: a subagent stopped by a limit carries on once it lifts (on Antigravity CLI, once its lead gives it the work again), and work that cannot wait is the agent's to ask you about.
  - Only what you type counts (in the message box, on the start page, in a goal you set, in a chat app or by voice), never the app's notes or an agent's words, and only a name used as one: "update CLAUDE.md" or "GPT Image" asks for nothing. Name the program for the subagents you mean ("Codex subagents for the tests", "Custom subagents with Sol"): in a swarm, the lead starts its members on it the same way.
  - An agent is offered only the programs you are signed in to. Asked for a Claude Code or Codex you are not signed in to (by name, or as one of your agents that runs on it), it is told so, instead of getting another program without notice.
- **A tier** for its part, from [Settings → Models → Tiers](/settings?s=models&find=Tiers), where the tier's model for that program comes from:
  - **Quick** for a small, very clear job.
  - **Standard** for a clear task of medium size (what a Hydor subagent gets when none is asked for).
  - **Best** for a hard part that stands on its own.
  - A Hydor subagent never thinks with a tier above its parent's own, and an agent of yours can cap its subagents' tiers lower.
- **One of your agents**, by name, instead of a plain subagent: it works with its own instructions, tools and tier (see [Agents that hand work to other agents](/guide/agents#agents-that-hand-work-to-other-agents)).
  - One that runs on another program than the session's takes the work only when you name it, or its program, in the conversation.
  - An agent that keeps a conversation of its own gets the work in its inbox instead, and its reply comes back when it gets to it.
- **The folder**: the parent's, unless it names another.
- **A worktree** if it wants one: a separate copy of the folder's git repository on a new branch, so the subagent's changes do not mix with anyone else's.
- **A short title**, which is the name you see.

A Hydor subagent sees nothing of the parent's conversation, so the agent writes it a brief with everything it needs. Nobody watches it as it works: it decides small questions itself, says what it decided, and stops to ask only when it cannot go on.

### How replies come back

When a Hydor subagent's turn ends, its reply goes back to the parent as a message, which wakes the parent. A parent at work gets it without its turn ending first:

- With Claude Code, Codex, Custom, Antigravity CLI, Grok Build and Hermes, the reply goes into the running turn, between two of the parent's steps, together with any others that have come.
  - Until the parent has it, it waits above the message box with "goes in at the next step" (several in one line: "3 replies go in at the next step").
- With other ACP agents that do not take non-cancelling mid-turn messages, the replies that come during a turn go to the parent together when the turn ends.

A reply on its way when you press **Stop** waits in the paused queue.

In the parent's conversation, the reply shows as one line: "Reply from", the subagent's title and the start of what it wrote. Click the line to read the reply (its summary, when it was long), then **Open its session** or **Read the whole reply** to go to the subagent.

The line says how the subagent ended:

- "… was stopped": it was stopped before it finished.
- "… stopped with an error": it failed.
- "… carries on after a usage limit", with how it carries on: it reached a usage limit and carries on.
- "… runs again on Best", with why: its reply fell short of its brief.

A reply that came while the parent was still working shows in place, between the steps before and after it.

A Claude Code or Codex subagent that worked in the background comes back the same way: one line, "Reply from" and its title (or "… was stopped", "… stopped with an error"), with the start of what it wrote; click it to read the reply, then **Open its session** to go to it. A Codex subagent's reply is fetched from its own conversation when you open the line ("Loading its reply").

- A reply longer than about 4,000 characters arrives as a short summary written by the helper model ([Agents, accounts and models](/guide/agents-models)); the parent can still read it whole.
- If a Hydor subagent stops with an error, or is stopped before it finishes, the parent is told that too.
- If a usage limit stops a Hydor subagent's turn and it carries on (with another account, with API credit, or by itself once the limit resets), the parent is told that instead of an error, so it doesn't start the work again.
  - The subagent's reply comes when it finishes; only one that stays stopped is reported as an error.
  - More in [Use all your accounts: switch at a limit](/guide/agents-models#use-all-your-accounts-switch-at-a-limit).
- A Hydor subagent started on Quick or Standard whose reply does not pass a quick check (the helper model reads its brief and its reply), or that stops with an error, runs again a tier up, as far as Best and never above the highest its lead allows; the parent is told it happened and why.
  - Only the reply to its brief is checked, not its later replies to messages.
  - An agent of yours can turn this off (**Step up when a check fails**).
  - The parent can also step a subagent up itself when it finds its result not good enough.
- The parent can check on its Hydor subagents at any time (what each is doing, its agent and model, what it has spent, the start of its latest reply) and send one of them more to do.
- Replies from turns that ended while the app was stopped are passed on when it starts again.

You can open a Hydor subagent and talk to it like any other session. Whatever it replies at the end of a turn goes back to the parent as well.

### Follow subagents

![Three Hydor subagents: one working, one waiting on a dependency and one finished](images/research-subagents.webp)

- **In the parent's conversation**: the subagents one turn started show together as one card under that turn, the Hydor ones in one card and the program's own in another.
  - **Its top line** says how many and of what kind, with what they all share ("3 Hydor subagents · Claude Code · Sonnet 5.5", "6 Claude Code subagents · Sonnet 5.5", "4 researchers" in a deep research), and how they stand ("5 working · 1 done", also "1 needs you", "1 stopped", "1 failed").
    - Click it to fold or unfold the card.
    - It is open while any of them works or needs you, and folds to that line once all have finished.
  - **Each subagent has a line**: a dot in its state's colour (blue while it works, amber when it needs you, green done, grey stopped, red failed), its title, and how it stands (how long it has worked, "Needs you", "3 min ago" when it finished, "Stopped", "Failed").
    - On a wide screen the line also shows what it has that the others don't (its kind or model, the agent of yours it works as, its tier).
    - Click a line to open the subagent.
  - **Cost and step-ups**: a Hydor subagent's line also shows what it has spent, and pointing at one that stepped up shows "Stepped up from" its first tier and why. A Claude Code or Codex subagent has no cost of its own.
  - **Many at once**: while others still work, the finished ones fold into one line ("4 finished: " and their titles; click it to see them), failed ones stay as lines of their own, and with more than six at work, five show, with **Show 3 more**.
  - **One subagent** started by a turn shows as a one-line card with its kind ("Claude Code subagent · Explore · Sonnet 5.5").
  - **Stopping**: point at a line (or reach it with Tab) and **Stop** shows in place of its time (on a touch screen a small stop button is always there).
    - A Hydor subagent stops at once, a Claude Code subagent asks first ("Stop this subagent?"), and a Codex subagent cannot be stopped one by one from here.
    - The card's **⋯** menu has **Stop 5 subagents** (with how many can be stopped), which stops them all without asking.
- **In the sidebar**: subagents sit under their parent, folded into one line such as "3 subagents · 1 needs you · 2 working", or "5 subagents · 1 working" with a program's own among them.
  - Click the line to unfold them (a program subagent's row has no ⋯ menu); it stays open while you are in one of them.
  - On a phone, where the sidebar is a drawer, tapping the line unfolds it without closing the drawer.
- **In the subagent**: a bar above the message box says "Subagent of" and the parent's title ("its replies go back there"), with **Open parent**.
  - A Claude Code or Codex subagent's page is read-only: it shows the task it was given, its steps and its reply, live while it works, with a bar that says "Claude Code subagent of" and the parent's title instead of a message box, with **Open parent**, and no **Resume** or session menu.
  - While a Claude Code subagent works, **Stop** in its header stops it, asking first.
  - Sending it a message, resuming, forking, handing it off or deleting it are refused: its program runs it inside the parent's session, so talk to the parent.

A Hydor subagent that needs your approval or an answer waits for you like any session, and shows in the Inbox ([Inbox and notifications](/guide/inbox)).

Open a waiting reason in the sidebar or work tray to see the session or job holding up a Hydor subagent. The lead can check the same state with `session_dependencies`.

### What Hydor subagents can and cannot do

- **One level.** A Hydor subagent cannot start Hydor subagents of its own: it does the part itself and says what else is needed.
- **Never freer permissions.** A Hydor subagent never gets freer permissions than the session that started it.
  - When it runs another of Claude Code, Codex and Custom, it gets the freest of that agent's permissions that is no freer than the parent's; other agents (Gemini CLI and the like) start with their own default.
  - When you switch permissions in the parent session, its current and future Hydor subagents switch with it right away (still never freer than the parent or a named agent's own stricter mode).
- **A share of the cap.** If the parent has a spending cap, each new Hydor subagent gets a share of what is left of it, and the parent's cap covers them all ([Caps for subagents](/guide/research#caps-for-subagents)).
- **The same account.** A Hydor subagent that runs the same agent as its parent (Claude Code or Codex) uses the parent's account.
- **A few at a time.** Only so many of one session's Hydor subagents work at once; the agent waits for one to finish before it starts another.
- **Temporary access to connected tools.** When your lead starts a subagent, ask it to allow only the tools you name from specific remote or built-in accounts for a set time. Each tool must already be available to the lead and to a new subagent. The lead can revoke the permission early. Resuming the subagent or retrying on a higher tier keeps the original deadline and revocation.
  - Hydor checks the lead’s current access and both sessions’ rules on each call. **Ask first** still waits for you. At expiry or revocation, Hydor also refuses pending Outbox calls. Calls already sent can finish. This covers Hydor’s connected-account tools. A restricted subagent cannot use connected apps that launch a local command. Shell, browser, vault and independently configured tools have their own permissions.

### Set how many work at once

In [Settings → Capabilities → Subagents](/settings?s=children), set **Working at once, per session** with − and + (in the **Subagents** group; its (i) lists the limits that hold for Hydor subagents) ([go there](/settings?s=children&find=Working%20at%20once%2C%20per%20session)): from 1 to 12, 4 to start. It counts each session's Hydor subagents separately, not the whole app's. A deep research uses its own **Researchers at a time** instead, and a swarm its **Swarm size**.

## Set a swarm on a hard problem

A swarm puts a team of agents on one problem. A lead agent splits it into genuinely different angles of attack (different methods, assumptions or ways of looking at it) and starts a member for each. Members post what they try and find to a shared board, read each other's posts and message each other; the lead steers, starts more members as some finish, and has the answer checked before it gives it to you.

It is meant for hard problems with many possible routes: a proof, a stubborn bug, a question nobody has a clear way into. It costs several times what one agent does.

### Start a swarm

1. On the start page, open **Options** and pick **Swarm**.
2. Choose **Swarm** ("Up to 5 agents at once, each from its own angle"; the number is your swarm size).
3. Type the task and press **Start**.

The Swarm row reads "On · 5 at once", and the Options chip names it.

- **Swarm size** at the bottom of that menu takes you to its setting.
- As with a deep research, the mode is not kept for your next session, and only one of the two can be on.
- A spending cap set in the same Options menu covers the lead and every member.
- A scheduled task's editor has the same **Swarm** setting, for a swarm on each run.

The first time you pick **Swarm** (or **Campaign**), a dialog called "Before you use Swarm" explains what it does, what it is worth it for, what it is not worth it for and what it costs. Press **Use Swarm** to go on, or **Cancel** to leave it off. It shows once for each mode, for you, on every device, whether tips are on or not; asking an agent to show the tips again brings it back too.

You can also turn a swarm on or off, or change it to a campaign, inside a session: open its menu (⋯) → **Session settings** → **Swarm** (its hint reads **Off**, **On** or **Campaign**) and pick **Off**, **Swarm** or **Campaign**.

- The change takes effect from your next message: the session's agent (Claude Code or Codex) restarts with the new instructions and tools before that message, and the conversation carries on.
- Turning a swarm on turns a deep research off, and the other way round.
- The entry is not there for a confidential session, nor for a session another session started (a member, a researcher, a subagent).
- The message box's chip beside the **+** (its **Options**) has the same **Swarm** row, below **Permissions**.

### How a swarm works

The lead splits the problem into angles, members work on them side by side and share what they find on a board, and the lead steers and has the answer checked before it reaches you.

```mermaid
flowchart TD
  A[You give the task] --> B[The lead picks different angles]
  B --> C[Member for angle 1]
  B --> D[Member for angle 2]
  B --> E[Member for angle 3]
  C & D & E <--> F[The board: progress, findings, questions, notes]
  F --> G[The lead steers, passes findings on, starts more members]
  G --> H[An independent check of the answer]
  H --> I[The answer to you, with the angles that failed]
```

1. The lead works out what the task asks and what a checked answer looks like, and chooses up to your swarm size of different angles (for a proof: a direct argument, contradiction, induction, small cases and a computer search, known results).
2. It starts one member per angle. Each member is a Hydor subagent with a brief: the whole problem, its angle, what counts as done and how to check it, titled by its angle. Members run the lead's own model and effort unless the lead picks others.
3. Members post to the board as they go: **Progress** (what they tried and where they are), **Finding** (a result the others can use now), **Question** (something they need answered) and **Note**. They read the board every few steps, build on each other's findings, skip what someone has ruled out, and answer questions put to them.
4. The lead hears of the board in batches: a finding, a question or a message for the lead reaches it within about a minute; progress alone, every few minutes.
   - It passes useful findings on, turns a member that is stuck or repeating another to a new angle, asks one member to check another's result, and starts members for ideas nobody has tried as others finish.
   - Each time it hears from them it first looks for members that are idle, stuck or repeating each other, runs that are clearly losing (it stops them), and a promising result nobody is building on, and acts at once rather than asking you.
   - It answers the members' questions itself and passes on to you only what only you can decide (the goal, the limits, money, keys, anything published).
   - When most of the time or budget is spent, it opens no new angles and has the best result checked and finished.
5. Before it concludes, the lead has the answer checked independently: by another member, by a computation, or by its own careful check.
6. When the problem is solved or the angles are used up, it stops the members still working and gives you the answer: the result, how it was found and checked, and which angles failed and why.

A member that finishes its angle sends its report to the lead. A message for a member that is not working wakes it up.

**A swarm with a goal**: a session that leads a swarm can have a goal the app checks. Each round is then the whole swarm's work, and the app, not the lead, decides when it is done. See [A goal for a swarm](/guide/goals#a-goal-for-a-swarm).

### Follow it: the bar and the board

The lead's session has a bar above the message box: **Swarm** · "choosing its angles" at first, then something like "3 working · 2 done · 14 posts", and **Board**.

![The swarm board: its members, each with what it is doing, and the posts they made, newest first](images/research-swarm.webp)

Each member's session has a bar too: "In the swarm of" and the lead's title ("its posts and report go there"), with **Board** and **Lead**. In the sidebar the members sit under the lead, folded into a line like "5 swarm members · 3 working".

**Board** opens the swarm board (from the bottom of the screen on a phone):

- **Members**: how many are working and how many may work at once, then each member with what it is doing now, or "Finished its turn", "Stopped" or "Stopped with an error". Click a member to open its session; **Open the lead** goes to the lead. Before the lead has chosen its angles, the list says none have started yet.
- **Posts**: everything posted, newest first. Each post shows who wrote it (Lead, or the member's title), who it was for when it went to one member or to the lead, its kind (Progress, Finding, Question, Note) and how long ago. Switch between **All**, **Findings** and **Questions**. New posts appear as they come.

### Stop members

**Stop all** on the board (there while members are working) stops every member still working. Stopped members keep what they did, and new posts no longer wake them. The lead is told you stopped them, and it can still give one of them more to do. The lead stops members itself once the problem is solved.

### Set the swarm size

In [Settings → Capabilities → Subagents](/settings?s=children), **Swarm size** (in the **Swarm** group; [go there](/settings?s=children&find=Swarm%20size)) sets how many members of one swarm or campaign work at once: from 1 to 16, 5 to start. Each member costs about what one agent does; the lead starts more as some finish.

## Make one big change with a campaign

A campaign is the other kind of swarm, for one big change across a codebase rather than one hard problem: a migration, a framework upgrade, a rename everywhere. It needs a folder that is a git repository.

- **Start it** in the same place: **Options** → **Swarm** → **Campaign** ("One big change in parts, each in a worktree"). The Swarm row then reads "Campaign · 5 at once".
- **In a session that is already going**, its menu (⋯) → **Session settings** → **Swarm** → **Campaign** does the same from your next message.

How it runs:

1. The lead splits the change into parts (packages, modules, folders) and posts them as its plan.
2. A member makes each part on a branch of its own in a new worktree, at most your swarm size at once, runs its checks and posts the part as done or failed; a failed part gets one more try.
3. The lead merges the finished parts one at a time with the checks run after each (or opens a pull request for each, if you asked for that), and reports what changed and what failed.

Its bar reads "Campaign · 12 of 40 parts done · 2 failed", and its board shows the parts and how each stands beside the posts. See [Campaigns: a big change in many parts](/guide/engineering#campaigns-a-big-change-in-many-parts).

## Get a second opinion on a turn

A second opinion has another company's model check what an agent did in one turn against what you asked: the files it changed, the commands it ran and its reply. It treats the agent's reply as claims to check, not as evidence.

The reviewer looks for what is:

- **missing**: asked for but not done, or claimed but not done;
- **wrong**: bugs, wrong facts or numbers, a misread request;
- **risky**: changes that could break something, lose data or leak secrets;
- **extra**: changes nobody asked for that get in the way.

### Ask for one

1. Open the session's menu (⋯) and choose **Second opinion**.
2. Under **Who checks it**, pick the reviewer. The suggested one comes first.
3. Under **Which turn**, pick the turn to check. The latest finished turn is picked for you; up to 12 recent ones are listed, each with when it was and how many files it changed.
4. Press **Ask** (the button names the reviewer: **Ask Codex**, for example).

A card shows under that turn at once and fills in when the reviewer answers, usually within a minute or two. A turn that is still running cannot be checked until it ends. On a phone, the dialog opens from the bottom of the screen.

### Who can check the work

Only a model from a different company than the one whose model did the work, so nobody checks their own:

| The session runs | It can be checked by |
| --- | --- |
| **Claude Code**, or any session running an Anthropic model | **Codex** (through the Codex program), or one of Custom's models that is not Anthropic's |
| **Codex**, or any session running an OpenAI model | **Claude** (Sonnet, through Claude Code), or one of Custom's models that is not OpenAI's |
| Any other session (Custom or another agent with another maker's model) | Claude, Codex, or one of Custom's models from a different maker than the session's model |

Claude and Codex are offered only when you are signed in to them (and so are the models of their plans). Without the other program, the suggested reviewer is one of your Custom models from another maker: one that Custom's **Best**, **Max** or **Standard** tier names, when there is one. With no model from another maker either, add one in [Settings → Models](/settings?s=models).

Custom's models are the ones you added in [Settings → Models](/settings?s=models). The reviewer only reads: Claude and Codex may open files in the session's folder to check something specific, but they change nothing. Besides the turn itself, the reviewer sees your first message in the session and your message before that turn, for context. When the changes are too large to show in full, part of them is left out, and the card says so.

### What the card shows

The card's heading reads **Second opinion** and the reviewer's name, then:

- While it works: "Checking the work" and how long it has taken, with a line saying what the reviewer is reading.
- When it is done: the findings by severity ("1 critical · 2 important"), **Looks good** (with a count of minor points, if any), or **No clear verdict** when the answer could not be read as findings.
- If it failed: **No answer**, with the reason (the reviewer's program is not installed here, it gave no answer within 8 minutes, or the app restarted meanwhile) and **Try again**.


![A second opinion's card under a turn, opened: the reviewer's summary and its most serious finding, with the minor ones folded away](images/research-opinion.webp)

Click the heading to open or fold the card. Inside are the reviewer's summary and its findings, worst first. Each finding has:

- its severity: **Critical** (wrong, broken or unsafe as it stands), **Important** (fix it before relying on the work) or **Minor** (worth a look, fine to leave);
- a short title, and the file and line it concerns (click it to open the file there);
- what is wrong, why it matters and how to fix it.

When there are worse findings, the minor ones fold under **Show N minor** (**Hide minor ones** folds them again). The × dismisses the card.

### Send its points to the agent

- The send button beside a finding (a paper plane: **Send to agent**) puts it in the message box, ready to send or edit.
- **Send all to agent** puts all the findings shown in the message box at once.
- While the agent is working, **Queue all** (or **Queue it**) adds them to the session's queue, to go to the agent when its turn ends.

The message names the reviewer, lists each point with its severity and file, and asks the agent to check each one against its work, fix what holds up, and say which it leaves and why.

## Compare models in the arena

The model arena sends the same prompt to two or three models at once, so you can compare their answers side by side and keep the best. Before you keep one, the models can debate each other's answers and one of them can merge the answers into a single one.

A Claude Code or Codex you are not signed in to is not offered. Each answer you keep counts toward a rating that shows which models win on your own tasks.

```mermaid
flowchart TD
  A[One prompt] --> B[Your first model]
  A --> C[A second model]
  A --> D[A third model, if you picked one]
  B & C & D --> E[Compare the answers side by side]
  E --> F[Optional: a debate of 1 to 3 rounds]
  F --> G[Optional: one model merges the answers]
  E --> H[Keep this one]
  F --> H
  G --> H
  H --> I[The other sessions are archived and the ratings change]
```

### Start a match

1. On the start page, choose the program in **Options → Runs on** and pick its **Model** in the message box. This is the first model in the match.
2. Open **Options** → **Arena** and choose **Compare models** ("The same prompt to more models, side by side"), or **Debate** ("They read each other's answers and revise, then one merges them").
3. Under "Beside the model you picked, also ask (up to 2)", tick one or two more models. The list offers a few models each of Claude Code, Codex and Custom, and the other agents you added; when it is long, a **Find a model** field narrows it.
4. Type the prompt and press **Start**.

The Arena row reads "+1 model" or "+2 models" ("Debate · +2 models" for a debate), and the Options chip names it. This browser remembers your last picks, but the arena is not kept on for your next session.

![The Options menu on the Arena choice: Compare models picked, and models to run beside the first one](images/research-arena-start.webp)

With **Debate**, **Rounds** picks one to three (two to begin with). Once every model has answered, the match runs the rounds and then the merge by itself, as described below; you still choose which answer to keep.

The first time you choose **Compare models** or **Debate**, a dialog called "Before you use Arena" explains what it does, what it is worth it for, what it is not worth it for and what it costs; press **Use Arena** to go on, or **Cancel**. It shows once for you, on every device, whether tips are on or not.

Unlike a deep research or a swarm, the arena is a choice for the start page only: it sends your first message to the other models, so it cannot be added to a session that is already going.

Each model works in a session of its own, with the same prompt, attachments, folder and session settings (agent, memory, spending cap), and its agent's usual effort and permissions. In a git repository, turn on **New worktree** in the folder menu so that each model gets its own copy of the code instead of all of them changing one folder. If a model cannot start, the app says so and the match goes on without it.

### Compare the answers and keep the best

Each session in a match has a bar above the message box: **Arena** · "the same prompt went to other models", with **Compare the answers**. That opens the compare page: the prompt at the top and a column per model with its latest reply, filling in as it comes. The columns sit side by side on a wide screen and one under another on a phone.

![The compare page: the prompt, the Debate and Merge controls, and one column for each model's answer with Keep this one under it](images/research-arena.webp)

- **Keep this one** (once that model has replied) keeps its answer. Its session wins the match, and the other sessions are archived: out of your session list, but still there to open. The columns then say **Kept** and **Archived**.
- **Open** goes to a model's session. On the kept one it reads **Go on here**, to carry on the conversation with the winner.
- **Which models win** (**Board** on a phone) opens Usage → Arena.

### Debate and merge before you keep

When every model has answered, **Debate** and **Merge** appear above the columns. Nothing is kept by itself: you still press **Keep this one**.

**Debate** has the models argue it out for 1, 2 or 3 rounds (**1 round**, **2 rounds**, **3 rounds** beside it; two to begin with). In each round every model:

1. reads the others' latest answers, which it sees as Answer A, B and C without the names of the models;
2. says where it disagrees and why;
3. answers again.

This happens in each model's own session, so the messages are in those conversations too. After each round a helper model lists the points the answers agree on and the points still in dispute. A debate ends early when no point is disputed any more or no answer changes, and a model that stops with an error drops out while the others go on.

- The tabs above the columns, **First answers**, **Round 1**, **Round 2** and so on, show each round in the columns. The parts that are new or changed since the round before are marked at their side. **Where it disagrees** under a model's name opens what it objected to.
- A strip above the columns lists **Agreed** and **Still disputed** for the round shown, with each model's position on a disputed point. When no helper model can answer, the strip says so instead of listing anything.
- With **New worktree** on, a round is a code review: each model reads the others' changes as diffs, leaves **Review comments** by file and line, and may change its own files.
- **Stop** ends a debate or a merge that is running; what was done so far stays. **Debate again** starts a new one after a debate that was stopped or failed. A match is debated once, and not after it was merged or an answer was kept.

**Merge** has one model write a single answer from the best of each.

- **written by** beside the button names the model, which is the one rated highest in your arena to begin with, and opens a list to pick another.
- The merged answer is a session of its own, shown under the columns as **Merged**, with each part marked by the model it came from and a **Still disputed** list of what the answers did not settle.
- After a debate it starts from where the debate left the answers.
- In a worktree match it works in the folder of the model that writes it and applies the best ideas of the others' changes there.
- Keep it like any other answer. **Merge again** archives the first merge and writes another with the model you pick.

A debate costs one more turn for each model in every round, plus a short helper-model call to list the points. A merge costs one more session.

### See which models win

[Usage → Arena](/arena) (in the search box, Ctrl+K, it is "Model arena") shows **Which models win on your tasks**: each model with its **Rating**, how many times it was **Kept** out of the matches it played, and its **Win rate** (not shown on a phone). The rating is an Elo rating, the kind used to rank chess players, starting at 1000: in each match you decided, the answer you kept beat each of the others.

A merged answer that is kept, or beaten by another, counts as one row called **Merged**, whichever model wrote it: it shows whether merging beats choosing. Below it, **Matches** lists your latest matches (up to 100): the prompt, the models and when, marked with the winner, or **Open** for a match you have not decided. Click one to compare its answers.

## Put a spending cap on a session

A spending cap is the most a session may spend, at API prices: what its tokens would cost through the API, whatever plan you actually pay with. When it gets there, the agent stops until you raise the cap. It is a good companion to anything that runs many agents: a deep research, a swarm, subagents, an arena match.

### What counts

- The session's own model calls, including its agent's own subagents (Claude Code subagents, for example).
- The Hydor subagents it started: its cap covers them too.
- Models on this computer (through Ollama or vLLM) cost nothing.
- Tokens with no known price cannot be counted. The cap dialog says so when the session may have spent more for that reason.

See [Usage, limits and costs](/guide/usage) for what sessions cost overall.

### Set a cap when you start

On the start page, open **Options** → **Spending cap**. Type an amount in dollars and press **Set** (or Enter), or pick $1.00, $5.00, $10.00 or $25.00. **No cap** removes it. The Options chip then names the cap ("$5.00 cap").

Unlike a deep research, a swarm or the arena, the cap you pick stays: your next sessions start with it, on any device, until you change it.

### Set or change the cap of a session

Open the session's menu (⋯) → **Session settings** → **Spending cap** (the current cap shows beside it).

![The Spending cap window: what the session has spent so far, the cap with its quick amounts, and the points where it asks you](images/research-cap.webp)

The dialog shows **Spent so far**, split between this session and its Hydor subagents when it has any ("This session $1.20, its Hydor subagents $0.80"; the dialog adds "Subagents it starts count too."), and, for a Hydor subagent, how much of its parent's cap is spent. Type an amount in **Cap** or pick $1.00, $5.00, $10.00 or $25.00, then press **Set the cap** (or **Change**). **Remove the cap** takes it off.

A cap can be from $0.01 to $100,000. If it is not more than the session has already spent, the dialog warns that the session stays stopped. On a phone, the dialog opens from the bottom of the screen.

### The bar above the message box

While a session has a cap, a bar above its message box shows what it has spent of it ("$1.20 of $5.00") with a line that fills up: amber from 80%, red at the cap, where it says **Cap reached**. When Hydor subagents have spent some of it, it adds "with subagents" (on a wider screen); point at the amounts to see the split. **Change** (or **Raise**, once it is reached) opens the cap dialog.

### Checkpoints: ask me on the way

A session with a cap also asks you before the cap: the cap dialog's **Ask me at** lists the points (by default 50% and 80% of the cap).

- **Add your own** as a share like "30%", an amount like "$2.50", or a share of your plan's usage window like "w30", then **Save checkpoints**.
- **At a checkpoint** the turn pauses, its running Hydor subagents too, and a card says "Spent $3.00 of $5.00" with **Keep going**, **Raise the cap to …**, **Switch to a cheaper model** and **Stop**.
- **The bar** above the message box shows the checkpoints as ticks, and "Paused: asking" while the card waits.
- Each checkpoint asks once. Sessions that run by themselves (Hydor subagents, scheduled tasks, apps) have none unless you set them.

[Usage, limits and costs](/guide/usage#ask-me-at-checkpoints) has the whole of it, and the daily and monthly budgets across all sessions.

### What happens at the cap

The cap is checked after each model call, so a turn stops right after the call that reaches it (the total can end a little above the cap):

- The agent stops, and a note under the turn says "Stopped at the spending cap" with what was spent of the cap, and **Raise the cap…**. A notice names the session that stopped.
- Its Hydor subagents that are running stop too. Their note says that the session that started them reached its spending cap, with **Open it** to go there.
- New messages wait. A message you send is not sent: a notice says the cap is reached, and your text goes back into the message box. Messages in the queue are held ("The queue is on hold") until you raise or remove the cap.

### Raise or remove the cap

Click **Raise** on the bar or **Raise the cap…** on the note (or use the session's menu), then set a cap above what the session has spent, or remove it. Messages held in its queue then go out. A Hydor subagent stopped by its parent's cap takes messages again once the parent's cap is raised.

### Caps for subagents

Each new Hydor subagent gets a cap of its own: an equal share of what is left of the parent's cap, kept for the parent and as many Hydor subagents as may work at once. The parent's cap still covers them all, so when it is reached, all of them stop. When nothing is left of it, the agent cannot start more Hydor subagents and is told to finish with what it has.

### Caps on scheduled tasks and apps

- **Scheduled tasks**: a task's editor ([Settings → Scheduled tasks](/settings?s=tasks), **New task**, or a task's menu → **Edit**) has the start page's **Spending cap** in its row of settings, and **Stops past $** under **Each run** sets the same cap; leave it empty for no cap.
  - Each run's session stops at it.
  - It applies to runs that start a new session; a run that posts into an existing session works within that session's own cap.
  - A task an agent sets up for you from a conversation starts each run with that conversation's settings, its cap included. See [Scheduled tasks](/guide/tasks).
- **Apps**: an app's **Limits** have **Most one run may spend (US$)**. See [Apps](/guide/apps).

## Ask an agent

- "Start a deep research on heat pumps for a 1930s house, with 6 researchers at a time, a Word report and a $10 cap."
- "How far along is the deep research in my 'EV chargers compared' session?"
- "In my 'EV chargers compared' session, turn on deep research with 6 researchers and a Word report, from my next message."
- "Switch my 'Flaky tests' session to a swarm, and back to one agent when I say so."
- "Put a $5 spending cap on this session, and tell me what it has spent so far."
- "Ask me at $2 and $4 on this session, with a $5 cap."
- "Let up to 6 subagents work at once per session, and make swarms 8 agents."
- "Start a subagent that can only use the connected Email account’s search tool for 15 minutes. Revoke its access when it finishes."
- "Which of these subagents did Hydor start, and which did Claude Code?"
- "Tell me what the research team is waiting on and whether anyone needs my approval."
- "Get a second opinion on the last turn of my 'Billing refactor' session, and tell me what it found."
- "Which models win in my arena? In the latest match, keep the Claude Code answer."
- "Debate the answers of my latest arena match for two rounds, then merge them with the model rated highest."

- “Does a child count twice while its first message is being sent?” (No: it occupies one running slot.)
