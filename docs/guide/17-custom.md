# Custom, the app's own agent

Custom is Hydor's own agent: it runs the models of your Claude, ChatGPT and Grok plans, and any model you add, from OpenRouter, Ollama, vLLM or another OpenAI-compatible server, with the same tools, skills and connections as Claude Code and Codex. This topic covers what it can do, its permission modes and how it checks commands, Auto mode, the sandbox for commands, goals, how it copes with long work and weaker models, and its settings.

![Settings → Models: the helper model, and models on this computer](images/custom.webp)

## What Custom is, and when to use it

Claude Code only runs Anthropic's models, and Codex only OpenAI's. Custom runs the models of your Claude, ChatGPT and Grok plans too, through the sign-ins of Claude Code, Codex and Grok Build on this computer. It also runs any model you set up in [Settings → Agents → Models](/settings?s=models): open models on your own computer, cheap or free models through OpenRouter, or a server of your own.

There is nothing to set up for your plans' models. Once a program is signed in, Custom's **Model** menu offers its models under **Your subscriptions**:

| Signed in on this computer | Custom's **Model** menu offers |
| --- | --- |
| Claude Code | Claude Opus, Fable, Sonnet and Haiku |
| Codex, with ChatGPT | the models your ChatGPT plan lists |
| Grok Build, with a Grok plan | the models Grok lists for it |

They use your plan's usage, not an API key. See [Agents, accounts and models](/guide/agents-models#where-customs-models-come-from) for where Custom's models come from and for adding more.

Use Custom when you want:

- a model that never leaves your computer (Ollama or vLLM), or a whole session that doesn't:
  - a [confidential session](/guide/sessions#keep-a-session-confidential) always runs on Custom;
  - it uses only models on this computer or your own network, never the models of your plans, which run on Anthropic's, OpenAI's or xAI's servers;
- a particular model, such as DeepSeek, Qwen, GLM or Kimi;
- Custom's own tools and rules with a model of your Claude, ChatGPT or Grok plan, or to keep costs down, or to work when one of your plans is used up (with a model from elsewhere).

It helps with anything: research, writing, documents and everyday tasks. In a code project (a folder with a `package.json`, `Cargo.toml`, a git repository and the like) it works like a careful engineer: it reads before it changes, follows the project's own instructions, and runs the project's tests and checks before it says it's done.

Custom reads the project's `AGENTS.md` or `CLAUDE.md` files and follows your [Agent Guidelines](/guide/guidelines), like the other agents.

## Start a Custom session

You pick Custom in the **Options → Runs on** menu on the start page, then a model under **Model**.

![The start page's Runs on menu: Claude Code, Codex and Custom ("Any model: OpenRouter, Ollama, vLLM"), where it runs, and Models for Custom](images/custom-agent.webp)

1. On the start page, click **Options → Runs on** and pick **Custom** ("Any model: OpenRouter, Ollama, vLLM").
2. Click **Model** and pick one of your models, or **Automatic** when the menu offers it.
   - Custom's tiers fill themselves in from the models it has: your Claude plan's, then your ChatGPT plan's, then your Grok plan's, then those you added that are not on this computer.
   - Once its Best tier names a model, a session on Automatic starts on it and leads subagents (see [Tiers: a model for each kind of job](/guide/agents-models#tiers-a-model-for-each-kind-of-job)).
   - If the list is empty, add a model first: **Options → Runs on** → **Models for Custom**.
3. Under **Options**, pick **Permissions** (see [Choose what Custom may do without asking](#choose-what-custom-may-do-without-asking)). **Effort** is offered for a model that reasons; for the other models Custom has no Effort setting. What it offers depends on the model:
   - a model of your Claude, ChatGPT or Grok plan: the efforts its program lists for it (while **Default** is picked, the program's own);
   - an [OpenRouter model](/guide/agents-models#effort-for-openrouter-models): the efforts OpenRouter lists for it (medium while **Default** is picked);
   - an [endpoint](/guide/agents-models#other-openai-compatible-endpoints)'s model: its **Effort levels**, when the endpoint says it reasons or you set its **Reasoning effort** to **Yes**.
4. Type the task and press Enter.

A model on this computer served by vLLM starts the first time a session uses it; the session says "Starting … with vLLM (the first time takes a minute or two)…".

While Custom works:

- A message you send joins the running turn at the next model step, once any running tools finish. **Send now** on a queued message does the same.
- You can also queue messages to wait until the turn ends.
- You can switch the model from the menu under the message box. Custom uses the new model from its next step on, even in the middle of a turn.

## What Custom can do

- **Files**: read them (text with line numbers, a part of a long file at a time, a folder's contents), create, rewrite and edit them, list folders, and find files by name or by what they contain.
  - Before it rewrites a whole file it hasn't read in this session, it is asked to read it first.
- **Documents**: PDF, Word, Excel, PowerPoint, OpenDocument, RTF and EPUB files are read as text.
- **Images**: pictures you attach, image files it opens, and images from web pages or tools.
  - A model that sees images gets the picture (for an endpoint's model, when the endpoint says so or you set **Sees images** to **Yes**).
  - For one that doesn't, the helper model describes it (see [Images for models that don't see](#images-for-models-that-dont-see)).
- **Commands**: run shell commands in the session's folder, for up to two minutes by default and ten at most.
  - Servers, watchers and other commands that keep running go in the background: Custom reads their output when it needs to, and can stop them.
  - They also stop when Custom exits, and its next turn is told which ones still run.
- **Web pages**: fetch a page as clean text with its headings, links, lists and tables; PDFs and Office files online are read as text.
  - It only reaches public addresses; for this computer or its network it uses a command such as `curl`.
- **A plan**: for work with several steps it keeps a checklist, shown in the session, and ticks items off.
- **Skills**: it loads the skills that fit the task: the project's, yours (Claude Code's and Codex's skill folders) and the app's [skill library](/guide/skills).
  - It knows them by group and name, and can also look for one by what the work is, in a few words.
- **MCP servers**: Custom's own, added in [Settings → MCP servers](/settings?s=mcp) (see [Add a server](/guide/connections#add-a-server)), and those set up for Claude Code (for all folders and for this folder), in the project's `.mcp.json` and in Codex.
  - A name kept for Custom wins.
  - One that asks for a sign-in in the browser is signed in to there (see [Sign in to a server](/guide/connections#sign-in-to-a-server)).
- **The app's own tools**: web search, the browser, memory, pages, your [connections](/guide/connections) and the rest, as every agent here gets them.

Each step shows in the session with a plain name ("Read index.ts", "Edit README.md", "Fetch https://…"), with its diff or output a click away.

## Choose what Custom may do without asking

The **Permissions** setting (under **Options** on the start page, or in the menu under a session's message box) decides what Custom does on its own. Shift+Tab in the message box moves to the next mode.

![The Permissions menu: Ask, Accept edits, Auto, Full access and Plan](images/custom-permissions.webp)

| Mode | Goes ahead on its own | Asks first |
| --- | --- | --- |
| **Ask** (the default) | Commands that only look around (`ls`, `cat`, `git status` and the like) | Editing files and running commands |
| **Accept edits** | Edits to files in the session's folder, and commands that only look around | Running commands, and anything outside the folder |
| **Auto** | Routine steps | Risky ones, after a quick check: see [Auto mode](#auto-mode) |
| **Full access** | Everything: no approval prompts and no command [sandbox](#the-sandbox-for-commands) | Nothing |
| **Plan** | Reading and planning only | Nothing: it can't edit files or run commands, and only uses tools that read |

- **Full access** includes administrator commands and changes outside the folder. They use your computer account's permissions: this does not grant administrator access your account lacks. Confidential sessions still keep their network restrictions.
- **Plan** ends with a numbered plan. To carry it out, switch to another mode and tell it to go ahead.
- Outside Full access, some commands always ask: see [Commands that always ask](#commands-that-always-ask).

## Approve or deny what Custom wants to do

When Custom needs your OK, a card appears in the session (and in the [inbox](/guide/inbox)). Its title says what the step does and why it asks, for example "Edit /home/you/notes/plan.md — it changes files outside the session folder". For a command, the card shows the whole command.

![A card asking to run a command, with Allow, Always allow npm run build and Reject](images/custom-approval.webp)

- **Allow** lets this one step run.
- **Always allow …** lets it run, and similar steps from now on in this session, without asking. The button says what it covers: "Always allow npm run build …", "Allow all edits", "Always allow reading in ~/data", "Always allow changes in ~/site".
- **Reject** stops this step. Custom is told you declined, and not to try it again.

How **Always allow** works for commands:

- Custom splits a command into its parts (at `&&`, `;`, `|` and so on) and checks each one.
- A rule covers the command it was made for, by its first words (`git status`, `npm run build`, `docker compose up`), so nothing can ride along after `&&`.
- Commands that only look around never need a rule.

**Always allow** isn't offered when it can't be safe:

- for code given right in the command (such as `python -c "…"`);
- for a file whose name can't be known in advance;
- for a command that can't be read with confidence;
- for risky commands, which ask every time.

## Commands that always ask

Outside Full access, these steps ask you every time, Auto included, whatever you allowed before:

- running as the administrator (`sudo` and the like);
- deleting files outside the session folder, deleting the session folder itself, or deleting files it can't name in advance;
- piping a download straight into a shell, or running a download straight away;
- writing raw data to a disk, formatting or repartitioning a disk;
- shutting down or restarting the computer;
- changing scheduled jobs (`crontab`);
- changing permissions or owners of a whole folder tree;
- changing SSH keys, or settings and startup files in your home folder (such as `.bashrc` or `~/.config`), unless the session works in that folder.

## Files outside the folder and files with keys

In Ask, Accept edits and Plan, Custom asks before it reads or changes files outside the session's folder (the temporary folder doesn't count). **Always allow** then covers that folder, for reading or for changes.

Files that hold keys or passwords ask before they are read or changed, inside the folder too:

- `.env` files (not examples), SSH and other private keys, `.netrc`, `.npmrc` and credentials files;
- your cloud and password-store folders, the agents' own sign-ins, and the app's own data;
- changes to git's own settings and hooks.

**Always allow** then covers just that file.

Files you attach to your messages are the exception: the app keeps them with its own data, but Custom reads them without asking. A file attached in another conversation still asks.

In Auto mode, Auto's rules and its quick check decide about these instead. In Full access they don't ask.

## Auto mode

Auto mode lets routine work go ahead without stopping you, and asks about the rest. Pick **Auto** under **Permissions**.

Each step that would ask goes through these checks in order:

```mermaid
flowchart TD
  A[A step that would ask] --> B[Fixed rules]
  B -- routine --> G[The step goes ahead]
  B -- on the ask list --> Q[You decide]
  B -- anything else --> C[Quick check by the helper model]
  C -- allow --> G
  C -- ask --> Q
  C -- fails or takes over 45 seconds --> Q
  C -- deny --> D[The step does not run and Custom is told why]
```

1. **Fixed rules** that need no model:
   - Go ahead: edits inside the session's folder; new scratch files in the temporary folder; commands that only read inside the folder; the project's own tests, builds, linters and type checks.
   - Ask you: overwriting a file outside the folder; anything on the [always-ask list](#commands-that-always-ask); force-pushing with git; writing, moving or deleting files outside the folder; commands that call a payment service; tools of a connected account or MCP server that send or post something, or spend money.
2. **A quick check** for everything else, by the [helper model](/guide/agents-models#choose-the-helper-model). It answers one of three ways:
   - **allow**: it plainly serves what you asked, stays in your folder (or only reads), and is easy to undo;
   - **ask**: it could do lasting harm or reaches further (deleting data, installing software for the whole system, changing settings, using passwords or keys, sending or publishing anything, spending money, or something you didn't ask for);
   - **deny**: it is clearly harmful or against what you want. The step doesn't run; Custom is told why and must find another way.

What the quick check sees, and how it behaves:

- It sees only your own messages in the session (the first one and the latest ten), the goal if you set one, the folder and the step itself (for an edit, the start of the new text).
- It never sees what Custom read, so a web page or a file can't talk it into anything.
- If the check fails or takes more than 45 seconds, you decide. Within one turn the same step gets the same answer.
- In a [confidential session](/guide/sessions#keep-a-session-confidential) the check stays on this computer: the helper model does it when it runs here, else the session's own model.

In the session, a step Auto let through carries a small **Auto** label; hover over it for the reason. A step Auto stopped shows the label in red; hover over it for "Auto stopped this: …" and the reason. A card Auto sends to you starts with "Auto:" and the reason.

[Settings → Capabilities → Custom](/settings?s=custom&find=Auto%20mode) has an **Auto mode** row whose (i) describes Auto mode in the same words; there is nothing to switch there.

Auto in Antigravity CLI (where it has none of its own) goes by the same rules and check: see [What each permissions mode means](/guide/sessions#what-each-permissions-mode-means).

## The sandbox for commands

In Auto mode, Custom's commands can run in a sandbox: they can change files only in the session's folder and in temporary folders, and everything else on the computer is read-only. They can still use the network.

- When the session works in a git worktree or a subfolder of a repository, the repository's own folder stays writable too, so git can commit.
- Package managers' caches move to a temporary folder.

How the sandbox is made depends on your computer:

| Computer | Made with | Commands can change files in |
| --- | --- | --- |
| Linux | bubblewrap | the session's folder, the temporary folder (`/tmp`) and the repository's own folder |
| Mac | Seatbelt, the sandbox that comes with macOS | the session's folder, the temporary folders and the repository's own folder |
| Windows | low integrity, a protection Windows has | folders marked for it (below) |

On Windows, commands run at low integrity: they can read everything, but change files only in folders marked for it.

- The first time, Hydor marks the session's folder (and the repository's own folder) and the mark stays.
- Commands get a temporary folder of their own, in `AppData\LocalLow\Hydor`, for temporary files and package caches.
- Your home folder, a whole drive, Windows, Program Files and the app-data folders are never marked: in such a folder commands run without the sandbox.
- Git's bash can't share its workings with your ordinary bash windows at low integrity, so the first time Hydor also makes a copy of Git's programs for sandboxed commands, in `AppData\Local\Hydor\sandbox`. It is made of links to the same files, so it takes no room when Git is on the same drive.

When a command runs into the sandbox's walls, Custom is told it ran in a sandbox, and either works within it or tells you what needs doing elsewhere.

### Turn the sandbox on or off

Open [Settings → Capabilities → Custom](/settings?s=custom&find=Sandbox%20for%20commands) and use the switch by **Sandbox for commands**. It's on by default. Turn it off if a tool must write elsewhere, for example to install something for the whole system. The change applies to running sessions within about 15 seconds.

If the sandbox can't run, the switch is greyed out and the row says why; commands then run without a sandbox:

- **Linux**: bubblewrap isn't installed or can't run (as in some containers).
- **Mac**: Seatbelt couldn't start.
- **Windows**: the first time Hydor builds a small helper with the .NET Framework that comes with Windows, and it also needs Git for Windows (which commands need anyway). The row says so when either is missing or the helper can't start.

In Ask and Accept edits, commands don't use the sandbox: there, every command that does more than look around waits for your OK, or for a rule you saved with **Always allow**.

### Confidential sessions

In a [confidential session](/guide/sessions#keep-a-session-confidential) every command runs without network, in every mode and whatever this switch says, so it can't reach the internet, your other computers or this one's servers. Its files stay as the mode has them.

- This works on Linux (bubblewrap) and on a Mac (Seatbelt).
- Windows can't cut the network this way. There, and wherever the sandbox can't run, each command asks you first, in every mode, with no **Always allow**.
- Custom is told, and a command that tries the network hears why it failed.

On Linux, network-isolated commands also cannot connect to local Unix sockets that could forward requests through another program. Private pipes between the command and its children still work. The file permissions of the chosen mode still apply: a network cut does not stop a different program from reacting to files the command can write.

## Give Custom a goal

Custom has the same goals as every other agent: the app's own loop drives it, round after round, until checks you agree hold. Open the session's menu (⋯) → **Set a goal**, or turn on **Options** → **Goal** on the start page, and the agent proposes the checks for you to agree.

Each round the app runs the checks itself, keeps the round or undoes it (in a worktree), and asks you which way to go at turning points. It stops when every check holds, you stop it, or a limit is reached. The whole story, with the screens, is in [Goals](/guide/goals).

What is the same for every agent now: the agreement card, the checks, the rounds list, the questions, your rules and **Your say**, and the report. Typing `/goal` in a Custom session does nothing special any more: it is plain text. Two things are about Custom:

- A **Reviewer** check, and the final check, are judged by a model that did none of the work. In a [confidential session](/guide/sessions#keep-a-session-confidential) that is a model on this computer; without one, the check cannot run.
- Check commands run the way Custom's own commands do:
  - in Auto mode with **Sandbox for commands** on, inside the sandbox, kept to the session's folder;
  - in its other modes as its own commands run;
  - in a confidential session always inside the sandbox without network.
- The rounds a new goal gets come from **Rounds a goal may run** in [Settings → Capabilities → Goals](/settings?s=goals). It holds for every agent's goals, not only Custom's.

Goals Custom had running before this version are not carried over: set a new one.

To change how many rounds a new goal gets, open [Settings → Capabilities → Goals](/settings?s=goals&find=Rounds%20a%20goal%20may%20run) and pick **10**, **30** or **100** in the **Rounds a goal may run** row. You can set another number on the agreement card, and the agent may propose one.

## Long conversations and long output

Every model can only read so much at once (its context). Custom compacts the context by itself while keeping the full conversation history, so there is no Compact button for Custom sessions:

```mermaid
flowchart TD
  A[The conversation nears the model's limit] --> B[Old tool output is cleared]
  B --> C{Enough room now}
  C -- yes --> W[The work goes on]
  C -- no --> D[The model sums up the earlier part into notes]
  D --> W
  W --> A
```

1. When the conversation gets close to the limit (with room kept for the reply), Custom first clears old tool output. The session notes "Cleared old tool output to keep within the model's context."
2. If that isn't enough, the model sums up the earlier part into notes the work continues from ("Summarizing the earlier conversation to keep within the model's context…"). The next time, it updates those notes rather than starting over. Your plan and the skills in use are kept either way.

If a model's server says the conversation is too long, Custom learns that model's real limit and condenses at once. Only the latest few pictures go with each request.

What memory gave Custom at the start stays the same while it works, so the model's server can reuse what it kept of the conversation, which is quicker and costs less. Each time it condenses, it reads memory again, for your latest message (see [What an agent starts with](/guide/memory#what-an-agent-starts-with)).

### The context meter

The ring beside the message box shows how full the model's context is, as a percentage; point at it for the tokens and what they go to. Clicking the ring does nothing in a Custom session, since Custom condenses by itself; Claude Code and Codex sessions keep their ring and **Compact** (see [Read the meters](/guide/sessions#read-the-meters-context-cache-and-speed)).

Under **Options** (the chip under the message box) the **Context** row says "42% in use", with a small arrow: click it to show (or hide) the breakdown, which is folded at first. It lists:

- **Instructions**, **Project instructions**, **Memory**, **App features**, **Skills**, **Tools** and **Conversation**, each with its tokens and a thin bar for its share;
- a part with nothing in it is left out.

The figures are estimated from the text and scaled to what the model's server counted.

### Long output

Long output doesn't fill the conversation either. When a command, a page or a tool gives back more than a share of the model's context, Custom keeps the whole of it in a file in the session's own folder.

- The model gets the start and the end (for a command, mostly the end, where errors show up) and the file's location, and reads the rest in pieces or searches it.
- These files are deleted after a week.

## What the model reads

Before your message, the model is given, in this order:

- Custom's own rules (how to work, the mode, the folder), the agent's instructions and your Agent Guidelines: **Instructions** in the breakdown;
- the project's instructions, its `AGENTS.md` or `CLAUDE.md`: **Project instructions**;
- what [memory](/guide/memory#what-an-agent-starts-with) has for your request: **Memory**;
- what the app's features say: how replies look, keeping keys and passwords out of the chat, cleaning up, and how to use the tools it has in full (pictures, apps, the browser, documents and so on): **App features**;
- its skills (**Skills**), named by group: the project's own, yours, then the library's groups such as Coding or Documents;
  - Custom can load one by name, or look for one by what the work is;
  - it takes up to 200 skills, at most 40 of them the project's and yours;
  - the skills that fit your first message come with what each is for;
- its tools, those it has in full and a short list of the rest: **Tools**.

A feature's instructions about its own tools come with those tools. While a tool waits in Custom's short list of tools, its instructions wait too; they are added when the model looks the tool up or uses it. The rules that hold whatever tools are in use always stay. Claude Code and Codex get all of the app's instructions at the start, as before.

So a first message to a model with a small context is shorter than it used to be, and what each part takes is in the breakdown under **Options**: see [Long conversations and long output](#long-conversations-and-long-output).

### Memory is sized to the model's context

A model with a small context could not do its work if memory took a fixed amount, so memory's share shrinks with the window (the **Memory** row of the breakdown shows what it takes):

| Context | Memory's block | Your profile | Notes and index | With your messages and file changes |
| --- | --- | --- | --- | --- |
| Under 12,000 tokens | At most 6% of the context | The first 120 words (it says they are only the start) | At most three notes, no index, no wiki article lines or plans | Nothing added; the model is told it can look notes up with the memory tool |
| Up to about 33,000 tokens (not through OpenRouter) | At most 6% of the context | The first 400 words | At most five notes, a short index, one wiki article line and one plan line | At most one note with a message (600 characters) and one when a file is read or changed (350) |
| Larger models | Everything [memory gives an agent](/guide/memory#what-an-agent-starts-with), a small share of their context | All | All | All |

- As a guide, memory's block comes to about 1,700 characters for a model of 8,000 tokens, 3,800 for 32,000 and 7,300 for 200,000.
- A session that was given only the start of your profile can't rewrite it: the model tells you what to add, or you edit it in [Settings → Memory](/settings?s=memory&find=Your%20profile).
- The wiki's instructions are shortened too: Custom always gets one short paragraph about wiki memory, and how to keep sources, check the wiki and adopt plans comes only while the tools for them are offered.
- After Custom condenses its conversation, the session's checkpoint (see [Checkpoints](/guide/wiki-memory#checkpoints)) is cut to 8% of the context, at most 16,000 characters, with where to read the rest.

## How Custom copes with weaker models

Not every model is as practised with tools as Claude or GPT. Custom catches the common slips and puts the model back on track. When it stops a turn for one of these reasons, the reply ends with "(Stopped: …)".

### Slips it catches

- **Repeats**: the same step with nothing changed since isn't run a third time (the model is told to use the earlier result); a fifth time stops the turn.
- **Failing steps**: after four failed steps in a row the model is told to stop and rethink; after eight the turn stops.
- **Circles**: steps that go round in a loop get a note to try something different.
- **Unfinished work**: a model that says "let me…" without doing it, or stops with items of its plan still open, is sent back to work, once each. After changing code without running the project's checks, it is asked to run them before it finishes.
- **Length**: a turn takes at most 200 steps; at 150 the model is told to finish the most important part. A reply cut off by the model's length limit is continued in shorter steps.
- **Hiccups**: when the connection breaks mid-reply, or the server is busy, Custom waits and tries again a few times.
  - When the app restarts (an update) while a step waits for a model of your plan, the step is asked again once the app is back.
  - A turn that ended because of the restart says so, and a message carries it on.

### Tool calls that go wrong

- **Broken tool calls**: calls written as text are read and run, calls with almost-right arguments are repaired, and a misspelt tool name is matched to the right one or answered with the list of tools.
  - A reply that writes its calls as text ends where its calls end: what a model writes after them (results it imagined, more calls on top of those, the same call again) is neither run nor kept.
  - At most six calls run from one reply.
- **Models without tool calling**: when a model's server takes no tools, Custom describes them in the instructions and reads the model's calls from what it writes.
- **Many tools**: when there are many (from MCP servers and connections), the model sees a short list and looks up the full description of the ones it needs; a feature's instructions about a tool come with it, when the model looks it up or uses it (see [What the model reads](#what-the-model-reads)).
- **Each model family** gets its maker's recommended settings, the edit format it was trained on, and a reasoning effort where it has one. Steps that only read run at the same time, to save waiting.

### Small context models

A model with a short context (about 32,000 tokens or less, not through OpenRouter) gets a leaner set:

- no guidance on answer UIs;
- a list of tools by name only, and fewer tools in full (the one that shows a page of HTML waits in the list too);
- it is also asked to take small steps.

### Claude and Grok through their programs

Plan models of Claude and Grok answer through their own programs, one step at a time. Codex's models are different: they are asked directly on your ChatGPT plan, with Custom's tools as real tools.

- **Claude through Claude Code**: Anthropic lets only its own programs use a plan's sign-in, so a Claude model of your plan answers through Claude Code itself.
  - Custom's tools are described in its instructions and Claude writes its tool calls as text, as for a model without tool calling, and each step reuses the cache of the last one.
  - Claude Code cannot end a reply at its tool calls, so Custom ends it there itself and stops the program, before Claude can write results it imagined.
- **Grok through Grok Build**: xAI documents running Grok Build from other apps, so a Grok model of your plan answers through it, as Claude does: Custom's tools are described in its instructions, Grok writes its tool calls as text, and Custom ends the reply where its calls end and stops the program.
  - Grok Build makes one small call of its own for a title with each step, which uses your plan too.
  - Pictures do not go along: the helper model describes them for it.
  - An xAI API key lends no models here, only a Grok plan does.
  - Google AI plans are never lent this way: Google does not allow its program to serve as a model behind another agent, so use Antigravity CLI in a session of its own.

## Images for models that don't see

A model that sees images gets your pictures directly. An endpoint's model is taken as one that doesn't, unless the endpoint says it sees images or you set **Sees images** to **Yes** in its [row](/guide/agents-models#other-openai-compatible-endpoints). Pictures are made smaller first when this computer has ffmpeg or ImageMagick.

For a model that doesn't see images, the helper model describes each picture in words: what it shows, where things are, and any text in it, copied exactly. A screenshot of your screen, when Custom [uses your computer](/guide/web#let-agents-use-your-computer), also comes with where each button, field, link and menu is on it, so the model knows where to click.

To set it up:

1. Open [Settings → Agents → Models](/settings?s=models&find=Helper%20model).
2. In the **Helper model** group, pick one marked "sees images" in the **Model** menu. "Automatic" can't.

Without one, Custom tells the model there is a picture it can't see. In a confidential session only a helper model on this computer describes pictures (a model of your plans never does).

## Forks and Edit from here

Custom sessions can be forked like Claude Code and Codex sessions: the session's menu (⋯) → **Fork**. You can also change an earlier message of yours with **Edit from here**: the conversation continues in a copy from just before that message, and this one is archived.

Tick **Put the files back as they were before this message** to undo the file changes since then. For Custom this covers the files its own edits changed; what commands changed stays as it is.

Custom keeps each conversation on disk, so it carries on after the app restarts.

## What Custom costs

| Models | What they cost |
| --- | --- |
| Through OpenRouter | OpenRouter reports what each call cost, and the session's spending uses that |
| Of your Claude, ChatGPT or Grok plan (under **Your subscriptions**) | Your plan's usage, not money per token, so a session shows $0 for those steps |
| On this computer (Ollama, vLLM) | Nothing |
| Other endpoints | The tokens are priced like the other agents' (see [Usage, limits and costs](/guide/usage)) |

- **OpenRouter**: Claude models there are asked to keep the conversation in their cache, as the others do on their own, so each step reads it back for about a tenth of the price.
  - The tools Custom is offered change at most once in a session (the tools for commands running in the background stay once one has run), so that cache holds.
- **Your plans**: your signed-in accounts of that program with usage left are asked first; one that reaches its limit or turns out to be signed out hands the step to the next (with **Switch accounts at a limit** on).

The session shows API cost and input, cached and output tokens above the message box, even without a spending cap. Charges come from OpenRouter’s response, or its generation record if the streamed charge is missing; its own catalog prices are the fallback. No manual prices are needed.

A [spending cap](/guide/usage#cap-what-a-session-spends) works for Custom sessions too.

## Settings → Capabilities → Custom

[Settings → Capabilities → Custom](/settings?s=custom) ("Auto mode and a sandbox for commands") has two rows:

![Settings → Capabilities → Custom: the Auto mode row and the Sandbox for commands switch](images/custom-settings.webp)

- **Auto mode** (one of Custom's modes, beside Ask, Accept edits, Full access and Plan): its (i) says what Auto lets through, what always asks, and that the helper model does the check. Nothing to switch: you pick Auto per session under **Permissions**.
- **Sandbox for commands** (in Auto mode, commands change files only in the session's folder and /tmp on Linux, the temporary folders on a Mac, or a temporary folder of their own on Windows; Full access runs without this sandbox or approval prompts): a switch, on by default.
  - Greyed out when the sandbox can't run here (bubblewrap on Linux, Seatbelt on a Mac, Git for Windows and the .NET Framework on Windows), and the row says why.

Custom's models are in [Settings → Agents → Models](/settings?s=models), and the model that does the checks is the **Helper model** there.

## Ask an agent

- "Turn off the sandbox for Custom's Auto mode commands."
- "Give new goals up to 100 rounds."
- "Set a goal on my Custom session 'Upload page': npm test passes and uploads of 2 GB work, and ask me only when you are stuck."
- "Which helper model does Auto mode use, and can it see images?"
- "Can this computer run my confidential sessions' commands without network?"
- "Add Qwen3 Coder from OpenRouter so I can use it with Custom." (once your OpenRouter key is set)
- "Show my OpenRouter usage and costs without entering model prices."
- "Why is my first message to Custom so long for a local model?"
- "How full is the context of my Custom session, and what takes the most?"
- "Run my Custom session on my Claude plan's Sonnet instead of OpenRouter."
- "Which model is Best for Custom, and can my Custom sessions start on Automatic?"
