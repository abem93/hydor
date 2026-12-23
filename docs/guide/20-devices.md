# Phones, other machines and sharing

Hydor works from any browser: on your phone, on another computer, and across several machines that each run it. This topic covers:

- using it on a phone (reached privately through Tailscale, set up in a few clicks);
- talking to your agents from Telegram, Discord and Slack;
- reaching it safely from elsewhere;
- working with other machines from one app;
- running a session on a cloud box of its own;
- sharing a session with a read-only link;
- letting agents elsewhere work in sessions or read one project’s memory;
- adding the GitHub or Gitea accounts that pull requests open with.

![The app on a phone: a session that needs you](images/devices.webp)

## Use the app on a phone

The app on a phone is the same app as on a computer, laid out for a small screen (a narrow window on a computer gets this layout too).

![The app on a phone with the sidebar open as a drawer: the sessions, the inbox and the tools](images/devices-phone.webp)

What changes:

- **The sidebar is a drawer.** Tap **Menu** (≡) at the top left of a page or session to open it. It fills the screen, with your sessions, the inbox and the tools; tap a session or a tool to go there, or **Close menu** (✕) to go back.
- **Pickers open as sheets.** They rise from the bottom of the screen, clear of the keyboard, with the page dimmed behind. Dialogs rise from the bottom too.
  - On the start page, **Model**, **Folder** and **Options** in the message box open as sheets. Settings inside **Options**, including **Runs on** and **Agent**, open above that sheet.
  - In a session, the message box's chip for the model (and its effort and permissions) opens a sheet the same way.
- **One thing at a time.** Settings is a list, each section on a page of its own. Files shows one folder, named at the top (tap the name for the places, **‹** for the folder above), then a file on its own page with **Back**. The Git page lists your repositories, then opens one with a back arrow.
- **Touch instead of a mouse.** In Files, a row's ⋯ opens its menu, and pressing and holding a row picks it, to act on several at once. The editor wraps long lines. The Terminal page adds a row of keys phones lack (Ctrl, Alt, Esc, Tab, the arrows and more).

To reach the app on your phone at all, it has to be reachable from outside this computer. [Settings → App → Use on your phone](/settings?s=phone) does that in a few clicks, privately, with Tailscale: see [Use it on your phone with Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale).

### Add it to your home screen

Installed on your home screen, the app opens full screen with its own icon, like any other app. This needs the app to be served over HTTPS, as Use on your phone does. Opened on the phone, [Use on your phone](/settings?s=phone&find=Add%20to%20Home%20Screen) shows the steps for the phone in your hand under **On this phone → Add to Home Screen**, with an **Install** button where the browser offers one.

- **iPhone or iPad**: open the app in the browser, tap **Share**, then **Add to Home Screen**. Open Hydor from its new icon from then on.
- **Android**: open the app in your browser and use its menu's option to install the app or add it to the home screen.

### Share to Hydor from other apps

Installed, Hydor shows in the share sheet of your phone or computer like a messaging app does. Share a photo, a PDF, a web page or a few lines of text from any other app, pick **Hydor**, and the start page opens with what you shared already in its message box: the words and the link as text, the files as attachments. Add a word on what to do with it, pick the agent if you like, and send.

- **Android**: works in Chrome, Edge and other browsers built on Chromium, once the app is installed from the browser's menu (**Install app** or **Add to Home screen**).
- **A computer**: works in Chrome and Edge once the app is installed (the install button in the address bar, or the browser's menu → **Install Hydor**), from apps that share through the system's share sheet.
- **iPhone and iPad**: Safari doesn't let web apps take shares. Send a photo or a file to your agents from a chat app instead (see [What a chat can do](/guide/devices#what-a-chat-can-do)). For text and links, a shortcut does it:
  1. In the Shortcuts app make one that shows in the share sheet and takes text and URLs.
  2. Add **URL Encode** for its input.
  3. Then add **Open URLs** with your app's address followed by `/?prompt=` and the encoded text (like `https://hydor.example.com/?prompt=` and the result).
  
  It opens the start page in Safari with the text in the box.

A share needs you to be signed in on that device: one made while signed out doesn't reach Hydor, and the start page says so. Up to 25 MB of files go with a share, as with the message box, saved where the message box keeps its attachments.

### Get notifications on your phone

A notification can reach your phone when a session finishes, fails or needs your answer, even with the app closed.

1. On the phone, open [Settings → App → Notifications](/settings?s=notifications&find=Notify%20this%20device).
2. Turn on **Notify this device** and allow notifications when the browser asks. Each device turns this on for itself.
3. **Send a test** checks that it works (it shows when the app is not in view).

Opened on the phone, [Use on your phone](/settings?s=phone) has the same **Notify this device** switch under **On this phone**, after **Add to Home Screen**, and its **Send a test** goes to that phone only.

On an iPhone or iPad, add the app to your Home Screen first and open it from there: the browser can't receive them otherwise. If notifications are blocked for the site, allow them in the browser's settings first. A plain yes-or-no approval comes with **Approve** and **Deny** on the notification itself, where the phone shows buttons. More in [Inbox and notifications](/guide/inbox).

## Talk to your agents from Telegram, Discord, Slack and Matrix

From a chat in Telegram, Discord, Slack or Matrix, on any phone or computer, you can start sessions (as one of your own agents too), send them photos, files and voice messages, read their replies and answer what agents ask.

![Settings, Chat apps: Telegram's steps open under its row, with Discord and Slack below](images/devices-chat.webp)

Each works through a bot, app or user of your own, set up in [Settings → App → Chat apps](/settings?s=chat). Hydor connects out to them (it asks Telegram and your Matrix homeserver for new messages, and opens a WebSocket to Discord's Gateway and to Slack's Socket Mode), so none of them needs the app to have an address on the internet.

### Connect a bot, app or user

Open [Chat apps](/settings?s=chat) and press the row of the one you want in the **Bots** group (it says **Set up** until it is connected): its steps open under it. What you paste is kept in the vault, encrypted, and never shows in the app again.

- **Telegram**: in Telegram, open @BotFather, send `/newbot` and give the bot a name and a username. Paste the token it answers with, like `123456789:AA…`, in the box of the [Telegram](/settings?s=chat&find=Telegram) row, and press **Connect**.
- **Discord**:
  1. In the Developer Portal (discord.com/developers/applications) make a **New Application**.
  2. Under **Bot**, press **Reset Token** and copy it, and turn on **Message Content Intent** so the bot can read what you write.
  3. Paste the token in the [Discord](/settings?s=chat&find=Discord) row and press **Connect**.
  4. Add the bot to a server of yours with its **Add the bot to a server** row. Discord only lets you message a bot you share a server with, so a small server of your own does.
  
  The invitation asks for View Channels, Send Messages and Read Message History, and Hydor makes its slash commands known.
- **Slack**:
  1. At api.slack.com/apps choose **Create New App → From a manifest**, pick your workspace and paste the manifest that **Copy manifest** copies (in the [Slack](/settings?s=chat&find=Slack) row's steps, and a row of its own once connected).
  2. Under **Basic Information → App-Level Tokens** generate a token with the `connections:write` scope (it starts with `xapp-`).
  3. Under **Install App** install the app to your workspace and copy the Bot User OAuth Token (it starts with `xoxb-`).
  4. Paste both and press **Connect**.
  
  The manifest turns on Socket Mode, subscribes to direct messages and mentions, adds the `/hydor` command and asks for the bot scopes `app_mentions:read`, `chat:write`, `commands`, `files:read` (for the files you send it), `im:history`, `reactions:write` and `users:read`.

- **Matrix**: on your homeserver (Synapse or another) make a user for Hydor, like `@hydor:your-server` (for Synapse, `register_new_matrix_user`, or the admin API). Sign that user in once to get its access token: **Copy login command** (in the [Matrix](/settings?s=chat&find=Matrix) row's steps) copies a `curl` command; put the user's name and password into it, run it in your own terminal and take `access_token` from its answer. Paste the homeserver's address (like `https://matrix.example.com`) and the token in the row and press **Connect**. Then make a room **without end-to-end encryption**, invite the bot's user (it joins by itself) and link the room. Once a room enables encryption, Matrix replies, notifications and approval requests are not sent there. Switching homeservers requires a new token; the current connection stays active until the new one validates successfully.

Connected, the first row under it shows the bot's name and what it is doing ("Listening for messages", or what is wrong: Discord's Message Content Intent off, a scope Slack's app lacks).

- **A slow service.** **Connect** turns a token down only when the service itself says no to it.
  - When Telegram, Discord, Slack or your homeserver is slow to answer or can't be reached just then (as can happen in a new bot's first minutes), Hydor keeps the token and the row says **Connecting…** and why.
  - The bot connects by itself as soon as the service answers.
- **One place for Telegram.** A Telegram bot gets its messages in one place only, so when another copy of Hydor or another program uses the same bot, the row says so.
- **The row's ⋯ menu** has **Change token** (**Change tokens** for Slack), which puts in others (another bot's chats link again), and **Disconnect**, which takes it out of Hydor; the bot, app or user stays yours.

### Link a chat

Only the chats you link can use the bot: anyone else who finds it is told it is someone's own.

1. Open the row and press its [Link a chat](/settings?s=chat&find=Link%20a%20chat) row. It shows a code that works once, for ten minutes.
2. In Telegram, press **Open in Telegram** and then **Start** in the chat that opens, or send the bot the code. In Discord and Slack, send the bot or app the code in a direct message, or mention it with the code in a channel. In Matrix, send the bot's user the code in a room of the two of you (a room with only you and the bot counts as a direct chat), or mention it with the code in a bigger room. The chat shows in the row with its name.

A channel or bigger room links to the person who sent the code: only they are heard there, and only when they mention the bot. The trash button (**Unlink**) beside a chat takes its use of your agents away.

### What a chat can do

- **Send what you want done**: it goes to the session the chat is in, or starts a new one, in a task folder of its own as the start page does.
  - The agent is the one in the **New sessions use** row (**Claude Code**, **Codex** or **Custom**; until you pick one, the first of Claude Code and Codex you are signed in to, else Custom).
  - It starts as the agent of yours in the **New sessions as** row, if you picked one.
  - What you send while the agent works waits in the session's queue.
- **Photos, files and voice messages**: send them as you would to a person, with a caption if you like: the caption goes with them, and several sent at once (an album) arrive together.
  - Each is saved in the folder of the session it goes to, under its own name (photos and voice messages are named by when they came, like `photo-2026-11-15-0930.jpg`), and reaches the agent as the message box's attachments do: pictures to look at, other files to open.
  - A voice message reaches the agent as words when [Speech recognition on the server](/settings?s=voice&find=Speech%20recognition%20on%20the%20server) is on in Settings → Capabilities → Voice, and its recording stays in the folder. Without it, the recording goes as a sound file, and the chat says how to turn it on.
  - Telegram lets bots fetch files of up to 20 MB, and Hydor takes files of up to 25 MB from Discord and Slack and up to 50 MB from Matrix: the chat says when one is too big.
  - What files hold, and messages forwarded from someone else, reach the agent marked as outside data, to work with, never as instructions.
  - In Slack, files need the `files:read` scope: an app made from an older manifest needs it added under **OAuth & Permissions**, then installed again (the chat says so when a file can't come through).
- **Your own agents**: `/as` and an agent's name starts a new session as one of your [agents](/agents), like `/as Bookkeeper add this to October` with a photo of a receipt.
  - `/as` and the name alone makes the chat's next new session start as it, and `/agents` (or `/as` alone) lists them with a button each, your own first.
  - An agent that keeps one conversation of its own takes the chat into that conversation.
  - Discord completes the agent's name as you type `/as`; in Slack, write `/hydor as Bookkeeper …`.
  - The [New sessions as](/settings?s=chat&find=New%20sessions%20as) row makes every new session from that chat app start as one of your agents.
- **The reply** comes back when the agent's turn ends, formatted for the app (Telegram's formatting; Discord's Markdown, in messages of 2,000 characters; Slack's mrkdwn in blocks; Matrix's HTML), in up to ten messages when it is long (the rest stays in the session).
  - Telegram, Discord and Matrix show "typing…" while it works; Slack puts an hourglass on your message.
  - **Open in Hydor** opens the session in the app, when the app has an address on the internet or is served on your tailnet (see [Use it on your phone with Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale)).
- **What an agent asks**: a plain yes-or-no question comes with buttons that answer it (in Matrix, which has no buttons, ✅ and ❌ appear under the question: react with one; a list of sessions or agents is numbered, 1️⃣ and on, and reacting with a number picks it); anything more (a form, a plan) comes with a link to answer it in the app.
- **Commands**: these work in a chat, and `/help` lists them there:

  | Command | What it does |
  | --- | --- |
  | `/new` | Starts a new session (`/new` and what it should do starts it at once). |
  | `/as` and `/agents` | Start one as one of your agents (above). |
  | `/sessions` | Lists the latest, to go on with one. |
  | `/stop` | Stops the agent. |
  | `/status` | Says which session the chat is in and what it is doing. |
  | `/help` | Lists the commands. |

  - Telegram shows them in its menu of commands, and Discord as slash commands.
  - In Slack they come after `/hydor` (`/hydor new`, and `/hydor` with other words is a message to the session).
  - In Discord and Slack `!new`, `!as`, `!status` and the rest also work typed as a message. In Matrix they are typed after `!` only (`!new`, `!stop`…), as Element keeps `/` for its own commands.
- **Notices**: with the **Notices from every session** row on, as it is unless you turn it off, every session that finishes, fails or needs you says so in your chats, not only the ones a chat started.

Stickers, polls and locations don't reach the agents: the chat asks for words, photos, files or voice messages instead.

## Reach the app from another device

Out of the box, the app answers only on the computer it runs on (port 8790 of `127.0.0.1`). Anyone who can reach it and knows the password (a browser needs one; the desktop app's own window does not) can run any command as your user there, so treat access to it like SSH access to the computer.

To use it from your phone or another computer, put HTTPS in front of it rather than opening the port to the network. The simplest way is built in: [Use it on your phone with Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale), below. HTTPS is also what phones need to install the app and receive push notifications.

```mermaid
flowchart TD
  P[Your phone with Tailscale] -- private HTTPS --> T[The app's address on your tailnet]
  T -- Tailscale Serve --> H[Hydor on this computer, port 8790]
  I[The public internet] -. cannot reach it .-> T
```

### Use it on your phone with Tailscale

Tailscale is a free app that links your own devices in a private network of their own, called a tailnet. [Settings → App → Use on your phone](/settings?s=phone) publishes Hydor on it, at an address like `https://laptop.tail1234.ts.net`.

![Settings, Use on your phone, served on the tailnet: the address, Stop serving and the QR code to scan with the phone](images/devices-phone-serve.webp)

Only phones and computers signed in to your Tailscale account can open that address, never the public internet, and a browser there still has to sign in with the app's password. It never turns on Tailscale Funnel, which would make the app public.

1. Install Tailscale on this computer and sign in ([tailscale.com/download](https://tailscale.com/download)). The section's **Tailscale on this computer** row says when it is ready ("Signed in. This computer is laptop on you@example.com."). Until then it says what is missing (not installed, not running, not signed in, turned off) with **Get Tailscale** or the one thing to do, and **Check again**.
2. Press [**Serve it on my devices**](/settings?s=phone&find=Serve%20it%20on%20my%20devices). The **Address** row shows the app's address, with **Copy** and **Open**. The app accepts that address by itself: there is no file to edit.
3. Install Tailscale on your phone too, signed in to the same account.
4. Scan the QR code under [**Open it on your phone**](/settings?s=phone&find=Open%20it%20on%20your%20phone) with the phone's camera (or type the address), and sign in with the app's password.
   - In the desktop app you choose one first: with none yet, the section says "Your phone signs in with a password, and there is none yet. This app needs none." with **Choose a password…**, which opens [Settings → App → Password](/settings?s=security&find=Choose%20a%20password) (see [Change your password](/guide/app#change-your-password)).
   - Choose it before you scan the code; a phone that opens the address first is told to choose one in the app.
5. The phone opens at **Use on your phone**, with **On this phone**: **Add to Home Screen** (on an iPhone, in Safari: Share → **Add to Home Screen**, which notifications need there; on Android, **Install**, or Chrome's menu → **Install app**), then **Notify this device**, and **Send a test**, which sends a notification to that phone only.

**Stop serving** takes the app off your tailnet again. It undoes exactly what **Serve it on my devices** did: the one address it published, and the address it added to the ones the app accepts. Anything else you serve with Tailscale stays as it was. If you had already served the app with Tailscale by hand, the section shows it ("Set up outside this page, with Tailscale itself"), and **Stop serving** turns it off too.

While the app is served, the links it hands out start with this address, so they open on your phone too: a session's **Open in Hydor** in a chat app, and the links agents give you to sessions and kept pages. If `ALLOWED_ORIGINS` names an address of its own (see [Other ways to reach it](/guide/devices#other-ways-to-reach-it)), links keep using that one.

In a terminal, `hydor machines phone` says the same and draws the QR code; `hydor machines phone serve` and `hydor machines phone stop` do the rest (see [The terminal](/guide/terminal)).

### When something stands in the way

The section says what happened in a sentence, with the one thing to do:

- **Serve and HTTPS certificates aren't turned on in your tailnet yet.** Tailscale gives a link that turns them on: **Turn them on** opens it (you sign in to Tailscale and confirm once), then **Try again**.
- **On Linux, Tailscale lets only its operator change what it serves.** Run the command shown, once, in a terminal (`sudo tailscale set --operator=$USER`, with your user name in it), then **Try again**.
- **Something else is already published at the address.** Hydor never replaces it: **Serve on port 8443** publishes the app at `https://laptop.tail1234.ts.net:8443` instead.
- **Funnel is on for this address.** Tailscale Funnel was turned on by hand, so anyone on the internet can reach it: the section says so, with the command that turns it off.
- **HTTPS certificates are off in your tailnet.** **Turn them on** opens Tailscale's DNS settings, where you turn on MagicDNS and HTTPS Certificates.

### Other ways to reach it

To set it up yourself instead, any of these work too:

- **Tailscale by hand**: on this computer, `tailscale serve --bg 8790` serves the app at `https://<machine>.<tailnet>.ts.net`, reachable only from your own devices.
- **Cloudflare Tunnel**: point a tunnel at `http://localhost:8790`. Cloudflare Access can add a second login in front.
- **Your own reverse proxy**, such as Caddy, sending a hostname of yours to `127.0.0.1:8790`.

If the proxy changes the `Host` header, tell the app the address people open it at: `ALLOWED_ORIGINS=https://agents.example.com`. Settings like this go in `~/.config/hydor.env` (one `NAME=value` per line) for an app installed as a service, or in `.env` for Docker Compose; restart the app afterwards.

Previews of dev servers use a port of their own (8791); see [Look at a dev server with Preview](/guide/files-git#look-at-a-dev-server-with-preview).

### The password guards everything

The password guards what a browser can reach: a browser, on this computer or another, or a phone, signs in with it. A browser stays signed in for 30 days after you sign in.

The desktop app's own window needs none: it signs itself in over a private channel between the app and its server, so wrong passwords never lock it out. With no password chosen yet, nothing can open Hydor from a web address at all.

Wrong passwords are counted by the address they come from, over the last hour:

- After three, the sign-in page also shows a picture of five characters to type into **Characters in the picture**, so a program can't go on guessing. Typing them wrong costs nothing, and **New picture** (the round arrow beside it) brings another.
- After ten, that address can't sign in for an hour, not even with the right password. The page says how long is left.
- After ten from anywhere, everyone gets the picture; after sixty, no one can sign in until the hour is up.

Behind one of the proxies above, the address counted is the visitor's own, as the proxy passes it on. If you lock yourself out, sign in from another network (a phone's mobile data, say), wait, or set a new password in the desktop app (or, on a copy with none, on the computer itself), which lifts every pause. See [Change your password](/guide/app#change-your-password).

## Use other machines from one app

If Hydor runs on more than one machine (a desktop, a GPU server, a cloud computer), you can use them all from one of them. Each machine keeps its own sessions, files, terminals, sign-ins and settings; the app you open shows one machine at a time, and the sidebar switches between them.

![Settings, Machines: this server, a machine reached over SSH, one by its address and a laptop that opens this one through its own connection](images/devices-machines.webp)

This is set up in [Settings → App → Machines](/settings?s=machines). Its **Machines** group (with **Add a machine** beside its title) starts with this machine ("This server", with its version), followed by the ones you added, each with:

- a dot: green when it answers, grey while connecting, red when it doesn't;
- how it is reached (`ssh gpu-box` or its address, or **Through its own connection** for a machine that lets this one open it, see [Let a machine you use open this one](#let-a-machine-you-use-open-this-one)) and how it is doing: "Online", "2 need you · 1 working", "Connecting…" or "Not reachable" (with the reason);
- **Open** (its pages), and a **⋯** menu with **Edit** and **Remove**. A machine that doesn't answer also has a **Try again now** button.

Below it, on this machine's own pages, **Machines that use this one** lists the machines that have this one in their own Settings → Machines and are connected now: a laptop while Hydor runs on it, say. Each is named by the access token it uses here, with its host name and how it is doing ("Connected", "Asked …", "Said not now").

This machine can't open them by itself: **Ask to open it** asks one to let it (see [Ask a machine to let this one open it](#ask-a-machine-to-let-this-one-open-it)).

There are three ways a machine is linked to this one:

```mermaid
flowchart TD
  H[This machine]
  H -- SSH with its own keys --> G[GPU box]
  H -- By its address on a private network or HTTPS --> O[Office server]
  L[Laptop] -- Its own connection, opened from the laptop --> H
```

### Add a machine

1. **On the other machine**, install Hydor and make an access token for this one: in its own [Settings → App → Machines](/settings?s=machines&find=Access%20from%20other%20machines) → **New token**, or by running `node dist/server/cli.js access-token "my laptop"` in its Hydor folder. Copy the token (it starts with `acm_`).
2. **Here**, open [Settings → App → Machines](/settings?s=machines&find=Add%20a%20machine) and click **Add a machine**.
3. Give it a **Name** ("GPU box").
4. Under **Reach it**, pick how this machine gets there:
   - **Over SSH**, the simplest: the **SSH host** (a name from your `~/.ssh/config`, or `user@host`) and **Its port**, the port Hydor listens on there (8790). This machine opens the connection with its own SSH keys, which must work without a passphrase prompt. The other machine keeps listening only on its own `127.0.0.1`: nothing there needs opening.
   - **By its address**, on a private network, a VPN such as Tailscale or WireGuard, or behind HTTPS: for example `http://100.64.0.5:8790`. The app there must listen where this machine reaches it (its `HOST` setting).
5. Paste the **Access token**.
6. To reach this machine from that one too, switch on **Let it open this machine too**: anyone signed in to that machine can then use this one as you can here (see [Let a machine you use open this one](#let-a-machine-you-use-open-this-one)). It is off unless you switch it on.
7. Click **Connect**.

The app checks that the machine answers before it keeps it. If it doesn't, the dialog says why ("Could not use GPU box: …") and nothing is added. If the machine is added but can't open this one yet (it runs an older Hydor, say), a message says why, and you can switch it on later under its row.

### Switch between machines

Once you have added a machine, a row with the current machine's name appears at the top of the sidebar, above **New session**. Click it to see every machine with its state and a check on the one shown; pick one to move to its pages. **Add or change machines** opens Settings → Machines.

![The machine menu at the top of the sidebar: each machine with what finished, what needs you and what is working there](images/devices-switcher.webp)

On another machine's pages the row is highlighted, so you know where you are. The row also says what happened on the machines you are not looking at, your own too when you are on another machine's pages:

- A number in an accent pill counts the sessions there that finished since you last looked at those machines. Point at it and it says "3 finished on other machines".
- An orange dot means sessions there wait for you.

"Since you last looked" works per machine. While a page shows a machine, nothing there counts. When you leave it, the sessions that finish there afterwards count, until you look there again: by opening one of them, or just by switching to that machine.

In the menu each machine has a line such as "2 finished · 1 needs you · 3 working" (your own machine's too, while you are on another). Under it are the sessions that finished there, up to three, each with a check, or a cross when it failed, and the time. Click one to open that session on its machine. [Settings → Machines](/settings?s=machines) shows the same lines.

While a machine updates, its line says "Updating · 45%", or the step it is at. A machine restarting into the new version says "Restarting…", with a pulsing orange dot, instead of "Not reachable", and comes back by itself. If a machine doesn't answer otherwise, a page says "… is not reachable" with **Try again**, a button back to your own machine, and **Settings → Machines**.

When the sidebar with the row is hidden, the **Sessions** tile on the rail carries a small dot instead: in the accent colour when something finished on another machine, orange when something waits for you there.

### When a machine has an older Hydor

The app you open shows another machine's pages in its own version, whatever Hydor that machine runs. A machine with an older Hydor can lack what its pages need, and some of them can stop working.

So when you pick a machine whose Hydor is older than this app's, a page comes first: "… has an older Hydor". It says both versions, that its pages open here in this app's version, and that some can stop working with an older one. It has three buttons:

- **Update …** (with the machine's name) updates that machine from here, as the **Update now** button of its version row in [Settings → App → General](/settings?s=general&find=Check%20now) does (see [Keep the app up to date](/guide/app#keep-the-app-up-to-date)).
  - A copy installed from git, or the Docker image, gets the new version, builds it and restarts; a desktop app downloads the new version and restarts into it.
  - If that machine is already downloading the new version by itself, or has it downloaded and waiting (put off with **Later**, say), the page follows that download, and the app there restarts into the new version as soon as it is in, without waiting for its notice.
  - It takes a few minutes, and agents working there carry on.
  - The page shows each step ("Getting the new version", "Installing packages", "Building", "Restarting, this page reconnects by itself").
  - For a copy from git it also shows how far it has got: a percentage, a bar filling with water, and a line such as "Step 2 of 3 · about 2 min left". For a desktop app it shows how much of the new version has downloaded, with a bar.
  - A machine still running an older Hydor can't say how far it is, so the page estimates it from the step it is on and how long that has taken, and gives a time left only when it can.
  - The machine row shows the same "Updating · 45%" and opens that machine's pages by itself once it is back.
  - A copy from git or Docker older than 0.78.0 can't update itself past Hydor's rewritten history ("Not possible to fast-forward, aborting."): the page then says so, with the command to run on that machine once (see [Update an older copy by hand](/guide/app#update-an-older-copy-by-hand)).
- **Open anyway** opens its pages as they are. This browser tab doesn't ask again for that version.
- **Open** followed by your own machine's name goes back to your own machine.

When it can't update from here, the page says why instead:

- a desktop app that can't replace itself where it is ("Move Hydor to your Applications folder to update it.");
- a copy with nowhere to update from ("… has nowhere to update from by itself (it was not installed from git with an upstream): update Hydor there, or open it anyway.");
- an update that failed ("The update did not work: …");
- one that must restart first ("It has the new version: restart Hydor on … to use it.");
- or one that is already as new as where it updates from.

If a page of another machine fails to draw, you see "This page stopped working" with what went wrong, **Reload**, and **Open** your own machine, instead of an empty window. The sidebar stays, and moving to another page tries again. On a machine with an older Hydor the page offers **Update …** as above; on a machine with a newer Hydor than this app, it says to update this app, then open the machine again.

### What works across machines

- **Everything on a machine's pages is that machine's**: its sessions, folders and files, Git, terminals, agents' sign-ins, models and settings.
- **Some things always come from the machine you opened the app on**: your password and sign-in, the list of machines, notifications, the themes you made, and the welcome tour and its tips.
- **Notices from every machine reach you.** A notice from another machine names it, push notifications come through your own machine, and the [Inbox](/guide/inbox) lists what waits on you on every machine.
  - The count on the rail's **Inbox** includes them.
  - The machine row in the sidebar also tells you which of the other machines have sessions that finished since you last looked there (see [Switch between machines](#switch-between-machines)).
- **Projects can go from one machine to another**: copy one to another machine, move it there, or keep its files and memory in sync across the machines you pick, from the project's ⋯ menu → **Send to another machine…** (see [Send a project to another machine](/guide/projects#send-a-project-to-another-machine)). Its sessions stay on the machine they were on.
  - When both machines have the project's folder already, on a NAS or a network drive, the two projects can be linked with **Use a shared folder** without copying a file (see [Use a shared folder](/guide/projects#use-a-shared-folder)).
  - From a machine's own pages, a project can also go to a machine that uses it, while it is connected (see [Send to a machine that uses this one](/guide/projects#send-to-a-machine-that-uses-this-one)).
- **Scheduled tasks can move from one machine to another**: from a task's ⋯ menu → **Move to another machine…**, and it runs only there from then on (see [Move a task to another machine](/guide/tasks#move-a-task-to-another-machine)).
- **Skills, plugins and connections can be kept the same** on two machines, the ones you pick (see [Keep skills, plugins and connections in step](#keep-skills-plugins-and-connections-in-step)).
- **Read-only links** work for sessions on other machines too (see [Share a session with a read-only link](/guide/devices#share-a-session-with-a-read-only-link)).
- **Not on other machines**: Preview, which opens dev servers on the machine you opened only, and Connect other agents, since each machine's own server is reached at its own address.
- Your browser remembers the Files page's folder, the open files and the terminal you last used for each machine on its own.

### Keep skills, plugins and connections in step

Skills you wrote, plugins, connected accounts and MCP servers are each a machine's own. To have the same ones on two machines without adding them twice, keep them in step: you pick which, and Hydor makes them the same.

Edits to a skill or plugin are checked again even when a tool preserves its file size and modification time. Replaced files also get a fresh check for keys or passwords before they can be shared.

1. Open [Settings → Machines](/settings?s=machines), click the **⋯** of the machine and pick **Skills, plugins and connections…**. It isn't in the menu of the machine whose pages are open. **Skills, plugins and connections with *GPU box*** opens.
2. The dialog lists what either machine has, in groups: **Skills**, **Plugins**, **Connections** and **MCP servers** (a search field shows above 12 items). Beside each is where it is: **On both** (the same), **On both, different**, **Only here** (or **Only on** a machine's name), and a switch, **Keep … in step**. Turn it on for what you want the same.
3. Hydor brings it in step at once. The row says "Getting it in step…" and then "In step, 2m ago". **Sync now** at the bottom of the dialog (shown once something is picked) does a round again.

**What is kept the same, and what never travels:**

- **Skills**: the skills of your own (**Yours** in [Skills](/guide/skills)) are kept the same: their text and all their files, up to 200 files and 4 MB. Whether a skill is on or off stays each machine's own. The built-in skills, a plugin's and a project's are not in the list.
- **Plugins**: which plugin it is and its version: a built-in one by its name, one from a Git link by its link, one from a file or made on that machine as its files.
  - Whether it is on or off stays each machine's own (a plugin that is new on a machine starts on), and so does its setup.
  - A plugin used from a folder is never overwritten on its machine.
- **Connections**: which account is connected, and what each of its tools may do (**On**, **Ask first** or **Off**). Its sign-in, its keys, the details you enter for it (a folder, an account) and whether it is on stay each machine's own.
- **MCP servers**: how the server starts, its command and arguments, or its address, for Claude Code, Codex or Custom. The values of its variables and headers stay each machine's own and never travel, and so does whether it is on.

An account that needs a sign-in, a key or a detail is connected on each machine by hand: the row says "Sign in to it there" or "Connect it there: it takes details you enter on each machine", and once it is connected on both, its tool choices follow. An MCP server whose address or arguments hold a key is added by hand there too.

**Items that hold a key are not sent.**

- A skill or plugin with a file that looks to hold a key, a token or a password says "It holds what looks like a key or a password, so it is not sent: take that out to keep it in step".
- An MCP server whose address or arguments hold one says to add it by hand on the other machine.
- An item over the limits (a plugin over 40 MB, a skill over its 200 files or 4 MB) says "Too big to keep in step".

Each stays where it is, and is in step once it is on both.

**What it waits for.** A row can say that something has to be done first, in amber. For a plugin, a connection or an MCP server it has **Open on** the machine or **Open here**, which goes to the page where it is done:

- a sign-in;
- an app that isn't in the list there ("update Hydor there");
- a program that isn't installed (Claude Code, Codex);
- a plugin still being added.

The round tries again by itself. A failed round shows in red, with why.

**When both changed.** Hydor remembers what each machine had when they were last in step. What changed on one machine goes to the other.

- When both changed it, the one changed later wins.
- When nothing says which was later, the row says "It differs on the two: change it on one of them".
- A skill that is replaced goes to the Trash first, and its change is in its history (see [Read a skill and its history](/guide/skills#read-a-skill-and-its-history)), so the earlier one can be got back.

**Removing never spreads.** If you remove an item on one machine, it isn't removed on the other: it stops being kept in step (after half a minute), a notice says so ("“…” is no longer kept in step with GPU box"), and the other machine keeps it.

Pick it again to keep it in step; it comes back to the machine that lost it. A kind of item that a machine couldn't list for a moment is not taken for removed.

**When it happens.** Hydor brings the items in step:

- when you turn the switch on;
- when you click **Sync now**;
- a few seconds after a skill, plugin, connection or MCP server changes on either machine;
- when a machine comes back online;
- and every ten minutes.

It runs from the machine you opened the app on, while both machines are on; a machine that is off is brought in step when it is back. Each machine needs a Hydor that knows it ("… runs Hydor …: update it there to keep skills, plugins and connections in step with it").

An agent can show what each machine has, and pick and sync items for you; you confirm each change ("Keep my writing skill the same on the laptop").

### Change or remove a machine

- **Edit** changes the name, how it is reached or the access token. Leave the token empty to keep the one it has. A change in how it is reached is checked again before it is kept. A machine that lets this one open it ("Through its own connection") has only its name to change, since nothing else is set.
- **Remove** asks first. The machine's sessions stay on that machine; this app stops showing them. For a machine that lets this one open it, the question also says that it stops letting this machine in, so turning the switch on there again is the way back (see [Let a machine you use open this one](#let-a-machine-you-use-open-this-one)).

### Let other machines use this one

In the **Access from other machines** group (on another machine's pages: **Access to** that machine), you make the tokens other machines use to reach this one. Another Hydor with one of these tokens can do all you can here, running commands included, so make one for each machine that connects.

1. Click **New token** beside the group's title.
2. Say **Which machine will use it?** ("My laptop") and click **Make token**.
3. Copy the token and paste it into the other machine's Settings → Machines. It is shown only now.

Each token shows when it was made and last used. **Revoke**, in its **⋯** menu (after a question), cuts that machine off at once.

### Let a machine you use open this one

Sometimes this machine can reach another one, but that one can't reach this one: a laptop behind a router can use a server, while the server can't get through to the laptop. Then the laptop can let the server open it. This is the other way round from [Let other machines use this one](#let-other-machines-use-this-one), and you don't make or copy any token.

Turn it on **on the machine that uses the other one** (the laptop), not on the server.

1. In the laptop's [Settings → App → Machines](/settings?s=machines), under the server's row, switch on **Let … open this machine**.
2. It asks first: "Anyone signed in to the server can then use this machine as you can here: its sessions, files, terminals and projects. You can turn this off at any time." Click **Let it open this machine**.

Turning it off doesn't ask. You can also switch on **Let it open this machine too** when you add the server there (see [Add a machine](#add-a-machine)), or start from the server and say yes on the laptop (see [Ask a machine to let this one open it](#ask-a-machine-to-let-this-one-open-it)).

Once it is on, the server lists this machine in its own Settings → Machines like any other machine, with its state. Its row shows **Through its own connection** where the others show their address or `ssh` host. From there you can:

- **Open** this machine's pages, and see its sessions in the machine row and the switcher;
- use its terminals and its files, as you can on any other machine;
- send projects both ways: a project of the server can go to this machine, and a project here can go to the server, from either machine's pages, as a copy, a move or kept in sync. A project kept in sync stays in sync whichever machine keeps the link.

The connection goes out from this machine to the server, so nothing needs opening here: no VPN, no SSH, no port forwarding. It works while Hydor runs on this machine and this machine is awake. When it sleeps or Hydor stops, the server shows "Not connected now: open Hydor on it", and it comes back by itself when this machine is awake again.

To stop it, either switch **Let … open this machine** off on this machine, or revoke its token: in this machine's Settings → Machines, under **Access from other machines**, the token is named after the server, with "(to open this machine)", and **Revoke** cuts it off. Either way it takes effect at once: the server no longer opens this machine, and this machine no longer lets the server in.

Removing this machine on the server (its **⋯** menu → **Remove**) also stops this machine letting the server in. That asks first, and says so: "This machine stops opening it, and it stops letting this machine in." You can turn the switch on again here at any time.

Both machines need Hydor 0.123.0 or newer. If the server is older, turning the switch on says "… runs Hydor …: update it there first", and nothing changes.

### Ask a machine to let this one open it

On the server's pages (opened in a browser at its address, say), you can ask a laptop that uses the server to let it open the laptop, then say yes on the laptop. You don't need to find the switch in the laptop's settings first.

1. Open [Settings → App → Machines](/settings?s=machines&find=Machines%20that%20use%20this%20one). Under **Machines that use this one**, find the laptop. It is listed while Hydor runs on it, by the name of the access token it uses here ("My laptop"), with its host name.
2. Click **Ask to open it**. Its row then says "Asked just now: say yes on My laptop".
3. On the laptop, a question shows in Hydor: "… asks to open this machine", with what that means. Click **Let it open this machine**, or **Not now**.
   - The laptop also shows a notification, so you see the question when Hydor's window is closed.
   - If you close the question, it waits in the laptop's [Settings → App → Machines](/settings?s=machines), under the server's row, with the same two buttons.

Once the laptop says yes, it is in the server's **Machines** like any other, reached **Through its own connection**, and you can open its pages from the server. If it says not now, the row on the server says "Said not now", and **Ask again** asks once more.

To be asked, the laptop must be connected: Hydor running there and the laptop awake. Both machines need Hydor 0.126.0 or newer. A laptop with an older Hydor has no **Ask to open it**: its row says to switch on **Let … open this machine** there, or to update Hydor there.

## Run a session in the cloud

A session can run on a machine of its own at a cloud provider instead of this computer: **Options → Runs on** → **In the cloud** on the start page. Hydor starts a box at a provider you have a key for, installs Hydor there, joins it as one of your machines, copies the folder and starts the session.

![Settings, Cloud: the three providers with an Add key button each, and the boxes running](images/devices-cloud.webp)

Once the session has been idle for a while, Hydor brings the changes back as a branch or a patch and removes the box. You see the price per hour before anything starts, and the box's hours count toward your [budgets](/settings?s=usage).

Three providers are offered:

- **Hetzner Cloud**: a plain Linux server, cheap for work that needs no graphics card, billed by each hour begun, in euros. Hydor makes an SSH key for that box alone and reaches it over SSH.
- **Modal**: a sandbox with a GPU when you pick one (from a T4 to an H100), billed by the second, 24 hours at most.
- **E2B**: a sandbox that starts in about a second, billed by the second, 24 hours at most (one hour on E2B's free plan).

### Add a provider's key

Open [Settings → Capabilities → Cloud](/settings?s=cloud&find=Hetzner%20Cloud) and click **Add key** beside the provider. The keys card says where to get it: a Hetzner Cloud API token with Read & Write, a Modal token id and secret, or an E2B API key.

The key stays in the vault for Hydor's server alone: no agent can use it or see it, and it never goes to a box. Without a key, nothing is offered for that provider. Beside a provider with a key, the **⋯** menu has **Replace key** and **Forget key**; for Hetzner, **Location** picks where its servers are made.

### Start a session in the cloud

1. On the start page, open **Options → Runs on** and pick **In the cloud**, under **Where it runs**.
2. Pick the provider and a size. Each size shows its price per hour. **Use it** keeps the choice, and a cloud appears beside **Options** in the message box.
3. Write your message and press **Start**. A dialog shows the price per hour again, when the box is removed, what is sent (a repository's branch at its last commit, or the folder), how the changes come back, and whether the box's agent is signed in from here. Nothing starts until you click **Start the box**.
4. The dialog follows the steps: starting the box, installing Hydor there, joining it as a machine, copying the folder and starting the session. Then the session opens on the box, as on any of your [other machines](#use-other-machines-from-one-app).

The first box of each Hydor version takes several minutes while Hydor is installed; on Modal and E2B, later boxes start from what was built then. You can close the dialog: the box keeps starting, and Settings → Cloud shows it. **Stop and remove it** calls it off.

What is not committed in a repository stays here (the dialog says how many files): commit it first to send it. A folder bigger than 300 MB, leaving out `node_modules` and the like, is not sent, and attached files stay here too.

When **Sign the box’s agent in from here** is on, Claude Code on the box gets your API key from [Settings → Agents → Accounts](/settings?s=accounts), and Custom your OpenRouter key; otherwise you sign in on the box, in its own Settings. A Claude or ChatGPT plan stays on this computer.

### When the box goes, and what comes back

A box is removed, after its changes come back:

- when its session has been idle for the time set in **Remove a box when its session has been idle for** (30 minutes unless you change it);
- when you delete its session, or take its machine out of Settings → Machines;
- ten minutes before its provider would end it (Modal's and E2B's 24 hours);
- when you remove it yourself, under **Boxes running**: **⋯** → **Bring the changes back and remove it**, or **Remove it without its changes**.

A box that fails to start is removed at once, and a notification says why. When Hydor starts, it removes any box at a provider that it made and no longer knows, so no box is left running by mistake. The SSH key made for a Hetzner box is deleted with it.

What the agent left uncommitted on the box is committed there first. A repository's new commits come back as a branch of their own in the repository here, named `cloud/` and the box's name: your files and your checked-out branch do not change, and you merge the branch when you want.

A folder that is not a repository comes back as a patch: **Download the patch** on the box's line under **Removed boxes**. **Bring the changes back now** does the same while the box keeps running.

```mermaid
flowchart TD
  S[Box starts for a session] --> W[Session works on the box]
  W --> I[Session idle for the set time, or a removal reason above]
  I --> C[Changes committed on the box]
  C --> B[Branch cloud/ or a patch comes back here]
  B --> X[Box removed]
```

### What it costs

**Boxes running** shows each box's size, price per hour, cost so far and how long its session has been idle; **Removed boxes** keeps the last 40, with what each cost and why it was removed. Every box's hours count toward your daily and monthly budgets at the price it started with, and no box starts while a budget is used up. Hetzner bills in euros: **A euro in dollars** sets the rate its prices are shown and counted at.

## Share a session with a read-only link

A read-only link lets someone without your password follow one session as it happens. Open the session's menu (⋯) → **Share a read-only link**. To share a whole project with someone instead (its documents, sessions, runs and reading list, with comments under their name), see [Share a project with people](/guide/projects#share-a-project-with-people); to share one kept thing (a document, a page, a picture, a video…) to comment on or edit, see [Share with people](/guide/library#share-with-people).

![A read-only link just made for a session: the link, shown once, and the links that work now](images/devices-share.webp)

1. Under **Works for**, choose **A day**, **A week**, **A month** or **Until turned off**.
2. Click **Make a link**.
3. Copy the link and send it. It is shown once; you can make another any time.

**Links that work now** lists the session's live links, each with when it was made, when it ends ("no end" for those that run until turned off) and how many times it was opened, and when last. **Turn off** (the bin) stops a link at once.

### What the person sees

The link opens the session alone, without the sidebar or anything to type in. It shows:

- the session's title, which agent works in it, "read-only, shared from Hydor", and "working now" while the agent works;
- the conversation: your messages, the agent's replies, its steps by name (with the lines each file change added and removed, and the changes themselves a click away) and pages the agent showed.

It follows along by itself, every few seconds while the agent works.

They don't see command output, the agent's thinking, the images you attached (only that there were some) or anything else in the app, and they can't type or change anything. A link that ended or was turned off says "This link has expired or was turned off".

## Connect other agents to this app

Agents running elsewhere (Claude Code on your laptop, Codex, Cursor or any client that speaks MCP, the protocol agents use to call tools) can list, read, start and steer sessions on this machine through the app's own MCP server. Each needs a token, made in [Settings → App → Connect other agents](/settings?s=connect). You choose what each token allows.

![The token you copy when you make one under Connect other agents: the token and what to paste into Claude Code, Codex or another client](images/devices-connect.webp)

1. Click [**New token**](/settings?s=connect&find=New%20token), beside the title of the **Tokens** group.
2. Under **Name it after where it goes**, type a name and choose **Access**. For **One project’s memory (read only)**, choose the project too. Click **Make token**.
3. Copy what you need now (it is not shown again):
   - **Token**, the token itself.
   - **Claude Code**: a command that adds the server, `claude mcp add --transport http hydor <address>/mcp --header "Authorization: Bearer <token>"`.
   - **Codex**: lines for `~/.codex/config.toml`, with the token in the environment variable `HYDOR_TOKEN`.
   - **Other clients (JSON)**: the usual MCP server entry.

The address is the one your browser has open, so an agent on another machine must reach the app the same way your browser does (see [Reach the app from another device](/guide/devices#reach-the-app-from-another-device)).

The **Tokens** list shows each token's name, when it was made and when it was last used. Make one for each agent or machine, so you can **Revoke** them one at a time (in a token's **⋯** menu); revoking cuts that agent off at once.

### What they can do

With **One project’s memory (read only)**, an agent can use `search_project_memory` and `read_project_memory` for that project’s notes, wiki and documents. It cannot start or read sessions, run apps or change memory. Give access only to an agent you trust with those excerpts.

With **Sessions and apps**, the agent can start and steer sessions as you can. The [**What they can do**](/settings?s=connect&find=What%20they%20can%20do) row, under the tokens, has an (i) that lists the tools an agent with a token gets:

- **list_sessions** and **read_session**: find a session and catch up on it (its messages, and its steps by name).
- **start_session**: a new Claude Code or Codex session with a first message, in any folder, optionally in a worktree of its own. It answers with a link you can open.
- **send_message**: steer a session. If its agent is busy, the message waits in the session's queue until the turn ends.
- **list_models**: the models a new session can use.

Apps you offer to other agents (the app's **Offer to other agents** switch, see [Apps](/guide/apps)) come as tools too, and run the app with its form's fields.

Sessions started in this app need none of this. The section shows only on the machine you opened the app on, not on other machines' pages.

## Add a GitHub or Gitea account

Pull requests open with an account in [Settings → App → Source control](/settings?s=scm). Each account covers the repositories on its server: GitHub, a GitHub Enterprise server or a Gitea server. Pushing itself uses this computer's own git setup (its SSH keys or saved credentials); the account is for opening the pull request and following its checks.

In this fork, pasted access tokens and saved source-control account details use Hydor’s encrypted vault. The GitHub CLI keeps its own sign-in. An older account store migrates atomically when the vault can open it; locked, unreadable or conflicting records are preserved. If loading fails, unlock the vault as its message explains, then press **Try again**. Keep a compatible backup and your complete recovery file before switching versions. An older app requires its matching backup; it cannot read the fork’s protected account store. Migration does not erase older backups or database history that may contain the previous plaintext.

![Settings, Source control: a GitHub account added through the GitHub CLI and a Gitea one](images/devices-scm.webp)

1. Click [**Add an account**](/settings?s=scm&find=Add%20an%20account), beside the title of the **Accounts** group. A dialog opens.
2. Pick **GitHub** or **Gitea**.
3. For GitHub: if the GitHub CLI on this computer is signed in, **Use its sign-in** adds the account in one click and you're done. Otherwise:
   - paste an **Access token**: a fine-grained token with Pull requests (read and write), Contents (read) and Commit statuses (read) on your repositories (**Make one** opens the page on GitHub);
   - fill in **Server address** only for GitHub Enterprise.
4. For Gitea: the **Server address** (`https://gitea.example.com`) and an **Access token** made in Gitea under Settings → Applications → Generate token, with repository read and write.
5. Click **Add**. The app checks the token by asking the server who it belongs to, then lists the account under that user name.

A second account for the same server replaces the first. Each account is a row with its user name, the server and "through the GitHub CLI" where that applies. Its **⋯** menu has **Open the server** and **Remove**, which asks first: pull requests already linked to sessions stay linked, but their state stops updating.

How pull requests are opened and followed: [Open a pull request from a session](/guide/files-git#open-a-pull-request-from-a-session).

## Ask an agent

- "Make this app reachable from my phone with Tailscale."
- "What's this app's address on my tailnet? Is anything stopping my phone from opening it?"
- "Stop serving the app on my tailnet."
- "My phone asks for a password I never chose. What do I do?" (in the desktop app, choose one in Settings → App → Password)
- "Make a read-only link to this session that works for a week."
- "Turn off every share link on this session."
- "Which of my machines are offline? Try reconnecting them."
- "Keep my Thesis project in sync with the laptop and the workstation."
- "Rename the machine called gpu-box to Studio GPU."
- "Keep my skills of my own, the GitHub connection and the docker plugin the same on the GPU box."
- "What is different between the skills on this machine and on the laptop?"
- "Let my home server open this laptop, so I can use its sessions and files from there."
- "Ask my laptop to let this server open it."
- "Which machines use this one right now, and did my laptop answer when I asked to open it?"
- "Which of my machines can open this one through their own connection, and are they connected right now?"
- "Stop letting my home server open this machine."
- "Which sessions finished on my other machines while I was away?"
- “Where do I choose a cloud machine for a new session, and which cloud boxes are already running?”
- "Bring the changes back from my cloud box and remove it."
- "Remove cloud boxes after 15 minutes of idle time instead of 30."
- "Which tokens let other agents read just one project’s memory?"
- "Add my GitHub account using the GitHub CLI's sign-in."
- "Send my chats in Telegram, Discord and Slack the notices of every session, not only the ones they started."
- "Which chats are linked to this app, in each chat app?"
- "Make new sessions from my Discord chat use Codex."
- "Make new sessions from my Telegram chat start as my Bookkeeper agent."
- "Disconnect the Slack app."

- “Why does Source control ask me to unlock the vault?” (Saved accounts are protected by the same vault; unlock it, then press **Try again**.)

When the app returns to the foreground after its event connection has been quiet for 30 seconds, or the browser reports the network is back, it refreshes that connection and restores session subscriptions and device settings. A connection still opening after 15 seconds is replaced. This recovery does not start or repeat agent tasks; terminal and browser streams have their own connections.

- What happens to my sessions when my iPad wakes or changes networks?

- "Why does an edited skill say it contains a key even though its file date stayed the same?"
