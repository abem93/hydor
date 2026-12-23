# Installation

How to run Hydor as a desktop app (Mac, Windows, Linux), with Docker or as a service of your user, and keep it up to
date. [Back to the README](../README.md).

Pick the way that fits where you want it to run:

```mermaid
flowchart TD
    A[Where should Hydor run?] --> B{A computer you sit at}
    A --> C{A server or a hosting service}
    B -- Mac --> D[The Mac app]
    B -- Windows --> E[The Windows app]
    B -- Linux --> F[The Linux app]
    C -- Docker available --> G[With Docker]
    C -- A hosting service --> H[On a cloud service]
    C -- Linux with Node.js and no Docker --> I[Without Docker - the installer]
    I --> J[Runs as a systemd user service]
```

| | Mac app | Windows app | Linux app | Docker | Installer |
| --- | --- | --- | --- | --- | --- |
| Runs on | macOS 12 or newer | Windows 10 or 11 (x64) | Linux, x86-64 or ARM64 | Linux, or macOS and Windows with Docker Desktop | Linux |
| Brings its own Node.js | Yes, and tmux | Yes | Yes, and tmux | In the image | No: Node.js 22.12 or newer, git, tmux, a compiler |
| Starts with the computer | At login (**Start when this computer starts**) | At sign-in to Windows | At login | The restart policy `unless-stopped` | At boot, as a systemd user service |
| Updates | By release, itself | By release, itself | By release, itself (`.deb`: asks for your password) | A newer image | Checks daily, installs itself |
| First password | None: the app signs itself in | None | None | Setup link from the log | Setup link it prints |

## Requirements

- **A subscription for at least one agent:** a Claude plan (Pro, Max, Team or Enterprise) or an Anthropic Console
  account for Claude Code, a ChatGPT plan for Codex, a Grok plan for Grok Build, or a Google AI plan for Antigravity
  CLI. You sign in from the app.

### The system

| For | You need |
| --- | --- |
| The Mac app | **macOS 12 or newer** (Apple silicon or Intel) |
| The Windows app | **Windows 10 or 11** (x64), with [Git for Windows](https://git-scm.com/download/win) |
| The Linux app, Docker or the installer | **Linux**, x86-64 or ARM64, for the Linux app (a system from 2022 or later: Ubuntu 22.04, Debian 12, Fedora 36, RHEL 9 or newer), Docker or the installer |

- With a desktop app or Docker, nothing else (the apps bring their own Node.js, and tmux on a Mac and on Linux).
- On Linux with the installer: Node.js 22.12 or newer, `git`, `tmux`, a C/C++ toolchain for the native modules
  (`build-essential` and `python3` on Debian or Ubuntu), and
  [Claude Code](https://docs.anthropic.com/en/docs/claude-code) if you want it (Codex is installed with the app).

### The browser agents use

The browser agents use needs a Chromium only outside the desktop apps: they bring their own, built into the app, and use
it by default (your own browser, on the Browser page, is part of the desktop apps and uses it).

- With Docker or the installer, a Chrome or Chromium on the computer is used when there is one.
- Settings → Browser can download Chrome for Testing (about 170 MB) when there is not.
- The Docker image has its own.

### Search by meaning

Search by meaning (memory and what you keep, found by what they mean, as well as by their words) is on unless you turn
it off in Settings → Memory, and sets itself up a minute after the app first starts.

- It needs Python 3.10 or newer (or [uv](https://docs.astral.sh/uv/), which brings its own; the Docker image has
  Python), about 2 GB of disk (6 GB with an NVIDIA GPU) and a 1.2 GB model download, once.
- Without them, everything is found by its words alone.

### Optional: TeX Live

[TeX Live](https://tug.org/texlive/) typesets LaTeX documents in Pages, with bubblewrap to keep it in a sandbox of its
own (on Debian or Ubuntu `sudo apt install texlive-latex-extra texlive-xetex latexmk poppler-utils bubblewrap`;
LuaLaTeX runs only in that sandbox).

- **In Docker.** The image leaves TeX out. Build it with `--build-arg LATEX=true` to add it (about 560 MB more; pdfLaTeX
  and XeLaTeX), or `LATEX=full` for every template (about 1.7 GB more).
- **Some templates need more.** Some of New → LaTeX's templates need more of TeX than that (the editor offers only those
  it can typeset, and says what to install for the others):
  - **IEEE paper** (IEEEtran), **ACM paper** (acmart) and **Springer LNCS paper** (llncs): on Debian or Ubuntu
    `sudo apt install texlive-publishers`, and `texlive-fonts-extra` too for the ACM paper's fonts; on Fedora
    `sudo dnf install texlive-ieeetran texlive-acmart texlive-llncs`; with TeX Live from tug.org,
    `tlmgr install ieeetran acmart llncs`.
  - **CV or résumé** (moderncv) needs `texlive-fonts-extra` on Debian or Ubuntu for its icons; **Beamer slides**,
    **Homework** and **Poster** come with `texlive-latex-extra`.
  - On a Mac, [MacTeX](https://tug.org/mactex/) has them all (BasicTeX does not: New → LaTeX names what it lacks).
    On Windows, [MiKTeX](https://miktex.org/) can use its configured automatic installer when a document is first
    typeset, so every template is offered; TeX Live for Windows has them all.
- **Missing packages during compilation.** Hydor tries to install a missing TeX class or package and recompiles in the
  same sandbox.
  - On Debian or Ubuntu it uses known TeX bundles and, when available, the TeX file index; on Fedora it uses DNF.
  - These system installs require existing noninteractive install permission.
  - With native TeX Live on macOS and Linux, including BasicTeX, Hydor uses `tlmgr` in user mode. MiKTeX uses its
    configured automatic installer.
  - If a project file is missing or an install cannot finish, the editor still shows a diagnostic.

### Optional: ffmpeg

[ffmpeg](https://ffmpeg.org/) (`sudo apt install ffmpeg`) takes a video's frames (a project's Files show one as a
video's picture; its title and description are written from them), stills of videos, and a sound's length and shape;
and it reads voice samples in any format (without it, WAV and MP3 only).

- Without it, a video's description comes from the words it was made from.
- The Docker image has it (`--build-arg FFMPEG=false` leaves it out).

## The Mac app

![Welcome to Hydor, with a glass Ω filled with water](guide/images/app-tour.webp)

1. Download `Hydor-<version>-arm64-mac.dmg` (Apple silicon) or `…-x64-mac.dmg` (Intel) from the
   [Releases page](https://github.com/algoprog/hydor/releases/latest).
2. Open it and drag **Hydor** to **Applications**.
3. Open it from there: its window opens straight on the welcome tour, which does the rest.
4. Until the releases are signed with an Apple Developer ID, macOS asks the first time whether to open an app from an
   unidentified developer: right-click the app, choose **Open**, then **Open** again (or **System Settings → Privacy &
   Security → Open Anyway**).
5. macOS also asks once whether Hydor may send notifications: allow it to get one when a session finishes or needs you
   (**System Settings → Notifications → Hydor** sets how they show).
6. Near its end the tour asks **Use it on your phone too?** (in every desktop app): **Set it up** opens Settings → App →
   Use on your phone, which serves the app to your own devices with Tailscale; **Not now** skips it
   ([remote access](remote-access.md)).

The desktop apps never ask for a password: they sign their own window in by themselves, and you choose one later
(Settings → App → Password) only to open Hydor from a browser or your phone. Opened from the disk image or the Downloads
folder, the app offers to move itself to Applications, where it can update itself.

### How it runs

The app runs the server inside it, with the Node.js and tmux that come with it, and shows Hydor in its own window.

- **Closing the window** leaves Hydor running in the Dock and menu bar. Click the Dock icon to reopen the window,
  or right-click it and choose **Quit**. The menu bar still offers **Open Hydor**, **Open in Browser**, **Settings…**
  and **Quit Hydor**. Other devices can still connect while Hydor is running (see [Remote access](remote-access.md)).
- **At login.** It opens in the background when you log in (Settings → General → **Start when this computer starts**).
- **Sleep.** While agents work, and from a few minutes before a scheduled task is due until it starts, it keeps the Mac
  from going to sleep by itself (Settings → General → **Keep the computer awake**); the screen may still turn off, and
  closing the lid still puts it to sleep.

### Quick ask

**Quick ask** (⇧⌘Space, or **Quick Ask** in the icon's menu; Settings → General → **Quick ask** changes the keys) opens a
small window over any app to ask an agent, even with the main window closed.

- Its **Screenshot** chip needs the Screen Recording permission (the app says so and macOS asks).
- **Selected file** asks macOS once to let Hydor control the Finder (System Settings → Privacy & Security → Automation).

### Good to know

- Sessions run as you, with your `~/.claude` and `~/.codex`, and with the `PATH` your login shell sets up, so the
  programs you installed with Homebrew or npm are found.
- The `hydor` command is on your PATH once the app has started from Applications (see [The hydor
  command](#the-hydor-command)); open a new Terminal window for it.
- Its data is in `~/.hydor`, as on Linux. Settings such as `PORT` or `DATA_DIR` go in `~/.config/hydor.env`, one
  `NAME=value` per line; quit and open the app to apply them.
- The server's log is in `~/Library/Logs/Hydor/server.log` (**Help → Show the Server Log**).
- **Quit Hydor** stops the server; running agents carry on and are picked up again the next time it opens.
- Not in the Mac app yet: **Run code** steps in apps need Linux's bubblewrap. The agent sandbox works on the Mac (it uses
  Seatbelt, which comes with macOS).

### Computer use

Agents can see your Mac's screen and use its mouse and keyboard, once you turn it on in Settings → Computer use and give
Hydor macOS's Accessibility and Screen Recording permissions (its **Allow…** buttons ask).

- Each session asks you first; a glow lines the screen while an agent works, and **Esc** (or **Stop** in the menu bar, or
  ⌘⇧Esc) stops it.
- The permissions carry over when the app updates: macOS ties them to the app's signature, and every version since 0.28.1
  is signed with the same certificate.
- Coming from an earlier version, give them once more: **Allow…** clears the old switch first.

## The Windows app

1. Download `Hydor-<version>-x64-win.exe` from the [Releases page](https://github.com/algoprog/hydor/releases/latest)
   and run it: it installs Hydor for your account (no administrator needed), adds it to the Start menu and the desktop,
   and opens it on the welcome tour, with no password to choose (see the Mac app above).
2. The installer is not signed yet, so Windows SmartScreen may say it protected your PC: choose **More info**, then
   **Run anyway**.
3. Install [Git for Windows](https://git-scm.com/download/win) as well: agents run their commands in its bash, as Claude
   Code does on Windows, and the app's terminals open it too (PowerShell without it).

### How it runs

The app runs the server with the Node.js that comes with it, and shows Hydor in its own window.

- **Closing the window** keeps it running, with its icon in the notification area of the taskbar: click it to open Hydor,
  or right-click it for **Open in Browser**, **Settings…** and **Quit Hydor**.
- **At sign-in.** It opens in the background when you sign in to Windows (Settings → General → **Start when this computer
  starts**).
- **Sleep.** It keeps the PC from going to sleep by itself while agents work and before scheduled tasks, as the Mac app
  does (**Keep the computer awake**).
- **Quick ask** (Ctrl+Shift+Space, or **Quick Ask** in the icon's menu in the notification area; Settings → General →
  **Quick ask** changes the keys) opens a small window over any app to ask an agent. If another app has the shortcut,
  Settings says so and offers a free one. **Selected file** reads what File Explorer has selected through PowerShell.

### Good to know

- Sessions run as you, with your `%USERPROFILE%\.claude` and `%USERPROFILE%\.codex`, and the environment Windows gives
  your apps (your `PATH`).
- Its data is in `%USERPROFILE%\.hydor`. Settings such as `PORT` go in `%USERPROFILE%\.config\hydor.env`, one
  `NAME=value` per line; quit and open the app to apply them.
- The server's log is in `%APPDATA%\Hydor\logs\server.log` (**Help → Show the Server Log**: press Alt for the menu).
- Each version runs from a copy of itself in `%LOCALAPPDATA%\Hydor\runtime`, made the first time it opens, so agents keep
  running through updates (Windows cannot replace files a program uses); copies nothing runs from any more go.
- Windows has no tmux: the app keeps the terminals itself, and they close when it quits.
- Not in the Windows app yet: **Run code** steps in apps (they need Linux's bubblewrap), local voice transcription, and
  the figures on the System page.

### Computer use

Agents can see your PC's screen and use its mouse and keyboard, once you turn it on in Settings → Computer use (nothing
to allow in Windows).

- Each session asks you first; a glow lines the screen while an agent works, and **Esc** (or **Stop** from the icon in
  the notification area) stops it.
- Programs running as administrator are out of its reach.

## The Linux app

1. Download the package from the [Releases page](https://github.com/algoprog/hydor/releases/latest) and install it:
   - **Ubuntu, Debian and systems like them:** `Hydor-<version>-amd64.deb` (`-arm64.deb` on ARM).
     ```bash
     sudo apt install ./Hydor-*-amd64.deb
     ```
   - **Any other system (Fedora, Arch, openSUSE…):** `Hydor-<version>-x86_64.AppImage` (`-arm64.AppImage` on ARM),
     made executable and opened.
     ```bash
     chmod +x Hydor-*.AppImage && ./Hydor-*.AppImage
     ```
2. Either way its window opens on the welcome tour, with no password to choose (see the Mac app above).

Like the Mac app, it brings its own Node.js and tmux, shows Hydor in a window of its own, keeps running in the system
tray when the window is closed, and opens in the background when you log in.

- It keeps the computer from going to sleep by itself while agents work and before scheduled tasks (**Keep the computer
  awake**; it asks your desktop, as GNOME's and KDE's power settings allow).
- The app installed as a service (below) leaves sleep to your system.

### Good to know

- Its data is in `~/.hydor`, settings go in `~/.config/hydor.env`, and the server's log is in
  `~/.config/Hydor/logs/server.log`.
- The AppImage runs its server from a copy in `~/.local/share/Hydor/runtime`, so agents keep running after it closes or
  updates. Keep it in a folder you can write to (your home folder, say) so it can update itself.
- The `.deb` updates with your password: once a new version has downloaded, **Restart to Update** asks for it, and the
  app opens again as the new version.
- The tray icon needs a desktop with a system tray (GNOME needs the AppIndicator extension, which Ubuntu has); without
  one, open Hydor again from your applications to get its window back.

### Quick ask

Quick ask (Ctrl+Shift+Space, changeable in Settings → General → **Quick ask**) opens a small window over any app.

- On an X11 session the shortcut works in every app.
- On Wayland the desktop may refuse system-wide shortcuts, or let them work only while one of Hydor's windows has the
  keys: Settings says so, and **Quick Ask** in the tray icon's menu opens it.
- Linux file managers cannot say what is selected, so **Selected file** takes the files you copied with Ctrl+C, or one
  you choose.
- On Wayland, **Screenshot** may ask for the desktop's screen-sharing permission first, or be refused.

### Computer use

Settings → Computer use: agents can see the screen and use the mouse and keyboard on an X11 (Xorg) desktop, with Python 3
and the XTest library (`libxtst6`, which the `.deb` brings).

- On a Wayland desktop, as GNOME and KDE are on most systems now, apps cannot see or use the others, so computer use
  needs an X11 session (on Ubuntu, the gear on the login screen → **Ubuntu on Xorg**).
- A glow lines the screen while an agent works (on desktops that composite their windows), and **Esc** (or **Stop** in
  the tray) stops it.

## With Docker

The image is published as [`algoprog/hydor`](https://hub.docker.com/r/algoprog/hydor) for `linux/amd64` and
`linux/arm64`, so it runs with Docker on Linux and with Docker Desktop on macOS (Intel or Apple silicon) and Windows.

1. Pull it and run it:
   ```bash
   mkdir -p workspace                                        # the folder the agents work in
   docker run -d --name hydor --restart unless-stopped -p 127.0.0.1:8790:8790 \
     -v hydor-home:/home/node -v "$PWD/workspace:/workspace" algoprog/hydor
   docker logs hydor | grep setup                      # your one-time setup link
   ```
2. Open the setup link from the log (`http://localhost:8790/setup?token=…`), choose a password, and the welcome tour
   sets up what you want to use: Claude Code, Codex, models or other agents.

### If your user id is not 1000

The published image runs the agents as user id 1000, the first user on most Linux systems. If yours is another
(`id -u`), build the image yourself so the files the agents create in your folders are yours; on macOS and Windows,
Docker Desktop takes care of this. To build it, from a clone of the repository:

```bash
git clone https://github.com/algoprog/hydor hydor && cd hydor
printf 'UID=%s\nGID=%s\n' "$(id -u)" "$(id -g)" > .env   # files the agents create will be yours
mkdir -p workspace                                        # the folder the agents work in
docker compose up -d --build                              # without --build: the published image
docker compose logs | grep setup                          # your one-time setup link
```

Then open the setup link as in step 2 above.

### Starting again and updating

It starts again with the computer as long as Docker does (the restart policy `unless-stopped`; Docker Desktop has a
setting to start when you sign in).

To move to a newer image:

- `docker pull algoprog/hydor`, then remove the container and run it again. The `hydor-home` volume keeps your data; one
  made before the rename is called `naget-agent-home`, so give that name instead.
- Or `docker compose pull && docker compose up -d`.

### What the container keeps

| Path in the container | What | Default in `compose.yaml` |
| --- | --- | --- |
| `/workspace` | The folders the agents work in | `./workspace` (set `WORKSPACE=/path/to/your/code` in `.env`) |
| `/home/node` | Agent sign-ins, settings and history, and the app's data | the `agent-home` volume |

To use your existing logins and history from this computer instead, mount `~/.claude`, `~/.claude.json` and `~/.codex`
into `/home/node`. Mount your projects at the **same path** they have on the host, so sessions started outside the
container can be continued inside it.

Inside the container, the container itself is the boundary around the agents. Codex's own sandbox can't start there
(containers block the Linux namespaces it needs), so the app makes *Full access* the default for Codex and says why in
the mode menu. Claude Code's permission prompts work as usual.

## On a cloud service

The README's buttons run the public Docker image (`algoprog/hydor`) on a hosting service, billed to your account there.
Each makes one web service on port 8790, checked at `/api/health`:

| Service | What it makes | Keeps your data? |
| --- | --- | --- |
| **Render** (`render.yaml`) | A Starter service with a 10 GB disk at `/home/node` | Yes: your settings, sessions and agents' sign-ins stay through restarts and updates |
| **DigitalOcean App Platform** (`.do/deploy.template.yaml`) | A 1 vCPU / 2 GB app | No: App Platform has no lasting disk, so everything starts afresh when the app is redeployed. For a lasting copy, run the image on a Droplet as in [With Docker](#with-docker) |
| **Koyeb** | The image as it is, on a small instance | Without a volume it also starts afresh when redeployed |

1. When it is up, find the line `No password set yet. Open http://…/setup?token=…` in the service's logs.
2. Open `/setup?token=…` at the address the service gives you, and choose a password.

The service's address is served over HTTPS, so phones can use it at once. The app updates when the service pulls
`algoprog/hydor:latest` again (a redeploy).

## Without Docker

1. Clone the repository and run the installer:
   ```bash
   git clone https://github.com/algoprog/hydor hydor && cd hydor
   ./install.sh
   ```
2. Open the setup link it prints (`http://localhost:8790/setup?token=…`), choose a password, and the welcome tour does
   the rest.

The installer checks what it needs (Node.js 22.12+, git, tmux, a compiler), installs the dependencies, builds the app
and runs it as a systemd **user** service that starts at boot: no root needed.

- **Without cloning first:** `curl -fsSL https://raw.githubusercontent.com/algoprog/hydor/main/install.sh | bash`
  clones into `~/hydor`, or updates a copy from before the rename in `~/naget-agent` (or `HYDOR_DIR`; `HYDOR_REPO`
  installs from another copy).
- **Options:** `PORT=…` picks another port; `NO_SERVICE=1` only builds, and then `npm start` runs it.
- Sessions run as the user who runs the server, with that user's `~/.claude` and `~/.codex`.

## The service

```bash
node dist/server/cli.js service status      # is it running
node dist/server/cli.js service logs        # its recent log
node dist/server/cli.js service uninstall   # stop it and remove the unit (your data stays)
node dist/server/cli.js service install     # put it back
```

Settings such as `PORT`, `HOST`, `DATA_DIR` or `ALLOWED_ORIGINS` go in `~/.config/hydor.env`, one `NAME=value` per line.

- **From your phone.** To reach the app from your phone, Settings → App → Use on your phone serves it with Tailscale and
  accepts its address by itself, with nothing to put in that file ([remote access](remote-access.md)).
- **Restarts.** Restarting the service never interrupts a running agent: the server reconnects to it.
- **Out of memory.** A program an agent started that runs out of memory is ended alone, and the app goes on
  (`OOMPolicy=continue`; a service installed before 0.45.0 gets it from `node dist/server/cli.js service install`).

### Starting at boot

**Start when this computer starts** (Settings → General) is on by default: the service starts at boot, even before
anyone logs in, and comes back if it stops.

- A copy started by hand (`npm start`) from a git clone sets up this service the first time it runs, with the settings
  it was started with; turn the switch off to keep it from starting at boot.
- A copy being tried out never does: one in a temporary folder, with its data in one (`DATA_DIR=/tmp/…`), or started by
  an agent.
- With Docker, the restart policy decides instead; with a system service of your own, its `systemctl enable` does.

If you missed the setup link, `node dist/server/cli.js setup-token` prints the token, to use as `/setup?token=<token>`.

## The hydor command

The installer links `hydor` into `~/.local/bin` when that folder is on your PATH (it says so; otherwise run
`bin/hydor.mjs` in Hydor's folder, or link it yourself), and the Docker image has it in `/usr/local/bin` (`docker exec
-it hydor hydor`).

It is Hydor in a terminal:

- `hydor` talks to an agent in the folder you are in.
- `hydor run "…"` runs one request for a script.
- `hydor help` lists the rest: it does everything the app does, with a command for each part (`hydor sessions`,
  `hydor projects`, `hydor memory`, `hydor settings`…). The [guide](guide/27-terminal.md) says how it works.

For Tab completion in bash, zsh or fish, run `hydor completion install` once and open a new terminal: it writes the
script where your shell looks for it and, for zsh and for bash without bash-completion, adds one line to your `.zshrc`
or `.bashrc`. `hydor completion bash` (or `zsh`, `fish`) prints the script instead.

### In the desktop apps

**The desktop apps** put the command on your PATH by themselves, at every start, with no password and nothing shown. The
command runs the app's own Node.js, and opens the app when it is closed; inside the app, `hydor update`,
`hydor service install` and `hydor serve` say the app does that itself.

- **Mac:** a link to `hydor` in `~/.local/bin`, `~/bin`, `/usr/local/bin` or `/opt/homebrew/bin`, the first that is on
  your PATH and yours to write to.
  - When none is, it links it in `~/.local/bin` and adds one line, marked as Hydor's, to your shell's startup file
    (`~/.zprofile` for zsh) so that folder is on your PATH. Open a new Terminal window afterwards.
  - It does nothing from the disk image or before the app is in Applications.
- **Linux (AppImage and `.deb`):** a small file `hydor` in the same folders (and the same startup-file line), which the
  app writes again at each start so that it follows the version that runs.
  - If a `hydor` that is not Hydor's is on your PATH already (the installer's link to a checkout), it leaves everything
    as it is.
- **Windows:** `hydor.cmd` in `%LOCALAPPDATA%\Microsoft\WindowsApps`, which is on your PATH by default on Windows 10 and
  11; otherwise in `%LOCALAPPDATA%\Hydor\bin`, which it adds to your user Path (once, keeping what is there). Open a new
  terminal window afterwards.

### The maintenance commands

The maintenance commands on this page work under the same name: `hydor service status`, `hydor setup-token`,
`hydor update`, `hydor app …` are `node dist/server/cli.js …` written short; both keep working.

- When nothing answers on this computer, `hydor` starts the server in the background (its output goes to
  `logs/terminal-server.log` in the data folder) and leaves it running.
- `hydor serve` runs it in the foreground instead, as `npm start` does.

## Apps from the command line

With Hydor running, the `app` commands work on your apps through its API, with a key of their own (Settings → Machines
lists it as “This computer’s command line”):

```bash
node dist/server/cli.js app new "Reading list"   # an app, and its folder of files to write in any editor
node dist/server/cli.js app dev reading-list     # each change saved in its folder, tried on its examples
node dist/server/cli.js app try reading-list     # try its examples once (exit 1 when a check fails)
node dist/server/cli.js app export reading-list  # one file (.hydor-app) to carry to another computer
node dist/server/cli.js app import reading-list.hydor-app   # says what it will do, then installs it
```

`app help` lists them all. `PORT`, or `HYDOR_URL`, says where Hydor is.

## Updates

![The Startup and updates group: starting with the computer and the version row, with Check now and Release notes](guide/images/app-updates.webp)

### The desktop apps

A minute after one opens and then every 4 hours, it looks at the newest release on GitHub.

```mermaid
flowchart TD
    A[A minute after opening, then every 4 hours] --> B{Newer release on GitHub?}
    B -- no --> A
    B -- yes --> C[Downloads the build for your system at once]
    C --> D[Checks it against the release's checksum]
    D --> E[Notification and a note in every open page that counts down a minute]
    E -- Restart now --> F[Opens the new version in place of the one you run]
    E -- Later --> G[Put off for 4 hours]
    G --> E
```

- **The download** is checked against the release's checksum (and, for a signed Mac app, that the same developer signed
  it).
- **A download that breaks off** (the computer asleep, the connection dropped or quiet for a minute) carries on from
  where it stopped; one that gets no further for a couple of minutes keeps what it has and tries again an hour later.
- **Installing.** **Restart to Update** in the menu of its icon (the menu bar, the notification area, the tray) installs
  it whenever you like. Running agents carry on.
- **Update automatically off** (Settings → General): nothing downloads by itself. Settings says a version is out, and
  **Update now** installs it.

| App | How its update goes |
| --- | --- |
| **Mac** | If the new version's server does not start, the app goes back to the version before by itself, says why in Settings → General, and leaves that version for **Update now**. It needs to be in a folder you can write to (Applications is): opened from the disk image, it can't update |
| **Windows** | The new version's installer runs without its window, installs over the app and opens it again |
| **Linux** | An AppImage replaces its own file, and goes back to the version before if the new one does not start. The `.deb` asks for your password to install, so a version that downloaded by itself waits for **Restart to Update** |

**Every desktop app** updates without a sign-in: one left on the sign-in page still updates itself (the server downloads
and installs on its own timer, or **Restart to Update** in the menu of its icon), and the new version opens signed in,
with all its data.

### Copies installed from git, the service and Docker

A copy installed from git checks for a newer version once a day and installs it by itself after 5 hours without a
message from you, at most once a day. Agents can be at work meanwhile: they carry on through the restart.

- Settings → General shows what is out, has **Update now** for updating at once, and a switch to turn the automatic
  updates off.
- While it updates, the version row shows the step it is on with a percentage, a bar and about how long is left (a note
  in the corner of every other page too, for one started with Update now).
- This works for the installer's service and for Docker, which both start the server again after it exits.
- A server started by hand (`npm start`) only checks; update it with `git pull && npm ci && npm run build` and start it
  again.

With the service, the same from a terminal:

```bash
node dist/server/cli.js update   # pull, build, restart the service; running agents carry on
```

The Docker container updates the copy of the app inside it. Rebuilding the image (`docker compose up -d --build`) starts
again from your clone of the repository, so `git pull` before you do.

### An update stuck on a rewritten history

Hydor's history on GitHub was rewritten in version 0.78.0. A copy installed from git or Docker before then can't update
itself past it (its update stops with "Not possible to fast-forward, aborting."), so update it once by hand, in the way
it was installed; from then on it updates by itself again:

```bash
# Installed with the installer: run it again (add HYDOR_DIR=/that/folder before bash for a folder of your own)
curl -fsSL https://raw.githubusercontent.com/algoprog/hydor/main/install.sh | bash
# Docker: the new image, in the folder with your compose.yaml (what the app keeps is in its volume)
docker compose pull && docker compose up -d
# A git clone of your own, in its folder; then start the app again
git fetch && git reset --keep @{u} && npm ci && npm run build
```

`git reset --keep` keeps the files you changed and stops before it would overwrite one; commits of your own need
`git rebase --onto` instead. Newer copies handle a rewritten history by themselves: Update now (and
`node dist/server/cli.js update`) moves a copy with no commits of its own to the new history.

### The agents' programs

The agents' programs keep up to date as well, however the app runs: once a day Claude Code, Codex, Gemini CLI and the
others are brought to their newest version, the app's own copies with npm and yours with their own updater
(`claude update`, `codex update`…), and a new version that does not work the way the sessions use it is undone.

- Settings → Accounts → Agent programs has **Update now** and a switch to turn this off. If a Codex update failed, use **Update now** to retry. Hydor checks the version of the executable it runs and installs the package for your platform even if npm normally skips optional dependencies.
- The Docker image's Claude Code is left to the image (it sets `DISABLE_AUTOUPDATER=1`, and it is installed for all
  users).

### Older names

The app was called Naget Agent before version 0.20, and Agent Console before 0.5. Installs from then keep working as they
are:

- The service keeps its name (`naget-agent` or `agent-console`).
- The data stays in `~/.naget-agent` or `~/.web-agent`, the folders it made stay in `~/Naget` and `~/naget-apps`.
- `~/.config/naget-agent.env` and `~/.config/agent-console.env` are still read, and so are settings named `NAGET_…`
  (now `HYDOR_…`).
- With Docker the service is now named `hydor`, so rebuild with `docker compose up -d --build --remove-orphans` (your
  data volume stays).

After updating, run `hydor completion install` again to refresh an installed shell script. Completion supports the Bash included with macOS as well as zsh and fish.

The full macOS Tauri app retains Hydor’s development-preview and web-app servers (ports 8791 and 8792 by default). Only isolated scratch verification disables these additional listeners. Normal startup loads your login-shell settings and Hydor environment files for the private backend, including custom agent profiles, connection variables and proxies. Scratch checks ignore those sources. The approved data directory, loopback listener and bundled web assets stay fixed; a conflicting data-directory setting stops startup.

The Tauri candidate includes native recording-purpose declarations and an explicit policy for new WebKit media requests: authorized app and Quick ask windows use the browser prompt, while other views and scratch checks are denied. Hardware recording acceptance remains pending.

The macOS Tauri preview adds a menu-bar icon for opening Hydor, Quick Ask, the browser and settings, checking the General update page, stopping active computer control and quitting its owned backend. Automatic Tauri updates remain a release gate. Login autostart reuses General and a separate Tauri login item; preview builds leave it off by default.

Fork updates use a pinned upstream source baseline, per-change applicability review and separate Tauri review artifacts. Stock Electron publishing is disabled in the fork; automatic Tauri updates remain unimplemented. See [the fork update process](fork-updates.md).

The fork protects saved source-control accounts with the existing vault. A first unlocked read migrates a legacy account record atomically; failure preserves it. Older Electron/backend versions do not understand this protected account store. Before a handoff, retain a compatible cold backup and complete recovery file; rollback restores the matching data and key material before starting the old app. Do not run both versions on the same data folder. Migration does not sanitize earlier database history or existing backups.
