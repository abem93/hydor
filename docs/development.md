# Development

Nested Linux browser-child fixtures use fresh private directories directly under `/tmp`, keeping Chromium's singleton socket below its native path-length limit. Each child still has separate home, data, agent profiles and temporary files; no sandbox option or assertion is relaxed.

### Stylesheet registration before document resume

The owned browser now confirms a unique marker from each actual USER stylesheet in its captured isolated document before resuming page scripts. This uses a read-only computed-style query with a bounded deadline; the asynchronous insertion acknowledgement is still drained after resume. A pending or failed confirmation cannot resume the page, and retired-document reads do not confirm effects. Protocol-control checks and genuine normal/private nested-frame checks are separate. The original Linux early-inline style failure remains the before-state evidence; exact-source Linux and packaged acceptance remain required. No navigation-retirement error is relaxed by this change.

### Retired page-runtime refusal retries

A retired-runtime stop checks its captured nonce before any effect. If native injection returns a different document and that guard explicitly confirms no effect, cleanup may retry the same original document request twice within its existing five-second deadline. Refusal never acknowledges cleanup; success still requires the original document's positive result or its exact native absence. Installation, unknown replies, malformed refusals and exhausted retries retain their failure behavior. The native removed-frame error must name the recorded frame exactly. A not-ready frame is not classified as absent. Unit protocol fixtures check the refusal contract separately from actual normal/private frame navigation and the packaged browser workflow.

### Isolated browser stop diagnostics

An isolated browser records its first stop reason and call stack in `browser-stop-diagnostic.json` under its private temporary data directory. The file is created once with mode `0600`; existing files and symlinks are not overwritten. Recording requires `HYDOR_ISOLATED=1`, a canonical `/tmp` data directory owned by the current user and no group/other directory access. It is disabled outside that fixture scope. Unconfirmed runtime acknowledgements include bounded result-shape metadata in this isolated record. The isolated helper captures bounded native error names/messages before by-value serialization loses non-enumerable Error properties, records the attempt number and reports guard/nonce matches as booleans. URLs are removed; nonce values and page values are not recorded. Production helper replies gain no diagnostic field. Isolated stylesheet failures also record the insert/remove operation and a bounded native error with URLs removed; stylesheet and page values are not recorded. A native helper exception also records its first message line; injected cleanup code receives only internal runtime identifiers, never page content or credential values. This is diagnostic evidence, not a replacement for the original failing assertion; timeouts, native replies, permissions and approval decisions are unchanged.

### Owned-browser shutdown persistence correction

The corrected shield now passes actual native normal/private blocking, allowance/reenabling, statistics reset and WebKit reload. Its remaining post-quit disk assertion exposed a separate backend lifecycle bug: the browser capability stopped watches but never closed its browser registry, and the final process-exit guard killed Chromium without running its synchronous cleanup. The generated latest tab snapshot was also absent.

Normal capability stop now closes owned browsers so their existing profile/state writers finish; the final exit guard runs synchronous cleanup and statistics flush before retaining forced process termination. The global shutdown time bound, permissions, request guards and credential storage are unchanged. Genuine IPC/Chromium regressions verify both paths before fixture cleanup, with a generated persistent cookie retained across graceful browser-process restart. Exact-package post-quit counters and normal-tab persistence still require a rebuilt candidate and complete acceptance. No real data, connections, Keychain, installed app or reviews were changed. See [shutdown evidence](audits/owned-browser-shutdown.json).


### Development-preview blocker allowance correction

The actual native-window filtering case confirmed normal/private blocking, then exposed a shared shield defect: the UI saved a preview host with its port, while both the retained Electron blocker and owned backend accept hostname allowances. The shield now uses a dedicated hostname helper for its allowance value and lookup; address display, credential origins, task guards and blocker rules keep their existing helpers. Generated URL cases verify preview ports, subdomain/private-tenant preservation, www/trailing-dot/IDN normalization and the actual retained desktop acceptance contract.

The failed `352542f59` native case and generated saved preference are retained as before-state evidence. This source correction needs a fresh package and complete native acceptance; the last accepted nine-case package remains `c751c6f40`. Real data, Keychain, reviews and the installed app remain untouched. See [preview allowance evidence](audits/adblock-preview-allowance.json).


### Ordinary owned-browser filtering startup connected

Opening the owned Tauri personal browser now starts its existing filtering lifecycle with the saved preferences and private backend cache. The scope remains the owned personal host: headless/shared/Electron/task contexts gain no new startup permission, and no HTTP route or native capability is added. A genuine private-IPC regression now uses ordinary `ensureBrowser` startup, with no private filter-start call; fixed-catalog synthetic responses verify actual normal/private request blocking, private counters, durable reset and idle updates. The previously missing startup fails before the change and passes afterward. A further regression confirms that opening normal/private tabs during an idle list update previously left their frame network hooks unattached. Those hooks and counters are now installed before waiting; both already-open tab sets filter their later requests once the update completes.

A new native fixture is prepared to verify actual shield allowance/reenabling, statistics reset and reload against generated local pages and a fresh synthetic catalog cache. Source-matched package acceptance for this startup change is pending; the last accepted nine-case package remains `c751c6f40`. Remaining performance/Linux/physical/provider and human recovery/backup/fresh-idle handoff gates stay open. Real data, Keychain, reviews and the installed app are untouched. See [source evidence](audits/owned-filter-default-startup.json).


### Internal browser-page loss verified

Generated actual Chromium checks now close the exact normal and private filtering helper roots while an original feature reply is held. Each destructive case has a separate genuine backend IPC child and fresh profile. Both verify owned-process exit, stale document-capability refusal, no later filter refresh and retention of the generated persistent profile. The existing ownership guard and product code are unchanged. The first profile-reuse refusal and later assertion-wording mismatch remain recorded. This strengthens failure-path evidence for the unchanged runtime of package `c751c6f40`; it does not activate ordinary filtering or clear physical/provider/live-data handoff gates. See [root-loss evidence](audits/owned-filter-root-loss.json).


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

To verify external web assets, use `scripts/verify-env start --env HYDOR_WEB_DIST=/absolute/path/to/dist/web`. Use a build matching the backend release; this option does not redirect an already-running stock backend.

For an entirely isolated verification host, `HYDOR_ISOLATED=1` makes agent and terminal environments come from its supplied environment instead of reading the person’s login shell. Supply separate HOME, DATA_DIR, CLAUDE_CONFIG_DIR and CODEX_HOME and an allowlisted environment.

On macOS, every scratch Chrome launch must use `--use-mock-keychain` and `--password-store=basic`, including direct fixture launches. A scratch HOME has no login Keychain; tests must not prompt to reset the user’s Keychain. Never use a real browser profile for these tests.

### Tauri managed startup and rollback ownership

Normal Tauri startup reads a private `managed-backend.json` in its own application configuration directory. No marker means the local setup window; the candidate does not attach to Electron. A marker must match the source release, have `handoffComplete: true`, and be a regular private file. Do not create it before the backed-up, reviews-idle handoff is verified. The initial managed target is the logged-in user's existing `~/.hydor`, port 8790, with the bundled server and Node runtime. No user database or profile is copied into tests.

Before starting Node, the native host verifies its own Keychain seal and that it contains every key listed in the original seal. A missing key, stale import, unavailable native Keychain entry, occupied port, or competing host lock refuses startup. Refusal must leave the other backend's terminal server and lock alone. Electron's seal and login item remain separate rollback resources. A recovery file containing only the current key is insufficient when older sealed values still require other keys; that case needs a verified migration before release.

The managed-startup source is implemented but has not taken ownership of this Mac's live data. Native parity, full checks, current connections, idle handoff, and release packaging remain gates. The upstream Electron updater is disabled in the fork until a verified fork update mechanism exists.

### File inputs in streamed browser tabs

The shared file-picker overlay uses HTML file selection on the viewing device, not a generic native filesystem bridge. Opaque requests bind the exact CDP input, session, frame and document; the transfer lease also captures the browser identity, driver and takeover generation. Raw chunks accept no host paths. The human API is refused both by tool policy and by the server for in-process calls; regular authenticated web/Tauri clients use the same routes. Private copies are capped by count, byte reservations, disk space and chunk size, with exact offsets and file identity checks.

Pending selection validity differs from attached-file lifetime. Revocation aborts pending work; handing control back after attachment does not delete files Chromium may still read. An uncertain attachment acknowledgement conservatively retains its copies until the document dies. Expired copies from dead processes are pruned only inside the private staging root after checking a private ownership receipt. Cancellation changes no previous file input value, and the app adds no form-submit action.

The storage, cleanup, CDP request and HTTP ownership scripts beside the implementation use generated temporary files. Native acceptance must exercise the actual shared picker with generated selections and real Chromium file-input bytes, including iframe routing and stale-page refusal. Automated selection is not evidence of a physical system picker. Preserve the separate signed Electron rollback and never copy existing user data or profiles into these tests.

### Scoped native file controls in the Tauri fork

The macOS shell reuses the shared frontend's `hydorDesktop.chooseFolder`, `reveal` and `signIn` interface. App-command permissions are generated explicitly; only a runtime capability for the owned loopback origin and known frontend pages grants them. Setup pages, forwarded machines, shared links, raw file/API responses and other origins have no grant. The injected script refuses child frames and rechecks the current path for every call, while Rust validates the app window and URL again. It never grants generic filesystem, shell or window-management permissions. Sign-in confirms a private native cookie installation with a boolean; it returns no credential. A stopped backend disables the bridge until the owned private channel reports ready again.

`tauri-client/tests/desktop-bridge.mjs` checks script scope, frozen methods and SPA navigation refusals. The native workspace harness also exercises the real IPC path with folder/reveal fixtures inside its generated scratch home and denies direct IPC from forwarded/shared/raw paths and an ungranted core command. Fixtures never open a picker or Finder. Validate the real OS dialogs only at an idle handoff, keeping live review processes untouched.

### Tauri lifetime ownership and crash recovery

The native parent holds a private kernel file lock at the canonical data directory's sibling `<data-directory>.tauri-lease`. It retains that inode after release; existence alone is never evidence of a running app. The descriptor remains held through orderly supervisor shutdown and is released by the OS if the native process crashes. Duplicate app launches cannot acquire it, including through a path alias. The Node supervisor verifies that a native lifetime lease is held before opening data. The macOS test launcher uses the system's `lockf` to provide the same ownership boundary; the application itself uses Rust's file descriptor and adds no persistent helper process.

The compatibility record inside the data directory still prevents older unleased launchers from competing. Under the lifetime lease, the supervisor can recover a dead legacy owner or a versioned record whose PID now belongs to a different process start time. Live owners, unknown fields, malformed records, symlinks, hard links, special files and unverified identities are refused. All reads are bounded and nonblocking, and cleanup checks the original inode/device identity. A previously owned backend may take up to five seconds to release its port; recovery waits without opening the database or changing ownership until it is available. Unrelated busy services are refused.

`tests/lock-recovery.mjs` checks the refusal/recovery boundaries, including different ports and data aliases. `tests/supervisor-loss.mjs` kills only its newly spawned fixture supervisor, verifies that the owned backend exits, then reopens the same data and reattaches its terminal. Rust tests also kill a disposable lease-holder process and prove that a retained lock file cannot block reacquisition. No user sessions or connections are copied into these checks.

### Independent native-vault backend fixtures

Protected headless operation uses a native supervisor which owns the data lease and forks the matching bundled Node server. Ownership and port checks run before native vault preflight; a private acknowledgment starts Node only after that preflight succeeds. Vault requests stay on private IPC; a generic production helper must never expose seal/unseal operations. `server/native-channel-test.ts` checks that this internal channel carries only vault requests/readiness, not desktop identity or OS-control privileges. `server/native-host-test.ts` checks occupied ports and refusal of unmanaged protected starts. Run the prescribed affected checker.

The `vault-fixture` Cargo feature removes the production Keychain namespace and normal app/control modules. Only this separate fixture build may be used for generated-key integration. Its scratch helpers require separate temporary data and cannot select the production service. The macOS packager rejects fixture-only binaries. Normal production CLI vault helpers are disabled. Agent tools must never invoke a real production vault provider or read/export recovery keys.

The initial generic-helper prototype passed generated-key HTTP restart/crash fixtures but was retired because ordinary commands could invoke its unseal entry point. Its proofs are historical audit evidence, not release acceptance for the replacement. `tauri-client/tests/native-headless.mjs` with `HYDOR_VAULT_FIXTURE_EXE` pointing to the separately compiled fixture-only binary passed normal web authentication, masked accounts, actual account decryption, paused tasks, Node restart, immediate native crash/reopen, ownership and busy-port refusal, unchanged native seals and removal of generated test Keychain entries. Complete original-key transfer and live handoff remain gates. No existing installation may be copied into a fixture or used to bypass those checks.


The Tauri candidate’s native recovery import preserves every original vault key. Human-saved recovery files now include retained older keys after the current key; older single-key files are refused when incomplete. Generated-key tests passed complete import, original-seal preservation, readback and refusal to replace an existing native seal. Real recovery files remain human-only; no live key transfer or handoff has occurred.


Computer-input ownership is tracked across completed tool calls. Stop revokes approvals synchronously, queues release under the existing exclusive driver chain and acknowledges only after cleanup succeeds. Turn end, session removal and disabling computer use also queue cleanup. Failed release retains ownership and blocks transfer until retry succeeds; old lease tokens cannot release a new owner. Native inactive events are deferred until held input is released, preserving stop shortcuts after cleanup failure. `tauri-client/tests/native-computer.mjs` tests this through real private native IPC with synthetic shortcut registration and a fake input lease; it never sends OS input.


The candidate’s private native permission bridge inspects macOS Accessibility and Screen Recording access without prompting. Only the existing typed permission requests can open those system prompts/settings. Requests are bounded, expire, and belong to the current backend generation; no new frontend native command is exposed. Headless hosts cannot request permissions. Newer per-application Accessibility APIs are checked for all-application trust when available, with runtime symbol lookup for older macOS compatibility. Screen preflight failure reports unknown. Isolated native tests simulate permission inspection and requests; physical OS permission/overlay/control acceptance remains required before enabling computer control.


The pending native-notification adapter in `tauri-client/native/notices.cjs` reuses the existing `desktop/notices.cjs` policy without Electron. `npm run check -- server/tauri-notices-test.ts server/desktop-notices-test.ts` checks it with generated frames and fake timers: replacement/removal ordering, history/clicks, fifty-session retention, fallback, authorization refusal, silence/deadline refusal, generation changes and bounded valid-Unicode IPC. It does not load a macOS framework, request notification permission or deliver a real notification. This adapter is not wired to the candidate yet; native provider, owned-root bridge and authenticated runtime resource staging remain required before notification parity can be claimed.


Native notifications are now wired through `notifications/` and the private supervisor. The policy and adapter are staged as `server/desktop/notices.cjs` and `server/desktop/tauri-notices.cjs` and covered by required runtime checksums. `tauri-client/tests/native-notifications.mjs` exercises the actual Tauri/UI/private IPC path with generated data and a simulated center, including authorization denial/acceptance, test delivery/status, fallback, history click and replacement removal. All scratch paths skip real notification authorization, delivery, settings links and Dock mutation. `native/owned-pages.json` is the shared trusted-app route scope; each command group retains separate explicit permissions. The Objective-C delegate is namespaced and retained for app lifetime because the framework holds it weakly. Native callbacks keep retained objects local and copy Rust data across threads. Expired/stale delivery callbacks remove only their own native identifier.

Native license supplements omitted by crate publishers live in `tauri-client/licenses/upstream/`. Packaging verifies their exact published VCS commit, repository, confined path and SHA-256 offline. Test those checks with `node tauri-client/tests/license-supplements.mjs`. The generated native notice index continues to report unresolved texts; supplements do not waive release review.

Tauri app-UI downloads use `downloads.rs` and the root WebKit download handler; no frontend filesystem capability is added. `tauri-client/tests/native-downloads.mjs` verifies real authenticated and blob bytes, separate destinations for concurrent same-URL downloads, shared-route refusal and scratch-only writes. macOS download completion omits the saved path, so the handler does not guess a path from URL ordering. Session browser downloads remain in the existing CDP pipeline. Scratch handlers never open a native Save dialog or write the real Downloads directory.

Native local Git acceptance uses `HYDOR_ENGINEERING_ONLY=1 HYDOR_TEST_NO_KEYCHAIN=1` with `tauri-client/tests/native-workspace.mjs`: generated commits/branches/worktrees, rendered diff/history graph, selected-file commit, stash/restore and the session menu terminal’s real cwd. `HYDOR_ENGINEERING_WIDTH=390` requests a narrow native WebKit viewport. Proof dimensions are accepted only with scratch mode plus a temporary proof script; normal startup ignores them. This does not establish physical iPad, remote Git, PR-provider or real-agent acceptance.

Legacy Electron packaging is retained for upstream compatibility. Its reviewed overrides use @electron/asar4.3.4, @electron/universal3.0.6, minimatch11.0.13 for affected modern ranges and glob14.0.9 for affected promise-API ranges. Build with Node22.12 or newer. Older callback glob/minimatch consumers in the Windows installer's temp/rimraf chain retain their compatible APIs. Never apply a blanket modern glob override or npm audit --force downgrade.

After `npm --prefix desktop ci --ignore-scripts`, run `node desktop/scripts/packaging-deps-test.mjs`: it checks actual builder/Windows dependency imports, inclusion/exclusion, ASAR and unpacked-file round trips, legacy async/sync cleanup and callback glob, and on macOS compiles generated arm64/x86_64 stubs and verifies a universal merge. No fixture executable or Electron app is launched. The root check's wrapper explicitly skips when desktop build dependencies are absent; a skip is not release packaging acceptance. Source changes to these overrides require the direct test. The remaining legacy glob advisory stays recorded in the audit ledger; compatibility checks do not prove absence of all vulnerabilities.


The Tauri computer provider now requires a private generation/deadline/operation-bound readiness acknowledgment before every driver call, including keyboard-only actions. Public AppKit click-through panels provide display edges, status text and pointer marks without a WebView or new frontend capability. Capture concealment is acknowledged only after the main-thread visibility recheck. Stop keys remain governed by the existing held-input cleanup. A running action also keeps its active session ownership past the idle interval; ordinary completed actions still expire. `server/computer/readiness-test.ts` uses only a generated backend, fake driver and private IPC replies. Native scratch mode skips all AppKit panels, global key registration, permission prompts and real pointer reads. Physical acceptance is still required; readiness tests do not establish rendering, animation or OS input parity.


Tauri Quick ask has two explicit commands: owned root pages may query/set/open its shortcut; only the exact hydor-quick view at /quick may access its clipboard snapshot, selected files, picker, bounded size, drag/hide/reopen or confined session destination. A fresh controller shares the owned cookie store, with no general desktop/core/shortcut capability. Safe quick.json persistence restores the native choice into a new WebKit profile without overwriting a newer user change. Picker waits allow human response time and reject overlapping/stale dialogs. Finder selection uses a fixed read-only JXA script, bounded JSON URLs and a five-second timeout; it never interpolates script input or splits paths on newlines. The native fixture skips real global keys, clipboard, Finder, dialogs, pointer placement and screenshots. Generated helper/session POST responses test the UI flow, not real-agent acceptance. Failure notifications and physical screenshot acceptance remain open.


Quick ask screen/window capture is now an in-process public Objective-C provider, statically compiled into the native host. ScreenCaptureKit is weak-linked and used on macOS 14+; older systems use their public CoreGraphics capture functions through guarded dynamic lookup. This keeps permission ownership in the app and avoids a second capture process or new third-party dependency. Only the visible, owned Quick view can ask; opaque choices expire after sixty seconds and bind display identity or window owner/title. Quick hides, waits for the visibility commit and rechecks context before capture. Closing it cancels queued/results and prevents restoration. Native callback and image-size bounds, PNG header checks, one Quick operation and two underlying OS slots bound late callbacks. Automated providers generate a CPU bitmap and never invoke permission, display enumeration or capture APIs. Scratch startup also sets a one-way native prohibition on OS capture, and acceptance checks its native query counter stays zero even when an OS request is attempted. Real permission prompts, pixel accuracy, cancellation during OS prompts, older systems, Retina and multiple displays remain physical gates. Screenshot UI errors now use the existing messages. Apple API reference: [single-frame capture](https://developer.apple.com/documentation/screencapturekit/scscreenshotmanager/captureimage(contentfilter:configuration:completionhandler:)).

Quick ask renews expired sign-in through its existing exact-window/exact-route command and the private owned-backend renewal channel. It receives only a boolean; the shared HttpOnly cookie stays native. `native-quick.mjs` revokes the generated session while the main window is on a route without desktop sign-in, reloads Quick ask, and requires both its rendered page and authenticated API access. This uses scratch data and no Keychain access.

Quick ask failure notices use a fixed private supervisor operation with a bounded body, fixed title and local root destination. The existing native notice queue handles replacement, delivery refusal and in-app fallback. This operation does not request notification authorization and preserves the upstream failure notice even while the root page is foreground. The Quick window still has no general notification capability. Native fixtures can seed simulated authorization; normal startup ignores that fixture configuration.

The native backend owner explicitly unlocks its lifetime lease before its descriptor closes. A concurrent fork may briefly retain the same lock reference until exec; that reference must not delay an intentional owner release. A deterministic duplicate-descriptor test verifies immediate replacement acquisition and that closing the old descriptor cannot release the replacement lock. Crash recovery still relies on kernel descriptor cleanup and retains the stable lease inode.

Startup Quick ask shortcut warnings use a fixed private notice operation and the native private preferences file. The saved conflict fingerprint is written only after the notice is queued and only while the current shortcut still matches; changing the shortcut in Settings updates this state. Scratch-only fixtures simulate a taken shortcut without registering real keys. `native-quick-startup.mjs` checks three launches: initial warning, persisted suppression/Settings repair, then a changed conflict. No authorization request or real system delivery is used in this proof.

Native app notices use the system-notice flag so in-app fallback shows a neutral bell instead of attributing a startup or failure message to an agent. Existing session notices retain their agent icons.

Memory tool expiry dates are formatted with local calendar fields, matching the local end-of-day parser. The generated lean-memory regression checks UTC, America/Chicago and Asia/Tokyo and restores the test timezone afterward. The fake keys and transcript-search fixtures explicitly enable semantic search in their scratch databases; it does not enable the real embedder. Browser highlight tests wait for their own Chrome process to exit before retrying scratch-profile cleanup.

Bash completion constructs its argument array before switching IFS to newline: macOS Bash 3.2 otherwise merges the quoted array slice. The real-shell regression checks subcommands, multiple options and empty current words. Welcome-box layout measures ASCII before truncation and keeps folder length out of its width calculation, reserving space for the branch. The status line reserves its branch/model/mode suffix before shortening the folder.

The retrieval speed benchmark awaits the actual RAM reading before its promise-only timing loop. On macOS, starting that loop first can keep the asynchronous vm_stat callback pending and benchmark streaming scans instead of the warmed cache. This does not force a cache budget, change the 1.5× threshold or alter production memory-pressure behavior.

The Tauri GUI waits for its owned backend child after a shutdown deadline forces termination, before scratch cleanup and ownership release. Native process tests cover both a graceful exit and a forced exit, checking that the child is reaped before shutdown returns.

The full macOS Tauri app retains Hydor’s development-preview and web-app servers (ports 8791 and 8792 by default). Only isolated scratch verification disables these additional listeners. The managed backend environment does not inherit arbitrary caller overrides or secrets.

Portable fixtures use generated files outside the permitted session folder rather than assuming Linux system files exist. Sandbox mount assertions compare canonical system paths, and form date-time conversion checks UTC, Chicago and Tokyo explicitly. macOS verification needs short private temporary paths for Unix sockets and the bundled tmux on PATH.

The Tauri media request handler never returns an automatic grant. Missing policy, scratch mode, unavailable/foreign app contexts and non-capture permissions are denied; authorized root/Quick capture requests return WebKit's default prompt. Wry exposes the webview and permission kind, not the requesting frame origin; this is a window/route policy for new requests, not a claim of per-frame discrimination or control over WebKit's saved permission choices. Existing HTTP Permissions-Policy and opaque-origin user-content frames remain in force, including the current camera restriction. Automated checks call the scratch adapter directly and never getUserMedia or an OS capture API. The review build explicitly signs with hardened-runtime options and only audio-input/camera entitlements, then inspects the final bundle's purposes, runtime flag and exact entitlements. Real recording, denial/revocation and OS prompts remain physical acceptance gates.

The shared React Scheduled tasks shortcuts use the same route in web and native clients; Tauri no longer injects an anchor or observes the DOM to add one. `tauri-client/tests/web-navigation.mjs` uses the existing headless screenshot driver with a generated paused task and private browser contexts to check desktop Enter-key and phone Space-key navigation without a document reload. The Tauri user-agent presentation hint selects a per-tile static marker; it grants no native capability. Packaged WebKit workspace acceptance checks one selected rail item, direct marker geometry, and same-document task navigation.

Scratch agent-check cleanup now discovers processes from their actual working directory or descendants of that tree, never because a command line mentions a scratch file. It requires a nonempty birth identity and rechecks it before signalling. Linux uses `/proc`; macOS reads working directories with NUL-delimited lsof fields and uses ps birth stamps (second precision). An unavailable directory or identity does not authorize termination. The generated-child regression exercises discovery without sending signals to discovered candidates; its teardown uses only the child handles it created.

Web-app orphan cleanup on macOS now requires the app marker in the environment ps appends after the separately read command; an argument containing a marker, mismatched command snapshots, unreadable process data or an unsupported platform cannot authorize cleanup. Generated process tests verify that real orphan app groups stop and a named bystander stays alive. PID files record the canonical app directory. ps output is inspected privately and is never logged. Linux retains its procfs environment check.

Timeline completion is retained until a late Claude transcript catches up, then cleared by new activity. Generated-file regressions cover relocated late transcripts, repeated reads, reopening and closed sessions. Four further portable fixtures now compare actual canonical export/scratch paths and construct a local day for local-date display; no CLI export, environment isolation or stored date behavior changes.

An isolated HOME also owns program discovery: agent PATH additions use that selected home, never the login home’s `.local/bin` or `.grok/bin`. Scratch Tauri supervisors explicitly select only `<scratch-home>/.local/bin/claude` and `codex`; absent generated launchers stay unavailable instead of probing a real installed or bundled provider. Managed startup keeps the normal provider configuration. The native-agent fixture uses those generated launchers and a restricted PATH. An earlier stricter-PATH attempt exposed this leak and was refused at the sign-in guard before a session was created; those failed proofs are not acceptance and do not establish absence of third-party credential lookup.

Native macOS tray actions reuse the owned origin, Quick ask and generation-checked Computer Stop services. No frontend tray IPC is exposed. The tray embeds the upstream PNG through Tauri’s existing compile-time decoder, so it adds no image codec packages or lockfile changes. Scratch mode creates no OS tray icon: its private proof dispatches all seven fixed actions through the side-effect-free fixture branch. The real menu/icon and quit interaction still require normal-installation acceptance; fixture dispatch does not prove OS menu behavior.

Login autostart reuses the existing startup API and `desktopStartupIdentity('tauri')`. The actual native-reopen fixture enables the fork’s plist inside its private HOME, verifies its bundle/hidden arguments, retains it across SIGKILL/reopen, then disables it while a generated Electron rollback plist stays byte-identical. It does not load a real LaunchAgent or simulate an actual login. Preview builds do not automatically enable startup. At the final idle handoff, inventory and back up actual login items before deciding which host should start; never leave two competing port8790hosts enabled by accident.

Partial generated-agent fixture sets explicitly mark unconfigured Claude/Codex commands unavailable; they must not let account probes fall through to an installed provider. This changes stand-in/demo fixtures only, preserving real Check your agents behavior. Verification wrappers also disable default providers; a test must explicitly supply its own generated launcher to run one.

Managed Tauri configuration is exercised by `server/tauri-environment-test.ts` using synthetic login-shell output and generated environment files, without executing a shell. It checks file precedence, custom providers/profiles/proxies, fixed runtime/origin/data ownership, conflicting data refusal and scratch isolation. Native launcher tests inspect `Command` environment removals without executing loader hooks.

Fork updates use a pinned upstream source baseline, per-change applicability review and separate Tauri review artifacts. Stock Electron publishing is disabled in the fork; automatic Tauri updates remain unimplemented. See [the fork update process](fork-updates.md).

The Tauri GUI and headless backend now report `channel: fork-review`, skip stock feed checks and timers, refuse update/install/later through the stock routes, and keep automatic updates off without rewriting the saved Electron rollback preference. General displays fork build review status rather than a stock update offer. The guide's update image uses generated local metadata; native-workspace verifies the actual packaged backend/UI separately.

The shared Codex adapter ignores stale idle/completion events during an active turn and does not reopen a turn after a delayed start response. Generated-event before/after tests verify all three races without an agent executable or account. This is a scoped backport from upstream commit 3f0a9b0e6; the rest of that session-lifecycle change remains under review.

Per-session QA panes have independent remembered width and compact-window height controls. Narrow layouts reserve conversation space and reconnect the same worktree terminal after reload. `HYDOR_RESPONSIVE_ONLY=1` with Keychain excluded exercises compact native WebKit resize, terminal input/reconnect and browser layout on generated local pages; this does not replace physical iPad/Stage Manager acceptance.

Cloud provider fixtures run generated box commands locally in a private home. Bundle encoding reads standard input, supported by both macOS and Linux base64; do not replace it with a positional file argument that macOS rejects. The fixture checks actual commits and uncommitted work returning on a separate branch, without changing the original checkout. Generated Git/plugin fixture roots use canonical paths so macOS temporary-directory aliases agree with Git and process.cwd(). No behavior change for normal Linux cloud targets.

Adopted Claude task output is discovered from the selected process’s stdout only: /proc on Linux and bounded NUL-delimited lsof output for file descriptor 1 on macOS. Only one regular task-output file is accepted; existing log checks and process ownership rules still apply. The Jobs fixture exercises real adoption, duplicate suppression, progress, completion and log restrictions with private processes.

Web-app source archives use NUL-delimited file lists with ./ prefixes. macOS tar omits the unsupported GNU-only --verbatim-files-from flag; other hosts retain it. The source archive regression round-trips literal option-like, spaced and newline-containing filenames with the system tar. Flows compare physical folder locations before any move; generated private ancestor-refusal cases retain their409assertions. Host environment fixtures allow only the two exact macOS-added metadata names in addition to declared variables; all other unknown names and canary credentials remain rejected.


macOS key-leak tests inspect only the fixture app’s process tree, listing other processes by PID/parent IDs without reading their command lines. Linux retains its /proc check. The contract checker’s alternate-address/socket-inspection portability remains unverified; no IPv6 fallback change was accepted.

The video planner normalizes both xfade inputs to the export frame rate. FFmpeg7.1can otherwise reject variable-rate metadata after earlier joins. CPU-generated media tests cover repeated transitions, timings, frame colours, audio and PNG exports. Use real ffmpeg and ffprobe prerequisites; never replace output probes with synthetic metadata or enable a real GPU for these checks.

The workstation personal-browser launch primitive owns a separate native-profiles directory below the backend data folder. It rejects path aliases, existing Chromium singleton locks and concurrent profile launches. Personal mode preserves system credential storage, requires Chromium sandboxing and gives the child an explicit OS environment rather than backend credentials. Generated executable fixtures check launch flags, environment refusal, profile confinement, ownership and loopback-only CDP without starting Chromium or touching Keychain. The personal Browser page remains gated: this primitive does not yet implement its frontend controls, extensions, passwords, passkeys or crash recovery. Automation browser defaults are unchanged.

`tauri-client/scripts/build-macos.mjs` rebuilds the shared server and web app before staging resources. Do not bypass it by invoking only the Tauri CLI after source edits. `server/tauri-build-test.ts` checks stale-output reproduction, production compilation even when the caller uses development mode, retained isolation, and that failed compilation cannot replace the previous staged runtime or notices. The candidate workflow also runs `node tauri-client/tests/markup-effect-replay.mjs --chrome <headless-Chromium-executable>` against the real React development runtime and generated HTTP replies: effect replay shares one pending capture, remounting creates a new one, and only the live effect handles a refusal. Native UI acceptance remains separate.

The Tauri personal browsing profile now uses the owned launcher inside the existing Chromium/CDP session engine, preserving the guard proxy and extension paths. Startup timeout, failed CDP connection/initialization, normal close and disconnect cleanup wait for owned process exit. `server/browser/owned-session-test.ts` exercises the real loopback WebSocket transport with generated executables only; it does not invoke Chromium or Keychain. The Personal Browser frontend remains gated pending its controls and credential acceptance.

Private desktop `app-ask` messages keep their correlation `id` outside a `fields` object. Business identifiers such as saved-login IDs and recovery record IDs belong inside `fields`; spreading them next to the correlation ID loses one of them. The receiver retains legacy flat requests, refuses malformed field containers and prevents nested `type` or `what` from changing routing. `server/desktop-requests-test.ts` executes the actual desktop request builder and a real private child channel; vault tests also confirm a generated recovery record over that channel.

Native Tauri vault controls use `vault_ui.rs` and the required, hash-checked `desktop/tauri-vault-ui.cjs` runtime resource. Requests allow only fixed vault operations, exact payload schemas, at most eight pending IDs and five-minute deadlines, bound to the current owned backend generation and child. Recovery text stays on private pipes and in native-selected files; only status or a saved path returns to JavaScript. File writes are new-only mode 0600, reads reject links and nonregular or oversized files, and key replacement/storage changes require native confirmation. Non-state native vault actions are serialized so overlapping file dialogs or key changes cannot race. `native-vault-ui.mjs` requires `HYDOR_TEST_NO_KEYCHAIN=1` and creates generated current/older keys and encrypted values under its own temporary home; it never uses real Keychain or physical dialogs. Complete protected recovery is separately tested with fake stores, including incomplete/duplicate files, failed re-sealing and no partial plaintext fallback.

Retained-key recovery: the native desktop restores the complete matching ring. The legacy `hydor vault recover` command supports a single key and refuses a retained ring before changing files, so it cannot silently discard older connection keys.

The Tauri supervisor has a fixed-purpose private password-data transport for saved-login reads, creates/edits, save checks and never-save choices. It uses the existing encrypted login store, strict request/answer bounds, record-ID matching and child/generation/deadline fencing. Imports, filling, pending-form detection, clipboard and passkeys require their own native/browser implementations; no frontend password bridge is enabled by this transport. Tests use generated encrypted values, private pipes and metadata-only local responses. Nested private RPC bodies exclude the correlation envelope, including when a new record has no ID; legacy flat messages remain supported.

Native saved-login commands: `password_action` implements save, reveal and copy on the owned root page only. It checks the current backend generation and page before and after private IPC, enforces upstream field limits, and keeps copied values out of its response. A single expiry worker clears an unchanged clipboard after 30 seconds; the pasteboard change counter protects later copies. App exit attempts immediate cleanup of its own remaining clipboard lease. Scratch mode substitutes an in-memory clipboard and exposes only fixture inspection/replacement; it never touches the OS clipboard. `node tauri-client/tests/native-password-ui.mjs` requires `HYDOR_TEST_NO_KEYCHAIN=1` and checks generated encrypted logins, both real 30-second waits, navigation refusal and reload in the packaged WebKit app. This does not enable the full password bridge or Personal Browser.

Private password import: the native picker reads a bounded regular UTF-8 export without following a file alias, then registers its text through `pw-import-text`. No extra plaintext snapshot is written to disk. The shared legacy file-picker handler now also snapshots immediately; the existing HTTP import route accepts only a token and returns counts. Snapshot lifetime is 15 minutes, with eight/40 MB aggregate limits and 20 MB per file. `pw-import-state` reports only availability/completion; `pw-import-forget` removes its reference. Native cleanup requires an applied snapshot, current backend generation, and matching source identity/hash. It claims the source with no-replace rename, checks again, uses FileManager Trash, and restores on failure without overwriting a newer file. Scratch tests use private generated Trash folders. Native source hashes are metadata only; JavaScript snapshot references are removed on expiry, without claiming V8 memory can be erased immediately.

Owned personal-browser password lifecycle milestone: Tauri personal tabs install the canonical detector before debugger resume; private/agent tabs receive no detector. New-tab callers wait for setup, failed setup closes the unadopted tab, and password contexts are discarded on sleep/close and rebuilt on wake. Cross-site and nested out-of-process frames are initialized before resume and checked against the exact top-level origin. A real regression exposed the first scan occurring before iframe layout; the shared preload now observes layout and resizing as well as DOM changes. Generated real-Chromium proofs cover same-origin nested filling, an untouched foreign-origin frame, navigation, ownership refusal, sleep and a fresh-target wake. Generated executable/CDP proofs separately cover actual coordinator ordering, private/agent exclusion and failed setup cleanup. The preload is now a required tenth checksummed runtime resource. Full native password tab/fill commands, pending saves, suggestions, passkeys and frontend Personal Browser acceptance remain open; this does not enable the partial password UI or clear the release gate. The real Tauri browser sleep command/history path still needs its own parity work; the lifecycle proof exercises Tab wake/cleanup with a generated fresh target.

Private personal-tab password command milestone: native tab/fill actions now use fixed, bounded broker operations and private server handlers. Only a live, owned, nonprivate personal Tauri tab driven by the user is eligible; Electron and agent tabs are refused. A saved origin is checked without opening encrypted values, and filling requires the same HTTPS origin or the same loopback HTTP origin (including port). The password stays inside the backend-to-owned-CDP path; replies contain tab metadata or a fill count only, and used-at changes only after a confirmed fill. Every frame's document is captured before the first asynchronous fill, so replacement documents are not added midway through an action. Generated real-Chromium and real-child-IPC tests use the normal personal-browser registry and launcher, with a discovered test-only wrapper adding mock-Keychain flags; no production launch policy or desktop gate is weakened. Native field/reply validators and packaged absence/foreign-context refusal are checked separately. Full frontend passwords and Personal Browser bridges remain gated. Positive packaged personal-tab filling still needs the real Personal Browser startup/view capability; pending-save questions, suggestions, passkeys and the rest of the browser operations remain open.

Shared per-tab live-view milestone: the existing CDP/WebSocket picture path now supports independent viewer leases and input targets for each logical tab. Legacy viewers still follow the active tab and receive only active-tab frame messages; inactive pane pictures use a separate tab-frame event. Per-tab state combines requested picture sizes, stops/reclaims leases independently, fences old capture callbacks and expires inactive viewers after 45 seconds. Input checks user control and membership in the selected browser before and during each batch; typed-field privacy bookkeeping completes before the request returns. React caches pictures by browser/tab, filters pointer events by tab, clears closed/sleeping pictures, hides mismatched old pictures immediately and drops unsent input when a view changes. This is a prerequisite for the owned Personal Browser startup/view path, which remains gated: no fake DesktopBrowserBridge methods or new remote desktop protocol are introduced. Actual two-tab Chromium tests and pure lease/cache tests cover the behavior; packaged WebKit QA now asserts every input batch names the pictured logical tab. Full Personal Browser operations, positive packaged personal-password fill and all other replacement gates remain open.

Owned personal lifecycle uses standard Page.setWebLifecycleState freeze/active commands, retaining the existing Tab/CDP session and privacy state. server/password-fill-ipc-test.ts verifies real Chromium freeze/resume events, timer suspension across the background throttle interval, document/password/history retention, no POST replay, deferred blank-tab restoration and frozen close. owned-tab-lifecycle-test.ts checks queued wake, ambiguous failure isolation and one-time safe restore. No real Keychain is used.

The native supervisor alone sets HYDOR_OWNED_BROWSER=streamed; headless and non-native supervisors clear caller/config values. The desktop guard also requires the Tauri/mac identity and live IPC. The scoped root bridge exposes a dynamic browserMode getter, not fabricated Electron methods; forwarded pages lose it. native-personal-browser.mjs checks the actual bundle with loopback pages, a generated encrypted login and a normally discovered mock-Keychain Chromium wrapper. Its hidden window explicitly leases a fixture tab for pixels; this is not a production visibility-policy change.

Saved-password UI calls use 17 real private action/event mappings. Metadata snapshots are polled only while listeners exist, requests are serialized and bounded, borrowed methods reauthorize navigation, and pending values never enter HTTP snapshots. New queue/transport/schema tests cover expiry, origin/document/control/private guards and accidental secret-bearing replies. Signup generation reuses the exact canonical CJS resource in a worker with a one-second budget and document-revision fencing; that resource is now checksummed in the runtime. The hidden native Personal Browser proof exercises the actual React chip, pending Show/Save/Not now, signup and Cmd+F find bar with generated forms only.

The supervised Tauri personal browser exports visible or whole-page PNGs and PDFs through **Menu → Screenshot or PDF**. Files go to Downloads with exclusive creation and mode 0600; screenshot output and PDF streams are bounded, and navigation or changed ownership cancels the export. Private exports stay out of browsing history. Clipboard copying and OS printing remain separate parity checks.

Tauri personal browsing also supports layout zoom through the existing menu and ⌘+/⌘−/⌘0. Site choices are shared within normal browsing while the browser is open; private choices are separate and cleared with the last private tab. The saved default applies to new sites and reset. Pane resizing uses its unzoomed size; input and screenshots use the effective CSS viewport and DPR.

Tauri split-view focus now selects its page for the address bar and controls. Immediate find shortcuts keep their originating pane; rapid focus changes are coalesced and pending work is discarded when the split closes.

Python app code steps now enforce the intended 2 GiB soft and hard address-space limits. A signed bit-shift overflow previously became a huge Linux limit. A sandboxed regression reads the actual child limits without allocating a large buffer; platforms without strict bubblewrap code isolation still refuse execution.

Agent and terminal commands leave out the server’s `DATA_DIR`, `HYDOR_APPS_DIR`, `HOST` and `PORT`. This prevents project commands from inheriting the server’s data folder or listening address. Your agent profile locations remain available; `HYDOR_DATA_DIR` and `HYDOR_SERVER_PORT` still direct the `hydor` command to the backend running your session.

Standalone Tauri candidate builds discard previous hashed web chunks before compiling the current UI. Ordinary upstream development builds still retain old chunks for open tabs. A failed source build preserves the previously staged candidate runtime and notices. The build flag is confined to the compiler child and does not change the caller or runtime environment.

On macOS, a saved process number alone does not identify a running experiment. Hydor checks that process’s command against the run before treating it as alive or sending stop signals; unavailable process metadata does not authorize a signal.

If you stop a run while it is still starting, Hydor waits up to five seconds for that attempt’s process identity. A later attempt is left alone. If the identity is still unavailable, it asks you to try stopping again. That timeout restores the Stop control rather than leaving it disabled. Stop escalation and private tmux cleanup are fenced by the start marker as well as the PID, so callbacks from an earlier attempt cannot affect a replacement. Existing runs without the new marker retain their known-PID path.

A plain SSH host still needs Bash. If it has no tmux, Hydor uses setsid when that command is available; otherwise Bash job control and nohup keep the run in its own process group. Hosts without setsid can therefore start, stop and resume these runs too.

For focused investigation, the Experiments suite accepts ONLY as a substring of case names (for example, a plain SSH machine); an unmatched filter fails. Release acceptance runs the default full suite without ONLY.

Shared child-session update regressions use fake sessions and a local fake model server: overlapping registered/launching children count once, parent/sidebar metadata precedes the first send, native plan IDs stay on the selected program, and explicit Custom still needs the existing user-request permission. No real provider, account or agent profile is used.

The source-control secret regression uses a generated token and loopback-only provider: new credentials never enter DB/WAL as plaintext, while legacy migration, interrupted transactions, locked/corrupt refusal, conflicting writers, rotation, saved-key restore, metadata and encoded-token redaction are checked. The native recovery fixture uses a generated older-key source-control account, a local read-only provider and a failing private gh stub; it must not reach real CLI credentials, Keychain, providers, Git writes or PR mutations.

The Tauri preview also reuses the Browser’s Mark up editor on normal owned tabs, with bounded in-memory captures and document, scroll, size and zoom checks before element selection. Private and agent-controlled tabs are refused; sending annotations still requires your explicit action.

The owned Tauri Personal Browser now connects over inherited Chromium debugging pipes, with a bounded protocol handshake and no debugging TCP listener. Existing automation WebSocket transport is unchanged. Extension-management capability remains an explicit internal option pending integration and permission review; this transport foundation alone does not enable the extension toolbar. See `docs/audits/owned-browser-private-pipe.md`.

Downloaded browser extension packages are authenticated before installation. Invalid signatures and changed archive copies preserve the previous extension. Verification runs in bounded backend workers; locally loaded folders remain source code requiring your trust. See `docs/audits/extension-package-authentication.md` for scope and evidence.

Tauri never receives legacy extension source paths through `extensionsFor`: old enabled/agent flags do not grant the fuller Chromium API surface. Keep entries unchanged and use a separately validated snapshot/receipt loader when that controller is completed. Electron and ordinary headless behavior retain the upstream selection contract.

### Streamed browser editing foundation

`server/browser/page-edit-commands.ts` accepts only fixed selection, undo, redo, deletion and bounded text-insertion operations. The caller must fence the same field, document, user control and original nonempty selection for deletion. Mutations mark the focused field private to the user before sending input, check ownership again after marking, and never retry on a changed document. The generated Chromium regression verifies actual undo history, input events, no form submission, bounds, privacy marking and ownership loss. It uses no OS clipboard or real account. The context menu now uses field-scoped guards, password-copy refusal and two-phase clipboard acknowledgement.

`page-field-lease.ts` adds an internal one-use focused input/textarea lease. It retains a remote DOM reference in an isolated world for at most 30 seconds, returns no field values during preparation, and checks identity, focus, selection and field attributes in the same JavaScript turn as each DOM edit. Copy reads selected text only on the explicit operation and refuses password, payment/OTP autocomplete and masked fields. Mutation records the exact backend field ID as user-private first. The real Chromium test verifies history, focus/selection/owner refusal, password-copy refusal, explicit password paste, disposal and no submission. Contenteditable/iframe support remains unfinished; the human-only context API owns and disposes this lease.

The internal field lease now has `prepareCut()`: it returns selected text without deleting it, plus cancel and one-use completion. The UI must call completion only after its clipboard write resolves. Completion rechecks field identity, focus, selection, attributes, ownership and exact selected text in the same turn as deletion. Cancellation and failure preserve the page text; completion keeps native undo history. The server helper does not access or attest the client’s OS clipboard. The human-only context protocol now transfers the field into a bounded acknowledgement ticket, and the menu sends completion only after its clipboard-write promise resolves.

Context captures can now own an asynchronous disposer. Replacement, expiry, capacity refusal, validation failure and shutdown release unclaimed field references. A successful claim transfers cleanup to the action; the context route releases it in `finally`, including navigation or authority failures. Shutdown waits for pending release work. Two-phase cuts must explicitly transfer a field lease into their bounded acknowledgement ticket before ordinary action cleanup.

The runner path tests use generated processes and isolated profiles to exercise long ASCII and UTF-8 paths, reconnect, endpoint permissions, unavailable temporary storage and normal/orphan cleanup. Keep these scratch paths long: shortening them hides native IPC path-limit failures. Forced process crashes can leave private endpoints, so never recursively remove directories read from an address record.

For the full default suite, allow space for compiled test outputs retained until the runner finishes. The private Linux QA VM uses a64GiB sparse disk after a20GiB volume filled before completion; that incomplete run is not acceptance. Preserve logs before removing only catalog-matched generated JS/map outputs. An isolated QA network namespace can hide the cgroup filesystem: verify resource counters using a read-only cgroup2 view in its own private mount namespace, without changing production PID logic or weakening OOM assertions. Keep host mounts absent and the guest-wide outbound guard in place; absent IP routing alone does not establish Unix-broker isolation.

Scratch terminal cleanup resolves the same private socket address as the server, including long generated data paths. It does not allocate a new terminal address during shutdown. Normal managed Tauri shutdown preserves terminals for reconnect.

GUI workspace fixtures require `HYDOR_TEST_NO_KEYCHAIN=1` before any fixture setup and always disable native vault access. Missing or invalid flags fail before creating a scratch folder or launching the host. Protected-vault checks use the separate native-headless fixture with the production Keychain namespace compiled out.

Streamed media-menu acceptance uses `server/browser/page-media-context-test.ts` with generated silent WAV data and muted, disposable Chromium. It checks real playback and fixed player controls, keyboard/iframe targets and stale source/document/state/control refusal. `tauri-client/tests/native-media.mjs` exercises the rendered per-session menu against a generated local page; `HYDOR_TEST_NO_KEYCHAIN=1` is mandatory. No site, real audio output, user profile or live backend is needed.

Personal streamed-menu reading actions return only a fixed reading command with the original target, URL and load timestamp. The frontend reuses the existing Browser workflows after checking owned mode, user control, page identity and selection. Unmount discards pending delivery. Native acceptance opens Ask without submitting and intercepts selected-text translation with a generated local response; it never invokes a provider. Password/editable fields cannot supply quoted page text.

In hidden native WebKit, a width transition can remain at zero even after React sets the open width and removes the transition class. SlideColumn therefore starts its width animation only while the document is visible, using the same visibility condition as page view transitions. The hidden native question-panel proof checks actual visible quote content and panel geometry rather than merely finding a mounted textarea. Foreground motion preferences are retained.

`owned-resource-request.ts` is an internal download transport foundation. Its factory must lease an unused blank target, and the consumer must drain or cancel the body. Every destination and redirect passes the supplied authorization check. It enables Network, disables page scripts and pauses responses before streaming bounded64KiB reads; no cookie API, Cookie/Authorization header, writable HTTP method or route is exposed. Generated tests cover real Chromium cookies, HEAD/Range, attachments, early cancellation, redirects,401 responses and nonexecution of HTML. Managed target ownership, scheduler integration and packaged Download everything acceptance remain pending; the existing Electron paths are unchanged.

Temporary Chromium profiles use a fresh atomic directory per instance. Browser disconnect callbacks schedule bounded asynchronous removal after process exit; explicit close waits for that cleanup. Final filesystem cleanup failure is logged rather than crashing the backend. Named and personal profiles are never removed by this path. The generated profile-cleanup regression covers replacement-directory isolation and preservation; explicit browser-folder checks include the local selftest that exposed the Linux race. Download marking acceptance is separate: generated native Chromium output carries macOS quarantine metadata, so a future streamed job must preserve that protection with Hydor origin metadata before completion.

`owned-resource-targets.ts` manages at most12 private transfer targets in the owned normal browser context. Root attachment events wait for the exact create reply; ownership is checked before the target-type filter because Chromium reports hidden targets as `other`. Scripts are disabled before resume, and these targets never enter normal tab/frame maps. Only their registered sessions bypass the ordinary Fetch dispatcher, using the fixed read-only transfer handler instead. The host rechecks owned mode and the caller grant around asynchronous authorization. Target destruction, cancellation and browser shutdown notify consumers before or after headers. Confirmed destruction is a completed close; uncertain creation or closure stops the owned browser. Generated real-Chromium and private-host fixtures cover these paths. No HTTP/native route exposes the transport yet.

`owned-resource-transfer.ts` writes a response through a caller-held file descriptor with positional short-write handling. It checks full and partial response lengths, exact resume offset/total/strong ETag/Last-Modified/final URL, refuses encoded bodies, restarts a complete response instead of appending it, and requires fsync, successful platform marking and a second fsync before returning completion. Cancellation and truncation never return completion. The caller must authorize the exact part path, grant exclusive ownership, and keep its descriptor open until the promise settles.

`owned-grab-engine.ts` implements the existing scheduler interface using injected, trusted part-file leases. Pause/resume and cancellation serialize behind descriptor closure; duplicate resume requests cannot add writers. Pause reports the actual descriptor size, reset preserves parts without publishing completion, and uncertain lease release closes the engine and invokes the owned-browser shutdown callback. This internal adapter is not wired to routes: production part-path authorization, native marking, scanner/prober staging and rendered packaged acceptance are still required. Generated tests use no-op or deliberately refusing marking callbacks only; those tests do not attest macOS quarantine. The Chromium transfer regression uses generated HttpOnly cookies and a real paused/resumed file.

`owned-grab-parts.ts` is an internal exact-key part-file grant, created while the trusted job adapter still authorizes its directory. It captures a canonical, user-owned directory without group/public write access and any existing file identity, creates new parts exclusively with mode0600 and no-follow semantics, refuses unverified hard links/symlinks/legacy `.keep` records, and checks the descriptor/path identity around marking and before deletion. A live writer prevents deletion. Discard claims the candidate into a private holding folder and verifies the moved inode before unlinking; a raced replacement is restored without overwrite or retained there for recovery. A crash can leave a preserved holding folder, so a future production adapter needs an exact-ownership recovery policy. Uncertain cleanup poisons the grant and closes the owned engine. The platform must support no-follow opens. A grant is not a path authorization decision by itself: production must derive the approved directory from the exact current job row and capture cancellation grants before that row is cleared. Coalesced resume preparation, shared writable-directory support and legacy `.keep` adoption remain integration gates.

The shared scheduler now leaves cancelled-part deletion to engines declaring `discardsParts`. This prevents it from unlinking the file before an owned writer has closed. Engines without this flag retain their original cleanup path. The generated scheduler integration regression preserves a failing before signal and verifies deletion only after the owned engine releases its descriptor. No production route enables the new engine yet.

The internal download marker inherits only the open part as descriptor3. Its fixed native mode runs before backend/window/vault startup, validates owned regular single-link parts and canonical private directories, uses the public Foundation quarantine resource API and descriptor-bound origin metadata, verifies quarantine flags, and syncs before acknowledgement. Stored origin addresses omit queries/fragments and reject credentials. The Node bridge bounds output and time, requires an exact correlated reply, waits for its own helper to exit after cancellation, and poisons the engine on uncertain termination.

Only the matching native host advertises `HYDOR_DESKTOP_DOWNLOAD_MARKER=fd-v1`; the supervisor strips inherited desktop flags before setting it from its private configuration. The executable is pinned to the actual native parent in both scratch and managed modes; application-path display metadata cannot select another binary. Old hosts cannot accidentally launch an unsupported helper flag. Native helper tests use `cargo test --release download_marking` in isolated home/data; the generated CLI harness also requires `HYDOR_TEST_NO_KEYCHAIN=1`, an exact Cargo artifact/source fingerprint record, and the isolated build executable. Compiler optimization can remove contiguous flag strings, so substring scanning is not a capability check. `node tauri-client/tests/native-download-marking.mjs <binary> <artifact.json>` verifies actual quarantine/origin metadata, unchanged bytes, malformed-input and unsafe-file refusal, with no backend or vault creation. This helper is still disconnected from production download jobs.

Isolated personal Chromium now requires a separate temporary HOME and DATA_DIR, no existing sealed vault, and a prepared profile inside that data directory before any browser process starts. Its launcher adds mock-keychain/basic-store flags and mutes output only in that validated fixture mode. Normal personal browsing retains the OS credential store and required sandbox, even though generated protocol tests also exercise that branch without running Chrome. The two direct owned-browser tests declare temporary HOME explicitly and opt into isolation; the real extension fixture retains its wrapper flags as additional protection and verifies the launcher supplied them too. Never copy real profiles into these fixtures. This is credential-store launch isolation, not a claim about every possible OS service a browser might use.

Owned download jobs now capture part authority synchronously while the exact scheduler row exists. The same grant survives pause/resume and delayed descriptor closure; stop/remove can clear the row while the captured grant safely finishes deletion after close. Generated integration covers removing the job before close; denied grants launch no writer, and denied cancellation leaves no unsettled queue. This remains internal pending production route integration.

Streamed download progress/completion now carries the final Content-Disposition filename, using the existing upstream parser, or the final redirected URL filename. The scheduler can therefore retain its existing unexpected-program refusal. A missing saved part is reported as restarted. Shared scanner/prober helpers are loaded only on feature use and staged with required runtime checksums; native startup refuses missing helper checksums. This is component work, not production route or packaged acceptance.

The Tauri candidate now connects Download everything to the owned personal browser through the existing scan list, filters, probes, previews and job queue. The human-only route and private-tab restrictions remain. Jobs capture exact database-backed file grants, retain page referrers, stream decoded responses, require native quarantine marking and pause for size approval or lost disk space. Generated component checks cover the queue and transfer behavior; the new native-owned-grabs fixture exercises the actual packaged controls, but fresh package acceptance and legacy-part/shared-folder recovery remain pending.

Paused Electron download jobs in the Tauri candidate can adopt their verified old .keep links. Keeper-only parts are restored without overwrite, paired links are reduced to one before writing, and interrupted private claims can be resumed. Every known link must identify the same owned inode with no additional hard links; symlinks, changed keepers and unknown recovery contents are preserved and refused. New transfers never adopt colliding keepers. Generated native acceptance seeds a paused legacy pair and requires actual Range resume, exact final bytes and quarantine metadata; fresh acceptance of this addition remains pending.

The workstation build starts the separate personal-browser engine when you open Browser. The original Electron preload path remains in shared source; opening Browser, following a browser link and restoring tabs on entry keep the existing controls. Generated native startup diagnostics verify the earlier unsolicited context; the new native fixture requires a closed personal browser before entry and then exercises the actual Browser workflow.

The native-tour fixture in tauri-client/tests measures six initial tour states at three short-window sizes with generated provider responses. Keep its private HOME/data/profile environment and HYDOR_TEST_NO_KEYCHAIN=1 guard. Transition checks wait for a real new title; an absent title during a page change is not a completed step. Geometry results do not replace screenshots, all-step coverage or physical iPad checks.

The native-image-draft fixture uses generated canvas pixels through the real attachment input, viewer and markup dialog. It checks a zoomed view still creates a full-size PNG in the draft, keeps the original pixels and sends no turn. Compare decoded canvas pixels instead of fetching the original blob URL: that diagnostic fetch fails in packaged WebKit, while the real image loading and canvas operation work. Keep the same private-data and no-Keychain guards as native-tour. Physical pointer gestures and OS file selection remain separate checks.

The native-queue fixture verifies the real paused-queue UI with generated provider responses. Session detail places queue fields in `summary`; `live` can be null after Stop ends the runner. The fixture checks unsaved text across a fold, saved edits, a single Send now leaving another message held, reload persistence and explicit Resume queue. These checks do not establish drag gestures, unsaved attachment preservation or background-work menus.

The backend-app-recovery fixture checks an actual packaged server crash with a generated data step and waiting confirmation. The PID comes only from the new private supervisor’s readiness pipe and must own the selected non-live port before it is killed. Recovery retains the same run, completed data record, pending question and sign-in. This covers a saved completed action; simulated interrupted-outcome tests cover refusal to repeat uncertain actions. Keep the private profiles, no-Keychain guard and package/source matching checks.

The native-tour-water fixture measures the actual painted welcome canvas in an intentionally hidden packaged window. It checks generated motion preference changes, manual pause, Back retention, inert skip confirmation and cancellation at narrow and tablet widths. Hidden-window pixel stability must not be reported as visible animation, frame-rate or physical Reduce motion acceptance. Keep private data/profiles, no-Keychain guards and matching relevant packaged source.

For native responsive checks, the scratch proof runner can opt into bounded native window resizing with --scratch-resize. Resize requests exist only in the temporary proof result of an unfinished scratch script; normal mode and non-opted-in scratch runs ignore them. Use actual viewport observations after resizing. Keep private profiles, no-Keychain guards, live-port refusal and current packaged-source checks.

Native proof diagnostics must be JSON-safe. The scratch poll normalizes its generated result before crossing WebKit’s native result serializer; NaN and Infinity become null. Responsive fixtures must check each page’s actual breakpoint: Help hides its navigation below1024px, while Settings retains it at768px.


### Visible Tauri checks

The opt-in `HYDOR_TEST_NO_KEYCHAIN=1 HYDOR_ISOLATED=1 HYDOR_VISIBLE_SYSTEM=1 node tauri-client/tests/native-system.mjs` uses a built standalone app, private application data and profiles, an in-memory WebKit store and its own server port. It briefly shows a real native window so visibility-dependent System polling and rendered sidebar geometry can be checked. System snapshots read host metrics; the proof records request status and layout/timing results, without retaining host values or process lists. No real session or connection is copied. Add `--hidden-control` to check the explicit hidden override. Normal fixtures remain hidden, and the visible flag requires scratch mode plus a private proof.


For native incoming-link parity, run `HYDOR_TEST_NO_KEYCHAIN=1 HYDOR_ISOLATED=1 node tauri-client/tests/native-links.mjs` against a matching review package. It seeds two generated loopback pages and one HTML file inside its private fixture folder through scratch-proof-only startup arguments, then checks actual Browser tabs and the existing default-browser setting with generated native replies. Scratch never handles actual OS open events or reads/changes OS defaults. Physical Launch Services delivery and the macOS consent dialog remain separate acceptance gates.


Tauri’s main and auxiliary app webviews disable the framework drag handler so WebKit can deliver HTML file drops to existing upload controls. Auxiliary views keep their separate IPC identity and receive no application command capability. `native-files.mjs` checks generated multi-file/Unicode/empty drops and independently checks saved bytes on disk. Generated DOM drops do not verify physical OS dragging or native-path import moves. No File-to-native-path shim, forged trusted event or arbitrary filesystem command is added.

The generated drop fixture exercises the shared FileList fallback: WebKit’s filesystem-entry adapter cannot resolve in-memory generated Files. The fixture keeps `isTrusted` false and neither maps generated Files to native paths nor tests physical OS dragging.


For a genuinely visible generated-data Files check on macOS, run the normal isolated `tests/native-files.mjs '[1280,800]'` invocation with `--visible` last (`tauri-client/tests/native-files.mjs` from the repository root). It uses the existing native `--scratch-visible` mode, checks the real console before any fixture setup and after completion, and requires the actual WebKit document to report visible. A locked/asleep/unknown console is refused before any app launch; console probes read only selected readiness flags, with no screenshot, permission request or Keychain access. The default remains hidden and is asserted as such. Generated clicks and file lists remain generated; this does not replace physical keyboard, pointer, OS-drop, device or permission acceptance. Keep `HYDOR_TEST_NO_KEYCHAIN=1 HYDOR_ISOLATED=1`; no real profiles or data are used.

The same visible gate is available for the full per-session workflow: `node tauri-client/tests/native-workspace.mjs --visible`. It covers the existing generated Scheduled tasks, parent/pinned grouping, worktree terminals and session browser scenario. All scenario variants record the actual document visibility; the normal invocation remains hidden.


The flat-file upload regression uses an unmodified generated DataTransfer FileList: WebKit’s synthetic filesystem entry can reject NotFoundError although the File has readable bytes. Flat drops now use FileList bytes directly; directory entries remain necessary for hierarchy. The native fixture also delivers a generated DirectoryEntry tree alongside a nonempty dummy FileList to catch accidental flattening; Node independently checks nested contents and the empty folder. Neither case forges trusted status or infers host paths. Physical OS-drop acceptance remains separate.


The isolated native Personal Browser check includes a generated extension popup/Options workflow, storage persistence, actual decoded WebKit pixels and no native bridge in extension content. Its new tabs use the same explicit watch leases as the other hidden fixture tabs; it asserts genuine hidden document visibility and makes no physical input or display claim. The fixture verifies selected extension feature sources against the package and records the package commit independently of the external test source. Never substitute a real browser profile or downloaded extension for these generated files.


Reviewed task extensions use the existing named-profile path and automation credential policy with a sandboxed full Chromium, an inherited debugging pipe and a filtered child environment. Only verified snapshot receipts explicitly permitting agent use are loaded; legacy CLI extension paths are refused. Runtime synchronization unloads revoked task copies without stopping a healthy profile. The generated real-browser regression checks the normal user-navigation grant, immutable copies, fresh/private exclusion, live revocation and persistence of a generated HTTP-only cookie across a real process restart. This uses mocked managed ownership at its unit boundary; native packaged UI, physical and live-data handoff acceptance remain separate gates.

Synchronization and global revocation attempt every running owned profile even when an earlier controller fails. The generated two-profile regression preserves the failing before-state and checks that peer extensions are unloaded before the error is returned.

Normal owned Chromium shutdown keeps the process registered until exit and permits up to five seconds for state writes after the protocol closes. The deadline still bounds an unresponsive process. Extension-controller security failures explicitly request immediate shutdown; unexpected protocol loss retains its immediate stop. Generated process/protocol regression distinguishes normal profile writes from security shutdown.

Reviewed named task profiles recognize the existing private headless native-vault host identity as well as the GUI host marker. The Tauri flavor, active IPC, explicit fixed-copy consent, full sandboxed Chromium and inherited pipe remain required. Personal Browser/window capabilities are unchanged. The generated headless supervisor check runs the full HTTP backend with normal setup/login, refuses every native vault operation and verifies no plaintext fallback; it proves extension execution/revocation without claiming Keychain or unlocked-connection acceptance.


## Offline dependency advisory checks

For a dependency checkpoint without uploading the lock graph, download the complete public npm snapshot separately and use the established OSV-Scanner with `scan source --offline --no-resolve --all-packages --config=<empty configuration> -L <package-lock.json>`. Place the snapshot at `$OSV_SCANNER_LOCAL_DB_CACHE_DIRECTORY/osv-scalibr/npm/all.zip`. Run against manifest-only copies in the isolated QA environment, with private home/data folders and no outbound route; never run its fix/install modes as part of the audit. Check every tracked npm lockfile, compare the extracted package/version set with the lockfile, and use generated before/fixed controls for a selected advisory. Preserve input hashes, tool identity, reports and scope. The [25 December 2026 checkpoint](audits/npm-offline-2026-12-25.md) records the exact run. Offline matching is not a semantic source audit or a blanket safety verdict.


Personal Browser extension status reuses the existing script-disabled hidden-target leases and reads only fixed Chrome action getters from the approved copy’s manifest context. Requests are serialized, bounded and checked against the selected page’s owner, document, native visibility and approval before and after the read. Text, title and RGBA values are bounded before private protocol transfer and validated afterward. Explicit user selection updates Chromium’s active tab; a status read never activates a tab or invokes an action. The shared toolbar performs one read on document/approval changes, then polls sequentially once per second while visible, aborting obsolete generations. Private, loading, sleeping, agent-controlled and headless/shared contexts receive no personal badge status. This adds no native command permission or task-extension grant.

The portable owned-browser ad-block engine reuses the existing list store and worker builder without loading the Electron wrapper. Its generated-data test replaces list downloads only; parsing, worker execution, serialization and matching use the real locked Ghostery package. Keep the original CommonJS builder as a checksummed runtime resource: bundling a function that is later serialized rewrites its require and breaks the worker. Browser interception/cosmetics/statistics wiring and native acceptance are separate gates; this foundation changes no user behavior.

Owned filtering component tests are `owned-adblock-network-test.ts`, `owned-adblock-network-browser-test.ts` and `owned-filter-capabilities-browser-test.ts`. Only generated sites/extensions/profiles are used; the real Ghostery engine and Chromium protocol perform the work. The last probe deliberately asserts that installing a CSP rule after request pause is too late, alongside positive preinstalled-rule/user-style cases. Positive component tests do not establish application guard order, exact frame identity, production helper review, UI integration or body-streaming performance.

### Guarded browser request dispatcher

`server/browser/owned-request-dispatcher.ts` routes the browser host’s paused requests through their approval check before the optional filtering adapter. In-flight duplicates are keyed by native session, request and request/response stage. Approval failure or changed ownership/policy denies the request. A filter that throws after possibly fulfilling a request causes owned-browser shutdown, rather than a second protocol answer. Resource-transfer sessions keep their own responder.

`owned-session-test.ts` uses the actual inherited-pipe handler with a generated browser executable. Its approval-fault regression failed before this change because the old handler continued the request. The dispatcher unit tests cover revocation, duplicate coalescing, session/stage separation, resource precedence, bounded admission and shutdown. `owned-adblock-network-browser-test.ts` combines the dispatcher, actual approval rules and filter responder with generated loopback servers; it counts protocol answers and verifies denied requests never reach the server, even when ads are allowed. These checks do not establish enabled application filtering or installed acceptance.

The dispatcher supplies a live approval fence to filtering. Buffered policy responses recheck it around body reads and before fulfillment, while stream cleanup remains mandatory after revocation. The profile-cleanup fixture includes dispatcher retirement so browser disconnects also exercise pending-request shutdown.

### Browser filter stylesheet retirement

`OwnedFilterDocuments` owns a remote state object for each unique stylesheet, including after insertion completes. A retired binding queues exact-document removal without waiting for a paused target. Resume or wake the document before completing its ticket or calling `flushRetired()`. Closing the controller drains retired effects and releases their handles before closing the helper. The immediate removal is repeated after insertion acknowledgement; unique CSS text prevents old cleanup from removing newer same-text rules. Unknown native errors and unconfirmed handle cleanup still retire the browser. The fixed-helper Chromium fixture verifies concurrent normal/private root timing, reload and same-text isolation, and pending insertion across freeze/wake. This internal lifecycle is not yet enabled through production filtering.

### Production browser helper ownership

`OwnedFilterHelpers` owns one coalesced normal helper and bounded registered private helpers. The owned backend passes the fixed resource capability only to the browsing runtime, prepares its normal helper during startup, and selects private helpers from a live tab’s captured native context. User-installed extensions keep their existing approvals and private-access denial. Opaque process-local partition capabilities also bind frame scopes to document controllers, refusing foreign or serialized identities before protocol reads.

Private retirement denies new work while retaining the native cleanup lease. It drains stylesheet effects, closes the helper, revokes its target capability, then disposes the native context. This remains valid after the UI clears its private-context field or closes the owner. Late private popups are refused before adoption; a failed popup close is contained through that context’s disposal. Unconfirmed native disposal retires and awaits the owned browser process. Whole-browser termination uses `shutdown()` to drop helper bookkeeping, while `close()` removes helper effects without erasing live native contexts.

`owned-filter-host-browser-test.ts` forks a genuine IPC child with a fresh HOME/data/config tree and actual headless Chromium. It exercises production startup, runtime loading, actual tab/frame scopes, normal/private CSS, two-private partition refusal before reads, stale UI/generation rejection, private cookies and popup/teardown faults. The fixture explicitly does not establish protected-vault, installed UI or full filtering acceptance. Keep it separate from fixtures that only simulate IPC or protocol replies.

The pure cosmetic-filter and percent-safe scriptlet calculations are shared by desktop browser hosts in `desktop/adblock-cosmetics.cjs`. The generated `owned-filter-cosmetics-test.ts` uses the real portable engine and trusted-list builder to check specific/generic/procedural rules, exceptions, argument preservation and dependency scope. This calculation check does not enable owned-browser injection or establish early-document timing. The module is staged as a required checksummed Tauri resource.

Owned filter document bindings now capture immutable native default-world identities alongside their isolated extension worlds. Internal trusted script batches target that unique context, recheck document/ownership authority between commands, isolate script errors, bound batch bytes and concurrency, and release their remote object group. Normal helper closure drains in-flight scripts and cleanup; whole-host termination suppresses late native commands. Frame attachment awaits optional internal effects preparation before resume and closes on failure. Generated Chrome checks verify scriptlets and USER styles before the earliest inline script under CSP/Trusted Types in concurrent normal/private roots, shared-renderer siblings, cross-process nested frames and sandboxed frames. These explicit HTTP fixtures do not establish inherited blank/srcdoc/data/blob early timing, once-per-native-document coordination across rebindings, procedural runtime or automatic application filtering.

Script initialization is now reserved atomically in the attested extension world, with the native document/tab identity and immutable frame nonce. The symbol-keyed marker is frozen, non-enumerable and isolated from page-owned symbols and DOM names. Concurrent bindings, normal freeze/wake and owner transfer cannot replay an attempted script batch; a new document can initialize again. An interrupted attempt keeps its reservation until document replacement, rather than risking duplicate partial effects. Generated normal/private checks verify concurrency, rebind, transfer and reload; normal sleep uses the product lifecycle while private sleep retains its existing refusal. Observed history navigation loaded new documents, so cached-document restoration is not verified. The automatic application adapter remains disabled.

### Automatic owned document effects

`OwnedFilterEffects` is the internal per-tab document-start coordinator. The fixed helper pauses only in its own immutable extension world; the backend checks native script/context identity, reconciles native frame metadata, binds exact document capabilities and starts trusted scripts and USER styles before resuming. Stylesheet acknowledgement and retirement cleanup are completed after resume. Initialization coalesces per current scope and consumes the native-document attempt reservation, so rebindings and normal sleep/wake do not replay scripts. A cancellation epoch prevents work from continuing after policy invalidation even when the policy object is unchanged. Sleep waits for pending effects and rechecks ownership after asynchronous barriers; failed barriers restore awake scopes. Restoring effects after an ownership or policy change also joins the tracked-work barrier; quiescence cannot finish while that restoration is still waiting on a document bind.

The real IPC host fixture supplies generated list transport through the private owned-browser startup option. The backend constructs and owns the real engine, with real parsing, worker building and native browser operations. It checks earliest-page-script observations in eight normal/private sibling, cross-process, srcdoc and sandbox cases, normal wake without script replay, and ordinary page debugger statements. The shared cosmetic calculator deduplicates filter IDs returned for multiple ancestor domains; a real-engine regression caught duplicate scriptlet execution before this correction. Protocol unit fixtures separately cover cancellation while binding, stale native context rejection, coalescing and terminal shutdown without late commands.

Browser settings notifications now refresh an already-configured owned engine: changed policy or engine identity immediately retires existing document effects; unchanged snapshots coalesce. Settings-route tests verify notification after valid patches and no notification after validation failure. Genuine backend normal/private checks cover disable, top-site allowances across cross-origin frames, new allowed documents, rapid changes and normal frozen-tab updates without script replay. Filter allowances use normalized hostnames; action-approval helpers deliberately retain host-and-port semantics. The private startup option now owns engine creation, selected-list updates, due-list polling, cache restart and worker drain. Ordinary application activation remains gated on the remaining filtering adapters. Private-option network filtering and statistics persistence now pass native checks. Procedural runtime, authenticated controls, performance and new-package acceptance remain open. Data/blob cosmetic injection is outside upstream's HTTP/about preload scope; do not claim it as implemented. Generated scratch fixtures never use the installed profile, protected vault or live sessions. See [the integration gate](audits/owned-filter-frame-plan.md) for the evidence boundaries.

### Backend-owned filter list lifecycle

`OwnedFilterLifecycle` owns the portable engine, a one-minute unreferenced due-check interval and tracked updates. Preference notification configures the source and publishes through the host before and after a refresh; changed/disabled selection can retire document effects before a replacement engine is ready. Existing engine generation, force/coalescing and bounded list/worker rules remain authoritative. Shutdown clears the interval, aborts list work and waits for the worker and tracked updates. A fresh matching in-memory snapshot keeps its object identity rather than being deserialized again on each due check.

Only the private owned-browsing startup option currently activates this lifecycle. It does not enable full filtering in ordinary startup. The native generated fixture now verifies backend construction, selected-list changes, force refresh without script replay, refusal of a foreign engine and other-profile startup, cancellation while closing, and a graceful Chromium restart using the offline cache with a retained profile marker. Its deliberate disposal fault still leaves the crash-recovery guard intact; never remove a lock to make a restart fixture pass. Types and 119 explicit isolated browser/preparation checks pass; the current source has no accepted package or physical/live-data handoff. See [exact lifecycle evidence](audits/owned-filter-lifecycle.json).

### Owned network filtering and statistics

The private startup option supplies the managed source to `OwnedAdblockNetwork` and the approval-first dispatcher. Root and native child-frame preparation attach both Fetch stages; guard reconfiguration keeps those stages. The host records child-session ownership until retirement. A first main navigation uses the native frame plus the paused request URL for response policy; a URL alone cannot create native authority. Personal user tabs retain the existing unrestricted personal policy, while guarded or handed-over tabs retain their session policy. Helpers keep their own responder and stay outside these tab maps.

CSP filtering still uses the bounded response stream. Changed engine identity or normalized site allowances retire its pending policy before fulfillment. Confirmed stream cleanup permits one `Aborted` answer without recycling the browser. An unknown close remains an uncertainty error; no second answer is attempted after possible fulfillment. Native checks observe a real acquired handle, one close acknowledgement, one abort, no fulfillment attempt and a healthy filtered reload in the same process. Units also verify unchanged allowances and cleanup-failure refusal.

`OwnedFilterStats` reuses the unmodified `desktop/adblock-stats.cjs` persistence module, statically bundled in the server. Native private state determines the privacy flag; only aggregate totals/days are persisted for private tabs. Per-page host maps stay in memory, follow the native session/loader identity and are forgotten at closure. Mismatched sites/private flags are refused. Native saved-file inspection and unit restart/reset checks cover privacy. The authenticated UI transport remains unfinished; these internal methods add no public protocol or API route.

The full 120-script browser/preparation run passes types. A later fixture-only cross-process approval case passes types and four affected scripts without product-source changes; see [exact network-host evidence](audits/owned-filter-network-host.json). Ordinary activation, procedural features, concurrent target/context teardown, worker/WebSocket coverage, large-body performance and current package/physical acceptance remain gates.

### Managed response retirement before native close

Managed tab and private-context closure now marks only the selected native tab sessions as retiring before destroying their targets. The approval dispatcher denies new grants. `OwnedAdblockNetwork.retire()` coalesces owned stream closure/request abort commands and waits for tracked responses; late acquired handles are retired before reading. Document effects settle alongside this network drain while their native sessions still exist. Retirement has a bounded deadline, and unconfirmed cleanup still stops the owned browser rather than being treated as success.

An explicit acquisition-in-flight marker distinguishes no-command-yet from a native acquisition whose outcome is unknown. Unconfirmed acquisition, failed stream closure and possible fulfillment remain errors. The native regression proves normal-tab, private-tab and private-context closure after acquired-stream acknowledgement: one close, one abort, no fulfillment, then native destruction. A keeper tab retains its native loader and one scriptlet invocation. Types and all 120 browser/preparation scripts pass. This establishes those managed pre-fulfillment cases; other native detach, navigation/ownership and later fulfillment timings remain gates. See [managed-close evidence](audits/owned-filter-managed-close.json).

### Confirmed completion during managed closure

Request admission and confirmed-effect ownership now have separate checks. The optional `RequestApproval.finishing` callback defaults to `current` for existing callers. It is passed only to the private responder and consulted only after successful native fulfillment while that entry is retiring. It cannot authorize a new request or turn an unconfirmed native result into success. The host retains captured owner, tab/context binding, generation, driver and policy checks. For selected retiring tabs only, the closing owner flag or cleared private-UI selection does not erase the original native context ownership before disposal.

The native regression waits for the original native fulfillment send to resolve, then holds delivery of that acknowledged result while managed close begins. Five cases cover normal/private tab, private context, closed owner and closed private context. Each records one acknowledged fulfillment, no duplicate abort, an unchanged keeper document, and native destruction after acknowledgement delivery. Protocol controls keep revoked ownership and unconfirmed fulfillment rejected, and deny new admission even with valid completion ownership. Types and all 120 browser/preparation scripts pass; see [completed-close evidence](audits/owned-filter-completed-close.json). Unsolicited native detach and navigation/ownership transitions remain separate gates.

### Native cancellation while navigating

For an acquired CSP response, the owned responder now listens to `Network.loadingFailed` in its captured native session. Only a matching network request with `Document`, `canceled: true` and `net::ERR_ABORTED` marks that work terminal. Validation stops further response effects; confirmed stream cleanup completes without another request answer. Unconfirmed acquisition, cleanup or possible fulfillment still fails closed. The listener is removed with its frame responder. Generated normal/private navigation checks keep a separate document unchanged; mismatched and uncertain protocol cases remain covered. See [navigation cancellation evidence](audits/owned-filter-navigation.json). This private startup path is not ordinary filtering activation or package acceptance.

The first full navigation batch passed 119/120 and retained a generic page-load timeout. A route/state diagnostic was added without changing its deadline or assertions; the focused rerun passed with unchanged product code. The initial timeout cause remains unverified in the navigation evidence.

### Native child-frame retirement scope

Generated normal/private cross-process frame-removal cases now verify native child-session disappearance, one remaining scope, an unchanged keeper loader and no scriptlet replay. The shared engine explicitly applies CSP directives only to main-frame requests, as the original Electron adapter also does; child responses continue without acquiring a CSP body stream. The discarded child-stream probe and its diagnostics are retained in [frame-retirement evidence](audits/owned-filter-frame-retirement.json). This is no production behavior change. Unsolicited root-target closure with a pending main-frame stream remains unverified.

### Shared page-filter DOM runtime

`desktop/adblock-frame-runtime.cjs` now holds the existing procedural evaluator and DOM feature/mutation flow as a self-contained browser function. Electron serializes it into the same preload, preserving synchronous first scripts and USER styles before runtime startup and the existing feature IPC contract. Both Electron and Tauri packaging declarations include the shared resource; Tauri's required checksum lists include it. No dependency or helper permission changed.

The reusable runtime returns an idempotent stop operation. Retirement disconnects its observer, clears its timers and queued features, removes the pending load listener, and ignores late feature replies. Generated real normal/private isolated-world cases use the unchanged selector evaluator and real engine output to verify procedural hide/removal, generic and mutation rules, page isolation, observer retirement and late replies. These component checks use DOM styles; they do not replace the separate native USER-style controller proof or establish host transport. See [shared runtime evidence](audits/shared-page-filter-runtime.json).

Tauri's exact-document feature transport, policy/ownership retirement connection and selector-resource startup are still pending. Ordinary application filtering remains disabled. No installed app, data, connections or Keychain were used or changed.

### Owned page-filter transport and retirement

The private owned-browser startup path now connects the shared page runtime through the fixed helper. Only helper.html opens, consumes, answers and closes a runtime. Content requests must match the browser-supplied tab/frame/document identity and split private context. There is no page event listener, external-message handler, public route, arbitrary command or new extension permission. The existing selector dependency is read from its fixed installed path with pinned bytes/hash and included in native required/checksum manifests.

Each document has one outstanding feature request. The relay bounds active runtimes at 2,048 and pending requests at 64, with 5,000 strings per feature kind, fewer than 400 characters per string and 262,144 serialized feature characters. Queue pressure asks the active runtime to retry; closure prevents further retries. Requests expire after 20 seconds. Helpers poll at 50 ms only while runtimes exist. The Node controller rechecks the native scope and captured engine/preferences, uses the existing USER-style insertion/retirement path, deduplicates repeated styles and replies with extended rules only. Private feature values remain in the split context's memory and are not persisted.

Startup and retirement are tracked alongside style cleanup. Stop targets the captured native document, closes its relay, stops its isolated manager and repeats after startup acknowledgement so a late install cannot survive. Only the same exact missing-document/tab errors already observed for styles count as native absence. Unknown effects remain errors. Known scope retirement is not treated as an uncertain protocol effect.

Genuine backend/Chromium cases verify normal/private procedural hide/removal, DOM feature/mutation rules, USER styles over author-important CSS, page isolation, disable/reenable without scriptlet replay, held native feature delivery during retirement, and retirement after a successful install whose acknowledgement is held. No native result is fabricated. Types and all 123 explicit isolated browser/preparation scripts pass; see [owned runtime evidence](audits/owned-page-filter-runtime.json). Ordinary startup activation, authenticated controls, performance and current package/Linux/physical acceptance remain open.
