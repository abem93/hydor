<h1 align="center">

Normal Tauri shutdown now closes its owned browsers and saves pending state, while the final exit guard flushes blocker counts before forced cleanup. Generated restart/persistence regressions pass; [shutdown evidence](docs/audits/owned-browser-shutdown.json) records the remaining exact-package verification.

The owned Tauri personal browser now starts its ad blocker from your saved settings; isolated actual-browser/private-channel checks pass. A matching package and native shield-switch acceptance are pending. See [current startup evidence](docs/audits/owned-filter-default-startup.json). Native acceptance found and corrected a shared shield allowance mismatch for preview ports; [source evidence](docs/audits/adblock-preview-allowance.json) retains the failing result, with a fresh package still pending.
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hydor-logo-dark.svg" />
    <img src="docs/media/hydor-logo-light.svg" width="260" alt="Hydor" />
  </picture>
</h1>

<h3 align="center">The open-source AI workspace</h3>

This is Abraham Mejia’s personal workstation fork, [abem93/hydor](https://github.com/abem93/hydor), based on [algoprog/hydor](https://github.com/algoprog/hydor). It is maintained independently of BulkLoads. Original licensing and attribution remain intact.

This workstation fork is developing a standalone Tauri replacement with the existing Node backend. In the Tauri candidate, account and HTTP MCP sign-ins open in your default browser while the app waits for completion. Its native stop control confirms that the owned backend revoked computer-use session approvals, including on shutdown, withdraws pending approval cards, and preserves engineering terminals. Stop waits for held-input cleanup between tool calls, serializes ownership changes and keeps native stop controls armed when cleanup fails; stale cleanup cannot release another session’s input. Computer actions refuse to proceed if native Escape or overlay confirmation fails. Native windows preserve WebKit’s user agent and add Hydor’s desktop identity for the shared interface. Launching subagents count once, and native plan model IDs stay on their parent’s program while preserving program approvals and sidebar roles. Pasted source-control tokens and saved account details now use the existing encrypted vault, including rotation and recovery. Site-data deletion keeps shared hosting tenants separate and refuses public suffix roots. The Tauri candidate now offers confirmed per-site deletion in the owned personal browser with normal/private isolation and changed-page refusal. Protected headless startup uses a native supervisor with a private vault channel, exclusive data ownership and normal web authentication; generated-data restart and crash checks pass. Generic production vault helpers are disabled. Owned personal-browser form detection now follows navigation and nested frame layout, with exact-origin filling and sleep/wake cleanup; the password UI uses scoped private native actions, while passkey availability follows the running browser mode. A full browser window handles its own passkey sign-in; the streamed headless mode remains unavailable. Settings reports the actual mode and control, not merely the saved next-start choice. Shared live views keep pictures, typing and agent pointers attached to the selected tab and release each pane independently. The macOS fork also implements the existing default-browser choice and incoming web/HTML links through scoped native actions, preserving each accepted tab in arrival order; physical OS consent remains a release gate. The candidate is not yet installation-ready; see [replacement acceptance gates](tauri-client/PARITY.md). Upstream download links below refer to the original Hydor releases.

Guarded browser requests now fail closed when an approval check fails or ownership or policy changes during it. Built-in filtering integration remains under verification; this does not mark the Tauri candidate ready for installation. The owned backend now starts the fixed browser helper and disposes private helpers before their native contexts. User extension approvals remain separate. The internal document-start coordinator passes generated-backend frame and wake checks; preference-change cleanup now passes normal/private checks; the private startup option now owns the engine, list refresh, offline cache and shutdown; network interception, private statistics and managed tab/context cleanup now pass generated backend checks; the private startup path now connects procedural filtering and authenticated statistics/reset/update controls, while ordinary activation, backlog/performance and current packaged acceptance still gate full filtering. Generated normal/private checks now verify worker restart recovery and retry after real feature expiry; see [worker recovery evidence](docs/audits/owned-filter-worker-recovery.json). See [the current control evidence](docs/audits/owned-filter-controls.json). The private owned runtime now batches large valid DOM feature sets without dropping queued data; the existing desktop per-value limit is preserved, and broader performance remains open. See [the batching evidence](docs/audits/owned-filter-feature-batches.json). Native generated-data checks now exercise the statistics/reset UI and private scope, and cold writes create private storage parents so resetting before first browser launch remains usable. See [current preflight evidence](docs/audits/native-filter-storage-preflight.json). A matching standalone package now passes nine isolated native/package checks, including engineering and an 834-pixel tablet workspace; [package evidence](docs/audits/native-storage-package.json) records its scope and remaining installation gates.

Streamed browser tabs now have a per-page file picker shared by Tauri and web/iPad clients. The person chooses files on their device; private bounded transfers attach them only to the original page request. Existing agent upload tools and approval boundaries remain separate. Originals are not moved, and attached copies survive handing the browser back.

Fork review builds include a repeatable source-and-package check before native acceptance and artifact upload; see [the update process](docs/fork-updates.md#repeatable-package-verification).

Project session lists group child tasks beneath their parent, with an expandable task count. Internal reviews, command helpers and program subagents stay in the parent conversation and tray. Recent-session limits apply to parents; scheduled runs remain in project history.

<p align="center">
  <b>One workspace for you and all your AI agents with unified memory</b>
</p>

<p align="center">
  Ask one agent to research a question and another to check the sources. Edit the report in Hydor, then turn it into
  slides. Your agents share the project’s files and remember your decisions, so you can switch models without
  explaining the project again.
</p>

<p align="center">
  <sub><b>Works with:</b> Claude Code · Codex · Gemini CLI · Antigravity CLI · Kimi CLI · Grok Build · OpenRouter · Ollama · vLLM · llama.cpp <b>and more</b></sub>
</p>

<p align="center">
  <a href="https://github.com/algoprog/hydor/releases/latest/download/Hydor-arm64-mac.dmg"><img src="https://img.shields.io/badge/Download_for_Mac-Apple_silicon-111?style=for-the-badge&logo=apple&logoColor=white" alt="Download for Mac (Apple silicon)" /></a>
  <a href="https://github.com/algoprog/hydor/releases/latest/download/Hydor-x64-mac.dmg"><img src="https://img.shields.io/badge/Download_for_Mac-Intel-111?style=for-the-badge&logo=apple&logoColor=white" alt="Download for Mac (Intel)" /></a>
  <a href="https://github.com/algoprog/hydor/releases/latest/download/Hydor-x64-win.exe"><img src="https://img.shields.io/badge/Download_for_Windows-x64-111?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxyZWN0IHg9IjIiIHk9IjMiIHdpZHRoPSIyMCIgaGVpZ2h0PSIxNCIgcng9IjIiLz48cGF0aCBkPSJNOCAyMWg4TTEyIDE3djQiLz48L3N2Zz4=" alt="Download for Windows (x64)" /></a>
</p>
<p align="center">
  <a href="https://github.com/algoprog/hydor/releases/latest/download/Hydor-x64-linux.deb"><img src="https://img.shields.io/badge/Download_for_Linux-.deb-111?style=for-the-badge&logo=ubuntu&logoColor=white" alt="Download for Linux (.deb, for Ubuntu and Debian)" /></a>
  <a href="https://github.com/algoprog/hydor/releases/latest/download/Hydor-x64-linux.AppImage"><img src="https://img.shields.io/badge/Download_for_Linux-AppImage-111?style=for-the-badge&logo=linux&logoColor=white" alt="Download for Linux (AppImage)" /></a>
  <a href="https://hub.docker.com/r/algoprog/hydor"><img src="https://img.shields.io/badge/Docker-algoprog%2Fhydor-1D63ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker image algoprog/hydor" /></a>
</p>
<p align="center">
  <a href="https://github.com/algoprog/hydor/releases/latest"><img src="https://img.shields.io/docker/v/algoprog/hydor?sort=semver&label=latest&color=0a7ea4" alt="Latest release" /></a>
  <a href="https://hub.docker.com/r/algoprog/hydor"><img src="https://img.shields.io/docker/pulls/algoprog/hydor?color=0a7ea4" alt="Docker pulls" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0-0a7ea4" alt="License: AGPL-3.0" /></a>
</p>

<p align="center">
  <a href="docs/media/hydor-intro.mp4"><img src="docs/media/hydor-intro.webp" width="600" alt="A 70-second tour of Hydor at twice its speed (the film it opens plays at normal speed): any agent and any model, word suggestions as you type, goals the app checks, research with its sources, Bring in from ChatGPT, sessions followed on your phone, apps with views of their own and apps you make, pictures, video and music made with AI, answers pinned to a board, experiments on your GPUs, and documents and slides you write in" /></a>
</p>

<p align="center">
  <b>232</b> answer UIs · <b>46</b> ready-made apps · <b>70+</b> skills · <b>8</b> languages · <b>zero</b> telemetry
</p>

## Why Hydor

Six reasons to move your work here:

1. **[Every agent, on the plans you already pay for.](docs/guide/16-agents-models.md)** Claude Code on your Claude plan
   and Codex on your ChatGPT plan: the official programs, with nothing more to pay. Grok Build on your Grok plan and
   Antigravity CLI on your Google AI plan link in Settings too, and Gemini CLI, OpenCode and more run beside them.
   Hydor's own agent takes any model: one in the cloud, or a local model that runs on your own computer with Ollama,
   vLLM or llama.cpp, with the same memory, tools and subagents as the rest.
   A weekly check runs every program you have through the same short tests and tells you in the Inbox where an update
   changed what Hydor relies on.
   [Inbox suggestions](docs/guide/15-inbox.md#suggestions-what-to-do-next) show their sources and let you answer questions,
   delegate work and follow it until you confirm completion or a check succeeds.
2. **[A usage limit doesn't stop the work.](docs/guide/16-agents-models.md#use-all-your-accounts-switch-at-a-limit)**
   Sign in more than one Claude, ChatGPT or Grok account, a work and a personal one say. Each session starts on the one
   with the most usage left, and when one hits its limit, the session moves to another by itself, with its history, and
   carries on.
3. **[One memory for all of them.](docs/guide/06-memory.md)** Tell one agent once and every agent knows, on every
   model. Read, edit or undo any note, bring in what ChatGPT and Claude already know about you, and keep your chats
   with them where your agents can search them. You can give an outside agent
   [read-only access to one project’s memory](docs/guide/20-devices.md#connect-other-agents-to-this-app).
4. **[Answers you can use.](docs/guide/10-apps.md)** Charts, maps, tables and UIs instead of walls of text, 46
   ready-made apps, and apps of your own that an agent builds from a description. Documents, slides and spreadsheets
   you edit in place.
5. **[Work that gets finished.](docs/guide/29-goals.md)** Agree what "done" means and the agent keeps at it round after
   round, while the app runs the checks itself. Agents of your own work on schedules, and what needs your OK reaches
   your phone.
6. **[It is yours.](docs/privacy.md)** Free and open source, on your own computer, with no telemetry and no account
   with us. Agents use your keys without seeing them, and Confidential sessions use only models on your machine.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/media/readme-agents.webp" alt="A session in Hydor: each step in plain words, an edit with its diff, and a command waiting for approval" />
      <p><b><a href="docs/guide/16-agents-models.md">Every agent, one app</a></b><br />
      Whichever agent or model does the work, you follow it the same way: each step in plain words, every edit with its diff, and a command that waits for your OK.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/media/readme-phone.webp" alt="The same session on a phone, waiting for approval to run the tests" />
      <p><b><a href="docs/guide/20-devices.md">In your pocket</a></b><br />
      Sessions keep running when you close the tab. Approve from the notification, or message your agents from Telegram, Discord, Slack or Matrix.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/media/readme-memory.webp" alt="Memory in Hydor: your profile, and notes for each project" />
      <p><b><a href="docs/guide/06-memory.md">Unified memory</a></b><br />
      Tell one agent once and they all know: notes, a wiki that keeps itself current, and your documents. Read, edit or undo every note.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/media/readme-answers.webp" alt="The Trip planner app's answer: four days in Lisbon on a map, day by day" />
      <p><b><a href="docs/guide/10-apps.md">Answers you can use</a></b><br />
      232 dynamic UIs and 46 ready-made apps grouped by task. Search by question or result, try an example, then refine the answer in place.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/media/readme-goals.webp" alt="A goal in a session: what done means, its checks, and the rounds the agent has worked" />
      <p><b><a href="docs/guide/29-goals.md">Goals the app checks</a></b><br />
      Agree what "done" means (tests that pass, a number to reach) and the agent keeps at it round after round. The app runs the checks itself.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/media/readme-automation.webp" alt="Scheduled tasks: a morning brief, a price watch and a weekly report" />
      <p><b><a href="docs/guide/12-tasks.md">Work that runs by itself</a></b><br />
      Agents of your own on schedules, watchers and webhooks, or keeping at a goal, each within a monthly budget.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/media/readme-apps-make.webp" alt="The app builder: a described job becoming an app with a form, its steps and a view for its answer" />
      <p><b><a href="docs/guide/10-apps.md#make-your-own-app">Make your own apps</a></b><br />
      Describe a job you do often, and an agent builds an app for it: a form, the work, and a view for its answer. Run it, schedule it or share it.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/media/readme-library.webp" alt="Slides an agent made, open in the app's editor" />
      <p><b><a href="docs/guide/11-library.md">Documents they write in</a></b><br />
      Documents, slides, spreadsheets, LaTeX and diagrams you edit like Word, PowerPoint, Excel and Overleaf, kept in the files of their project.</p>
    </td>
  </tr>
</table>

<details>
<summary>More to see: word suggestions, boards, experiments and a browser of its own</summary>
<br />

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/media/readme-suggest.webp" alt="A message box with the rest of the word in grey after the cursor, and the next word dimmer" />
      <p><b><a href="docs/guide/09-documents-voice.md#word-suggestions-as-you-type">Word suggestions</a></b><br />
      The rest of the word you are typing in grey, and the next one: Tab takes it. Made on your computer by a small model that learns how you write.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/media/readme-boards.webp" alt="A board of pinned answer cards: the week's key numbers, a sales chart and the weather forecast" />
      <p><b><a href="docs/guide/11-library.md#boards">Boards</a></b><br />
      Pin cards from replies to a board, and an agent can keep each one current on a schedule.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/media/readme-experiments.webp" alt="Experiments: a sweep's runs on shared charts, with the queue and the GPUs at the left" />
      <p><b><a href="docs/guide/24-experiments.md">Experiments</a></b><br />
      Follow training and evaluation runs by status or project. Select a status to see progress, wait times and failures. Switch from the live list to a table of metrics and settings, compare curves, and read the findings alongside what changed from the parent experiment.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/media/readme-browser.webp" alt="The desktop app's own browser: tabs grouped in a column, and a review article open" />
      <p><b><a href="docs/guide/07-web.md#your-own-browser">A browser of its own</a></b><br />
      In the desktop apps: tabs, split view, saved passwords, an ad blocker, clean search results (hide the sites you never want to see, trusted ones first), any site changed in your own words (hide parts, bigger text), translation and reader view, a picture's text copied or its background removed on your computer, any page marked up for an agent (pick parts, draw, write a note beside each, and send a picture with your marks and each part's selector and source line), and agents that work in it while you watch, filling several fields in one step.</p>
    </td>
  </tr>
</table>

</details>

> [!TIP]
> **A team that costs less.** A strong model leads and hands the clear parts to cheaper subagents. On our benchmark of
> 58 coding tasks the team solved the most (96.6%), for 18% less than its lead model doing all the work alone
> ([the numbers](docs/plans/tiers-and-the-team.md)).

Give a Hydor subagent a time-limited list of connected-account tools and ask its lead to revoke that access early. Approval rules still apply. [Subagent permissions](docs/guide/08-research.md#what-hydor-subagents-can-and-cannot-do)

## Switch in a few minutes

You keep your plan, and you don't start from nothing.

1. **Keep the plan you pay for.** Sign in with your Claude, ChatGPT, Grok or Google AI plan, and Hydor runs Claude Code,
   Codex, Grok Build or Antigravity CLI on it. Or use any model: pay as you go through OpenRouter, or free and private on
   your own computer
   ([agents and models](docs/guide/16-agents-models.md)).
2. **Bring what it knows about you.** [**Settings → Memory → Bring in**](docs/guide/06-memory.md#bring-in-from-other-assistants)
   reads the export ChatGPT or Claude emails you, and the memory and skills you made in Claude Code, Codex and other
   agents. You see it all first, and nothing comes over until you pick it.
3. **Find your work already there.** The folders you work in with Claude Code and Codex become projects by themselves,
   with their sessions ([projects](docs/guide/04-projects.md#projects-found-in-claude-code-and-codex)).

## What you can hand it

- **"Fix the failing checkout tests"**, then approve `npm test` from your phone's notification.
- **"Get test coverage to 90%"**, as a goal: the agent works round after round, and the app runs the checks and says
  when it is reached.
- **"Plan 4 days in Lisbon in May"**: a day-by-day plan on a map, what to book and the budget, then slides of it.
- **"Find the best e-bike under $2,000 for a hilly commute"**: a cited answer with a comparison table, and a
  spreadsheet to open.
- **"Every Monday at 8, sum up last week's sales"**: an agent of your own does it on schedule and tells you.
- **"Remember that I'm vegetarian"**: every agent knows it from then on, in every project.
- **[Podcast Studio](docs/guide/10-apps.md)** turns the documents in your project’s `podcast/` folder into a two-speaker script. It shows the folder’s text size before you run it, makes notes from long sources and lists any files it skipped. You can review the script before making audio.
- **"Turn my paper into a talk, a poster and a thread"**: one of 46 ready-made apps.
- **"Make me an app that sums up a job offer and what to ask before signing"**: an agent builds it, with a form and a
  view for its answer, and you run it whenever you like.
- **"Train this on a free GPU and tell me when it's done"**: the run waits for a GPU, then you get live charts and, for
  a sweep, a results table for your paper.
- **From Telegram, Discord, Slack or Matrix**: a photo of a receipt, a file or a voice message to one of your agents. [Matrix](docs/guide/20-devices.md) works in unencrypted rooms only.

## How it compares

**Against the ChatGPT and Claude apps.** Both have grown a lot this year, and do things Hydor doesn't: models and
features first, work that goes on in their cloud with your computer off, and company-wide administration. Hydor's edge is the
combination, and that it is yours.

| | Hydor | ChatGPT | Claude |
|---|:-:|:-:|:-:|
| **Your Claude and ChatGPT plans in one app**: Claude Code and Codex, nothing more to pay | ✓ | — | — |
| **Any model, local ones too** | ✓ | Partial | — |
| **One memory** for every agent and model, which you read, edit and bring the other app's into | ✓ | Partial | Partial |
| **Work with other people**: accounts with roles and permissions, share links, live co-editing | ✓ | ✓ | ✓ |
| **Apps you make** by describing a job, and answers as cards pinned to boards | ✓ | Partial | Partial |
| **Goals with checks the app runs** itself | ✓ | Partial | Partial |
| **Word suggestions as you type**, made on your computer | ✓ | Partial | — |
| **Experiments** for ML research: a GPU queue, sweeps, results tables | ✓ | — | Partial |
| **Open source**, on your own computer, no telemetry | ✓ | Partial | — |

Checked on 24 November 2026, from OpenAI's and Anthropic's own pages. What each cell says, with its sources:
[Hydor vs the ChatGPT and Claude apps](docs/compare/chatgpt-and-claude.md).

**Against other agent apps.**

<details>
<summary>Hermes Agent, pi, Atomic Agent and OpenClaw</summary>

| | Hydor | [Hermes Agent](docs/compare/hermes-agent.md) | [pi](docs/compare/pi.md) | [Atomic Agent](docs/compare/atomic-agent.md) | [OpenClaw](docs/compare/openclaw.md) |
|---|:-:|:-:|:-:|:-:|:-:|
| **Official Claude Code and Codex**, on your own plans | ✓ | Partial | — | Partial | Partial |
| **Runs other agents inside it**: Gemini CLI, OpenCode, Goose and more | ✓ | Partial | — | Partial | Partial |
| **One memory for every agent** | ✓ | Partial | — | Partial | Partial |
| **Phone app**, approve from the notification | ✓ | Partial | Partial | Partial | Partial |
| **No telemetry** | ✓ | ✓ | — | — | ✓ |
| **A strong model leading cheaper subagents** | ✓ | Partial | — | Partial | Partial |

Checked on 10 November 2026, from each project's own pages. What each "Partial" means, with its sources:
[the full comparison](docs/compare/README.md).

</details>

## Quick start

Download the app for Mac, Windows or Linux with the buttons above, or from the
[latest release](https://github.com/algoprog/hydor/releases/latest). It brings everything it needs and keeps itself
up to date; on Windows, install [Git for Windows](https://git-scm.com/download/win) too.
[Installation](docs/install.md) has the details. To update Codex and the other agents separately, use
**Settings → Accounts → Agent programs → Update now**.

On a Mac, closing the window leaves Hydor running. Click its Dock icon to reopen it, or right-click the icon and choose **Quit**.

With Docker, on Linux, macOS or Windows (Intel/AMD and ARM):

```bash
docker run -d --name hydor --restart unless-stopped -p 127.0.0.1:8790:8790 \
  -v hydor-home:/home/node -v "$PWD/workspace:/workspace" algoprog/hydor
docker logs hydor | grep setup   # your one-time setup link
```

On a cloud service, from the same image ([notes](docs/install.md#on-a-cloud-service)):

<p>
  <a href="https://render.com/deploy?repo=https://github.com/algoprog/hydor"><img src="https://render.com/images/deploy-to-render-button.svg" alt="Deploy to Render" height="32" /></a>
  <a href="https://cloud.digitalocean.com/apps/new?repo=https://github.com/algoprog/hydor/tree/main"><img src="https://www.deploytodo.com/do-btn-blue.svg" alt="Deploy to DigitalOcean" height="32" /></a>
  <a href="https://app.koyeb.com/deploy?name=hydor&type=docker&image=docker.io/algoprog/hydor:latest&ports=8790;http;/&instance_type=small"><img src="https://www.koyeb.com/static/images/deploy/button.svg" alt="Deploy to Koyeb" height="32" /></a>
</p>

On Linux, as a service of your user (needs Node.js 22.12+, git and tmux):

```bash
git clone https://github.com/algoprog/hydor && cd hydor
./install.sh
```

Open the setup link and choose a password to start the welcome tour. Tap the glass Ω to pause or play the water. If agent details fail to load, **Retry** keeps your choices. On small screens, tighter spacing keeps choices and navigation visible.
Choose **Get started** to pick your agents and set up their plans or models.
The desktop apps open straight to the tour. You can choose a password later to open Hydor from a browser or phone.
To reach it from your phone, Settings → App → Use on your phone serves it privately to your own devices with Tailscale
and shows a QR code to scan; a tunnel or a proxy of your own works too: see [remote access](docs/remote-access.md).

The installer also links the `hydor` command, to use Hydor from a terminal:

```bash
hydor "add a --json flag to the export command"   # talk to an agent in this folder
git diff | hydor run "review this change"          # one request from a script: the reply on stdout
hydor sessions                                     # what each session is doing
hydor completion install                           # Tab completion in your shell
```

On a Mac, the app puts the command on your PATH by itself.

## Everything else it does

<details>
<summary>Agents and accounts, memory, privacy, automation, research, devices and the terminal</summary>

**Agents and accounts**

- **Other agents run inside Hydor**: Gemini CLI, OpenCode, Qwen Code, Goose, Kimi CLI, Auggie, Grok Build and
  Antigravity CLI run as agents of Hydor, beside Claude Code, Codex and its own agent. Interactive Claude Code and
  Codex sessions started in VS Code or a terminal show up in the [session list](docs/guide/01-start.md#the-session-list),
  which leaves out scripted `claude -p` and `codex exec` runs. Grok Build and Antigravity
  CLI link to your Grok and Google AI plans from Settings → Accounts, with one press of Sign in. Antigravity CLI is Google's
  agent for a Google AI Pro, Ultra or Plus plan (Gemini CLI now serves a Gemini API key or a Gemini Code Assist
  Standard or Enterprise licence); it has one sign-in and runs in sessions you start, which lead subagents on it as
  Claude Code's and Codex's do, and never from a schedule, within Google's terms ([Antigravity CLI](docs/guide/16-agents-models.md#antigravity-cli)).
  When Antigravity CLI asks a single question with numbered choices, you can pick one from a card in the conversation.
- **[Start a session](docs/guide/01-start.md#the-start-page)** directly from the message box. Choose the model and
  project or folder there. On desktop, switch programs with **Runs on** just before **Model**.
  **Options** holds **Runs on** for the program and cloud, **Agent** for who does the work,
  plus effort and permissions. In a narrow session, look for the sliders icon to open **Options**. Use **+** for files or a screenshot where supported. On phones without screen capture,
  the attachment button opens the file picker directly.
- On desktop and phone, **Recent sessions** lists up to three parent conversations below the message box, with
  **While you were away** in the same header and **Today** below. **Starter ideas** starts folded when there are
  recent sessions and open when there are none.
- While a new session starts, you can draft a follow-up and send it when ready.
- The [message queue](docs/guide/02-sessions.md#manage-the-queue) previews the next message. Open it to read, edit or reorder waiting messages. If delivery is paused, resume the queue or send just one message.
- Desktop sidebars share a layout and width. Drag the right edge to resize them or focus the edge and use the arrow keys. Hydor remembers your choice when you reopen the app.
- [Sessions](docs/guide/02-sessions.md#follow-the-work-in-a-session) open directly in the conversation.
  Switch sessions in the sidebar or the phone drawer. The header names the program. **Details** includes
  **Output** and **Activity**. The [session plan](docs/guide/02-sessions.md#the-plan) shows active and upcoming
  steps first, with completed steps and plan notes folded away. Open an image read step to see the file as it is now and click it to enlarge.
- **Switch programs mid-conversation**: continue in another program with the model, effort and permissions shown in
  **Options**, keeping the conversation, workspace and URL in the same session. Your request appears there immediately.
  If the switch fails, your draft returns to the message box. [Continue in another agent](docs/guide/02-sessions.md#continue-in-another-agent).
- **Several accounts of each**: sign in to Claude Code, Codex and Grok Build with your subscriptions, and add more than
  one account of each, a work and a personal one say, each with environment variables of its own (a proxy for Codex behind one, say)
  ([accounts](docs/guide/16-agents-models.md#sign-claude-code-codex-and-grok-build-in)). Each session starts on
  the one with the most usage left (**Automatic**), or on the one you pick. When one hits its limit, the session moves to
  another that has usage left, with its history. With **Use API credit at a limit** on, Claude Code and Codex can also
  continue on a saved Anthropic or OpenAI API key, billed separately. A session waiting for a reset can resume automatically
  ([switch at a limit](docs/guide/16-agents-models.md#use-all-your-accounts-switch-at-a-limit)).
- When Claude Code stops with a **subscription billing error**, account switching can continue your last request
  on another signed-in Claude subscription with usage left ([switch at a limit](docs/guide/16-agents-models.md#use-all-your-accounts-switch-at-a-limit)).
  The refused account is passed over until it works again, and a session with nowhere to go continues by itself on the
  first account back.
- **A signed-out account is passed over** the same way, before a message is turned away, and you're asked to sign in
  again only when nothing else can do the work
  ([signed out](docs/guide/16-agents-models.md#when-an-account-is-signed-out)).

**Memory that learns, with your OK**

- Notes (short facts, found by meaning), **Wiki memory** (linked articles with their sources that agents keep for each
  project) and your documents, in one memory: a project's Memory tab lists all three together, with one search over them.
  Agents can look through all your projects, and a project can keep itself to itself.
- [Memory backup and restore](docs/guide/06-memory.md#back-up-and-restore-memory) takes the notes and wiki of one project
  or all your projects between Hydor devices.
- A project's existing history (files, notes, conversations, commits, documents) can build its wiki in minutes, with progress and Stop.
- A kept rule comes back when it applies: before the command it is about, or as a turn ends with what it asks left
  undone (changes not committed, no time given). A note counts as yours only with your own words, and what an agent
  read on a page or in an email never becomes a rule.
- About once a day, what each project's conversations settled goes into its wiki, and after a hard task an agent can
  propose its method as a skill. Read, edit and delete all of it ([memory](docs/guide/06-memory.md),
  [wiki memory](docs/guide/28-wiki-memory.md), [how memory works](docs/memory.md)).
- **One memory for every AI site** (desktop app): on ChatGPT, Claude and Gemini in your own browser, **Add what Hydor
  knows** puts the notes that fit into the message box, for you to edit and send. **Keep my chats** (off at first) keeps
  those conversations on your computer, to search, read and note from, and for your agents to search; the export
  ChatGPT or Claude emails you can bring the older ones ([AI chat sites](docs/guide/07-web.md#ai-chat-sites)).
- **Search everything you've read** (desktop app, off at first): **Remember what pages say** keeps the words of the pages
  you read in your own browser, on your computer, so the address bar and the search box find a page by something it said,
  not only by its title, and your agents can search them too. Mail, banking, health and the like, private tabs and sites
  you switch off are never kept, **Forget this page's text** and **Forget all page text** delete it, and nothing leaves
  the computer ([Remember what pages say](docs/guide/07-web.md#remember-what-pages-say)).

**Private and in your control**

- **Confidential** sessions use only models on your own computer, agents use keys from a vault without seeing them
  (in the desktop app its key is kept in the system's key store), and there is no telemetry: there are no analytics libraries in the code ([privacy](docs/privacy.md)).
  - Linux network-isolated commands also refuse local socket brokers while retaining private child-process pipes; file access still follows the selected permissions mode.
- Approvals for risky steps, Auto mode that checks them, a command sandbox, or Full access. A connected account's
  tools that send, post, delete or pay can be set to **Ask first**: each call waits in your Outbox, as a draft you can
  change, until you send it.
- **Rules** in your own words, for every session, an agent, a project or one session: "never push to main in
  owner/repo", "ask before sending any email", "Drive: only change files the agent made". Each is shown back with steps
  it would and would not match before it counts, then checked before every step of Claude Code, Codex, Custom and the
  ACP agents, as **Allow**, **Ask** or **Block**, the strictest winning; where an agent cannot enforce one, the rule says
  so ([rules](docs/guide/02-sessions.md#rules-what-agents-may-do)).
- **Work with other people**: share a project, a document, a file or a folder by a link (view, comment or edit, for anyone
  with the link, with a password if you like), or give people accounts of their own with a role, what they may do and a
  monthly AI budget: they see only what you give them, and their agents run in a strict sandbox. Text files, LaTeX,
  documents, spreadsheets, slides and diagrams are edited together, live, change by change, with coloured cursors
  ([sharing](docs/guide/04-projects.md#share-a-project-with-people), [accounts](docs/guide/21-app.md#give-other-people-accounts-of-their-own)).

**Agents and work that runs by itself**

- On a computer, use the Hydor logo above **Sessions** and **Files** to start a session.
  [Search Hydor](docs/guide/01-start.md#search-everything-with-ctrlk) shares the page toolbar at the top right.
  Non-admin accounts have **Search** on the rail. Press Ctrl+K (⌘K on a Mac) or tap **Search** in the phone drawer.
- [Projects](docs/guide/04-projects.md) brings each project's sessions, files and memory together.
  Compare agents by program, schedule and status in [Agents](docs/guide/05-agents.md), find favorite and recent
  [apps](docs/guide/10-apps.md) and answer requests by project in the [Inbox](docs/guide/15-inbox.md).
- Review changes and choose files beside the diff in [Git](docs/guide/19-files-git.md). The desktop
  [Browser](docs/guide/07-web.md) lets you search, ask or delegate from the address bar. Search for an option
  in [Settings](docs/guide/21-app.md) or find its instructions in [Help](docs/guide/01-start.md).
- **Agents of your own**: describe one and it is drafted for you, with schedules, a model tier, a monthly budget and
  the agents it may hand work to. Every change is a version, examples check it still does its job, and it travels as
  a file to install on another Hydor ([agents](docs/guide/05-agents.md)).
- **Goals the app checks**: agree with an agent what "done" means (commands that must pass, a number to reach, a claim
  a reviewer checks, something you confirm) and how far it may go (rounds, money, time). After each round the app runs
  the checks itself, keeps a round that got closer and, in a worktree, undoes one that made things worse, asks you at
  turning points (with a swarm, its members work on what does not hold yet each round), and only it says the goal is reached ([goals](docs/guide/29-goals.md)).
- Scheduled tasks, watchers (a new email, deal, file or ticket in a connected app, or the half hour before a meeting),
  webhooks, and goals an agent keeps working on, all on one week view ([tasks](docs/guide/12-tasks.md)). A webhook can
  run different subjects in parallel and [queue, coalesce or skip calls for a busy subject](docs/guide/12-tasks.md#webhook-concurrency).
- **Send later and repeat**: the arrow beside send holds a message for this evening, tomorrow morning, a time you pick or every weekday, and posts it as your own message when the time comes ([sessions](docs/guide/02-sessions.md#send-later-and-repeat)).
- **Your email**: connect any mail account with an app password, and agents search, read, sort, draft and send.

**Research, answers and what you keep**

- [Web search](docs/search-providers.md) follows your provider order across agents and subagents. Naget Search is first by default. Only a provider failure triggers a fallback.
- Research with cited sources, deep research reports, and a browser you can watch and take over
  ([research](docs/guide/08-research.md)). In the desktop apps that browser runs inside the app, with nothing to install.
- **A browser of your own** in the desktop app, with on-demand startup in this workstation build and home-page preloading in the original Electron build,
  an address bar that finds your tabs, bookmarks and history by
  what a page is about, an ad and tracker blocker that hides cookie banners, private tabs, pages translated into your
  language or said in simpler words, reader view with reading aids, a paper’s page saved to your project with its PDF
  and what cites it, two pages side by side, tabs that sleep to save memory, one question about several tabs,
  highlights that are still there when you come back, **Quiz me on this page** (cards and five questions from an article or a YouTube video’s captions, each
  with the passage it came from, kept in decks you review on the **Study** page with FSRS-6), **Tell me when…** watches on any part of a page with price and
  back-in-stock alerts on your phone, **Check this product** (the same item at other shops, what owners say with quoted
  lines, recalls and what the reviews’ numbers show, with no score and no affiliate links), **Check claims** (an article's claims searched on other sites and labelled
  **Supported**, **Disputed** or **Not enough evidence** from quotes that are found word for word), a right click on a picture to
  copy or translate its text, remove its background or make it larger on your computer, **Download everything** on a page
  (filtered by type, size and picture size, as a job you can pause), **Fill this form** from your profile, notes and
  documents (each answer with its source, consent, identity numbers, salary and the like left to you, and never
  submitted), **You've seen this before**, a chip in the address bar when the page is close to a note,
  document or highlight of yours (found on your computer, off until you turn it on), bookmarks and history brought in from your other browsers, Chrome extensions, the default browser of your
  computer if you want it (links from your mail open in a new tab), and a page you can hand to an agent, to ask about or
  to work on in your sign-in, with a stop before it sends or deletes anything ([the browser](docs/guide/07-web.md)).
- Choose **Mark up** on a screenshot or an enlarged picture in a session. Draw, point with arrows and leave numbered notes.
  Review the marked copy in your message before sending it to the agent.
- Answer UIs open full screen and save as pictures, tables and charts can read a kept spreadsheet or a data file
  and stay current, and a conversation exports as Markdown or a document. File links in replies can open right
  at the line the agent cited. When you sort an answer table, its rows slide into place so you can follow an entry.
  [Motion settings](docs/guide/21-app.md#choose-how-much-moves) also control how tools, projects and pins move.
- **Read local PDFs** on any device, including beside a session's conversation. Pages open at 50% of the available
  reading width with continuous scrolling. Select the zoom percentage to open **View** for **Continuous scrolling**,
  **Single page**, **Fit page** and **Fit width**. Jump to a page, highlight passages, or fill and sign a form
  ([PDF reader](docs/guide/19-files-git.md#see-images-pdfs-documents-and-web-pages)).
- **Boards** keep the cards you pin from replies together, each brought up to date by an agent on a schedule if you
  like, within a monthly cap ([pages, documents and pictures](docs/guide/11-library.md)).
- Pictures, video, music and voice-overs made with AI, and edits to your own.
- **Word suggestions** as you type: the rest of the word in grey after the cursor, and the next word dimmer (Tab takes it),
  also inside a text, and the right word for one typed wrong, in any language; as a preview you turn on, a sentence you finish is
  corrected whole, every change taken with one Tab. They come from a small model
  that learns from what you write and, when the computer has the memory, Qwen3.5-0.8B beside it, both run by
  [Grayling](https://github.com/algoprog/grayling) on your computer (on from the start: about 1.2 GB downloaded the first time
  you type). Nothing you type leaves it
  ([word suggestions](docs/guide/09-documents-voice.md#word-suggestions-as-you-type)).
- [Schedules](docs/guide/12-tasks.md) puts upcoming work, schedules by agent and run history on one page.
  Choose a schedule to change its timing, pause it or check the result of a run.
- [Usage](docs/guide/18-usage.md) estimates the value of your tokens at API prices. Break down the estimate
  by program, model or project. If you switch programs during a conversation, each program keeps its share.
  In **Plan limits**, search your accounts and compare their remaining usage and reset times.
  After changing your Codex plan, choose **Refresh** to see the current plan and limits.
- [System](docs/guide/19-files-git.md#the-overview) shows which sessions are using the computer. Find a terminal
  or local web app, and open a resource chart to see what’s keeping the machine busy.
- [Terminal](docs/guide/19-files-git.md#use-the-terminal) keeps independent shell tabs on the full page and
  in the bottom panel. Rename tabs with F2 and switch between them with the arrow keys. Shell tabs remain listed on hosts without a UTF-8 locale.
- Open [Files](docs/guide/19-files-git.md#browse-a-folder) below Sessions on the rail to keep folders open in tabs, press Space to preview
  a file and choose **New session** to give an agent the files and folders you picked.
- **Everything you keep is in the files of its project**: a project's details (from the sidebar) have a **Files** tab
  with tiles that show each file's picture and an **Upload** button. The pages, documents, slides, spreadsheets,
  pictures, videos and sounds made for it are real files in its folder (Word, Excel, PowerPoint and the like), kept in
  step both ways: change one in Word and it comes back as a new version ([projects](docs/guide/04-projects.md)).

**For researchers and engineers**

- Open [Game](docs/guide/04-projects.md#game) in a project to play a 2D or 3D starter, tune movement, inspect assets and record a test you can replay after a change.
  The [Game development plugin](plugins/game-dev/README.md) is on by default. Ask an agent to make a game or work in a game project to use its tools for testing, Godot, Unity, Unreal Engine, Blender, Aseprite and Tiled.

- **Jobs** shows what's running, what's waiting and what failed, with progress and time left. Browse by status or project,
  or follow dependencies on a timeline. Open a job to see its command and live output beside the list on wide screens. Agents can run one job
  after another, and the SLURM jobs they submit to a cluster are followed there too. On Linux, Hydor also detects servers
  left behind by a command when they listen only on this computer ([jobs](docs/guide/31-jobs.md)).
  Adopted Claude Code background tasks appear once as jobs on macOS and Linux, with progress from their output.
  In a conversation, **Background work** groups subagents, tasks and jobs by status, with failures and requests for your input first.
  Follow a waiting reason to the session that needs an answer, the job, or the session whose reply is pending.
  A session stays active while commands or jobs run, subagent replies arrive or the agent handles queued messages.
- At session start in a Git project, the agent sees a short list of checked-out branches, keys and tasks for your other
  eligible sessions in the same repository, including worktrees. It covers active or recent sessions (3 hours by default)
  separately from the ranked list of up to five, even if their tasks are unrelated. The agent can coordinate with
  `message_session` and look up branches on demand with `sessions_at_work` and `branches: true`
  ([sessions that know about each other](docs/guide/02-sessions.md#sessions-that-know-about-each-other)).
- Open **Execution replay** from a lead session’s menu to play through its team’s turns, messages and file activity, including shared files touched during overlapping turns ([replay the team’s work](docs/guide/02-sessions.md#replay-the-teams-work)).
- A paper radar and a check before you submit, experiments that wait for a free GPU, failed CI runs looked into,
  issues triaged, and large changes made by a team of agents ([researchers](docs/guide/25-researchers.md),
  [engineering](docs/guide/26-engineering.md)).
- Research you can trust when agents do it: an evaluation that scores every run and every agent the same way, a check
  that tries to break a result before it counts, checks for earlier work that show each idea with its verdict,
  and findings kept with their evidence
  ([experiments](docs/guide/24-experiments.md), [memory](docs/guide/06-memory.md)).

**Everywhere**

- Desktop apps for Mac, Windows and Linux, your phone's home screen with notifications, the share sheet on Android
  and computers, and several machines from one place (a laptop can let a server open it too, asked from either one; a session can run on a cloud box of its own at Hetzner Cloud, Modal or E2B, removed when it is done), with a project copied, moved, kept in sync across the machines you choose or linked by a shared folder, a scheduled task moved, and skills, plugins and connections kept the same
  ([devices](docs/guide/20-devices.md), [several machines](docs/machines.md)).
- In [Quick ask](docs/guide/21-app.md#ask-from-anywhere-with-quick-ask), dictate a request from any app, review it and optionally attach a screenshot. Closing the window discards unfinished dictation.
- **Your computer too**: in the desktop apps, agents can use your screen, mouse and keyboard once you allow it, with one screenshot after a group of actions. On macOS, successive requests reuse the helper and Stop still cancels work.
- **In your terminal**: the `hydor` command talks to an agent, runs one request from a script, and does everything
  the app does, with Tab completion for bash, zsh and fish ([terminal](docs/guide/27-terminal.md)).
- In English, German, Spanish, French, Brazilian Portuguese, Greek, Japanese and Chinese.

See [all features](docs/features.md), or the [user guide](docs/guide/), which the app also shows under Help.

</details>

## Documentation

- [Features](docs/features.md): everything the app does
- [Installation](docs/install.md): requirements, the Mac app, Docker, the installer and the service, updates
- [Configuration](docs/configuration.md): settings, where data lives, resetting the password
- [Remote access](docs/remote-access.md): your phone and other devices, over HTTPS (Tailscale in a few clicks)
- [Several machines](docs/machines.md): agents on other machines, from one place
- [How it works](docs/how-it-works.md): architecture and security
- [How memory works](docs/memory.md): what agents are given, how notes and the wiki stay current, and what you control
- [Memory internals](docs/memory-internals.md): the tables, search and picking, delivery for each agent, the budgets and what runs when
- [Privacy](docs/privacy.md): what leaves your computer, host by host: no telemetry, and how to turn each connection off
- [Compared with ChatGPT, Claude and other agents](docs/compare/README.md), with sources
- [Hydor blog](https://hydor.app/blog/) covers how Hydor works in all eight site languages.
- [Development](docs/development.md): building and changing the app
- [Contributing](CONTRIBUTING.md), [security](SECURITY.md) and the [code of conduct](CODE_OF_CONDUCT.md)

<p align="center"><i>ὕδωρ, "water" in ancient Greek: it takes the shape of whatever holds it.</i></p>

## License

[GNU Affero General Public License v3.0](LICENSE) (AGPL-3.0-only), with the additional terms in its [NOTICE](NOTICE):
mark a changed version as changed, and no rights to the Hydor name or logo. If you share a changed Hydor, or let others use one over a
network, you share your changes under the same license. For other terms, such as a commercial license, write through
[algoprog.com](https://algoprog.com); any proceeds go fully into the development of Hydor. Contributions come in under
the [contributor agreement](CLA.md). Hydor is independent, not affiliated with or endorsed by Anthropic or OpenAI
([disclaimer](docs/how-it-works.md#disclaimer)).

The **Scheduled tasks** shortcut below Search in the left icon rail, or below **New session** in the session sidebar, opens your schedules, task editing and run history. On a phone, open the menu first.

On Schedules, tasks appear first and the calendar follows below.

The sidebar can hide scheduled runs from Active without removing them from their project or date group. The choice is on by default and remembered in each browser.

Parent sessions group separately tracked child tasks; internal reviews stay in the parent conversation and tray.


The Tauri candidate’s native recovery import preserves every original vault key. Human-saved recovery files now include retained older keys after the current key; older single-key files are refused when incomplete. Generated-key tests passed complete import, original-seal preservation, readback and refusal to replace an existing native seal. Real recovery files remain human-only; no live key transfer or handoff has occurred.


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

Fork updates use a pinned upstream source baseline, per-change applicability review and separate Tauri review artifacts. Stock Electron publishing is disabled in the fork; automatic Tauri updates remain unimplemented. See [the fork update process](docs/fork-updates.md).

The shared Codex adapter ignores stale idle/completion events during an active turn and does not reopen a turn after a delayed start response. Generated-event before/after tests verify all three races without an agent executable or account. This is a scoped backport from upstream commit 3f0a9b0e6; the rest of that session-lifecycle change remains under review.

Per-session QA panes have independent remembered width and compact-window height controls. Narrow layouts reserve conversation space and reconnect the same worktree terminal after reload. `HYDOR_RESPONSIVE_ONLY=1` with Keychain excluded exercises compact native WebKit resize, terminal input/reconnect and browser layout on generated local pages; this does not replace physical iPad/Stage Manager acceptance.

Web-app code downloads preserve literal filenames on macOS and Linux. Linking flows checks the actual folder locations before moving them, including path aliases.

Video exports preserve the chosen frame rate through sequences of cuts and transitions, including later transitions after earlier joins.

The Tauri preview now has native vault storage and recovery-file controls in **Settings → Browser → Recovery key**. Recovery text stays out of the web UI and HTTP, existing files are never overwritten, and recovery preserves retained keys. Generated-data checks pass; real Keychain, native dialog and live handoff acceptance remain required.

Retained-key recovery: the native desktop restores the complete matching ring. The legacy `hydor vault recover` command supports a single key and refuses a retained ring before changing files, so it cannot silently discard older connection keys.

Password imports register a private snapshot for up to 15 minutes, so editing the export cannot change a later preview or import. Snapshots are bounded to 20 MB each, eight pending and 40 MB total; only opaque tokens and counts go through HTTP. Tauri’s native import and export-cleanup commands are being verified separately from its unfinished password panel.

The owned Tauri browser freezes live pages through standard Chromium lifecycle commands, retaining their document and history without request replay; this is a local-preview prerequisite, not completed Personal Browser or automatic-sleep parity.

The preview now exposes the owned Personal Browser in Tauri through the shared page stream. Tab-specific layout and case-sensitive find use real server operations; physical authenticator, extension and remaining native-browser acceptance stay separate gates. The windowed passkey source path uses the browser’s own interface and never imports its passkeys.

The Tauri preview now connects the existing password chip, Save bar and management UI to private native actions. Submitted sign-ins remain in a bounded memory queue until explicitly saved; no HTTP credential route was added. Physical authenticator and remaining native-browser acceptance are still release gates; source support now delegates passkey sign-in to a full browser window.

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

Weekly reports and lab notebooks include worktrees when a project uses a linked folder; original working paths remain visible.

Agent command reports honor their output limits including headers and filenames, with valid Unicode when text is shortened.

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


The Tauri candidate uses the existing web file-upload drop areas; dropped files are copied and originals stay in place.


The shared uploader accepts flat file lists directly, including in-memory files, and preserves nested paths and empty folders in directory drops.
