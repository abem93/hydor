# Development

Building and changing Hydor. [Back to the README](../README.md).

### Build and run

```bash
npm ci
npm run build:server && npm start   # the server, on :8790
npm run dev:web                     # the web app with hot reload on :5173, proxying /api and /ws to :8790
npm run typecheck
```

1. `npm ci` installs the packages.
2. `npm run build:server && npm start` builds and starts the server, on :8790.
3. `npm run dev:web` serves the web app with hot reload on :5173, proxying `/api` and `/ws` to :8790.
4. `npm run typecheck` checks the types.

`npm run build` builds both the server and the web app into `dist/`.

### How the code fits together

- `server/`: the HTTP and WebSocket API, the session manager (`sessions.ts`), the agent adapters
  (`agents/`), the transcript parsers (`history/`), the runner (`runner/`) and the indexer (`indexer/`).
- `web/`: the React app (Vite, Tailwind), one folder per area in `web/src/features/`.
- `shared/`: types and helpers used by both.

The app's capabilities (search, the browser, memory, the guide…) each live in `server/<name>/` and
`web/src/features/<name>/`.

```mermaid
flowchart TD
    W[web/ the React app] -->|HTTP and WebSocket| S[server/ the API and the session manager]
    T[hydor, the terminal client in server/tui] -->|the same API and event socket| S
    D[desktop/ the Electron app] -->|starts it, message channel| S
    S --> A[agents/ the agent adapters]
    A --> R[runner/ runs the agent programs]
    S --> H[history/ the transcript parsers]
    S --> I[indexer/]
    S --> C[Capabilities in server/name]
    W --> F[Features in web/src/features/name]
    SH[shared/ types and helpers] -.-> W
    SH -.-> S
```

### Tests

Each capability's tests are a script beside it (`*-test.ts`), built and run with a scratch data folder.

| Command | What it runs |
| --- | --- |
| `npm test` | Every test that needs nothing beyond a checkout, a few at a time (pull requests run it on GitHub too). |
| `npm test -- memory guide/` | The tests whose path has those words. |
| `npm test -- --all` | Those that need a display, another system or the network as well. |
| `npm run check` | The type check and just the tests that belong to what changed (below). |

- Email's `server/mail/live-test.ts` needs a throwaway test mail server, GreenMail in Docker: its first lines say how to start one.

#### `npm run check`

`npm run check` (`scripts/check.mjs`) runs the type check and just the tests that belong to what changed:

- those beside a changed file (in its folder, else the nearest folder above that has any);
- the ones named in its table of rules at the top (the guide's, the search box's, the release notes', the dictionaries').

It prints one line when all passes and otherwise only the errors and each failed test's message, with the full output in a log under the temporary folder (`hydor-check/`).

- `-- --base main` takes what changed since the branch left `main`.
- `-- --plan` says what would run and why.
- `-- pages` names tests as `npm test` does.
- `node scripts/check.mjs --selftest` (also run by `server/check-test.ts`) checks the script itself.
- It runs tsc and the tests under `systemd-run --user --scope` with a memory cap (`CHECK_MEMORY_MAX`, 6G unless set) and `nice` where it can.

One test by hand:

```bash
OUTDIR=dist/dev node scripts/build-server.mjs server/guide/guide-test.ts && DATA_DIR=/tmp/hydor-test-guide node dist/dev/guide-test.js
```

### Tools for coding agents

`scripts/agent-tools/` holds five small command-line tools for coding agents:

| Tool | What it does |
| --- | --- |
| `waitfor` | Waits for a job in one call. |
| `job` | Runs long work that the Jobs section shows, after other jobs or in a queue, or adds a SLURM job to it: `server/jobs/` is its other half. |
| `edits` | Makes several exact search-and-replace edits in one call. |
| `sym` | Shows a definition with its whole body, found by a parser. |
| `leancheck` | Says whether a Lean file's proofs hold: `lib/lean/` is also what the server's Lean tools run, `server/lean/`. |

They are built into the app: every agent session it starts (Claude Code, Codex, Custom and the other ACP agents)
finds them on its PATH and is told about them (`server/shelltools/`, `HYDOR_SHELL_TOOLS=0` turns it off).

1. At each start the server writes a launcher for each into `<data folder>/shelltools/bin` (the app's own Node.js on the tool's script in the app's own folder).
2. It tries each once with no node on the PATH.
3. It puts that folder first on the PATH of each session it starts and names the tools that worked in its instructions.

- The desktop apps ship `scripts/agent-tools/bin` and `lib` (the list in `desktop/scripts/stage.sh`; Docker and a checkout have the whole folder).
- `desktop/scripts/smoke.mjs`, which CI runs on every packed app, fails when the launchers the server wrote cannot run the tools in a shell like an agent's (Git's bash on Windows).
- `server/shelltools/shelltools-test.ts` has the launchers, the PATH each kind of agent gets and the staging list.
- The tools' own tests (`server/agent-tools-test.ts`) run with `npm test`, and with `npm run check` when something in that folder changes.
- They need nothing installed beyond Node.js; the parser and grammars `sym` uses are copied into the folder, with their licences in `NOTICE`.
- To try the tools from a shell of your own, put the folder's `bin/` on your `PATH`.

### Run a scratch copy

`scripts/verify-env` starts a scratch copy of the app from a built tree and stops it again, so an agent (the issue fixer's
reproduction step, a reviewer) and you get one the same way every time.

1. Build the tree.
2. `scripts/verify-env start` starts the copy and prints the address, the password and a session cookie.
3. Drive it: `scripts/verify/README.md` says how to build the tree, drive the main features with curl or `scripts/guide-shots/cdp.mjs`, and what spoils a check.
4. `scripts/verify-env stop` ends exactly what it started, by the PID it saved checked against the process's start time, never by name.

What `start` does:

- Makes a folder under `/tmp` with a `HOME`, `TMPDIR`, `DATA_DIR`, `CLAUDE_CONFIG_DIR` and `CODEX_HOME` of their own.
- Picks free ports for the app, its preview and its web apps.
- Runs `dist/server/index.js` with `NODE_ENV=development` (so it never installs a service), `HYDOR_EMBED=off`, `HYDOR_SUGGEST=off` and no graphics card.
- Builds its environment from a short list rather than copying yours (inside a Hydor session `HYDOR_SERVER_PORT` and `HYDOR_DATA_DIR` would aim the copy at the real app).
- Sets a password the way a first run does (`node dist/server/cli.js setup-token`, then `POST /api/auth/setup`).

`server/verify-env-test.ts` tests it against a stand-in for a built tree.

#### Keep a scratch copy apart from the app you use

A scratch copy of the app (its own `DATA_DIR` and `PORT`, to try a change in a browser) shares your computer with the
app you use.

- Give it a `HOME`, `CLAUDE_CONFIG_DIR` and `CODEX_HOME` of its own under `/tmp` too: its agents keep their sign-ins and sessions there, so they never carry on with yours, and nothing it starts shows up in the app you use.
- Pointed at your own Claude Code folder (`CLAUDE_CONFIG_DIR=~/.claude`, to use your sign-in), never give it a copy of the app's sessions (the `sessions` and `app_sessions` tables): it takes them for its own, and wakes your sessions and subagents to deliver their reports, in processes of its own beside the app at work.
- Deleting its `DATA_DIR` stops any agent it left running within a minute.
- It never sets itself up as your service (a copy with its code or its data in the temporary folder, or started by an agent, skips the first-run autostart in `server/startup.ts`): one that did, on 2026-11-17, came back at every boot and took every `hydor run` your agents made.
- The `hydor` command an agent runs acts on the server that runs the agent, which names itself in its agents' environment (`HYDOR_SERVER_PORT`, `HYDOR_DATA_DIR`), not on what `~/.config/hydor.env` names; `server/service-test.ts` checks both.

### Word suggestions

Word suggestions (`server/suggest/`, `web/src/features/suggest/`, what Hydor does in [the plan](plans/word-suggestions.md)) are the
[Grayling](https://github.com/algoprog/grayling) engine's.

- Hydor connects to it (`grayling/node`, one connection) and draws the text boxes with the package's code (`grayling/web`, `grayling/react`).
- The engine, its models and the tests of both are in that repository.
- The `grayling` package is in `package.json`, and the native program (`grayling`, Rust) comes in a package of its own for each system (`node_modules/grayling-<platform>-<arch>/bin`), which the desktop apps and the Docker image carry too.

`server/suggest/suggest-test.ts` needs no engine: it plays one with a stand-in host (`server/suggest/tests/fake-host.ts`, a socket that speaks
the engine's protocol). It checks:

- the settings and their split between Hydor's own and the engine's;
- the routes and the claims;
- what the engine asks Hydor for (the texts learning reads, on a scratch database, and their filters);
- the engine gone and back;
- bringing over what an older version kept.

With `GRAYLING_TEST_PROGRAM=/path/to/grayling` it also runs against the real program with `GRAYLING_FAKE=1` (a brain that
answers from a small list and needs no models; it skips itself without). The web side's test checks how the package is joined to the app
(`look.tsx`) and Docs' own parts; the rules of the text box are the package's, tested there. None of them downloads anything:

```bash
OUTDIR=dist/dev node scripts/build-server.mjs server/suggest/suggest-test.ts && DATA_DIR=/tmp/hydor-test-suggest node dist/dev/suggest-test.js
GRAYLING_TEST_PROGRAM=/path/to/grayling DATA_DIR=/tmp/hydor-test-suggest node dist/dev/suggest-test.js   # the real program too
```

#### The engine in a test or a scratch copy

- A test always sets `GRAYLING_HOME` to a folder in `/tmp` and finds no program to start (`HYDOR_SUGGEST=off` or `GRAYLING=off` never connects at all).
- A scratch copy of the app finds the engine the way any program does: through its `HOME` (or `GRAYLING_HOME`).
  - Give a scratch copy a `HOME` of its own, as every scratch copy needs (above), and it has an engine of its own, which it starts from `GRAYLING_BIN` and which ends ten minutes after the copy does.
  - It never reaches your engine, and has its own counts besides (its data folder is not the default, so its instance is a hash of it).
- To see it work without downloading models, run that engine with `GRAYLING_FAKE=1`.
- To use the real ones, point `GRAYLING_MODEL_DIR`, `GRAYLING_GGUF` and `GRAYLING_LLAMA_SERVER` at what you already have (the engine's own documents say what it links, [docs/host.md](https://github.com/algoprog/grayling/blob/main/docs/host.md); the older `HYDOR_SUGGEST_*` names still work, see [configuration](configuration.md)).
- Keep `CUDA_VISIBLE_DEVICES` empty, as for every test and scratch copy, and turn learning (`personalise`) off there, or at least `trainGpu`: nothing here may use a graphics card.
- Word suggestions are on by default and set themselves up the first time a message box gets the focus (the engine starts then, and downloads about 1.2 GB), so a scratch copy driven in a browser needs `HYDOR_SUGGEST=off` unless it has all of these; `scripts/guide-shots` and the desktop app's tests set it.

The code that built the small model, and its tests, are in [`training/`](https://github.com/algoprog/grayling/tree/main/training) of the Grayling repository (it was `scripts/word-suggest/` here; that folder's README says so).

### Use on your phone

Use on your phone (`server/phone/`) never runs the computer's own `tailscale` in tests: `phone-test.ts` plays it with
`server/phone/fake-tailscale.mjs`, a stand-in that answers `version`, `status --json` and `serve` from a state file
beside it (its first lines say how). To try the section in a scratch copy of the app:

1. Copy the fake into a folder of its own as `tailscale`.
2. Make it executable.
3. Start the copy with `TAILSCALE_BIN` pointing at it (`scripts/guide-shots` passes it on).

### The terminal client

The terminal client (`hydor`, `server/tui/`) is a client of the same API and event socket as the web app, started
from `server/cli.ts` (`bin/hydor.mjs` runs it).

![The hydor command: its welcome box, and the menu that opens when you type a slash](guide/images/terminal.webp)

`server/tui/tui-test.ts` checks its parts:

- arguments, widths and wrapping, Markdown, each step's line, approvals, the input line's keys;
- `hydor run` against a small fake server (streamed events, subagents, `--json`, the exit codes, a socket that drops);
- the chat itself in a pseudo-terminal (node-pty, its screen read back through a headless xterm).

```bash
OUTDIR=dist/dev node scripts/build-server.mjs server/tui/tui-test.ts && DATA_DIR=/tmp/hydor-test-tui node dist/dev/tui-test.js
```

Around it:

- **The areas.** `server/tui/areas/` has one file for each area of the app the command reaches (`sessions.ts`, `projects.ts`, `memory.ts`, `settings.ts`…).
  - Each lists its verbs, their arguments and options and what they call, with a `-test.ts` beside it that runs them against a fake connection.
  - `index.ts` lists the areas; `kit.ts` has what they share (the verb types, tables, naming a thing by id or by name, markdown).
  - `hydor help`, option parsing (`args.ts`) and Tab completion all come out of that list, so a new verb needs nothing else. See [the plan](plans/terminal-parity.md).
- **Settings.** `server/tui/settings-table.ts` says, for every option of the Settings page (`shared/find-catalog.ts`), how `hydor settings` reads and changes it; `settings-test.ts` fails when an option has no row.
  - Agents use the same table through `GET /api/settings`, `PUT /api/settings/:id` and `POST /api/settings/:id/run` (`server/guide/settings.ts`, which also says how an agent does what the table leaves to a page, in `WAYS`), and app_api asks about such a change as it would about the calls the change makes.
  - The settings each browser keeps are in `shared/device.ts`: every open page reports them over its socket (`web/src/lib/device.ts`), so agents read them (`GET /device`) as they set them.
- **Completion.** `server/tui/complete.ts` is the chat's completion menu and `completion.ts` the shell's Tab completion (scripts for bash, zsh and fish, and the lists they ask the command for), each with a test.
- **On the PATH.** The desktop apps put the command on the PATH from `desktop/cli-link.cjs`: a link on a Mac, a shim file on Linux and a `hydor.cmd` (with the user's Path in the registry) on Windows.
  - The shim names the program that opens the app (`HYDOR_APP_OPEN`, read in `server/tui/client.ts`).
  - `server/desktop-cli-link-test.ts` tries all of it on scratch folders and a fake registry, and CI runs `desktop/scripts/cli-smoke.mjs` on each packed app.

### Tiers and the team

Tiers and the team (`shared/tiers.ts`, `server/assistants/tiers.ts` and `auto.ts`, `server/children/team.ts`) have
their checks in `server/assistants/agents-test.ts` and `server/children/children-test.ts`.

Whether a led session does the work as well as one agent alone, and what each costs, is a question for real agents, not for a test:
`scripts/tier-bench` asks it on your own models (coding tasks with hidden checkers, a scratch copy of the app, a
runner and a report; its README says how, and `docs/plans/tiers-and-the-team.md` has the first numbers). It uses
your plan, so nothing runs it by itself.

### Checking the agent programs

Whether each agent program still does what Hydor's code says it does is `server/agentchecks/`, run by `npm run bench:agents` and by Settings →
Agents → Check agents. `shared/agent-checks.ts` holds that table, the eleven checks and how the two are compared.

![Settings, Check agents: what a run costs before it starts, the programs to try, the Run the checks button, and the weekly check](guide/images/agents-models-checks.webp)

A run uses a scratch Hydor of its own (its own data folder, port and token, restarted between the two phases of the checks, with its leftover runners stopped), driven over the app's own routes and judged by what happened.

- **Without a program.** `npm run bench:agents -- --demo mixed --yes` runs the whole thing against scripted stand-ins in about half a minute, with no program, account or model call (`server/agentchecks/standins/` speaks each protocol: ACP, Claude Code's stream-json, Codex's app server and an OpenAI-style model server for Custom).
- **Options.** `--only`, `--skip`, `--json` and `--keep` narrow and keep it (`--json` writes only the run, as JSON, to stdout; everything else goes to stderr).
- **Exit codes.** It exits 1 on a difference and 2 when it could not run or was stopped.
- **Its scratch.** A real run puts its scratch under a `hydor-agent-checks-XXXXXX` folder, which the main indexer skips (`shared/check-scratch.ts`).
  - The run removes it, with the transcripts its programs wrote, when it ends (after every program of the run has really ended, since a program can write once more as it goes; `scratch.ts`), unless `--keep`.
  - `sweepHistory` removes what a killed run left, at the start of the next run and a little after the app starts, for a scratch folder that is gone (one that is there may be a run under way).
- **Its inputs.** It takes Custom's Quick model and the tiers from the person's own app (read only), keeps its runs in `bench.db` beside its scratch, and bases the estimate on the last run that finished.
- **Cost.** A real run uses the plans and the models of the programs, shows its estimate first and asks before it goes on (`--yes` answers it), so nothing runs it by itself except the weekly run a person turns on.
- **Tests.** `agentchecks-test.ts` and `bench-test.ts` check it all on the stand-ins; change the table in `shared/agent-checks.ts` when a program's support really changes.

### Game projects

On the first start with the shipped game-dev plugin, Hydor enables it alongside existing plugins and records that the default has been applied. Explicit choices survive restarts. Its skills use the ordinary skill library and project switches. At agent startup, game development prompts and project markers select its server and instructions. A resumed conversation can also match its first or last request. Browser-only and confidential sessions get no game server. Enabling the plugin installs no engine and connects no external services.

The project Game tab scans on demand. The inventory uses bounded directory traversal and manifest reads in `server/games/project.ts`. The starters in `server/games/starters.ts` are standalone HTML examples of the optional preview protocol. Use the installed editor and [plugin tools](../plugins/game-dev/README.md) for native games.

An instrumented HTML game listens for messages from its parent with `type: 'hydor-game'` and an `op` of snapshot, pause, resume, step, restart, tune (key and numeric value), checkpoint, restore, capture, record, stop or replay (recording). It responds with `{type: 'hydor-game-state', state}` after commands and periodically during play. See `GameState` in `shared/games.ts`. The parent accepts messages from the active frame only. Send a small JPEG, PNG or WebP data URL in capture. Keep files, tokens and commands out of messages.

Record the initial simulation state and one input per fixed tick. Stop returns a recording with a nonempty inputs array. Replay restores the initial state and pauses at the final frame. Hydor saves the relative build name, recording, expected objects, frame number, FPS, note and optional capture in a `*.playtest.json` file. Replaying compares the final objects, including their order. The images are for visual review. A checkpoint is temporary and restores the simulation only. The starter tuning editor recognizes one numeric defaults marker and uses the source file’s modification time to check for simultaneous edits.

### Skills and plugins

- **Built-in skills** are folders in `skills/` (a SKILL.md each, with `category:` for its group on the Skills page); `server/skillpack/tests.ts` checks them.
- **Built-in plugins** are folders in `plugins/`, in the Agent Plugins 1.0 format (`plugin.json`, `skills/`, `mcp.json`) with the app's own extension, `com.naget.agent`, for what they need.
- **`server/plugins/`** reads them, sets them up in their own data folders and gives every agent their skills and tool servers (stdio servers start through `dist/server/pluginlaunch.js`, in the plugin's folder).

![Settings → Plugins: your plugins, and those that come with the app](guide/images/plugins.webp)

Its tests check every built-in plugin; with `HYDOR_TEST_REAL_SETUP=1` they install the plugins' packages for real and talk to their
servers:

```bash
OUTDIR=dist/dev node scripts/build-server.mjs server/plugins/plugins-test.ts && HYDOR_TEST_REAL_SETUP=1 DATA_DIR=/tmp/hydor-test-plugins node dist/dev/plugins-test.js
```

## The desktop apps

`desktop/` wraps the server in an Electron app (`desktop/main.cjs`) for macOS, Windows and Linux.

- It starts the server with the Node.js inside it and a message channel (`server/desktop.ts`).
- It shows it in a window and keeps it in the menu bar (the notification area, the system tray).
- It installs the updates the server downloads (`server/updates.ts`, release by release from `hydor-mac.json`, `hydor-windows.json` or `hydor-linux.json` on the newest GitHub release).

### How an update installs

How a copy was installed decides how it updates (`HYDOR_DESKTOP_FORMAT`):

| Copy | How it updates |
| --- | --- |
| Mac app (`app`) | Swaps itself for the new version and goes back to the one before when it does not start. |
| AppImage | The same: swaps itself, and goes back when the new one does not start. |
| Windows (`nsis`) | Runs the new installer without its window (`/S --updated --force-run`). |
| `.deb` | Installs with `pkexec dpkg -i`, so a version downloaded by itself waits for Restart to Update. |

![The Startup and updates group: starting with the computer and the version row, with Check now and Release notes](guide/images/app-updates.webp)

On Windows and from an AppImage the app first copies its server, Node.js and tmux to `runtime/<version>-<build>` in
its local data folder (`%LOCALAPPDATA%\Hydor`, `~/.local/share/Hydor`) and runs them from there.

- Agents outlive the app, and Windows cannot replace a file a program has open (its installer stops every program running from the app's folder).
- An AppImage's files go when it closes.
- Copies nothing runs from any more are removed a minute after the server starts.

### The message channel

The channel goes both ways.

```mermaid
sequenceDiagram
    participant S as The server
    participant A as The desktop app
    S->>A: ready, update, install
    S->>A: ask
    A->>S: reply
    A->>S: update-now, and on Windows quit
```

- **The server tells the app what to show and do:**
  - `ready` (its address);
  - `update` (a new version downloaded and waiting, for Restart to Update in the menus; with `notice`, the words of the notification the app shows a minute before it installs);
  - `install`.
- **It asks the app what only the app can find out or do** (`ask`, answered with `reply`).
- **It hears what you picked in the app's menus** (`update-now`) and, on Windows, `quit` (there is no SIGTERM a program can catch there).

The update itself goes in order:

1. The server looks for a release a minute after it starts and every 4 hours.
2. With Update automatically on, it downloads a new one at once. A try that breaks off or gets nothing for a minute is followed by a range request from its last byte; the part stays in the cache for the next download of the same build.
3. It counts down a minute in every page (`update.ready.installIn`).
4. It sends `install`. Later (`POST /api/update/later`) puts it off for 4 hours.

`server/desktop-test.ts` plays the app over the real channel, for each kind of copy; `HYDOR_UPDATE_NOTICE_MS` shortens
the minute when trying it.

### The server on Windows

`server/platform.ts` holds what differs:

- Runners listen on a named pipe with a random name and answer only a client that sends the key in their `sock` file.
- Commands run in Git for Windows' bash.
- npm's `.cmd` launchers start through Node.js and the script they name.
- Programs stop with their whole tree (`taskkill /T`).
- Terminals are shells in ConPTY that the server keeps, with what they printed, since there is no tmux.
- Links to folders are junctions.

`server/platform-test.ts` checks all of it on the system it runs on, and the desktop workflow runs it on each.

### The browser in the desktop app

The browser works through that channel too. In the desktop apps the browser agents use, and the Browser page's own (a desktop-only feature: the server answers 409 to its routes elsewhere), is the app's Electron.

![Settings → Browser: the switch for agents' browser, Chromium, the limits and the profiles](guide/images/web-agent-browser.webp)

- **The protocol.** `desktop/browser.cjs` answers the Chrome DevTools Protocol the server speaks (`server/browser/cdp.ts`, over the channel with `Cdp.over`; `server/browser/desktopEngine.ts` is the server's side), each tab a view.
- **Extensions.** `desktop/extensions.cjs` loads Chrome extensions into your own browsing's session.
- **The ad blocker.** `desktop/adblock.cjs` puts Ghostery's ad and tracker blocker on it (`@ghostery/adblocker`, from the server's packages; the server sends it the setting and the filter lists to use as `browser-prefs`). Its parts:
  - `adblock-lists.cjs` fetches and keeps the lists;
  - `adblock-build.cjs` makes the engine, in a worker thread;
  - `adblock-preload.cjs` runs scriptlets and cosmetic filters in every frame;
  - `adblock-stats.cjs` counts what it blocked.
  - `desktop/scripts/browser-ipc-check.cjs` checks them with small engines made from text, without a network.
- **Mark up** (the pen button over a page) picks parts in a page with one plain script, `MARKUP_LIB`.
  - `server/markup/lib.ts` holds it for a web app's helper and Preview's.
  - `desktop/markup-page.cjs` carries the same text between its `markup-lib:begin` and `end` marks for your own tabs (run in an isolated world, so it sees no framework's source info there).
  - `server/markup/markup-test.ts` fails when the two differ.
- **Site tweaks and clean search results** share a frame preload too:
  - `desktop/tweaks.cjs` holds the index the server sends as `browser-tweaks`, answered synchronously to each frame of your own tabs, with the counts handed back as `browser-tweak-health`;
  - `tweaks-preload.cjs` adds the sheet at document start and, on a search engine's results page, the observer that hides results;
  - `serp-core.cjs` has the lookups, which `shared/serp.ts` has a copy of that `server/browser/serp-test.ts` holds to the same answers.
  - The server side is `server/browser/serp.ts` (your two lists and the layouts in `catalog/search-layouts/`), `serp-routes.ts`, `tweaks-index.ts` (`registerTweakSource` is where whatever makes tweaks plugs in) and `tweaks-health.ts`; `desktop/scripts/tweaks-check.cjs` checks the frames in real tabs.
- **Turning it on.** Settings → Browser offers it (`DESKTOP_CHROME`, the value `desktop`) when the server was started by the app (`HYDOR_DESKTOP_BROWSER`).

#### Testing the browser

`server/browser/selftest.ts` drives a real browser through every tool (`npm test -- browser/selftest` runs it on a
Chromium installed here), and `desktop/scripts/browser-selftest.mjs` runs the same one on the desktop engine.

1. It builds the check into `dist/dev`.
2. It starts the dev app (`electron desktop`, hidden, under `xvfb-run -a` when there is no display, with `--no-sandbox` where the sandbox cannot run) on a scratch `DATA_DIR`, with `HYDOR_DESKTOP_SERVER_ENTRY` running the check instead of the server and `HYDOR_BROWSER_ENGINE=desktop`.
3. It exits with the check's code.

A second run (`desktop/scripts/browser-ipc-check.cjs`) checks what the first cannot see, the window's side: an agent's tab watched and
typed into through the messages the app's page sends, your own tab shown in the window, and what "Show in Finder / File Explorer / folder"
(`desktop/reveal.cjs`) shows and refuses.

- It needs Electron in `desktop/node_modules` (`cd desktop && npm ci`).
- `--no-ipc`, `--only-ipc`, `--only-ext`, `--only-tweaks`, `--only-grab` and `--only-pw` pick runs.
- `--only-pw` (`desktop/scripts/passwords-ipc-check.cjs`) checks saved passwords on the desktop side:
  - the preloads each session has (the password preload on your browsing profile's session only);
  - the bar's questions after a sign-in that went through and none after one that failed;
  - filling (that site's frames only, never submitted), a strong password within a field's rules;
  - the clipboard's clearing, the import file's token and trash;
  - the window's bridge refusing a page that is not this computer's own.
  - It skips what Electron cannot do, saying so.

```bash
node desktop/scripts/browser-selftest.mjs
```

Hydor as the default browser has checks of its own there too:

- `links-test.cjs` and `links-check.mjs` (links from other apps);
- `registration-check.mjs` (what each system is told; `--app <packed program>` also reads the packed app's fuse);
- `fuse-check.mjs`.

The packed app turns off one Electron fuse, `grantFileProtocolExtraPrivileges`
(`electron-builder.cjs` `electronFuses`), so an `.html` file opened from your disk cannot read your other files; the
development Electron keeps it on, and `fuse-check.mjs` (Linux) shows the difference on a copy of it.

The bookmarks, extensions, hand-offs and the stop before sending have their checks beside them in `server/browser/`
(`bookmarks-test.ts`, `extensions-test.ts`, `browsing-test.ts`, `handoff-test.ts`, `confirm-test.ts`, and `serp-test.ts` and `tweaks-test.ts` for clean search results and the tweaks' machinery, which reads each layout against a saved page in `fixtures/serp/` with a headless Chromium when one is installed): no network.

### The vault's key

The vault's key goes into the system's key store only in a packed app.

- Developing (`npm start` in `desktop/`), nothing is sealed unless `HYDOR_DESKTOP_VAULT_STORE` says how, so your own data folder is never sealed by a try.
- `real` uses this computer's store, and `fake:<backend>:<file>` a stand-in store whose secret is that file (delete it and the store refuses, as a reset keychain would).
- `server/connections/vault-key-test.ts` and `server/browser/logins-test.ts` cover the server's side.

With the real store, `desktop/scripts/vault-store-check.mjs <the packed app's program>` (which CI runs on each packed
app) lets a server without the app keep a secret and a signature's picture under `vault.key`, then starts the packed app on
that data folder twice:

- With a store (the Keychain, in a keychain of the check's own; DPAPI; a GNOME keyring) the key must be sealed, `vault.key` gone, the key replaced and what it sealed sealed again with the new one.
- On Linux without a keyring it must stay in `vault.key`.
- Either way the picture opens through its route, before and after the restart.

On Linux, `dbus-run-session -- node desktop/scripts/vault-store-check.mjs <program> --keyring` does it with a GNOME keyring of its own
(`gnome-keyring` and `libsecret-tools`), and says so when none can be started there.

### Computer use

Computer use (`server/computer/`, in the desktop apps) works through that channel too.

- `plan.ts` checks the agent's actions and turns them into one list of driver steps for every system, with each system's keys (macOS's key codes, Windows' virtual-key codes, X11's keysyms) and the screenshot's pixels mapped to the screen (points on a Mac, pixels elsewhere).
- `access.ts` keeps the setting, the per-session card, Stop and the one session at the computer.

![Settings → Computer use: the switch, the two macOS permissions and the note about stopping an agent](guide/images/web-computer.webp)

Each system has its machine (`machine.ts`):

- **macOS** (`mac.ts`) runs macOS's own programs as children of the server, so macOS checks the app's permissions:
  - `screencapture` for the main display, `sips` to scale it to 1280 pixels and make a JPEG, `open -a` for apps;
  - `osascript -l JavaScript` with one driver script (`driver.ts`) that posts CGEvents through the ObjC bridge: clicks with their click count, drags, scroll wheels, key combinations by their US-keyboard codes, and text as Unicode on key events (a pasted fallback puts the clipboard back);
  - the server asks the app for macOS's permissions (`ask` `permissions`, and `request` to show macOS's prompt and its System Settings pane).
- **Windows** (`windows.ts`) keeps one helper running (`helper.ts`: a request and an answer per line of JSON), `windows-helper.cs`:
  - SendInput for the mouse and keyboard (text as Unicode), a per-monitor DPI-aware copy of the screen scaled to a JPEG, and apps from the Start menu (`shell:AppsFolder`);
  - `desktop/scripts/stage.sh` builds it into `bin/hydor-computer.exe` with the C# compiler Windows has (.NET Framework's `csc`, so C# 5); without that, PowerShell compiles the same file as it starts.
- **Linux** (`linux.ts`) needs an X11 desktop (a Wayland one is told apart and said so):
  - `x11-helper.py`, Python's own ctypes with libX11 and libXtst, moves the pointer, clicks and types through XTest (a character the layout lacks borrows a spare key for a moment);
  - the app takes the screenshot (Electron's `desktopCapturer`), and apps open by their `.desktop` entries (`gio launch`, `gtk-launch`, or the Exec line).

#### The glow and Stop

While an agent acts, the server tells the app (`computer`, with the words of its note and whether to glow: not on a
Linux desktop without a compositor).

- The app (`desktop/glow.cjs`) lines every display's edges with a glow in see-through, click-through windows above everything, with a note at the bottom.
- It registers Esc (and ⌘⇧Esc on a Mac) meanwhile, and sends `computer-stop` when one is pressed, or Stop is chosen in its menu.
- The agent's screenshots never show the glow: its windows ask to be left out of captures (`setContentProtection`), but macOS 15.4 and later may put them in all the same, and Windows' copy of the screen did on GitHub's runners.
  - So the server asks the app to hide it (`ask` `glow`) while the screenshot is taken and tells it to come back (`glow`).
  - On Linux the app takes the screenshot itself (`ask` `screenshot`), hiding it meanwhile.
- Around the agent's own Escape the server asks the app to let go of Esc (`ask` `esc`) and gives it back (`esc`), so the agent does not stop itself.

Tests:

- `server/computer/computer-test.ts` runs everything but the systems themselves (the Mac's driver with stand-ins for the bridge).
- `x11-test.ts` drives the X11 helper against a test window on an X display, and `windows-test.ts` the Windows helper against Notepad.
- `desktop/scripts/glow-test.cjs` shows the glow and checks the agent's screenshot leaves it out.
- The desktop workflow runs them on each system.

### Releases of the desktop apps

Releases are built by `.github/workflows/desktop.yml` on GitHub's own computers when a tag `v<version>` (the version in
`package.json`) is pushed.

```mermaid
flowchart TD
    A[Push a tag v and the version] --> B[desktop.yml builds the apps]
    A --> C[docker.yml builds the image]
    B --> D[Each build is checked]
    D --> E[Published on the Releases page with the update feeds and notes]
    C --> F[Pushed to Docker Hub]
```

1. It builds the apps:
   - the Mac app for Apple silicon and Intel;
   - the Windows installer for x64;
   - the Linux AppImage and `.deb` for x64 and ARM (on Ubuntu 22.04, so they need its C library, 2.34, or newer).
2. Each build is checked before it is kept: its server starts from inside it, the app itself opens and starts its server (the AppImage from its own copy; on Windows also once installed with its installer, then uninstalled).
3. It publishes them on the Releases page with the update feeds and the version's notes from `CHANGELOG.md`, and copies under names without the version for the README's links.

Running it by hand (Actions → Desktop apps) builds without publishing.

**Signing:**

- The Mac app is signed with Hydor's own self-signed certificate (`desktop/scripts/sign.cjs`, from the secrets `MAC_SELF_SIGNED_CERTIFICATE` and `MAC_SELF_SIGNED_CERTIFICATE_PASSWORD`), the same for every version: macOS remembers the permissions people give an app by its signature's designated requirement, which is then the app's identifier and that certificate, so Accessibility and Screen Recording carry over when it updates.
- Signed ad hoc (a build without the secrets), the requirement is the build's own hash, and each version needs the permissions again.
- With the Developer ID secrets the workflow lists, it is signed with a Developer ID and notarized instead.
- The Windows installer is not signed.

#### Build one by hand

On the kind of computer the app is for (on Windows in Git's bash; on Linux with `libncurses-dev` for tmux):

```bash
npm ci && npm run build              # at the top of the repository
desktop/scripts/stage.sh             # the server with its production packages, Node.js (and tmux), in desktop/build/
cd desktop && npm ci && scripts/dist.sh   # desktop/dist/: the .dmg and .zip, the installer, or the AppImage and .deb
node scripts/smoke.mjs dist/mac-arm64/Hydor.app   # its server starts (dist/mac/, dist/win-unpacked, dist/linux-unpacked)
node scripts/launch-test.mjs dist/linux-unpacked/hydor   # it opens without its window, starts its server, and shows the app when opened again
node scripts/vault-store-check.mjs dist/linux-unpacked/hydor   # the vault's key with the system's key store, before and after a restart
npm start                            # or: the app around this repository's own build, to work on main.cjs
```

To try the updater without a release, point the server at a feed of your own with `HYDOR_UPDATE_FEED` (in
`~/.config/hydor.env`), and, in development, the app at a stand-in bundle with `HYDOR_DESKTOP_BUNDLE`.

## The Docker image

`Dockerfile` makes the image: the app as a git checkout (so it can update itself in place), with Claude Code and Codex.

- `.github/workflows/docker.yml` builds it on GitHub's runners for `linux/amd64` and `linux/arm64` (ARM under emulation) when a tag `v<version>` is pushed, beside the desktop apps' release.
- It pushes `algoprog/hydor:<version>` and `algoprog/hydor:latest` to Docker Hub, signed in with the repository secret `DOCKERHUB_TOKEN`.
- Running it by hand (Actions → Docker image) builds both without pushing.
- To build one here: `docker build -t hydor .`

## The website

[hydor.app](https://hydor.app) is the website in `website/`: plain HTML, CSS and JavaScript, dark like the app's
dark theme, with screenshots of the app and frames of its tour film.

- Its docs (`/docs`) are made when it is built from the same Markdown the app and GitHub show (the guide in `docs/guide`, the documents the README lists, and `CHANGELOG.md`), with the app's own guide parser and Help's search, so the docs are written in one place only.
- The blog uses Markdown in `website/blog/posts/` and language subfolders. Each language has an index, an Atom feed and a page for every post translated into that language.
- `node website/build.mjs --serve 4321` builds it into `dist/website` and shows it at http://localhost:4321.
- `--deploy` publishes it on Cloudflare Pages (project `hydor`) with `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` set.
- It names the latest release and shows the docs as they were when it was built, so publish it again after a release or a change to the docs.

[website/README.md](../website/README.md) has the rest.

## Keeping the docs current

What users can see and do is described in several places, which change with the feature in the same commit:

- the user guide in [docs/guide](guide/) (the app shows it under Help, the search box finds its sections, and agents read it to answer questions and to change things in the app);
- this folder's documents and the README;
- the search box's catalog (`shared/find-catalog.ts`, then `npm run find:vectors`);
- translations (`npm run i18n:extract`, then `npm run i18n:translate`, which translates what is new with the Claude Code CLI and the glossaries in `scripts/i18n-style/`);
- the release notes.

![The Help group of Settings → General: Welcome tour with Take the tour, Tips and Starter ideas](guide/images/app-help.webp)

[AGENTS.md](../AGENTS.md) says how; `server/guide/guide-test.ts` fails when the guide no longer matches the app (a link that points nowhere, a Settings section or an API route
it does not describe, a picture that is missing). The guide's pictures (`docs/guide/images`) come from a demo copy
of the app with made-up data: `scripts/guide-shots` takes them again when a page they show changes.

## Web apps and their contract

An app of any stack runs in Hydor through `hydor.json` (`shared/hydor-file.ts`, with `shared/hydor.schema.json`). Everything reads one shape
(`server/webapps/shape.ts`), read from that file.

### The checker and the proofs

- **The checker** (`server/webapps/contract-check.ts`) is also one script a builder runs with nothing beyond Node, committed in `skills/web-app-builder/references/hydor-check.mjs`. Run `npm run webapps:checker` after changing the checker, the reader or `server/webapps/run-app.ts` (`contract-check-test.ts` fails while it is stale).
- **`contract-test.ts`** proves the contract through a scratch Hydor, then with two of the real apps kept in `server/webapps/fixtures/apps/` (crews, whose build takes packages from npm, only with `HYDOR_PROOF_NETWORK=1`; ports 4780 to 4799).
- **The page checks** are `server/webapps/pagechecks/` (run on the copy the checker starts, `page-run.ts`).
- **Launching to a server** is the engine in `server/webapps/remote/` (its README, and `REAL.md` for what was never tried on a real server), called by `server-launch.ts`.
- **Two proofs need Docker** and are off by default: `HYDOR_LAUNCH_PROOF=1` for the engine alone, `HYDOR_SERVER_PROOF=1` for `server-proof-test.ts`, through Hydor's own routes.
- **What a build costs** and whether the app is right is `scripts/webapp-bench/` (its README).

### The simple pages

With **Technical details** off (the default), the pages of web apps are `web/src/features/webapps/simple/`: views that
draw what they are given, and the words and screens worked out in `plain.ts` and `onlinePath.ts`.

- The one list of what a simple page never says is `shared/plain-words.ts`, shared with what agents are told.
- `web/src/features/webapps/plain-words-test.ts` draws every simple page and card with realistic data and fails on any of it (draw a new one in `simple/screens.test.ts`).
- `server/webapps/walk-test.ts` walks the whole way as a person who does not code, with a stand-in agent, counting each screen's words and decisions (`HYDOR_WALK_SERVER=1` goes on to a stand-in server with Docker; ports 4760 to 4772; `WALK_WORDS=1` prints each screen's words).

## Wiki memory module

The native Wiki memory capability and its integration boundaries are described in [Wiki memory development](wiki-memory-development.md).
