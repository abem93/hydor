# Look, language and updates

On a normal quit, Tauri saves your normal browser tabs and pending ad-blocker statistics and closes its browsers. If shutdown must force a browser to stop, pending blocker counts are flushed first. Closing the window keeps its backend running.

The macOS Tauri preview has a menu-bar icon with **Open Hydor**, **Quick Ask**, **Open in Browser**, **Settings…**, **Check for Updates…** and **Quit Hydor**. **Stop** is enabled while an agent controls the computer. Closing the window keeps its backend running; quitting stops the backend it owns. In this preview, the update item opens General; automatic Tauri updates remain unavailable. You can enable login autostart in General; it uses a separate Tauri login item and is not enabled automatically in preview builds.

The Tauri fork receives changes through reviewed source updates and its own builds. Original Electron updates must not replace it. Changes to the shared server and interface still need review; Electron-only fixes need a separate Tauri applicability check. The current preview has no automatic fork updater.

In **Settings → General**, the Tauri preview shows **Updates come from reviewed fork builds**. Automatic stock updates stay off for both its window and its headless backend.

![Tauri](images/app-tauri-updates.webp)

Normal Tauri startup loads your login-shell settings and Hydor environment files for its private backend, preserving custom agent locations, profiles, connection variables and proxies. Isolated checks ignore those settings. The approved data folder, local listener and bundled interface stay fixed; a conflicting data folder stops startup.

How the app looks and behaves for you, and how it keeps itself up to date. This topic covers:

- dark or light mode, the built-in themes and your own;
- the language, how much of the app moves, and the size of the text;
- what Enter does while an agent works, starting with the computer, and keeping it awake while agents work;
- asking an agent from any app with Quick ask;
- updates and release notes;
- the password for browsers and phones, signing out, accounts for other people, and where the app keeps its data.

![Settings → General: the themes](images/app.webp)

## Pick dark, light or your device's mode

In **Settings**, search for a section or option by name. Below the search field, **Appearance**, **Language**, **Motion** and **Text size** show the current values on this device. Select one to go straight to its controls.

Open [Settings → App → General](/settings?s=general&find=Appearance). The **Appearance** group has a switch beside its title:

- **Dark**: always a dark theme.
- **Light**: always a light theme.
- **System**: follows your device, a dark theme when it is set to dark (at night, say) and a light one otherwise.

The mode is kept in this browser, so your phone and your computer can differ. The search box (Ctrl+K, ⌘K on a Mac) has **Switch between light and dark**, which turns the mode to light or dark at once.

## Choose a theme

The **Dark** and **Light** previews show the theme you picked for each mode. Choose a preview to switch modes. Under each preview, a check marks the selected theme and each theme has its own menu (⋯).

![The theme pictures, with the menu of one open: Make a copy to edit and Copy to share](images/app-theme-menu.webp)

Four themes come with the app:

- **Hydor Dark**: pure black behind your sessions, cool blue-black panels and a periwinkle accent. The dark theme at first.
- **Midnight**: pure black behind your sessions, warm near-black panels and a gold accent.
- **Hydor Light**: warm off-white with a deep gold accent. The light theme at first.
- **Sage**: a cool green-grey paper with a deep teal accent.

Click a theme to use it. It becomes the theme for its mode, and the mode switches to it (unless the mode is **System**: then it shows whenever your device is in that mode).

- Each mode keeps its own pick, so you can have Midnight at night and Sage by day.
- With **System** on, the active preview says “showing now”.
- To switch themes by name, press Ctrl+K (⌘K on a Mac), type the name and choose the theme.

Open ⋯ beside a theme to see these options.

- **Make a copy to edit**: opens the theme editor with a copy of it.
- **Copy to share**: copies the theme as text, to import elsewhere.
- **Edit** and **Delete**: only for themes you made. Deleting asks first, and devices using it go back to the Hydor theme.

Which theme shows is chosen in each browser. Themes you make are kept by the app and offered on every device you use.

## Make your own theme

The theme editor is a panel on the right on a computer, and a sheet from the bottom on a phone. While you edit, the whole app shows your changes, so you see each colour where it is used.

![The theme editor open beside the settings page, with the accent set to a green and the app already wearing it](images/app-editor.webp)

1. Click [**New theme**](/settings?s=general&find=New%20theme) under the pictures. The editor opens with a copy of the theme showing now, named "My theme" (or use **Make a copy to edit** on any theme).
2. Name it, and pick **Dark** or **Light** as its base. The base sets the colours of code and the colours programs print in the terminal, and fills in any colour the theme leaves out.
3. Change any colour: click its swatch to pick one, or type a hex code such as `#1e3a2f`.
4. Click **Save theme**. The app uses it straight away.

Nothing is kept until you save: **Cancel**, ✕ (**Close without saving**) or Esc put the theme you had back. **Copy** copies the theme as text, like **Copy to share**.

You can have up to 40 themes of your own; **New theme** and **Import** turn grey at that point.

### The colours you can set

- **Backgrounds**: Page (behind everything), Sidebar, Cards (the message box, settings cards, panels), Menus and dialogs, Fields (inputs and quiet fills), Hover (rows under the pointer, chips), Selected (the open row, secondary buttons).
- **Text**: Text, Secondary text, Muted text (hints, times, labels).
- **Borders**: Borders, Strong borders (inputs and outlined buttons).
- **Accent**: Accent (main buttons, links, focus, selection), Text on accent.
- **Status**: Working; Needs you, warnings; Done, added lines; Failed, removed lines; Information.
- **Agents**: Claude, Codex.
- **Code and terminal**: Code blocks, Terminal background, Terminal text.

A text colour that gets hard to read on the backgrounds it sits on shows a warning, "hard to read", with its contrast (for example 2.8:1). 4.5:1 reads well, or 3:1 for muted text.

## Share a theme or import one

To give a theme to someone, or to another Hydor of yours:

1. In the theme's menu (⋯), choose **Copy to share** (or **Copy** in the editor). The theme is copied as a short piece of text.
2. Send that text.

To add a theme you were given:

1. Click [**Import**](/settings?s=general&find=Import) under the theme pictures.
2. Paste the text into **Import a theme** and click **Add theme**.

The theme is added to your own and used at once. If the text isn't a theme, the app says "That is not a theme" and asks for what **Copy to share** gave you.

## Change the language

[Settings → App → General → Preferences → Language](/settings?s=general&find=Language) is a menu with the languages the app is shown in.

![The Language menu open, with the eight languages the app is shown in](images/app-language.webp)

- **English**
- **Deutsch** (German)
- **Español** (Spanish)
- **Français** (French)
- **Português (Brasil)** (Portuguese, Brazil)
- **Ελληνικά** (Greek)
- **日本語** (Japanese)
- **中文（简体）** (Chinese, Simplified)

Picking one reloads the page in that language. The choice is kept in this browser; at first the app follows your browser's language when it has it, and English otherwise.

### What changes

Only the app's own words change, and dates and times are written the way that language writes them. What people and agents wrote stays as it was: conversations, memory notes, the names and descriptions you gave things, files, code and terminals.

### What agents do

Agents write to you in the language you pick: they are asked to, unless you write to them in another language or ask for one, and code, commands and file names stay as they are.

- This reaches each agent when it starts or resumes.
- Notifications come in the language too, on your phone as well.
- The app tells agents its language each time it opens, so if your devices are set to different languages, agents and notifications follow the one opened last.

## Choose how much moves

[Settings → App → General → Preferences → Motion](/settings?s=general&find=Motion) decides how much of the app moves on this device.

![The Language, Motion and Text size rows of the Preferences group](images/app-motion.webp)

Some examples of what moves:

- When you sort a table in an answer, the rows slide into their new order in **Full** and **Calm**.
- On a computer with **Full** motion, a pin travels to the confirmation naming the board you chose.
- Opening or closing a tool result or a project in the session list unfolds or folds its contents beneath its heading.

| Choice | What moves |
| --- | --- |
| **Full** (at first) | All of it, as listed below |
| **Calm** | All of that except the five things that move as you open something (below): nothing slides or fades as you open a page or a window |
| **Off** | None of it. Only work in progress keeps moving: the stream of water running through the Ω while something loads, and the dots of sessions at work |

### What moves in Full

- **Small touches**: a button dips a little while you press it and springs back, a copy turns into a check that draws itself, and a switch springs.
- **Where you are**: the rail's bar glides to the page you opened, and a session's dot changes with its status (a ring spreads when work finishes, two pulses when it needs you).
- **Lists and numbers**: lists glide to their new places and close up where something went, numbers count to their new values, and the Inbox badge pops.
- **Waiting and finishing**: the logo's water rises once when a session finishes, pictures shimmer until they arrive, and a step that finishes draws its check.

### The five that move as you open something

**Calm** leaves these out:

- The sidebar slides as you hide or show it.
- The column beside a page (the Browser's right column, the Files page's **Ask an agent** panel) slides in and out.
- Pages cross-fade as you go from one to another (not to or from the Browser).
- The light and dark looks blend as you switch themes.
- Windows come in as they open, over a page that dims in behind them.

A dialog or a window (a project's details, a file's window, a page opened over the app, the agent editor) rises a little as it grows to its size. On a phone, where such windows stand at the bottom of the screen, it rises from the bottom edge like a sheet.

A panel at the side (a session's details on a narrow screen, a background task's panel) slides in from the right. The search box (Ctrl+K) and the picture and video viewer fade in quickly. They close at once.

### Rules that always hold

- Each of these interactions takes less than half a second, never holds back what you open, and never repeats except work in progress.
- Your device's **Reduce motion** setting always wins: with it on, the app acts as if **Off** were picked, whatever it says here.
- The choice is kept in this browser.
- On a phone the slides of the sidebar and columns and the cross-fades of pages don't play, but windows still rise from the bottom.

## Make the text bigger

If the text is small to read, for instance on a phone, [Settings → App → General → Preferences → Text size](/settings?s=general&find=Text%20size) makes it bigger on this device:

| Choice | Size |
| --- | --- |
| **Default** | As the app comes |
| **Large** | About 15% larger |
| **Larger** | About 30% larger |

It enlarges what you read and write: the messages in a conversation (the agent's replies and your own), the Help pages and the box you type in. The menus, the sidebar, the editors and the cards an agent shows keep their size. The choice is kept in this browser, so your phone and your computer can differ.

## Decide what Enter does while an agent works

In the **Sessions** group, [**Sending while an agent works**](/settings?s=general&find=Sending%20while%20an%20agent%20works) decides what happens when you send a message while the agent is in the middle of a turn.

![The Sessions group of Settings → General: Sending while an agent works, Resume after usage limits and Title rules](images/app-sessions.webp)

| Choice | Enter | Ctrl+Enter (⌘Enter on a Mac) |
| --- | --- | --- |
| **Join the turn** (at first) | Adds your message to the turn in progress, so the agent takes it into account right away | Waits for the turn to end instead |
| **Wait for it** | Puts your message in the queue, and it goes out when the turn ends | Adds it to the turn in progress instead |

The choice is kept in this browser. More about the queue in [Sessions](/guide/sessions).

## Turn terminal suggestions on or off

In the **Terminals** group, [**Terminal suggestions**](/settings?s=general&find=Terminal%20suggestions) (on at first) shows grey text after the cursor in the app's terminals with the likeliest rest of the command; → takes it. Turning it off hides the grey text only: Ctrl+Space still lists suggestions. It is kept in this browser. See [Grey suggestions](/guide/files-git#grey-suggestions).

## Resume sessions after a usage limit

[**Resume after usage limits**](/settings?s=general&find=Resume%20after%20usage%20limits) (off at first): when a turn stops because a plan's usage ran out, the session continues by itself a minute after the limit resets. It is kept by the app, so it works with no browser open. More in [Usage, limits and costs](/guide/usage).

## Name new sessions your way

[**Title rules**](/settings?s=general&find=Title%20rules) are rules in words for how new sessions are named: "Start with today's date, like 2026-12-08.", "Write titles in Greek.", "Put the ticket number first."

- They go to the helper model with its prompt, together with today's date, each time it names a session.
- A project can add rules of its own in its **Settings** tab, and the model gets both.
- The answer stays a short title on one line.
- The rules are kept by the app, so they work with no browser open, and up to 600 characters fit.

A session whose first message is too vague to name it (a link and nothing else, "hi", "continue", a pasted error with no words of yours, fewer than four words) is named again once, after the agent's first reply: one more short question to the helper model, with the same rules. A title you or the agent set is never replaced. Confidential sessions are never named a second time. See [A new session's title](/guide/sessions#start-a-session).

## Delete inactive sessions

The app keeps every session, whatever the agent's own program does (see [Every session is kept](/guide/usage#every-session-is-kept)), until nobody has used it for a long time. [**Delete inactive sessions**](/settings?s=general&find=Delete%20inactive%20sessions) (on at first) deletes sessions inactive for **1 year**, a few hundred a day at most.

- Pick how long a session may stay inactive in the menu beside the switch in its row: **After 3 months**, **After 6 months**, **After 1 year**, **After 2 years** or **After 5 years**.
- Turn the switch off to keep every session for good.
- A session counts as inactive from the last time anything happened in it.
- Some sessions always stay: pinned ones, and ones that are at work, waiting for you, have messages queued, are snoozed, are due to resume after a limit, run in VS Code or a terminal, or have an open pull request.
- A deleted session leaves the list and its conversation is gone, but its numbers stay in [Activity](/stats).

It is kept by the app, so it works with no browser open.

## Limit each session

[**Limit each session**](/settings?s=general&find=Limit%20each%20session) caps what one session may use: its agent's program and everything it runs (commands, the servers it starts). Pick the memory (**2 GB of memory** up to **16 GB of memory**, or **No memory limit**) and the processors (**1 processor** up to **8 processors**, or **No processor limit**).

- Limits hold from the next time a session's agent starts; sessions already running keep the ones they started with.
- Over its memory, the program that asked for more is stopped, not the app and not another session: the agent sees its command end and can go on. The session's Info and System → Monitor say so: "one stopped at its memory limit".
- At its processors, the session's programs run slower, and the rest of the computer stays free.
- Limits work on Linux, through your user's systemd: each session runs in a scope of its own.
- Elsewhere, or with no user systemd running, the menus are off and the row's (i) says why. What each session uses still shows in [Monitor](/system/monitor).

## Start the app when the computer starts

In the **Startup and updates** group, [**Start when this computer starts**](/settings?s=general&find=Start%20when%20this%20computer%20starts) brings the app back after the computer restarts, and after a crash. It is on at first: the installer sets the app up as a service, and a copy started by hand from a git clone sets one up the first time it runs.

What the switch can do depends on how the app runs, and the line under it (and its (i)) says which:

| How the app runs | What the switch does |
| --- | --- |
| **As a service of your user** (the usual install) | Turns it on or off. It starts at boot even before anyone logs in; if the line says it starts only once you log in, run `sudo loginctl enable-linger $USER` once on the computer to change that |
| **As a system service** | Changing it needs administrator rights on the computer |
| **In Docker** | Its restart policy brings it back (`restart: unless-stopped`), and the switch can't change it |
| **In a desktop app** | It opens in the background when you log in, with its icon in the menu bar (on Windows in the notification area of the taskbar, on Linux in the system tray) and its window closed. It is on from the first time you open it (the Mac app from the Applications folder) |
| **Started some other way** | Turning it on sets it up as a service of your user. Where that isn't possible (no systemd for your user), the line says so |

On a Mac, closing the window leaves Hydor running in the Dock and menu bar. Click the Dock icon to reopen the window, or right-click it and choose **Quit** to exit Hydor. When Hydor starts in the background at login, the window stays hidden.

While the app loads, in a browser or while a desktop app starts, its logo shows with a stream of bright water running through the Ω. As soon as the app is ready it is there under the logo, which fades away as the Ω lights up whole and the screen around it clears. You can click and type straight away. If your device asks for reduced motion, the logo simply goes.

## Keep the computer awake

In the desktop apps (Mac, Windows and Linux), [**Keep the computer awake**](/settings?s=general&find=Keep%20the%20computer%20awake), under **Start when this computer starts**, stops the computer from going to sleep by itself while there is work to do: a long run isn't cut off halfway, and a task set for 7:00 runs at 7:00 rather than when you next open the lid. It has three choices:

- **While agents work and before scheduled tasks** (the default): while any agent works on this computer, and from a few minutes before a scheduled task is due until its run has started.
  - Scheduled runs, app runs, subagents and running experiments count as agents working.
  - The task can be one of your scheduled tasks, one of your agents' schedules or an app's schedule.
- **While agents work**: only while agents work. A scheduled task runs when the computer is awake.
- **Never**: the computer sleeps as its own settings say.

### What counts as work

- A session waiting for your answer doesn't count as working.
- Watchers that look every few minutes (see [Watch for a change](/guide/tasks#watch-for-a-change)) don't keep the computer awake on their own: only the run a change starts does, while it works.
- Only what runs on this computer counts, not what runs on your other machines.
- The line under the option says when the computer is kept awake now, and why ("Awake now: agents are working"). A few seconds after the work ends it may sleep again.

### What it can't do

Only the computer is kept running: the screen can still turn off as usual. Closing a laptop's lid still puts it to sleep, and so does choosing Sleep yourself: the operating system decides that, not the app.

A computer that is already asleep doesn't wake up for a task; the run starts as soon as it is awake again. For work that must run at any hour, use a computer that stays on, such as a desktop or a server, and reach it from your laptop or phone (see [Use other machines from one app](/guide/devices#use-other-machines-from-one-app) and [Reach the app from another device](/guide/devices#reach-the-app-from-another-device)).

The option shows only in the desktop apps. The app installed as a service (or in Docker) leaves the computer's sleep alone.

## Ask from anywhere with Quick ask

The macOS Tauri candidate uses this Quick ask page in a separate floating window with restricted native permissions and restores your saved shortcut into a new WebKit profile. Only that window may read its clipboard snapshot, selected files or screenshot choices. Screen and window attachments now use a native capture provider; Quick ask hides before capture, and closing it cancels pending results. Automated checks use generated images and simulated helper answers. Real recording permission, display pixels, older macOS versions and multiple displays still need physical acceptance. If a session cannot start, Quick ask returns and sends a failure notice without requesting notification permission; unavailable delivery falls back inside Hydor. A shortcut that is already taken produces a startup warning once for that shortcut and reason. Choose another in **Settings → General → Quick ask**. Real shortcut conflicts and system delivery still need physical acceptance. Quick ask can renew its own local sign-in after it expires, without a password or help from the main window.

The Tauri candidate declares why it needs the microphone and camera. New media requests from its own app and Quick ask windows use WebKit’s permission prompt; other windows and isolated checks refuse them. Existing camera restrictions still apply. Actual recording and macOS permission prompts still need physical verification.

In the desktop apps (Mac, Windows and Linux), a shortcut that works in any app opens a small window over whatever is in front, so you can ask an agent without opening Hydor. It works with the main window closed, as long as the app runs in the menu bar (on Windows the notification area, on Linux the system tray).

- The shortcut is **⇧⌘Space** on a Mac and **Ctrl+Shift+Space** elsewhere.
- [Settings → App → General → Quick ask](/settings?s=general&find=Quick%20ask%20shortcut) changes it.
- The Hydor icon's menu has **Quick Ask** too.

When dictation is available, press the microphone, speak, press it again, then review the text before sending. Hiding or closing the window discards unfinished dictation, including results that arrive late. Dictation never sends a request by itself.

The window has a message box, the agent and the project to use (the ones you used last; change them in the window), and chips for what can come along. Nothing comes along unless you turn its chip on:

- **Clipboard**: the text or the picture you copied, shown only when the clipboard holds something. A long text goes along as a file.
- **Screenshot**: a list of small pictures of your screens and windows to pick from. Hydor's window steps aside for the picture. On a Mac, macOS asks once to let Hydor record the screen.
- **Selected file**: the files selected in the Finder or File Explorer (on a Mac, macOS asks once to let Hydor control the Finder).
  - Linux file managers can't say what is selected, so there it takes the files you copied with Ctrl+C.
  - With nothing selected, the chip opens a dialog to choose a file.

What the keys do:

- **Enter** starts a session in the background and the window closes.
  - A notification tells you when it is done, even when the run was short, and clicking it opens the session.
  - If the session can't start (the agent is signed out, say), the window comes back with what you wrote and says why.
- **Alt+Enter** (⌥Enter on a Mac), or **Ask**, gives a quick answer in the window from the [helper model](/settings?s=models&find=Helper%20model): one call of a small model, with no session, no tools and no files of its own, so it can't read your files or run anything.
  - The clipboard's text, text files and pictures can come along (a picture only if the helper model sees pictures).
  - **Open as a session** then starts a session with your question and the answer so far, and opens it.
- **Shift+Enter** is a new line.
- **Esc** closes the window, and so does pressing the shortcut again or clicking another app.

### Choose the shortcut

In the **Quick ask** group of [Settings → App → General](/settings?s=general&find=Quick%20ask%20shortcut):

- **Change shortcut** waits for the keys you press (Esc cancels).
- **Turn off** takes the shortcut away.
- **Use ⇧⌘Space** (or **Ctrl+Shift+Space**) goes back to the first one.
- **Try it now** opens the window.

A shortcut needs a key besides Shift, such as Ctrl or Alt, so it never takes a plain key from your other apps. Each computer keeps its own shortcut.

If another app already uses the shortcut, the row says "… is used by another app" and offers one that is free ("Use Ctrl+Alt+Space"). When the app can't have its shortcut as it starts, a notification tells you once.

- On Linux with X11 the shortcut works in every app.
- On Wayland the desktop may refuse system-wide shortcuts (or only let them work while a Hydor window has the keys). The row then says so, and Quick ask is still one click away in the Hydor icon's menu in the system tray.

## Keep the app up to date

A copy installed from git (the installer's, or Docker's) looks for a newer version a few minutes after it starts and then once a day. The desktop apps look a minute after they open and then every 4 hours. The version row, the last row of **Startup and updates** in [Settings → App → General](/settings?s=general&find=Check%20now), is named after the version you run (**Hydor …**) and shows how things stand.

![The Startup and updates group: starting with the computer and the version row, with Check now and Release notes](images/app-updates.webp)

```mermaid
flowchart TD
  A[The app looks for a newer version] --> B{Is one out}
  B -- No --> C[Up to date and checked time ago]
  B -- Yes --> D[A dot on Settings and Update now in the version row]
  D --> E[Getting the new version]
  E --> F[Installing packages only if the new version changed them]
  F --> G[Building]
  G --> H[Restarting while running agents carry on]
  H --> I[This tab reloads into the new version by itself]
```

The row shows:

- "Up to date · checked … ago", with **Check now** to look again at once.
- When a newer version is out: "… updates out", the latest change's title, and **Update now**.
  - It gets the new version, builds it and restarts the app; running agents carry on through the restart, and this tab reloads into the new version by itself.
  - If the app can't restart itself, it gets and builds the new version, and you restart the app to use it.
- While a copy installed from git updates: the step it is on, with a percentage, a bar filling with water, and a small line under it (see below).
- For a week afterwards, how the last update went: when it updated (and from which version to which), or why it failed.

When a newer version is out, a dot shows on **Settings** on the rail. A copy not installed from git can't check: **Check now** says so. The row's (i) says where sessions run and where their history comes from.

### How far an update has got

While a copy installed from git updates, the row shows the step it is on ("Getting the new version", "Installing packages", "Building") with a percentage, and a line such as "Step 2 of 3 · about 2 min left" (or "less than a minute left"). Then "Restarting, this page reconnects by itself…", which keeps its words. An update started with **Update now** also shows in a note in the corner of every other page.

- Installing packages is a step only when the new version changed them.
- The percentage is how far each step really is: Git's own download percentage, the packages already fetched against how many the last install had, and the files built against the last build's count.
- A step that prints nothing is measured by the clock, on a curve that keeps moving and never says done before it is.
- The steps are weighed by how long they took the last time on this computer (the first time, by sensible guesses), and the percentage never goes backwards.
- When such a step has run one and a half times as long as expected, the line says "taking longer than usual" in place of the time left.

### Update automatically

[**Update automatically**](/settings?s=general&find=Update%20automatically) (on at first, the row above the version) installs a newer version by itself:

- **A copy installed from git**: after 5 hours without a message from you, at most once a day.
- **The desktop apps**: as soon as one is out, after a minute's notice (the Linux .deb asks for your password first).

Running agents carry on. It needs an app that can restart itself (the installer's service, Docker, or a desktop app that can replace itself, such as the Mac app in the Applications folder); otherwise the switch is off and says why.

### When a page is out of date

Other pages open on your devices notice when the app has a newer version than they run, and offer **Reload** ("Hydor was updated"). A page that fails to draw shows "This page stopped working", what went wrong and **Reload**, instead of an empty window; the sidebar stays, and moving to another page tries again.

### Update an older copy by hand

Hydor's history on GitHub was rewritten in version 0.78.0, and a copy installed from git or Docker before then can't update itself past it. **Update now** stops with "Not possible to fast-forward, aborting.", and so does updating that machine from another machine's app (see [Use other machines from one app](/guide/devices#use-other-machines-from-one-app)), whose page then says what to do. Update it once on that machine itself, in the way it was installed; from then on it updates by itself again.

- **With the installer**: run it again there. It moves the copy to the new history (files you changed in it stay), builds it and restarts the service, and running agents carry on: `curl -fsSL https://raw.githubusercontent.com/algoprog/hydor/main/install.sh | bash`.
  - If you installed it in a folder of your own choosing, give that folder: `curl -fsSL https://raw.githubusercontent.com/algoprog/hydor/main/install.sh | HYDOR_DIR=/that/folder bash`.
- **In Docker**: get the new image and start the container again from it, in the folder with your `compose.yaml`: `docker compose pull && docker compose up -d` (or `docker pull algoprog/hydor` and run it as you did before).
  - What the app keeps is in its volume, so nothing is lost.
  - If you build the image yourself, first update your clone as in the next point, then `docker compose up -d --build`.
- **From a git clone of your own**: in its folder, `git fetch && git reset --keep @{u} && npm ci && npm run build`, then start the app again.
  - `git reset --keep` keeps the files you changed and stops before it would overwrite one.
  - If you made commits of your own, move them onto the new history with `git rebase --onto` instead.

Newer copies handle a rewritten history by themselves: when the copy has no commits of its own, **Update now** moves it to the new history, keeping the files you changed; when it has some, it says so and leaves them as they are.

### Updates in the desktop apps

The desktop apps (Mac, Windows and Linux) go by released versions instead.

```mermaid
flowchart TD
  A[A new version is released] --> B{Is Update automatically on}
  B -- Yes --> C[It downloads and checks it is the build the release names]
  C --> D[A notification and a corner note count down a minute]
  D --> E{Do you press Later}
  E -- Yes --> F[Both come back after 4 hours]
  F --> D
  E -- No --> G[The app restarts into the new version and its window comes back]
  B -- No --> H[The version row says Version is out]
  H --> I[You press Update now]
  I --> J[It downloads and checks it]
  J --> G
```

With [**Update automatically**](/settings?s=general&find=Update%20automatically) on, it downloads a new version as soon as it is out and checks that it is the build the release names, without waiting for you to be away. Then it tells you, in two places:

- A notification: "Hydor … is ready", restarting in a minute to install it. Clicking it opens the app; its **Restart Now** button installs the new version at once.
- A note in the corner of every open page of the app that counts down the seconds ("Restarting in 42 s to install it"), with **Restart now** and **Later**.

When the minute is up, the app restarts into the new version: running agents carry on, and its window comes back by itself.

While it installs, the window shows nothing but the Hydor logo, a stream of water running through its Ω, and "Updating to Hydor …", until it closes and opens again on the new version, on the same logo (the Linux .deb asks for your password meanwhile). If the new version can't be put in place, the logo gives way to the app as it was, with a note that says why.

**Later** puts it off for 4 hours, when the notification and the note come back. Until then, **Restart to Update to …** installs it whenever you like. You find it in the menu of the app's icon (in the menu bar, the notification area or the system tray, and in the app's own menu), and **Restart now** in the version row does the same: the row says "Version … is ready to install" and when it asks again.

### Desktop apps with Update automatically off

Nothing downloads by itself: the version row says "Version … is out", and **Update now** downloads it, checks it and opens it in place of the one you run.

- While it downloads, the version row shows how far it has got ("Downloading Hydor … 40%", a bar filling with water and "38 of 94 MB"), then "Checking the new version…".
- On other pages a note in the corner shows the same, since the app restarts into the new version as soon as it is in.
- A download the app started by itself shows its progress in the version row only.

### Desktop downloads that break off

A download that breaks off carries on from where it stopped: when the computer goes to sleep, or the connection drops or goes quiet for a minute, it picks up again as soon as it can. If it still gets no further after a couple of minutes, it keeps what it has, the line under the version row says how far it got, and it tries again an hour later, carrying on from there; so does **Update now**.

### Desktop updates on each system

- **Windows**: the new version's installer runs without its window, installs over the app and opens it again.
- **Linux .deb**: asks for your password to install. A version that downloaded by itself waits, and **Restart to Update** (or **Restart now**) asks for the password and opens the new version.
- **Mac app and AppImage**: if the new version does not start, the version before comes back by itself and the line under the version row says why; that version then installs only when you press **Update now**.
  - The Mac app can update itself only from the Applications folder (or another folder you can write to): opened from the disk image, it says to move it there.
  - An AppImage likewise needs a folder you can write to, such as your home folder.

A desktop app never needs you signed in to update: even one left on a sign-in page updates itself (the server downloads and installs on its own timer, or **Restart to Update** in the menu of the app's icon), and after the update it opens signed in, with all its data.

## Read the release notes

Every version has release notes: what changed for the people using it.

![The release notes: each version with its date, newest first, the one you run marked This version](images/app-releases.webp)

- In the version row at the bottom of **Startup and updates** in [Settings → App → General](/settings?s=general), click **Release notes**.
- Or type "release notes" or "what's new" in the search box.

The notes list every version, newest first, each with its date; the one you run is marked "This version", and Settings opens the notes there.

Once after the app updates, a note in the corner says "Updated to Hydor …" with **What's new**, which opens the notes at that version. Each browser shows it once, and a browser's first visit doesn't.

## Take the tour

**Welcome to Hydor** opens on every new install, after you choose a password on the web. It shows a glass Ω filled with moving water. Tap the Ω to pause or play. The water starts still if your device has **Reduce motion** on or Hydor's **Motion** is **Off**. You can also start the tour from Help. Account, model and other agent details load in the background. If loading fails, choose **Retry** to keep your selections and try again.

![Welcome to Hydor, with a glass Ω filled with water](images/app-tour.webp)

On small screens, the tour uses tighter spacing to keep choices and navigation visible.

**Get started** opens **Choose your agents**, with **Claude**, **ChatGPT**, **Google AI (Gemini)** and **Grok** in one list. **More options** reveals **Pay as you go**, **Free, on this computer** and **Other agents**. Extra options that are already selected stay visible.

### Setting up what you picked

The tour sets up each option you pick on pages that fill the screen:

- signing in;
- adding your OpenRouter key and picking the models for your agent, then the models that make pictures, music, voices and videos;
- installing one of the models suggested for this computer with one click.

Small dots at the bottom adapt to the steps and show where you are.

### Bringing over what you already have

On **Coming from ChatGPT or Claude?**, choose **Bring in what they know**. This opens [Bring in](/guide/memory#bring-in-from-other-assistants) over the tour so you can review notes from your data export and choose what to keep.

To request the .zip by email, go to Settings → Data controls → Export data in ChatGPT, or Settings → Privacy → Export data in Claude.

If Hydor finds another agent on this computer, such as Claude Code or Codex, the page is titled **Coming from another agent?**. It lists the agents it found and also offers to import their memory and skills. **Next** continues without importing.

### Bringing in your bookmarks and history

In the desktop app, when Hydor finds other browsers on this computer, the next page is **Bring in your bookmarks and history?**. It says "Hydor has a browser of its own. Bring in what the browsers on this computer know, so your sites are a click away and the address bar suggests them. It all stays on this computer." With no other browser found, or outside the desktop app, there is no such page.

- It has two switches, **Bookmarks** and **History** (both on), then each browser (and each of its profiles) with how many bookmarks and pages of history it has, and **Import** beside it, which brings in what is switched on.
- The bookmarks go into a new folder at the end of the bookmarks bar, "Imported from Chrome", as in [Bring in bookmarks](/guide/web#bring-in-bookmarks), and the history as in [History](/guide/web#history).
- It shows **Brought in** once done, and a problem (Safari's permission, a locked file) on that browser's row, with **Import** there to try again.
- On a Mac, while macOS keeps Hydor from reading Safari, Safari's row has **Open System Settings** instead of **Import**. It opens System Settings → Privacy & Security → Full Disk Access, where you turn Hydor on, and when you come back the row checks again. If Hydor has to reopen first, the tour comes back to this page.
- **Next** goes on without importing.

### Making Hydor your default browser

While another browser is your computer's default, the page after it asks **Make Hydor your default browser?**, with **Make default** and **Skip**, which asks nothing more of you later (see [Make Hydor your default browser](/guide/web#make-hydor-your-default-browser)).

- **Mac**: your Mac asks you in its own dialog.
- **Windows**: opens its Default apps page, where you choose Hydor.
- **Linux**: sets it at once.

### Around the app

Then the tour shows you around the app part by part, with something to try on the way: a first task you can put in the message box with one click.

- **The message box**: type a request or pick an example. Drop in files or pictures, press Tab to accept a suggestion, and press Enter to send.
- **Find your way around** gives you one overview of **Projects**, **Files**, **Inbox** and **Search**, plus **Browser** in the desktop app.
- **Apps**: the step after it lights **Apps** in the sidebar and has three requests to try, such as "Plan 4 days in Lisbon in May".
  - It says what an app is: a job you do again and again, which asks a few questions and answers in a view of its own, which agents run for you in any chat and which you can make by describing it.
- **Hear when it’s done**: turns on notifications for this device. In a desktop app, **Turn on notifications** shows a test notification, or, when your system isn't showing Hydor's notifications yet, opens its settings where you allow them (on a Mac, System Settings at Hydor's notifications) and checks again when you come back.
- **Use it on your phone too?**: in a desktop app, **Set it up** ends the tour at [Settings → App → Use on your phone](/settings?s=phone), to reach the app from your phone privately with Tailscale, and **Not now** goes on.
- **You’re all set**: the last page has the same first tasks to start with and **See what Hydor can do**, which ends the tour and opens [Help → What Hydor can do](/guide#what-hydor-can-do).

### Take it again

To take it again: [Settings → App → General → Help → Welcome tour → **Take the tour**](/settings?s=general&find=Take%20the%20tour), **Take the tour** in the search box, or **Take the tour** at the top of **Help** on the rail. More in [Getting started](/guide/start).

![The Help group of Settings → General: Welcome tour with Take the tour, Tips and Starter ideas](images/app-help.webp)

### Tips after the tour

After the tour, tips show you the rest of the app as you come to it. The first time a part of the app is on your screen (the inbox, a session's menu, **Settings → Memory**…), a small card beside it says what it is for, and **Learn more** opens this guide where it says more. Tips come one at a time and a while apart, never while you type or have a menu open.

They also point out features that only show up in use:

- the grey **word suggestions** the first time one shows in a message box (a guess made on this computer; Tab takes the word, → takes both, typing on ignores it);
- an **answer card** in a reply (they open full screen, save as a picture and pin to a board);
- an **app's card** in a conversation (ask for a change right there, or open the app);
- **Make an app** on the Apps page;
- the panel **beside the conversation** where pages and documents open as an agent writes them.

The Git and Experiments pages show a short tour the first time instead, which **Show me around** at the top right of the page starts again (see [See your repositories on the Git page](/guide/files-git#see-your-repositories-on-the-git-page) and [Open Experiments](/guide/experiments#open-experiments)).

- **Got it**, or using the part it points at, puts a tip away for good, on every device.
- **Skip tips** stops them all, on every device. **Skip the tour** on the opening screens asks for confirmation and stops them too. Closing the tour with ✕ or Esc keeps your current tips setting.
- Separately, the first time you pick a mode that costs several times what one agent does (**Swarm**, **Campaign**, **Deep research** or **Arena**), a dialog explains what it is for and what it costs before it is on.
  - It shows once for each mode, on every device, whether tips are on or not.
  - Ask an agent to show the tips again and it comes back too.
- To turn them on or off again: [Settings → App → General → Help → **Tips**](/settings?s=general&find=Tips).

## Change your password

The password is only for opening Hydor from a web address: a browser on this or another computer, or your phone (see [Use it on your phone with Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale)).

![Settings → App → Password: Change password, and Sign out of this browser](images/app-password.webp)

**The desktop apps (Mac, Windows and Linux) never ask for it.** The app signs its own window in by itself, over a private channel between the app and its server, so a new desktop install has no password step: its window opens straight on the welcome tour, and wrong passwords never lock it out. In the desktop app there is no password until you choose one.

Copies installed from git, the installer's service or Docker are different: their first page is where you choose the password, with the setup link the installer prints.

### In the desktop app

Open [Settings → App → Password](/settings?s=security&find=Choose%20a%20password). The group says "Only for opening Hydor in a browser or on another device, such as your phone. This app never asks for it."

- With no password yet, the row is **Choose a password**. Click **Choose…**: a dialog asks for the **New password** (at least 10 characters) and **Repeat new password**, and **Save password** saves it. Do this before you open Hydor on your phone: the phone's page says so when there is none.
- Once there is one, the row is [**Change password**](/settings?s=security&find=Change%20password) with **Change…**. The dialog asks for no current password, only the new one twice, and its button is **Change password**.

Saving or changing it signs out every browser and lifts the pause after wrong passwords; the desktop app itself stays signed in. This password is the owner's. Other people's accounts have their own, set in [Settings → App → Users](#give-other-people-accounts-of-their-own).

If you have forgotten the password, this is the fix: set a new one here. Nothing else is lost: your sessions, settings and data stay as they are. The desktop app has no **Sign out of this browser** row, since it never signs out.

A browser that reaches a desktop app's server before any password is chosen sees "No password yet" and "Choose a password in the app first … Settings → Password … Then sign in here." Do that in the app, then press **Check again**.

### In a browser

Open [Settings → App → Password](/settings?s=security&find=Change%20password) and click **Change…** in the **Change password** row. A dialog opens:

1. Type your **Current password**.
2. Type the **New password** (at least 10 characters) and **Repeat new password**.
3. Click **Change password** (it stays grey until the current password is typed and the new one has 10 characters).

Changing it signs out every other browser: phones and other computers, everywhere but this one (the desktop app stays signed in). If the current password is wrong, or the two new ones differ, nothing changes and the app says why.

### If you forget it

```mermaid
flowchart TD
  A[You forgot the password] --> B{Is the desktop app on that computer}
  B -- Yes --> C[Open Settings then App then Password and choose a new one]
  B -- No --> D[Run hydor set-password in a terminal on that computer]
  C --> E[Every browser is signed out]
  D --> E
  E --> F[Your sessions and data stay as they are]
```

If you have forgotten it, open the desktop app on that computer and choose a new one as above. A copy with no desktop app (a server, Docker) is reset from a terminal on the computer it runs on, in the app's folder:

- `node dist/server/cli.js set-password` (`hydor set-password`)
- With Docker: `docker compose exec -it hydor node dist/server/cli.js set-password`

Every browser is signed out, and addresses paused after wrong passwords can sign in again.

## Sign out of this browser

In a browser, [Settings → App → Password → This browser → Sign out of this browser](/settings?s=security&find=Sign%20out%20of%20this%20browser) → **Sign out** signs this browser out, and only this one. You need the password to come back. The desktop app has no such row: it never asks for the password, so there is nothing to sign out of.

## Give other people accounts of their own

The password above is yours, the owner's. If you want others to use your Hydor too (an advisor, students, a colleague, family), make each an account of their own in [Settings → App → Users](/settings?s=users): a username and a password, a role, and what they may do.

![Settings → App → Users: two accounts, a member and a viewer, each with what it has spent against its monthly budget](images/app-users.webp)

They sign in with them, see only what you give them, and your settings, your agents' memory, your keys and everyone else's things stay out of their reach. For people who don't need an account, a [share link](/guide/projects#share-a-project-with-people) is enough. Only you and admin accounts can make share links.

### Add someone

![The Add user dialog: username, display name, password, role and the capabilities to tick](images/app-add-user.webp)

1. Open [Settings → App → Users](/settings?s=users) and click **Add user**.
2. Type their **Username** (2–32 characters: a–z, 0–9, `.`, `_`, `-`; it can't be changed later), their **Display name** (what others see on their comments and messages) and a **Password** (at least 10 characters). Tell them the password yourself.
3. Pick their **Role** (below).
4. Under **Capabilities**, tick what they may do. A role fills in its usual choices, and you can change them:
   - **Create projects**: make new projects in their workspace.
   - **Use sandboxed agents**: start sessions with the app's own agent (see [What their agents can do](#what-their-agents-can-do)).
   - **Run sandboxed commands**: let that agent run shell commands, shut in.
5. Set **Monthly AI budget (USD)**: the most their agents may spend in a month; leave it blank for no limit. A member starts with 10 dollars, a viewer with none.
6. Click **Create user**.

| Role | What it can do |
| --- | --- |
| **Admin** | Everything you can do, including this page. Give it only to someone you trust with the whole app |
| **Member** | Only what you give them, and a workspace of their own |
| **Viewer** | Read-only access to what you give them; no projects and no agents |

Each account's row shows its role, what it has spent this month against its budget, when it last signed in and how many things it was given. Its **More** (⋯) has:

- **Edit role & capabilities**
- **Manage grants**
- **Reset password**: a new password for them; it signs them out everywhere.
- **Disable account** (or **Enable account**): they can't sign in while it is off.
- **Delete user**: the account, its sign-ins and its grants go; projects and files stay.

### Give them something to open

A new account sees nothing yet. Give it things, each at a level: **View** (read it), **Comment**, **Edit** or **Manage** (change who it is shared with, too).

- **A project, a page, a file or a folder**: in its **Share** dialog, **Hydor accounts** (see [Give a Hydor account access](/guide/projects#give-a-hydor-account-access) and, for a file or folder, [Share a file or a folder](/guide/files-git#share-a-file-or-a-folder)).
  - At **Edit**, a document, spreadsheet, slides or diagram is edited live with everyone else who has it open (see [Edit together, live](/guide/library#edit-together-live)).
  - At **View**, it follows their changes live but can't change.
- **A session of yours (or an admin's)**: in the session's Share dialog, **Share with Hydor users** lets an account follow the conversation as it runs (**View live**).
  - They can only watch: nobody but you writes in your sessions.
  - They can chat in a session only when it is an account's own Custom session, or one that account shared with them (**Collaborate / chat**); their messages carry their name.
- **Everything one account has**: **Manage grants** in the account's menu lists them, and adds one by **Resource kind** (**Project**, **Page**, **File**, **Folder** or **Session**), the id or path, and the **Permission level**. Apps are for admins only: an account can never open or run one.

An admin sees everything, and needs no grant.

### How they sign in

Once an account exists, the sign-in page has a **Username** field. They type their username and password.

- You can still sign in with just your password, leaving it blank (it says "leave blank for owner").
- Before any account exists, a **Sign in with username** link under the password shows the field.
- Wrong passwords pause an address after ten, as for yours (see [Reach the app from another device](/guide/devices#reach-the-app-from-another-device)).

### What they see

Someone who isn't an admin finds a smaller app: the projects, pages, files, folders and sessions they were given, and their own workspace. They get no host settings, terminal, memory, keys, machines, apps of yours or other people's things.

[Settings](/settings) is their **My account** page:

- their name, username and role, and what they may do (**What you can do**);
- what they spent this month of their budget;
- **Change password** (their own, with the current one) and **Sign out**;
- **Appearance** and **Preferences** (theme and language for their browser).

An admin account sees everything you do.

### What their agents can do

A non-admin account with **Use sandboxed agents** can start only Hydor's own agent, Custom, shut in tightly: not yours, and not any other program.

- It uses only models that run on an API key (OpenRouter and the like), which you add in Settings → Models, priced against the account's monthly budget. Your Claude, ChatGPT and Grok plans and the models on this computer are yours alone; with no API-key model set up, their agent can't start.
- It works in their own workspace folder, or in a project folder they may edit, and nowhere else.
- It gets none of your memory, guidelines, tools, connected apps or keys.
- It runs commands only if the account has **Run sandboxed commands**, and then without network access and without seeing your files.
- Its spending counts against the account's **Monthly AI budget (USD)**; when it is used up, their agent stops with "Monthly AI budget limit reached" until next month, or until you raise it.

When several people use the same session, each message shows who wrote it, as "[Name]: …", so the agent knows who is asking.

## Where the app keeps its data

The app keeps its own data in one folder, its data folder: `~/.hydor` in your home folder (`~/.web-agent` on installs from before version 0.5, or wherever the `DATA_DIR` setting points). Files you delete on the Files page go to the trash in it; **Trash**, among the Files page's places, says where. It holds:

- the password for browsers, as a hash (the password itself is never stored), if you chose one;
- the database with the session list, search, settings and the app's other records;
- logs of the agents running now;
- attachments waiting to be sent (the app's copies are deleted after 14 days, and kept under 2 GB in all);
- the trash of the Files page;
- notebook kernels and the private server the terminals run in;
- once search by meaning is on, its private Python environment;
- once [word suggestions](/guide/documents-voice#word-suggestions-as-you-type) are on, their private Python environment, llama.cpp and the model that learned from your writing.

Conversations themselves stay where the agents write them, `~/.claude/projects` for Claude Code and `~/.codex/sessions` for Codex: the app reads them there (the (i) beside the version in Settings → General says so). With Docker, all of this lives in the container's `/home/node`, kept in its data volume.

### What each browser keeps

Some choices belong to the browser you make them in, so each device can differ:

- the mode (dark, light or system) and which dark and light theme show;
- the language;
- how much moves (**Motion**);
- how big the text is (**Text size**);
- what Enter does while an agent works;
- the desktop app's Quick ask shortcut;
- terminal suggestions, [word suggestions](/guide/documents-voice#word-suggestions-as-you-type), the notification sound, and whether this device gets notifications;
- the Files page's folder, open files, recent files, and how folders show (a list or tiles, and their order); pinned folders are kept on the server, the same on every device;
- files marked **Viewed** when reviewing a branch;
- whether the "What's new" note was shown.

The rest is kept by the app and is the same on every device: themes you made, **Resume after usage limits**, **Delete inactive sessions**, **Start when this computer starts**, **Update automatically**, whether the tour was taken, and the tips (on or off, and which were shown).

## Ask an agent

- Does quitting Tauri save my browser tabs and blocker statistics?

- “What if agent details fail to load during the welcome tour?”
- "What happens to my tips if I choose **Skip the tour** or close the welcome tour with Esc?"
- "Make me a dark theme with a deep green background and an orange accent."
- "Delete my theme called Test."
- "Is there a newer version of Hydor? What changed in it?"
- "Install the new version of Hydor that is waiting, now."
- "Turn off automatic updates."
- "Make sure the app starts when this computer starts."
- "How do I quit Hydor on my Mac after closing its window?"
- "Keep my computer awake only while agents work, not before scheduled tasks."
- "Change the Quick ask shortcut to Alt+Space." or "Turn off the Quick ask shortcut."
- "Why does Quick ask not open when I press its shortcut?"
- "Turn on resuming sessions after usage limits."
- "Always start my session titles with the date." or "Name the sessions in my Thesis project in Greek."
- "Turn the tips back on, and show them all again from the start."
- "I forgot the password I use on my phone. How do I set a new one?"
- "Which accounts do I have on this Hydor, and what has each spent this month?"
- "Change Maria's monthly AI budget to 20 dollars, and let her run commands."
- "Give Maria's account edit access to my Thesis project, and view access to the Notes folder."
- "Disable Alex's account for now."
- "How does someone with an account sign in, and what can their agents do?"
- "Keep the rows moving when I sort a table, but open tool results instantly." or "Turn off the animations on this device."
- "Make the text bigger on this device." or "Set Text size to Larger."
- "Which Quick ask checks are still pending in the Tauri candidate?"

- "Which microphone and camera checks are still pending for the Tauri app?"

- "How do I reopen Hydor after closing its Tauri window?"

- "Which settings does the Tauri backend preserve when it starts?"

- "How does the Tauri fork receive upstream fixes without losing our changes?"

- "How do I get straight to Text size from the Settings list on my phone?"
