# Configuration

Settings, where the app keeps its data, and resetting the password. [Back to the README](../README.md).

Everything is optional. Set these in the environment (or in `.env` for Docker Compose, or in `~/.config/hydor.env`
for the service and the desktop apps; on Windows `%USERPROFILE%\.config\hydor.env`).

```mermaid
flowchart TD
    A[How is Hydor started?] --> B[Docker Compose]
    A --> C[Service or desktop app]
    A --> D[By hand or in a script]
    B --> E[.env next to compose.yaml]
    C --> F[hydor.env in .config in your home folder]
    D --> G[The environment of the command]
    F --> H[Desktop app: quit and open it to apply]
```

## Environment variables

The variables, by what they are for:

| Group | Variables |
| --- | --- |
| [Where it listens and where apps open](#where-it-listens-and-where-apps-open) | `HOST`, `PORT`, `APPS_PORT`, `APPS_DOMAIN`, `APPS_ORIGIN`, `PREVIEW_CF_PORT`, `ALLOWED_ORIGINS`, `TAILSCALE_BIN` |
| [Data, sessions and attachments](#data-sessions-and-attachments) | `DATA_DIR`, `DEFAULT_CWD`, `IDLE_STOP_HOURS`, `UPLOAD_KEEP_DAYS`, `UPLOAD_MAX_MB` |
| [The agents' programs and their folders](#the-agents-programs-and-their-folders) | `CLAUDE_BIN`, `CODEX_BIN`, `DISABLE_AUTOUPDATER`, `CLAUDE_CONFIG_DIR`, `CLAUDE_CODE_TMPDIR`, `CODEX_HOME`, `HYDOR_SHELL_TOOLS`, `HYDOR_JOBS_TAGGER` |
| [Search by meaning and Hugging Face](#search-by-meaning-and-hugging-face) | `HYDOR_EMBED`, `HYDOR_EMBED_THREADS`, `HYDOR_EMBED_PYTHON`, `HYDOR_EMBED_MODEL_DIR`, `HF_ENDPOINT`, `HF_TOKEN` |
| [Word suggestions (the Grayling engine)](#word-suggestions-the-grayling-engine) | `HYDOR_SUGGEST`, `GRAYLING_*` |
| [Pictures, video, updates, cloud and the command line](#pictures-video-updates-cloud-and-the-command-line) | `HYDOR_PICTURES_DEVICE`, `HYDOR_FFMPEG`, `HYDOR_FFPROBE`, `HYDOR_UPDATE_FEED`, `HYDOR_CLOUD_REPO`, `HYDOR_CLOUD_FAKE`, `HYDOR_URL`, `HYDOR_TOKEN`, `NO_COLOR`, `FORCE_COLOR` |

### Where it listens and where apps open

![Settings, Use on your phone, served on the tailnet: the address, Stop serving and the QR code to scan with the phone](guide/images/devices-phone-serve.webp)

| Variable | Default | What it does |
| --- | --- | --- |
| `HOST` | `127.0.0.1` (`0.0.0.0` in Docker) | Address to listen on |
| `PORT` | `8790` | Port to listen on |
| `APPS_PORT` | `8792` | Port of the server your web apps are opened at (`0` turns web apps off) |
| `APPS_DOMAIN` | none | A domain whose subdomains lead to that server: each web app then has `<name>.<domain>` as its address, which is also where the links it mails point. Without it they point at `<name>.localhost`, which only this computer knows. Either way an app opens only for someone who opened it from Hydor |
| `APPS_ORIGIN` | none | The address browsers reach that server at, when it is not this computer on `APPS_PORT` (a reverse proxy, a tunnel) |
| `PREVIEW_CF_PORT` | `8443` | Behind Cloudflare (a tunnel, or a name it proxies), previews are at Hydor's own name on this port, which Cloudflare carries to the same tunnel or server; 2053, 2083, 2087 and 2096 work too, `0` turns this off, and `PREVIEW_ORIGIN` wins when set |
| `ALLOWED_ORIGINS` | none | Extra addresses the app is opened at, comma-separated, when a proxy changes the `Host` header. The first is also the address the links the app hands out start with (below) |
| `TAILSCALE_BIN` | `tailscale` on the `PATH`, else where Tailscale's installers put it | The `tailscale` command Use on your phone runs. Named here, it is the only one used |

About `ALLOWED_ORIGINS`:

- The links the first address starts include chat apps' Open in Hydor and links agents give to sessions and pages.
- Without one, they use the Tailscale address while Settings → App → Use on your phone serves the app, else
  `http://127.0.0.1:<PORT>`.
- That Tailscale address needs nothing here: the app keeps it beside these.

### Data, sessions and attachments

| Variable | Default | What it does |
| --- | --- | --- |
| `HYDOR_WEB_DIST` | `dist/web` under the app root | External compiled web assets, resolved to an absolute path at backend startup. Keep the build matched to the backend release and in a trusted, user-owned folder. Changing this requires restarting a backend that supports this option; stock 0.156.0 does not read it. |
| `DATA_DIR` | `~/.hydor` (`~/.web-agent` where an older install made it) | The app's own data (see below) |
| `DEFAULT_CWD` | your home folder (`/workspace` in Docker) | Folder new sessions and terminals start in |
| `IDLE_STOP_HOURS` | `3` | Stop an agent process after this long without activity (`0`: never). History is kept, and it resumes on the next message |
| `UPLOAD_KEEP_DAYS` | `14` | Delete the app's copies of attachments after this many days |
| `UPLOAD_MAX_MB` | `2048` | And keep at most this much of them, oldest deleted first |

### The agents' programs and their folders

| Variable | Default | What it does |
| --- | --- | --- |
| `CLAUDE_BIN` | `~/.local/bin/claude`, else `claude` | The Claude Code executable. One named here is used as it is: the app does not update it |
| `CODEX_BIN` | the Codex installed with the app | The Codex executable. One named here is used as it is: the app does not update it |
| `DISABLE_AUTOUPDATER` | unset (`1` in Docker) | Claude Code's own: `1` turns its updates off, and the app's daily update then leaves your Claude Code alone too (**Update now** in Settings → Accounts → Agent programs still updates it) |
| `CLAUDE_CONFIG_DIR` | `~/.claude` | Where Claude Code keeps its data. Set for the app (or a `HOME` of its own given it), its agents' Claude Code uses it too, so they keep their sign-in and sessions where the app reads them |
| `CLAUDE_CODE_TMPDIR` | your `TMPDIR`, else `/tmp` | Claude Code's own: where it keeps its temporary files (in `claude-<your user id>`). Set here or in your shell, the agents' Claude Code uses it. Unset and where Claude Code can't make that folder (`/tmp` closed to you), the app points it at `tmp/` in `DATA_DIR`, since Claude Code does not start without it |
| `CODEX_HOME` | `~/.codex` | Where Codex keeps its data. Set for the app (or a `HOME` of its own given it), its agents' Codex uses it too |
| `HYDOR_SHELL_TOOLS` | `on` | `0` (or `off`): agents get no `waitfor`, `job`, `edits`, `sym` and `leancheck` commands on their `PATH` and hear nothing about them (below) |
| `HYDOR_JOBS_TAGGER` | `on` | `0`: the helper model is not asked to tag each piece of background work that has no tag, with the broad kind of work it is. Tags given with `job run --tag` or on the page work as before (below) |

About `HYDOR_SHELL_TOOLS`:

- With it off, a goal's check cannot use `leancheck`, and agents' long work is not run as `job` jobs; background tasks
  still show in Jobs.
- By default the app writes a launcher for each command into `shelltools/bin` in `DATA_DIR` at every start, tries it
  once, and puts that folder first on the `PATH` of every session it starts, telling the session about the commands
  that worked (and last on the `PATH` that goal checks run with).
- Sessions already running keep what they started with.

About `HYDOR_JOBS_TAGGER`: by default the helper model is asked when the Jobs section or `job list` shows that work,
once a day at most for each piece, and never for work of a confidential session.

### Behind a proxy

The agents' programs get the environment of your login shell: the app reads it once with `bash -lic` (in a clean environment, as a terminal would start), so what only a `.zshrc` or fish's configuration exports is not seen. Where the proxy variables come from:

- **For one account.** Under each account's row in Settings → Agents → Accounts (the program's own sign-in and each added account) **Environment variables** takes `NAME=value` lines, such as `https_proxy=http://localhost:7890`, `http_proxy=…` and `all_proxy=…`, for example for Codex behind a local proxy. The box is there as soon as the page opens, and opens by itself when an account's sign-in check fails with a timeout or a refused connection; the sign-in dialog has the same box under **Behind a proxy?**. They are kept in the app's database, apply to sessions started after you save, and win over your login shell's environment. The account folders' own variables (`CODEX_HOME`, `CLAUDE_CONFIG_DIR`, `GROK_HOME`), `PATH`, `HOME`, `USER`, `SHELL`, `ANTHROPIC_API_KEY` and `HYDOR_…` can't be set there.
- **For the app's own requests for the account** (Custom's requests to your ChatGPT plan's models, the check of an Anthropic API key, Claude Code's limit resets) the same variables pick the proxy as `curl` does: `https_proxy`, then `all_proxy`, then `http_proxy` for an `https://` address, and `no_proxy` (hosts, domain suffixes, `host:port`, `*`) leaves a host direct. `http://` and `https://` proxies work, with `user:password@`; a `socks5://` one is used by the agent program but not by these requests, which then go direct.
- **With a proxy set**, `no_proxy` and `NO_PROXY` also name `localhost`, `127.0.0.1` and `::1`, after what you wrote, so agents still reach the app's own tools.
- **For everything the app itself requests** (model lists, OpenRouter, web search, reading pages…) the proxy variables the server starts with: `https_proxy` (or `HTTPS_PROXY`), `http_proxy` and `no_proxy`, set in `~/.config/hydor.env` (`%USERPROFILE%\.config\hydor.env` on Windows), which the service and the desktop apps read when they start the server (quit and reopen the desktop app, or restart the service, after changing it), or exported in the shell you start the app from. The same choice as above applies (`https_proxy`, then `all_proxy`, then `http_proxy`; `no_proxy` leaves a host direct), `localhost`, `127.0.0.1` and `::1` always stay direct, and a `socks5://` proxy is not used for these requests. An account's or an endpoint's own proxy comes first for its requests. These variables are for the app's requests only: the agents' programs get the environment above.
- **For one OpenAI-compatible endpoint** (Settings → Agents → Models → Runtimes and endpoints) the endpoint's own **Proxy (optional)**: an `http://` or `https://` address its model list and Custom's requests go through, whatever `no_proxy` says.

### Search by meaning and Hugging Face

| Variable | Default | What it does |
| --- | --- | --- |
| `HYDOR_EMBED` | `on` | `off`: search by meaning starts off on a new install, so the app never sets it up on its own (a test's or a demo's copy); Settings → Memory still turns it on. Once Settings has turned it on or off, that wins |
| `HYDOR_EMBED_THREADS` | half the CPU's cores, at most 4 | Threads memory's search by meaning uses (it runs on the CPU, through ONNX Runtime) |
| `HYDOR_EMBED_PYTHON` | a private environment the app sets up | A Python with ONNX Runtime 1.23+, tokenizers and NumPy to run it with instead |
| `HYDOR_EMBED_MODEL_DIR` | `~/.cache/hydor/mDenseOn-ONNX-<revision>` (`~/Library/Caches/hydor/…` on a Mac, `%LOCALAPPDATA%\hydor\cache\…` on Windows, the data folder in Docker) | Where its model's files are kept (`model_q8.onnx`, `tokenizer.json`, `tokenizer_config.json`, from algoprog/mDenseOn-ONNX on Hugging Face) |
| `HF_ENDPOINT` | `https://huggingface.co` | A Hugging Face mirror to download that model from, and the models of word suggestions; also the Hub that Experiments' Hugging Face Jobs places use, unless a place gives its own address |
| `HF_TOKEN` | unset | The token a Hugging Face Jobs place in Experiments uses when the vault has no key of that name for huggingface.co (the vault's key wins). Only a key of a Hugging Face name (`HF_…`, `HUGGING…`) is read from the environment, and never for a place with its own address |

### Word suggestions (the Grayling engine)

| Variable | Default | What it does |
| --- | --- | --- |
| `HYDOR_SUGGEST` | `on` | `off`: word suggestions never connect to the Grayling engine on this server, and never start it (Settings → Capabilities → Word suggestions says so): for a test's or a demo's copy, where they would otherwise set themselves up the first time a message box got the focus. `GRAYLING=off` does the same, for every program that uses Grayling |
| `GRAYLING_BIN` | the `grayling` program in the platform package that comes with the app (`node_modules/grayling-<platform>-<arch>/bin`), else one downloaded into Grayling's own data folder | The `grayling` program to start when no engine runs: word suggestions' engine, shared by every program on this computer that uses it. Where none is published for the system (musl, 32-bit), build one and point this at it |
| `GRAYLING_INSTALL` | `on` | `off`: the engine's program is never downloaded (a server that must not fetch it; point `GRAYLING_BIN` at one, or use the platform package that comes with the app) |
| `GRAYLING_HOME` | Grayling's own folders (`~/.local/share/grayling`, `~/Library/Application Support/Grayling` on a Mac, `%USERPROFILE%\.grayling` on Windows; its models in your user cache, `GRAYLING_HOME/cache` in Docker) | One folder for everything of the engine: its settings, counts, learning, socket and models. A scratch copy of the app or a test gives it a folder of its own, or a `HOME` of its own, so that it never reaches your engine |
| `GRAYLING_MODEL_DIR`, `GRAYLING_GGUF`, `GRAYLING_LLAMA_SERVER`, `GRAYLING_GPUS`, `GRAYLING_NVIDIA_SMI` | what the engine downloads and finds itself | The engine's own settings, each used as it is (below) |

The engine's own settings in the last row:

- `GRAYLING_MODEL_DIR`: a folder that holds the small model's files, used as it is with no download.
- `GRAYLING_GGUF`: a GGUF file to run as the language model instead.
- `GRAYLING_LLAMA_SERVER`: a `llama-server` of your own (one built for your graphics card, say). Where llama.cpp has no
  ready-made build for the system, word suggestions need it.
- `GRAYLING_GPUS`: the NVIDIA cards learning may use, by number as `nvidia-smi` lists them (`1,3`).
- `GRAYLING_NVIDIA_SMI`: the `nvidia-smi` program it asks.

The older names still work: `HYDOR_SUGGEST_MODEL_DIR`, `HYDOR_SUGGEST_GGUF`, `HYDOR_SUGGEST_LLAMA_SERVER`,
`HYDOR_SUGGEST_GPUS` and `HYDOR_SUGGEST_NVIDIA_SMI`. The app passes them on to an engine it starts under the names
above (one the engine has already wins). `HYDOR_SUGGEST_PYTHON` is gone: the engine fetches the Python it needs for
learning itself.

### Pictures, video, updates, cloud and the command line

| Variable | Default | What it does |
| --- | --- | --- |
| `HYDOR_PICTURES_DEVICE` | the graphics card when there is one they can use | `cpu`: the picture tools (taking backgrounds out, erasing) run on the CPU and set up without ONNX Runtime's NVIDIA build (2.1 GB), leaving the graphics card to other work. Otherwise an NVIDIA GPU runs them through CUDA (the GPUs in `CUDA_VISIBLE_DEVICES` when it is set) and a Mac's through Core ML |
| `HYDOR_FFMPEG`, `HYDOR_FFPROBE` | `ffmpeg`, `ffprobe` on the `PATH` | The ffmpeg programs that take videos' frames and stills (and the pictures of videos in a project's Files) and sounds' lengths and shapes, and voice samples are read with |
| `HYDOR_UPDATE_FEED` | the newest GitHub release's `hydor-mac.json`, `hydor-windows.json` or `hydor-linux.json` | Where a desktop app looks for new versions |
| `HYDOR_CLOUD_REPO` | `https://github.com/algoprog/hydor.git` | Where a cloud box gets Hydor from (Runs on → In the cloud): a fork's repository, cloned at this version's tag |
| `HYDOR_CLOUD_FAKE` | unset | `local`: Settings → Cloud and Runs on → In the cloud also offer a stand-in provider, "Test cloud", whose boxes are Hydor servers from this copy's build on this computer, with no key and no cost: for a demo's or a test's copy, never the app you use |
| `HYDOR_URL`, `HYDOR_TOKEN` | this computer's Hydor, with the command line's own token | For the `hydor` command: another computer's Hydor, by its address and an access token made there (the same as `--server` and `--token`) |
| `NO_COLOR`, `FORCE_COLOR` | colours in a terminal, none when piped | For the `hydor` command: `NO_COLOR` turns its colours off, `FORCE_COLOR` on |
## What it stores

![Settings → Memory: what agents remember about you and your projects](guide/images/memory.webp)

Long `DATA_DIR` paths are supported for session runners on macOS and Linux. Their history and logs stay in the data folder. Connections that exceed the native socket path limit use a private directory beneath the canonical system `/tmp`, independent of `TMPDIR`. That temporary base must be available and protect private child directories; startup refuses to launch work otherwise. Normal session shutdown removes the private endpoint.

In `DATA_DIR`:

| What | Where |
| --- | --- |
| The password hash | `auth.json` |
| The session index and search database | `hydor.db` (`naget-agent.db` or `web-agent.db` in older installs) |
| The agents' programs the app installed | `clients/` |
| Logs of running agents | `runs/` |
| Claude Code's temporary files where `/tmp` can't have them | `tmp/` |
| Attachments waiting to be sent | `uploads/` |
| Files deleted in the file browser | `trash/` |
| The pictures of files shown in a project's Files, kept for a month | `thumbs/` |
| The kept images, videos and sounds with their stills and frames | `media/` |
| The folders the kept notebooks run in | `notebooks/` |
| Notebook kernels and the terminal server | in `DATA_DIR` |
| The `hydor` command's token and its input history | `cli-token` and `terminal-history` |
| Search by meaning's private Python environment (set up a minute after the app first starts, unless it was turned off in Settings → Memory) | `memory/venv` |

Some of it lives elsewhere:

- **Search by meaning's model** goes to Hugging Face's cache (`~/.cache/huggingface`, or `memory/hf` in Docker).
- **Word suggestions' models**, llama.cpp and the small model that learned from what you write belong to the Grayling
  engine, which keeps them in its own folders (`GRAYLING_HOME`; readable by you alone), shared with the other programs
  that use it. What an older version kept in `suggest/` here is brought over to it once.
- **Conversations themselves** stay where the agents write them (`~/.claude/projects`, `~/.codex/sessions`); the app
  only reads them.

### Wiki memory

Wiki memory's files are not in `DATA_DIR`: they are plain Markdown in the wiki folder from Settings → Memory → Wiki
memory.

- It is an absolute path on the computer running Hydor (at first `.wiki` in the task folders' root, `~/Hydor/.wiki`),
  with each project's wiki inside it under `projects/` (or, if you choose that setting, in each project's own folder).
- In Docker, keep it in a folder you mount, so it outlives the container.
- The setting itself, and whether wiki memory is on, are kept in `DATA_DIR`.

## Password

![Settings → App → Password: Change password, and Sign out of this browser](guide/images/app-password.webp)

The password is only for opening Hydor from a web address: a browser on this or another computer, or a phone.

```mermaid
flowchart TD
    A[Need to set or change the password] --> B{Where?}
    B -- Desktop app --> C[Settings → App → Password, Choose or Change password, no current one asked]
    B -- Browser --> D[Settings → App → Password, Change password asks for the current one]
    B -- Forgotten, no desktop app --> E[set-password command]
    B -- First visit to a git, service or Docker copy --> F[Choose it on the first page with the setup link]
    C --> G[Every browser signed out, pause lifted, desktop stays signed in]
    D --> H[Every other browser signed out]
    E --> I[Every browser signed out, paused addresses can sign in again]
```

### In the desktop apps

The desktop apps (Mac, Windows, Linux) never ask for the password: the app signs its own window in over a private
channel with its server, and wrong-password limits never lock it out.

- There is none until you choose one in Settings → App → Password (**Choose a password**).
- **Change password** there asks for no current password.
- Saving or changing it signs out every browser and lifts the pause after wrong passwords, and the desktop app stays
  signed in.
- If you forget it, set a new one in the desktop app: nothing else is lost.
- A browser that reaches a desktop app's server before any password is chosen is told to choose one in the app first.

### In a browser

Change it in Settings → App → Password: **Change password** asks for the current password, then the new one twice, and
signs out every other browser. Copies installed from git, the installer's service or Docker choose it on their first
page, with the setup link.

If you forget it there, or have no desktop app:

```bash
node dist/server/cli.js set-password                                        # without Docker
docker compose exec -it hydor node dist/server/cli.js set-password  # with Docker
```

Either way, every browser is signed out, and addresses paused after ten wrong passwords can sign in again.

### Accounts for other people

![Settings → App → Users: two accounts, a member and a viewer, each with what it has spent against its monthly budget](guide/images/app-users.webp)

That password is the owner's. To let others use the same Hydor, the owner adds accounts in Settings → App → Users.

| An account has | Details |
| --- | --- |
| A username and a password | Of its own |
| A role | Admin, Member or Viewer |
| What it may do | Create projects, use sandboxed agents, run sandboxed commands |
| A monthly AI budget | Its own, checked before each message |
| What it sees | Only the projects, pages, files, folders and sessions it was given |

- The sign-in page then shows a **Username** field; leaving it blank signs in the owner with the password alone.
- An account's password is changed by its person in Settings → My account, or reset by an admin in Settings → Users;
  the `set-password` command above is only for the owner's.
- Accounts are kept in `DATA_DIR`'s database, and each account's agents work in a folder of their own there.

See [Give other people accounts of their own](guide/21-app.md#give-other-people-accounts-of-their-own).

`HYDOR_VAULT_PROVIDER=tauri` selects the separate native Keychain reference file, `vault.key.tauri.sealed`. Protected backends require the native host’s private fork/IPC channel; an environment variable or a generic CLI helper does not authorize vault access. Public production `--vault-helper` and `--backend-lease` entry points are disabled. `HYDOR_VAULT_HELPER` is not a supported production launch configuration.

The windowless native host verifies its signed app bundle and runtime, owns the canonical data directory’s kernel lease, and launches the matching Node server itself. Its server uses normal web authentication and receives only the private vault channel, not desktop/OS-control privileges. Generated-data authentication, account decryption, task persistence and immediate crash recovery passed. Until complete original-key transfer and live handoff are verified, keep using the gated Tauri managed-app workflow and do not start a protected backend directly.

Occupied headless server addresses are refused before opening SQLite. Missing provider, refused sealing/unsealing, failed readback, incomplete original-key coverage and invalid native metadata keep the vault locked without an implicit plaintext fallback. Existing Electron seals stay unchanged. These internal flags do not import keys or authorize a live switch: complete the reviews-idle, backup and verified-handoff requirements first.

`HYDOR_DESKTOP_FLAVOR=tauri` keeps Tauri's login item separate from Electron's: `com.abraham.hydor-tauri.plist` on macOS, `hydor-tauri.desktop` on Linux, and **Hydor Tauri** in Windows' Run key. It does not select the vault provider or authorize a server handoff. The fork's bundled CLI opens its own app rather than starting another backend.


The Tauri candidate’s native recovery import preserves every original vault key. Human-saved recovery files now include retained older keys after the current key; older single-key files are refused when incomplete. Generated-key tests passed complete import, original-seal preservation, readback and refusal to replace an existing native seal. Real recovery files remain human-only; no live key transfer or handoff has occurred.


The candidate’s private native permission bridge inspects macOS Accessibility and Screen Recording access without prompting. Only the existing typed permission requests can open those system prompts/settings. Requests are bounded, expire, and belong to the current backend generation; no new frontend native command is exposed. Headless hosts cannot request permissions. Newer per-application Accessibility APIs are checked for all-application trust when available, with runtime symbol lookup for older macOS compatibility. Screen preflight failure reports unknown. Isolated native tests simulate permission inspection and requests; physical OS permission/overlay/control acceptance remains required before enabling computer control.


The Tauri candidate now reuses Hydor’s desktop notice policy with macOS UserNotifications: explicit authorization/test, status, session replacement/removal, delivered-history clicks, foreground suppression and in-app fallback. Device notification commands have their own trusted-app route scope; file/control commands retain their explicit capability list, and shared/forwarded/API pages and auxiliary windows receive neither. Headless hosts use web notifications. Automated acceptance uses a simulated native center; real permissions, Focus/Dock behavior and actual system delivery remain physical release gates.

The macOS Tauri candidate now handles downloads from the app UI with a native Save dialog, including authenticated files and blob exports. It never auto-opens a saved file or silently removes an existing destination. The session browser keeps its existing backend download workflow. Automated acceptance saves generated files only under temporary scratch data; physical Save-dialog acceptance is still required before installation.

The managed Tauri backend loads your login-shell environment and then `~/.config/naget-agent.env` and `~/.config/hydor.env`, in that order, matching the desktop configuration. Custom agent executables, profiles, connection variables and proxies stay private to the backend. The app pins its approved data directory, loopback host, port and bundled web assets; a conflicting `DATA_DIR` refuses startup. Node startup hooks and native loader overrides are removed before starting the private supervisor and backend. Scratch runs never source login profiles or either configuration file.

The Tauri GUI and headless backend now report `channel: fork-review`, skip stock feed checks and timers, refuse update/install/later through the stock routes, and keep automatic updates off without rewriting the saved Electron rollback preference. General displays fork build review status rather than a stock update offer. The guide's update image uses generated local metadata; native-workspace verifies the actual packaged backend/UI separately.

The fork protects saved source-control accounts with the existing vault. A first unlocked read migrates a legacy account record atomically; failure preserves it. Older Electron/backend versions do not understand this protected account store. Before a handoff, retain a compatible cold backup and complete recovery file; rollback restores the matching data and key material before starting the old app. Do not run both versions on the same data folder. Migration does not sanitize earlier database history or existing backups.

The owned Tauri Personal Browser now connects over inherited Chromium debugging pipes, with a bounded protocol handshake and no debugging TCP listener. Fresh automation browsers retain their existing WebSocket transport; reviewed named task profiles use private pipes. Extension-management capability remains an explicit internal option pending integration and permission review; this transport foundation alone does not enable the extension toolbar. See `docs/audits/owned-browser-private-pipe.md`.


Reviewed task extensions use the existing named-profile path and automation credential policy with a sandboxed full Chromium, an inherited debugging pipe and a filtered child environment. Only verified snapshot receipts explicitly permitting agent use are loaded; legacy CLI extension paths are refused. Runtime synchronization unloads revoked task copies without stopping a healthy profile. The generated real-browser regression checks the normal user-navigation grant, immutable copies, fresh/private exclusion, live revocation and persistence of a generated HTTP-only cookie across a real process restart. This uses mocked managed ownership at its unit boundary; native packaged UI, physical and live-data handoff acceptance remain separate gates.

Synchronization and global revocation attempt every running owned profile even when an earlier controller fails. The generated two-profile regression preserves the failing before-state and checks that peer extensions are unloaded before the error is returned.

Normal owned Chromium shutdown keeps the process registered until exit and permits up to five seconds for state writes after the protocol closes. The deadline still bounds an unresponsive process. Extension-controller security failures explicitly request immediate shutdown; unexpected protocol loss retains its immediate stop. Generated process/protocol regression distinguishes normal profile writes from security shutdown.

Reviewed named task profiles recognize the existing private headless native-vault host identity as well as the GUI host marker. The Tauri flavor, active IPC, explicit fixed-copy consent, full sandboxed Chromium and inherited pipe remain required. Personal Browser/window capabilities are unchanged. The generated headless supervisor check runs the full HTTP backend with normal setup/login, refuses every native vault operation and verifies no plaintext fallback; it proves extension execution/revocation without claiming Keychain or unlocked-connection acceptance.


Personal Browser extension status reuses the existing script-disabled hidden-target leases and reads only fixed Chrome action getters from the approved copy’s manifest context. Requests are serialized, bounded and checked against the selected page’s owner, document, native visibility and approval before and after the read. Text, title and RGBA values are bounded before private protocol transfer and validated afterward. Explicit user selection updates Chromium’s active tab; a status read never activates a tab or invokes an action. The shared toolbar performs one read on document/approval changes, then polls sequentially once per second while visible, aborting obsolete generations. Private, loading, sleeping, agent-controlled and headless/shared contexts receive no personal badge status. This adds no native command permission or task-extension grant.
