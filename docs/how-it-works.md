# How it works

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


The architecture, what keeps sessions alive, and how the app is secured. [Back to the README](../README.md).

Hydor is a Node.js server that your browser (or the desktop app's window, or a phone) talks to. The server does not run
the agents itself: it starts the agents' own programs, reads what they write, and shows it.

```mermaid
flowchart TD
    B[Browser, desktop window or phone] -- HTTPS and WebSocket --> S[Hydor server - Node.js, Fastify]
    S --> W[Web app - React, served from dist/web]
    S --> R[One small runner process per live session]
    S --> I[Indexer - reads transcripts into SQLite full-text search]
    S --> T[tmux server for the terminals]
    R --> C[claude - stream-json]
    R --> X[codex app-server]
    C --> F[Transcript files the agents write]
    X --> F
    F --> I
```

(On Windows the server keeps the terminals itself, as there is no tmux.)

## The core

![A session at work: the agent's steps and replies, and a card asking to run a command](guide/images/sessions.webp)

- **Transcripts are the source of truth.** History comes from the files Claude Code and Codex write themselves, which
  is why sessions started in VS Code or a terminal show up too.
  - The live stream only adds what is not written yet: text as it streams, commands still running, approvals.
- **Agents outlive the server.** Each live agent runs under a detached runner that holds its input and output and logs
  everything. Restart or upgrade the server and it reconnects, replaying what it missed.
  - The server talks to a runner over a Unix socket only you can open. Long data paths use a fresh private temporary directory and the existing key handshake; a private address record stays in the run folder. History and logs stay in the configured data folder.
  - On Windows the runner listens on a named pipe, which hears nothing from a client until it gives the key written in
    your data folder.
  - A runner whose folder is deleted while its agent runs (the data folder of a copy of the app, removed) stops the
    agent within a minute, since no server could reach it again.
- **The desktop apps carry the server.** The Mac, Windows and Linux apps start the server with the Node.js inside them,
  talk to it over a message channel (its address, updates, quitting), and start it again whenever it exits.
  - On Windows and from an AppImage, each version runs from a copy of itself in your local data folder, so agents that
    outlive the app and its updates never hold the app's own files.
- **Your accounts, your machine.** The app talks to the agents through their official command-line tools and never sees
  your model credentials; sign-in happens in the agents' own login flows.

### How a session runs

When you send a message, the server hands it to the session's runner, and the runner feeds the agent. The page shows the
live stream first and the transcript's own record once the agent has written it.

```mermaid
sequenceDiagram
    participant You as Browser
    participant Srv as Hydor server
    participant Run as Runner
    participant Ag as Agent program
    participant File as Transcript file
    You->>Srv: Message over WebSocket
    Srv->>Run: Message over the socket
    Run->>Ag: Message to claude or codex
    Ag-->>Run: Text, commands, approval requests
    Run-->>Srv: Live stream, logged by the runner
    Srv-->>You: Streaming text and approvals
    Ag->>File: Writes the turn when it is done
    File-->>Srv: Indexer reads it into SQLite
    Srv-->>You: History from the transcript
```

If the server restarts in the middle, the runner keeps the agent going and the new server replays what it missed:

```mermaid
flowchart TD
    A[Server restarts or upgrades] --> B[Agent keeps running under its runner]
    B --> C[New server finds the runner's socket]
    C --> D[Runner replays the input and output it logged]
    D --> E[Page catches up, nothing is lost]
```

### Five commands in every agent's shell

`waitfor`, `job`, `edits`, `sym` and `leancheck` (the programs in `scripts/agent-tools/`) are built in. The folder is
also last on the PATH a goal's check commands run with, so `leancheck` works there.

- **At each start** the server writes a small launcher for each into `shelltools/bin` in its data folder (the app's own
  Node.js on the app's own copy of the tool, whatever the app's version or folder: agents' shells have no Node.js on
  their PATH).
- **It tries each once** in the way an agent's shell runs it.
- **From then on** it puts that folder first on the PATH of every session it starts (Claude Code, Codex, Custom and the
  other ACP agents: `server/shelltools/`), and adds a short text to their instructions naming the commands that
  worked.
- **`HYDOR_SHELL_TOOLS=0`** turns it off.
- **Fewer, fuller steps.** Every agent is also given, in the app's own code (`server/steps/`; no setting and no switch),
  three lines on taking fewer, fuller steps, since each separate tool step re-reads the whole conversation:
  - send independent lookups together;
  - put several lookups in one command;
  - check on a long job at intervals that fit how long it should take.

### Jobs gathers the background work

![The Jobs page with search, status filters and expandable project groups](guide/images/jobs.webp)

Jobs reads sessions' background tasks, `job` jobs, runs of Experiments and Hydor subagents (`server/jobs/`), reads each
one's progress from the end of its output (`shared/job-progress.ts`) and keeps what ended for a week.

- **SLURM jobs** that agents submit with `sbatch` are read out of their sessions' tool calls (`server/jobs/sbatch.ts`)
  and followed on their clusters, over ssh with one call per host a minute (`server/jobs/slurm.ts`).
- **The `job` command** registers its work with the app, with an address and a token every session's environment holds,
  waits while the jobs it depends on and its queue say so, then runs the command itself. Without the app it just runs
  it.
- **Tags.** The work is sorted by tags, each piece of work tagged on its own, with the broad kind of work it is
  (experiments, builds…):
  - the one an agent gave (`job run --tag`) or a person set;
  - else experiments for a run of Experiments;
  - else one the helper model picks for it (`server/jobs/tags.ts`, never for work of a confidential session).

### Proofs are checked by Lean

When you agree, the app sets up Lean in `lean/` in its data folder (or uses your own, from your PATH), and Mathlib as one
shared project there. Agents' tools and `leancheck` share one checker (`scripts/agent-tools/lib/lean/`).

- **The verdict does not trust what the checked file can change.** The file is compiled, its theorems' axioms and
  statements are read by a small program that reads the compiled file as data, without running its syntax or code, and
  Lean's `leanchecker` plays every declaration back through the kernel.
- **A statement** is printed with Lean's and the downloaded libraries' notation only. Its pin is a hash of the
  elaborated type and of the content of the file's or project's own definitions it rests on (not of the text).
- **Checking runs a file's code,** so the agents' Lean tools are no freer than the session's own commands: in a mode
  that asks, they run in the app's sandbox (writes kept to the session's folder and the temporary one, no network).

## The browser

![An agent that searched the web, read pages and compared what it found in a table](guide/images/web.webp)

### Two browser engines

The browser agents use, and your own on the Browser page, run on one of two engines that the server drives the same way,
over the Chrome DevTools Protocol.

| | Desktop apps | Docker, a server, or a phone looking at one |
| --- | --- | --- |
| Engine | The app's own browser (Electron, so Chromium): `desktop/browser.cjs` answers the protocol over the same message channel, with each tab a view in the app | The server starts a Chromium |
| An agent's tabs | Drawn off screen, so they work with the window closed, and reach the window as a fast local picture that takes your clicks and keys as real input | Shown in the app as pictures |
| Your own tabs | Real pages the window shows where the Browser page puts them; Chrome extensions load into them (`desktop/extensions.cjs`) | Not offered: streaming its pages made it lag (your own browser is in the desktop app only) |

```mermaid
flowchart TD
    A[Agent's browser connection] --> K[Checkpoint of the server]
    K -- keeps it off this computer's network --> P[Page on the web]
    Y[Your own tab] --> P
```

- Every connection of an agent's browser passes a checkpoint of the server's that keeps it off this computer's network. A failed approval check denies its request. The request dispatcher rechecks ownership and the approval policy after asynchronous checks; download helpers retain their own responder.
- Your own tabs connect directly, as in any browser. An agent's tab in your browser, from **Do** in Ask, is still checked
  page by page.

### Your own browsing's history, suggestions and ad blocker

**History and suggestions.** The server records the page each of your own tabs ends up on (web pages and files, with
their titles and how often you typed their addresses) in a table of the app's database, the last 20,000, and ranks it
with your open tabs and bookmarks for the address bar (`server/browser/history.ts`).

- The search engine you chose is asked for its suggestions as you type, with a short time-out, when you leave them on.
- **With search by meaning on,** the pages of your history, your bookmarks and your downloads (kept in a table too, the
  last 5,000) get a vector of their title and address from the same model, in the background
  (`server/browser/meaning.ts`), in a table of their own that nothing else reads.
- The address bar adds the pages alike in meaning to the ones with the words, fused by rank. The search box finds them
  for the person at it, never for an agent's call. A vector goes with its page.

**The ad and tracker blocker** is the app's (`desktop/adblock.cjs`): Ghostery's engine, on the sessions of your own
browsing and its private tabs.

- **Its lists** are made from uBlock Origin's default lists (its own lists, EasyList, EasyPrivacy, Peter Lowe's and the
  malicious URL list), EasyList's cookie notices with **Hide cookie banners**, and the lists you turned on. The server
  names them (`shared/browser.ts`, `AD_FILTER_LISTS`) and sends them with the setting and the sites you allowed ads on
  (`browser-prefs`).
- **Fetching them.** `desktop/adblock-lists.cjs` fetches each from the first mirror that answers, resolves its
  includes, keeps a copy in the app's data folder and fetches it again when the list says it expires (uBlock's quick
  fixes, where its YouTube fixes are, every 8 hours; most others every few days).
- **Building the engine.** A worker thread makes the engine from them (`desktop/adblock-build.cjs`): each list parsed
  on its own, `!#if` lines evaluated for a Chromium uBlock without HTML filtering, `trusted-` scriptlets only from
  uBlock's own lists. The engine is saved and loaded at the next start without a download.
- **Network requests.** Requests to ad and tracking servers are cancelled, and those a `$redirect` rule names get a
  harmless stand-in from a scheme of the app's own (`hydor-adblock:`, behind a secret that changes at each start, so a
  page cannot ask for one to find the blocker).
- **Inside pages.** In every frame of your own tabs (`nodeIntegrationInSubFrames`), a preload
  (`desktop/adblock-preload.cjs`) asks synchronously for its frame's scriptlets and style sheet and runs them before the
  page's own scripts, in the page's world, where its Content-Security-Policy and Trusted Types do not apply.
  - That is what strips YouTube's ads from the player's data and defuses anti-adblock checks.
  - Procedural filters (`:has-text()` and the like) are evaluated in the page with Ghostery's evaluator.
- **Counting.** What it blocks is counted by kind (a tracker when a rule of the privacy lists blocked it, an ad
  otherwise), per tab and in statistics the app keeps in its data folder (`desktop/adblock-stats.cjs`; a private tab
  adds to the totals only), which the Browser page reads from the app.
- **Extensions.** Electron's own request handlers go before an extension's, so with the blocker on an extension's
  request blocking may not run.

```mermaid
flowchart TD
    L[Filter lists - mirrors, includes, expiry] --> E[Worker thread builds the engine]
    E --> V[Engine saved for the next start]
    E --> N[Requests to ad and tracking servers cancelled]
    E --> Pl[Preload runs scriptlets and style sheet in each frame]
    N --> Cn[Counted per tab and in statistics]
    Pl --> Cn
```

### AI chat sites

What Hydor knows of ChatGPT, Claude and Gemini is an adapter per site (`catalog/ai-sites/`, data only: selectors in a
small subset and address patterns; a newer copy from the repository replaces one when it passes the same checks and
names no other host).

- **Keep my chats.** With it on, `server/browser/ai-sites/keep.ts` reads the conversation in front every 15 seconds in
  the tab's isolated world, never a private tab or a temporary chat, and keeps what two reads two seconds apart agree on
  (`store.ts`).
  - It keeps the messages, and their exchanges in chunks with a full-text index that really deletes
    (`server/browser/secure-fts.ts`) and, with search by meaning on, vectors.
  - The panel, the search box and the agents' `reading_search` tool use the same search; the panel's routes are refused
    to agents.
- **Add what Hydor knows** (`give.ts`) matches your notes and profile against the box's words on this computer and puts
  a block into it, which you send yourself: no adapter can name a send button, and neither file makes a network request.

### Sleeping tabs, split view and asking about several tabs

- **Sleeping tabs.** Electron cannot unload a page, so a sleeping tab is a view destroyed while the app keeps its
  history entries (with their scroll and typed text) in memory, never on disk.
  - The server keeps the tab, with its id, and waking opens a new view that restores the entries
    (`desktop/browser.cjs`, `server/browser/session.ts`).
  - Which tabs may sleep is the server's rule, asked once a minute from what the app knows of each tab (when it was
    last on screen, sound, capture, permissions) and what the page itself says (a question open, `beforeunload`, typed
    text, an upload) (`server/browser/sleep.ts`).
- **Split view** is two of those native views side by side, placed by the Browser page. An agent beside yours is its
  pictures in a box.
- **A question about several tabs** is a copy of each page written as a file (`server/browser/snapshots.ts`) and one
  session that gets them, made only when it is asked.

### Your own browsing's private tabs, translation and reader view

![A private tab: the purple Private section in the tab column and the Private chip in the address bar](guide/images/web-private.webp)

- **A private tab** is a tab in a browser context of its own that the app keeps in memory (`desktop/browser.cjs`: a
  partition that is never saved) and disposes of when the last private tab closes, so its cookies, site data and cache
  go with it.
  - The server never records its pages in the history, the closed tabs or the tabs saved for the next start, and refuses
    to copy its page for an agent.
- **Translating a page** is done by a code the app runs in the tab, out of reach of the page's own scripts. It finds the
  page's words, the server sends them in pieces (what is on screen first) to the helper model and writes the
  translations back into the same text, watching the page for words that come later.
- **Reader view** finds the article with Mozilla's Readability in the tab and shows it in a closed shadow root over the
  page (`server/browser/reader-view.ts`); nothing leaves the tab.

## Secrets and memory

### Saved passwords and the vault's key

![The Keys tab: each key with its masked hint, its note, the hosts it may go to, whether commands may use it and when it was last used](guide/images/connections-keys.webp)

The vault (keys, connected accounts' sign-ins, saved passwords, signatures) is AES-256-GCM, each value bound to its row
and column so it cannot be moved to another (`server/connections/vault.ts`; saved sign-ins in
`server/browser/logins.ts`).

- **In the desktop app** its key is sealed with Electron's safeStorage (the macOS Keychain, Windows' DPAPI, a Secret
  Service keyring; never its plain-text fallback) and handed to each server the app starts over their message channel,
  never in an argument, the environment or a file (`desktop/vault-key.cjs`, `server/connections/vault-key.ts`).
- **Moving it there** seals the key file, reads the sealed file back and unseals it, and deletes vault.key only when the
  bytes match. Then the vault is given a new key once, so a copy of the old file opens nothing current.
- **A server without the app** writes `server-without-app.json` in the data folder, which keeps the app from doing that
  by itself for 30 days.
- **When the store will not give the key back** the vault is locked: nothing makes a new key, and each use says why.

```mermaid
flowchart TD
    A[Desktop app starts] --> B[Key unsealed with the system store]
    B --> C[Key handed to the server over the message channel]
    C --> D[Vault values opened in memory]
    B -- store refuses --> E[Vault locked - each use says why]
```

**Your own tabs' sign-ins** are seen by a preload the app registers on your browsing profile's session only
(`desktop/passwords-preload.cjs`, in the page's isolated world; private and agents' sessions have none).

- It reports password fields and a submitted form to the app's main process (`desktop/passwords.cjs`), which asks the
  server over the same channel whether to offer **Save password?**, and fills only frames of the saved site.
- Passwords move only between the app and its server, and between the app and this computer's own page through the
  window's bridge; no HTTP route carries one. Private request correlation IDs are separate from the saved-login or recovery record IDs in their fields.

### One memory, three parts

![Settings → Memory: what agents remember about you and your projects](guide/images/memory.webp)

| Part | What it is | Where it lives |
| --- | --- | --- |
| Memory notes | Short facts: what every agent starts with | The app's database |
| Wiki memory | Linked Markdown articles with their sources | Plain files in a folder of yours (a shared wiki, and one folder for each project, by default inside it) |
| Documents | The files in knowledge bases, indexed for search | The indexer |

```mermaid
flowchart TD
    D[New or changed document] --> I[Indexer reads it]
    I --> H[Helper model]
    H --> N[A few notes]
    H --> W[Wiki updated, a little at a time]
    C[Recent conversations and commits] -- about once a day --> W
    N --> A[Agents are given a few lines with a request]
    W --> A
```

- **Reading documents.** When the indexer reads a new or changed document, the helper model adds a few notes and updates
  the wiki, a little at a time. A project with more documents than its limit has the pinned, most used and newest read
  into the wiki; agents search all of them.
- **Once a day** it also adds what a project's recent conversations and commits settled to that project's wiki.
- **What agents get.** Agents are given a few lines from the wiki, with the notes, when they bear on a request, and read
  and write the wiki only through tools that keep it inside its folder.
- **Kept true.** Notes and articles that name a project's files are checked against the code as it changes.

[How memory works](memory.md) says what agents are given and when and how it stays true, and
[Memory internals](memory-internals.md) how it is built.

## Security

![Settings → App → Password: Change password, and Sign out of this browser](guide/images/app-password.webp)

### Sign-in

- **Password** stored as a scrypt hash. Browsers (this computer's, another's, a phone's) sign in with it; each session
  records which kind it is.
- **The desktop app's own window needs no password.** Its server hands it a desktop sign-in over the app's private IPC
  channel, so it is not subject to the wrong-password limits below.
  - It may set or change the password without the current one (`POST /api/auth/password`; a browser must give the
    current one).
  - A new desktop install has no password; `GET /api/auth/state` says whether one exists, so a browser that reaches it
    first is told to choose one in the app.
  - Saving or changing it signs out every browser session and lifts the pause; the desktop session stays.
- **A visitor's address** comes from `X-Forwarded-For` only when the request reaches the app from this computer or a
  private network (a proxy, Docker's network), read from the end the proxy adds to; otherwise it is the connection's
  own, so no one can claim a new address for each try.

Wrong passwords are counted by address over an hour (IPv6 by its /64):

| Wrong passwords | What happens |
| --- | --- |
| From the third | The sign-in page also asks for the characters in a picture the server draws itself, with no outside service; each picture is good for one try, and a misread costs none |
| The tenth | Sign-ins from that address stop for an hour |
| Ten from anywhere | The picture for everyone |
| Sixty | Every sign-in stops |

The counts are kept in the database, so a restart lifts no pause; `set-password` clears them.

### Accounts and sharing

![Settings → App → Users: two accounts, a member and a viewer, each with what it has spent against its monthly budget](guide/images/app-users.webp)

- **Accounts for other people** (`server/users/`) sign in with a username and a password (scrypt too); each browser
  session records which account it is for.
  - A request policy denies every `/api/` route a non-admin account was not given (admins and the owner pass), with
    permission levels for each project, page, file, folder, app and session.
  - A non-admin's agent is only Custom, started with a strict policy (`server/users/agent-isolation.ts`): its own
    workspace or an editable project folder as its folder, none of the owner's memory, guidelines, tools or keys.
  - Commands are refused unless the account may run them, and then inside a stricter bubblewrap with no network and the
    owner's files not mounted, and a monthly budget checked before each message.
- **Share links** (`/p/<token>`) keep a hash of the token. A password on a link is a scrypt hash; the visitor trades it
  for an unlock key (an HMAC that expires in 7 days) sent with each call.
  - File and folder links resolve every path with `realpath` and refuse symbolic links out of the shared root, hidden
    files and `.git`.
  - View-only links refuse comments, uploads and typesetting.
- **Live co-editing** (`server/collab/`, `shared/collab.ts`) runs rooms on one socket (`/ws/collab`) named `file:<path>`
  and `page:<id>`, which accept a signed-in account or a share link's token and check the level for each message.
  - Text files and LaTeX sources are sequenced by the server with operational transformation; documents, spreadsheets,
    slides and diagrams send whole-model patches.
  - A room saves a moment after the typing stops.

### The browser and the network

- Session cookie is `HttpOnly`, `SameSite=Strict`, and `Secure` over HTTPS.
- Every state-changing request and WebSocket has its `Origin` checked.
- Strict Content Security Policy.
- Files you open are served from a sandboxed origin, so they cannot run as part of the app.
- Listens on localhost only unless you change `HOST`.
- Access tokens for other machines are stored as hashes. The tokens this machine holds for others never reach the
  browser; its server adds them when it forwards your requests.
- No telemetry, analytics or crash reports, and the web app loads nothing from other sites. [What leaves your
  computer](privacy.md) lists every connection the app makes, what it sends and how to turn it off.

## Disclaimer

Hydor is an independent project, not affiliated with or endorsed by Anthropic or OpenAI.
Claude and Claude Code are trademarks of Anthropic; Codex and ChatGPT are trademarks of OpenAI. Using the
agents through this app is subject to your agreements with those companies.

Tauri’s recovery settings use fixed native commands on the authorized root app view. A bounded supervisor broker forwards only vault operations over private IPC and discards stale-generation replies. Recovery text never returns to the web page: Rust reads or creates the native-selected file and returns only status or its path. Complete recovery keeps every retained key in the protected ring; incomplete input and unavailable protected storage cannot replace it with a partial file. The recovery settings do not enable unfinished password or Personal Browser controls.

Retained-key recovery: the native desktop restores the complete matching ring. The legacy `hydor vault recover` command supports a single key and refuses a retained ring before changing files, so it cannot silently discard older connection keys.

Tauri password-data requests use fixed operations on the supervisor’s private native/backend pipes. They reuse encrypted saved logins and never add a password HTTP endpoint. Request correlation stays outside the business body, so creating a record without an ID and editing one by ID remain distinct. The transport alone does not enable the unfinished Personal Browser or password UI.

The native saved-login actions share root-page authorization with existing desktop controls and recheck it around asynchronous work. Private owned JSON fields and reply lines are wiped when released; only an explicit reveal returns a password to the trusted page. Copy returns a boolean and records a clipboard change counter instead of reading the previous clipboard. One worker handles the latest 30-second lease; cleanup leaves a newer copy alone. The full browser password UI remains gated until import, forms, filling and passkeys are implemented.

Password CSV preview and apply use the same private, expiring in-memory snapshot. Editing or replacing the original after selection cannot substitute another import. Native selection registers text through a fixed private operation, not a file path or HTTP upload. Export cleanup is a separate human action after apply: the native layer verifies the original and performs a reversible move, with no-replace restoration on failure. The Tauri password panel stays gated while the remaining browser methods are unfinished.

Owned personal-browser password lifecycle milestone: Tauri personal tabs install the canonical detector before debugger resume; private/agent tabs receive no detector. New-tab callers wait for setup, failed setup closes the unadopted tab, and password contexts are discarded on sleep/close and rebuilt on wake. Cross-site and nested out-of-process frames are initialized before resume and checked against the exact top-level origin. A real regression exposed the first scan occurring before iframe layout; the shared preload now observes layout and resizing as well as DOM changes. Generated real-Chromium proofs cover same-origin nested filling, an untouched foreign-origin frame, navigation, ownership refusal, sleep and a fresh-target wake. Generated executable/CDP proofs separately cover actual coordinator ordering, private/agent exclusion and failed setup cleanup. The preload is now a required tenth checksummed runtime resource. Full native password tab/fill commands, pending saves, suggestions, passkeys and frontend Personal Browser acceptance remain open; this does not enable the partial password UI or clear the release gate. The real Tauri browser sleep command/history path still needs its own parity work; the lifecycle proof exercises Tab wake/cleanup with a generated fresh target.

Private personal-tab password command milestone: native tab/fill actions now use fixed, bounded broker operations and private server handlers. Only a live, owned, nonprivate personal Tauri tab driven by the user is eligible; Electron and agent tabs are refused. A saved origin is checked without opening encrypted values, and filling requires the same HTTPS origin or the same loopback HTTP origin (including port). The password stays inside the backend-to-owned-CDP path; replies contain tab metadata or a fill count only, and used-at changes only after a confirmed fill. Every frame's document is captured before the first asynchronous fill, so replacement documents are not added midway through an action. Generated real-Chromium and real-child-IPC tests use the normal personal-browser registry and launcher, with a discovered test-only wrapper adding mock-Keychain flags; no production launch policy or desktop gate is weakened. Native field/reply validators and packaged absence/foreign-context refusal are checked separately. Full frontend passwords and Personal Browser bridges remain gated. Positive packaged personal-tab filling still needs the real Personal Browser startup/view capability; pending-save questions, suggestions, passkeys and the rest of the browser operations remain open.

Shared per-tab live-view milestone: the existing CDP/WebSocket picture path now supports independent viewer leases and input targets for each logical tab. Legacy viewers still follow the active tab and receive only active-tab frame messages; inactive pane pictures use a separate tab-frame event. Per-tab state combines requested picture sizes, stops/reclaims leases independently, fences old capture callbacks and expires inactive viewers after 45 seconds. Input checks user control and membership in the selected browser before and during each batch; typed-field privacy bookkeeping completes before the request returns. React caches pictures by browser/tab, filters pointer events by tab, clears closed/sleeping pictures, hides mismatched old pictures immediately and drops unsent input when a view changes. This is a prerequisite for the owned Personal Browser startup/view path, which remains gated: no fake DesktopBrowserBridge methods or new remote desktop protocol are introduced. Actual two-tab Chromium tests and pure lease/cache tests cover the behavior; packaged WebKit QA now asserts every input batch names the pictured logical tab. Full Personal Browser operations, positive packaged personal-password fill and all other replacement gates remain open.

The Tauri personal Chromium engine freezes a live document instead of using Electron-only Hydor.sleepTarget history slots. Its target, history, fields and password drivers remain in place; a wake resumes it without navigation. Only an unloaded restored blank tab navigates once to its saved address. An ambiguous freeze followed by failed resume stays marked asleep, so input and credential fill remain blocked. This preserves document state and pauses CPU work; it does not reclaim the page allocation or establish complete automatic-sleep parity.

Tauri personal browsing uses a scoped owned-stream capability and the existing authenticated browser APIs. The real server-owned Chromium remains separate from WebKit. Per-tab fit preserves other tabs and user/agent control; legacy fit still sizes the browser. Find accepts a specific tab and case option, retaining legacy responses when omitted. The React find bar fences late responses and cleans only its former tab. Each fill-sized streamed pane fits its own tab; the parent no longer posts competing whole-area sizing in Tauri. Credentials still use private native operations, never the stream or a new HTTP credential route.

The canonical personal form detector sends capture events only through its random isolated-world binding after private-queue opt-in. CDP validates the execution context and document, same-origin form and bounds before in-process delivery. A bounded pending queue waits for a next document without password fields or same-document field disappearance; it never writes without a native Save. Candidate lifetime is two minutes, question lifetime thirty minutes, and at most64tabs/questions are tracked. Closing, private browsing or agent control removes questions. Native snapshots carry metadata only. Pattern rules run in a bounded worker so website regex evaluation cannot occupy the server thread. Physical passkeys remain off rather than advertising unimplemented hardware support.

The supervised Tauri personal browser exports visible or whole-page PNGs and PDFs through **Menu → Screenshot or PDF**. Files go to Downloads with exclusive creation and mode 0600; screenshot output and PDF streams are bounded, and navigation or changed ownership cancels the export. Private exports stay out of browsing history. Clipboard copying and OS printing remain separate parity checks.

Tauri personal browsing also supports layout zoom through the existing menu and ⌘+/⌘−/⌘0. Site choices are shared within normal browsing while the browser is open; private choices are separate and cleared with the last private tab. The saved default applies to new sites and reset. Pane resizing uses its unzoomed size; input and screenshots use the effective CSS viewport and DPR.

Tauri split-view focus now selects its page for the address bar and controls. Immediate find shortcuts keep their originating pane; rapid focus changes are coalesced and pending work is discarded when the split closes.

Python app code steps now enforce the intended 2 GiB soft and hard address-space limits. A signed bit-shift overflow previously became a huge Linux limit. A sandboxed regression reads the actual child limits without allocating a large buffer; platforms without strict bubblewrap code isolation still refuse execution.

Agent and terminal commands leave out the server’s `DATA_DIR`, `HYDOR_APPS_DIR`, `HOST` and `PORT`. This prevents project commands from inheriting the server’s data folder or listening address. Your agent profile locations remain available; `HYDOR_DATA_DIR` and `HYDOR_SERVER_PORT` still direct the `hydor` command to the backend running your session.

On macOS, a saved process number alone does not identify a running experiment. Hydor checks that process’s command against the run before treating it as alive or sending stop signals; unavailable process metadata does not authorize a signal.

If you stop a run while it is still starting, Hydor waits up to five seconds for that attempt’s process identity. A later attempt is left alone. If the identity is still unavailable, it asks you to try stopping again. That timeout restores the Stop control rather than leaving it disabled. Stop escalation and private tmux cleanup are fenced by the start marker as well as the PID, so callbacks from an earlier attempt cannot affect a replacement. Existing runs without the new marker retain their known-PID path.

A plain SSH host still needs Bash. If it has no tmux, Hydor uses setsid when that command is available; otherwise Bash job control and nohup keep the run in its own process group. Hosts without setsid can therefore start, stop and resume these runs too.

A child creation reserves one parent slot until create returns. After storing the parent link and sidebar role, SessionManager reports the key internally before its first send; the reservation excludes that key from the separate busy-session count. The parent’s latest permission mode is still checked after registration. Native subscription model IDs and labels are normalized for the selected program, while existing user-request checks still guard cross-program and Custom routing.

Source-control accounts move from the legacy plaintext setting to one AES-GCM vault value. Migration writes the protected record and removes the legacy record in a single transaction, after successful decryption/sealing; locked, corrupt or conflicting stores fail closed. Vault rotation and key-use detection select only that exact settings row, leaving ordinary settings untouched. Token redaction includes the protected store and pre-migration legacy values. The GitHub CLI’s own sign-in remains external to this store.

The owned Tauri Personal Browser now connects over inherited Chromium debugging pipes, with a bounded protocol handshake and no debugging TCP listener. Existing automation WebSocket transport is unchanged. Extension-management capability remains an explicit internal option pending integration and permission review; this transport foundation alone does not enable the extension toolbar. See `docs/audits/owned-browser-private-pipe.md`.

Linux network-cut execution combines bubblewrap network/PID namespaces with a native-ABI seccomp filter. It refuses socket and io_uring entry points while permitting private Unix stream/seqpacket pairs. Code-step RPC and stdin are preserved. Confidential/restricted commands, app code steps and isolated TeX use this wrapper; the intentional registry proxy has its own policy. Unsupported strict isolation fails closed. This does not prevent external programs from reacting to files writable under the selected mode.

Work-log project comparisons resolve existing directory links with a per-request cache, including project/group and run filters. Recorded display paths are retained. Missing folders use the previous absolute-path matching, and changing a link is observed on the next request.

The waitfor report budget counts every status/header line and newline, then divides the remaining space between log tails. Each tail is charged for its actual displayed heading; clipped text retains valid Unicode. A tiny limit can shorten or omit metadata while preserving the exit status.

Confidential command results explain that network access is unavailable when Linux refuses socket creation as well as when a connection is refused. Other file-permission errors keep their existing messages.

Skill and plugin synchronization refreshes file-content and secret checks after edits with preserved file sizes and modification times, and after atomic file replacement. Existing hash formats and transfer approval rules stay the same.

Two-column PDF imports retain a large title beside smaller body text when the PDF reader combines both into one line. Column splitting preserves each part’s font size and keeps raised text aligned.

Long data-folder paths also keep a private terminal address, so shells still reconnect after a backend restart. A copied data folder gets its own terminal server.

Local runs in separate Hydor data folders stay independent, even when the folder paths are long, and remain tracked after restarting the backend.

Stopping a local run during startup waits briefly for its own shell to become ready. If startup is still pending, you can try stopping it again.

File evidence in a project or its worktrees is stored with a project-relative path. Checkout folder names are left out; the retained path and label still cannot contain secrets.

Changes to a web app’s **hydor.json** take effect when you next open its page or request its state, even if the file’s timestamp stays the same. Fixing an invalid file clears its error after it is read again.

The schedules workspace opens with all definitions, including paused tasks, with its calendar after the list. Its agenda, history and in-place editor remain available.

Once a local run ends, follow-up stop signals cannot interrupt recording its exit status. The command retains its normal interrupt and grace period; protection applies only while the local wrapper publishes the completed exit record.

Folder sources are checked against the opened file and selected folder before and after reading. A changed path is skipped before its contents reach the writer.

### Owned browser filter helper lifecycle

The Tauri backend supplies only the verified bundled helper to the browsing extension runtime. It eagerly prepares a hidden normal helper and lazily opens registered private helpers, never adopting either into session tabs. Helper and document capabilities share a process-local partition identity captured from native context allocation. Retirement stops new work, removes owned effects and closes helpers before revoking their leases and disposing the private native context. Whole-browser shutdown discards helper bookkeeping before transport closure. Unknown private disposal retires the owned browser and waits for process exit; its persistent profile directory is retained. This lifecycle is connected, but the full filtering engine/effects adapter is still disabled.

### Owned document-start coordination

An internal per-tab coordinator now joins the verified helper, native frame registry and exact-document controller. A fixed-extension readiness pause permits trusted scripts and USER styles before page scripts; stylesheet completion is awaited after resume. Native-document reservations prevent replay across rebindings, while cancellation epochs and sleep barriers stop retired work. The genuine backend fixture configures a generated-list engine and verifies normal/private nested, srcdoc and sandbox timing. Normal application settings do not configure it yet; network, procedural and statistics integration still gate full filtering.

Preference notifications now reach each running browser host. A changed policy or engine snapshot invalidates existing document capabilities immediately, then settles retirement and restores eligible awake frames. Identical snapshots share the in-flight refresh; frozen frames restore at wake. Filter site allowances compare normalized hostnames rather than the host-and-port identity used for action approvals. The native component fixture now activates backend-owned construction through the private startup option with generated list transport; ordinary activation and full filtering remain unfinished.

`OwnedFilterLifecycle` now owns engine construction and due-list polling for the private browsing startup option. Settings notifications configure and publish both before and after refresh, while the host retains native document/partition authority. Closing stops new refreshes, aborts the source and drains its worker and tracked operations. Matching in-memory snapshots keep identity; a clean restart reads the matching serialized cache. Default application activation remains gated until the other filtering adapters are complete.

Private-option network interception now shares the existing approval-first dispatcher. Native root/child sessions supply frame context and keep both request/response stages after guard changes. Pending CSP policies capture engine/allowance identity; retirement cancels an unfulfilled response after confirmed stream cleanup. Uncertain cleanup retains the existing host-retirement rule. Statistics reuse the original bundled store, while page host maps remain transient and native private tabs persist totals/days only. Ordinary startup activation and authenticated UI controls remain gated.

Managed tab/context closure first stops new grants for the selected native sessions, then retires unfulfilled response streams and document effects while the targets still exist. Duplicate cleanup paths share one close/abort operation. Native destruction follows confirmed drain; ambiguous acquisition, cleanup or fulfillment retains the existing failure boundary. Generated checks establish the normal/private acquired-stream closure cases, with a separate page’s native document unchanged.

After an acknowledged response completes during managed retirement, a separate ownership check preserves the captured native owner/context, generation, driver and policy. Expected closing flags are accepted only at this post-decision point. Admission remains blocked for retiring tabs, and the completion check never authorizes another command. This lets closure wait for known completion without recycling other tabs; unconfirmed outcomes retain the existing failure boundary.

The staged browser filter responder distinguishes confirmed native document cancellation from an unknown protocol failure. Cancellation is matched to the captured frame session and network request; its acquired stream must still close successfully. No second request answer follows confirmed cancellation. Unknown stream acquisition, cleanup or fulfillment still retires the owned browser. This remains part of the private startup adapter, not ordinary activation.

The original page filter's procedural evaluator and DOM mutation/feature flow now live in one shared browser function. Electron keeps its synchronous first-script and USER-style preload ordering. The function can be serialized for an owned browser context and stopped when its host retires it; late feature replies cannot apply styles after stopping. Tauri stages and requires the shared resource, but its exact-document feature transport is not connected yet. This is a reusable component, not ordinary filtering activation.

The private owned-browser filter path now runs the shared procedural/DOM runtime in the attested helper world. Its bounded feature relay matches the native document and private context, and only the hidden helper can answer. Existing engine rules produce USER styles through the established document controller; pages receive extended rules rather than a native-command capability. Runtime retirement closes pending jobs and stops the captured document, including late startup completion. Normal/private native checks cover policy changes and held real acknowledgements. Ordinary filtering activation and authenticated controls remain gated.
