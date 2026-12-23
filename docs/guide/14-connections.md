# Connected apps, keys and tools

Connect the services you use (your email, Notion, GitHub, Stripe, a folder on this computer…) once, on the Apps page's **Connected apps**, and every agent and app can work with them.

Keep API keys and sign-ins in an encrypted vault that agents use without ever seeing them, add tool servers to Claude Code and Codex, and plugins to Claude Code. Use this when you want agents to act in your own accounts, call a service with your key, or have tools they don't come with.

![Apps → Connected apps: the services you connected, the marketplace and your keys](images/connections.webp)

## What connections, keys and tools are

Agents can do more when you give them tools. There are three places to do that:

- **Connected apps** ([Apps → Connected apps](/apps/connected)): services from a marketplace, connected once for every agent: Claude Code, Codex, Custom and the agents that speak ACP, and the apps they run. Each connected account gives the agents its tools.
- **The vault** (the **Keys** tab of the same page): API keys, tokens and the passwords of sign-ins.
  - An API key is a password a service gives you so that programs can use your account.
  - Agents use these to call a service, sign in to a site or run a program, but never see them.
- **MCP servers and plugins** ([Settings → MCP servers](/settings?s=mcp) and [Settings → Plugins](/settings?s=plugins)): tool servers you set up yourself, for Claude Code, Codex or Custom, and plugins that bring skills and tools to every agent (see [Plugins](/guide/plugins)).

MCP (the Model Context Protocol) is the common way a service offers tools to agents. A connected account is an MCP server that Hydor sets up and signs in to for every agent. The MCP servers in Settings → Agents are ones you set up by hand, with a command or an address.

Connected accounts and MCP servers can also be kept the same on another machine, with each account's sign-in and keys staying on each machine (see [Keep skills, plugins and connections in step](/guide/devices#keep-skills-plugins-and-connections-in-step)).

## Open Connected apps

Open **Apps** from the rail and pick **Connected apps** in its column (on a phone, its **Connected apps** tab), or go to [Apps → Connected apps](/apps/connected). (They were in Settings before, as Connections: an old link to them comes here.) Under a line on what they are for, with **Connect a service**, it has three tabs:

- **Connected**: the accounts you connected, and how each one is doing. The number on the tab counts them; **Connected apps** in the column (or its tab on a phone) counts them too.
- **Marketplace**: every service you can connect.
- **Keys**: the vault. The number on the tab counts your keys.

The page opens on **Connected** when you have connected something, and on **Marketplace** when you haven't. Each tab has an address of its own (`/apps/connected?tab=market`, `?tab=keys`). On a phone the tabs scroll sideways, and dialogs rise from the bottom of the screen.

## Find a service in the marketplace

Open [the Marketplace tab](/apps/connected?tab=market).

- The search box ("Search … services: mail, Notion, invoices…") looks in names, descriptions, keywords and categories. Every word you type has to match.
- The categories show one at a time, each with how many services it has: **All services** (**All** as a chip) and the kinds below. On a computer they are a list beside the services; on a narrower screen, chips under the search box that scroll sideways.
  - **Notes & docs**, **Tasks & projects**, **Mail, chat & meetings**, **Calendar & scheduling**, **Files & storage**, **Design & media**.
  - **Developer tools**, **Cloud & hosting**, **Databases & data**, **Analytics & monitoring**, **Sales, marketing & support**.
  - **Payments & finance**, **Websites & shops**, **Search & the web**, **AI & automation**, **Travel & everyday** and **On this computer**.
- **Featured**: a row of larger cards for well-known services (Notion, Linear, GitHub, Figma, Stripe, Zapier…).
  - It shows while you haven't searched or picked a category; on a computer its arrows scroll it.
  - The services follow under **All services** (or the category picked, or **Found** when you search), with how many there are. On a phone they are the rows of one list.

Each card shows the service's name, what an agent can do with it, and how it connects:

| The card says | What it means |
| --- | --- |
| **Browser sign-in** | You sign in to your account in the browser. |
| **API key** | You paste a key the service gives you. |
| **No sign-in** | There is nothing to enter. |
| **Runs on this computer** | A program Hydor starts here when an agent needs it. |
| **Runs here, with a key** | The same, with a key you give it. |
| **Address and app password** | Your email address and a password made for mail programs (Email). |

A check mark beside the name means someone checked that the service's server answers as its entry says. **not checked** means nobody has yet. Services you connected show **Connected** (or **Sign in again**) where the others show **Connect**.

Some of what is there:

- **Notes, tasks and projects**: Notion, Craft, Linear, Asana, Atlassian (Jira and Confluence), ClickUp, monday.com, Todoist.
- **Mail, chat and calendars**: Email (any mail account, with an app password), Gmail, Slack, Fireflies, Granola, Google Calendar, Calendly.
- **Files and design**: Google Drive, Dropbox, Box, Figma, Canva, Miro, Gamma, Cloudinary.
- **Developer tools and hosting**: GitHub, GitLab, Sentry, CircleCI, Postman, Cloudflare, Vercel, Netlify, Railway, Context7, DeepWiki.
- **Data and analytics**: Airtable, Supabase, Neon, PostgreSQL, MongoDB, SQLite, PostHog, Mixpanel, Amplitude, Datadog.
- **Business**: Stripe, PayPal, Plaid, Square, HubSpot, Intercom, Attio, Klaviyo, Webflow, Wix, WordPress.com.
- **Search and the web**: Exa, Perplexity, Tavily, Brave Search, Firecrawl, Wolfram, a Playwright browser.
- **AI and everyday life**: Hugging Face, Zapier, AllTrails, Kiwi.com, trivago, Strava.
- **On this computer**: Files on this computer (the folders you choose), Git, Time and a memory graph.

For game development, connect each editor through its own bridge. Use Godot to inspect scene nodes, Unity to read the console, Unreal Engine to list actors in a level, or Blender to inspect a model. Meshy can generate 3D models and PixelLab can generate pixel art and animations. Enable the generation tools you need. Generating assets can spend credits.

When no service matches, the page says **No service matches**. You can add the service yourself: see [Add a service to the marketplace](/guide/connections#add-a-service-to-the-marketplace). New services arrive with the app's updates.

## Connect a service

Every service connects from its card in the marketplace, in one dialog. What the dialog asks depends on the service.

![The dialog of a service that takes a key, Firecrawl: what it does, how it connects, where it runs, the Key field and Connect](images/connections-connect.webp)

1. Click the service's card. The dialog shows:
   - what it does, its category, how it connects, and **Checked** with a date (or **Address not checked yet**);
   - **Website** and **Docs**, which link to the service;
   - a box with where it runs: the server's address, or the command it runs here. It also says that every agent gets the service's tools under its short name (Notion's under "notion"), and that you can turn it off per session.
2. Read the note in the yellow box, if there is one. It says what to know first, like "Needs uv (uvx) on this computer." or that a service needs your own sign-in client.
3. Fill in what the dialog asks, then click **Connect**, or **Sign in to** and the service's name.

After it connects, the service moves to the **Connected** tab and is tested in the background.

### Services with nothing to enter

Click **Connect**. Some ask for a setting first:

- GitLab asks for its address (gitlab.com, unless you run your own).
- Files on this computer asks for the folders it may use, as full paths, one per line. It can read and change files only inside them.
- SQLite asks for the database file.

Fields marked **optional** can stay empty. **Get one** next to a field links to where you get that value.

### Services that take a key

A service on the internet has a **Key** field, with **Get a key** linking to the page where it makes one. One that runs here asks for its key in one or more fields of its own (a token, a connection string). Paste the key and click **Connect**.

The key goes into the vault, encrypted. From then on you only see its last characters. GitHub, for example, takes a fine-grained personal access token: a key you can limit to the repositories and permissions you want agents to have.

### Services you sign in to in the browser

1. Click **Sign in to** and the service's name.
2. On a computer, a small window opens. On a phone, the service's sign-in page opens in the same tab instead.
3. Sign in and allow access. While you do, the dialog says "Waiting for you to finish signing in…".
4. When you are done, a notice says the account is connected. On a phone you come back to Apps → Connected apps.

In Hydor Tauri, the sign-in opens in your default browser and the app keeps waiting for the result. When the browser says to return, switch back to Hydor; no Hydor password is needed in that browser tab. This also applies when signing in to an HTTP MCP server.

The tokens stay encrypted on this computer and renew by themselves; agents never see them. A sign-in has to be finished within 15 minutes; after that, start again. If you refuse access, you're told "You did not allow access".

Some services only let you sign in through a sign-in client (an OAuth app) of your own: Asana, Box, HubSpot, Slack and Google's apps, for example. Their dialog opens **Your own client ID (this service needs one)**, with what to do. Other browser sign-ins offer the same as **Use your own client ID (optional)**, which also opens by itself when a service turns out not to let apps register on their own.

1. Make the client in the service's developer settings.
2. Give it the address under **Callback address to give it** (it has a copy button).
3. Paste its **Client ID**, and its **Client secret** if it has one.
4. Click **Sign in to** and the service's name.

### Services that run on this computer

These start a program here (with npx or uvx) for each session's agent. The first test can take a while if the program has to download first. A key such a service needs goes into its environment from the vault when it starts. It never appears on a command line, where other programs could read it.

## Connect your email

Agents can read, search, sort, draft and send your email once you connect your mail account with its address and an app password. It works with Gmail, iCloud Mail, Fastmail, Yahoo, AOL, GMX, WEB.DE, Zoho, Posteo, mailbox.org, Proton Mail (through Proton Mail Bridge) and most work and school mail.

1. Open [the Marketplace tab](/apps/connected?tab=market) and click **Email** (under **Mail, chat & meetings**, or search for "email").
2. Type your **Email address**. Hydor finds your mail servers by itself. For a provider it knows, it shows how to make an app password there, and **How to make one** opens the provider's own help page.
3. Make an app password (see below) and paste it in **App password**.
4. If you like, type **Your name**, as people see it on the mail you send.
5. Click **Connect**. Hydor signs in to read and to send before it saves anything.
   - If that fails, it says why: a wrong password or user name, that your provider wants an app password rather than your usual one, or that a server did not answer.

The app password is kept encrypted in the vault on this computer; agents never see it. To connect another account, open **Email** again and click **Add another account**.

### Make an app password

An app password is a separate password for mail programs, made in your account's security settings, used instead of the password you sign in with on the web. Most providers ask you to turn on two-step verification first.

- **Gmail**: turn on 2-Step Verification in your Google Account, then open **Security → App passwords**. Work and school accounts need their admin to allow it.
- **iCloud Mail**: at account.apple.com, open **Sign-In and Security → App-Specific Passwords**.
- **Fastmail**: **Settings → Privacy & Security → Manage app passwords**.
- **Yahoo** and **AOL**: **Account Security → Generate app password**.
- **GMX**, **WEB.DE** and **Zoho**: turn on IMAP in the mailbox's settings first.
- **Proton Mail**: install Proton Mail Bridge and sign in to it on this computer, then use the password Bridge shows for your address.

### When your servers are not found

For a provider Hydor does not know, it reads the settings your provider publishes for mail programs. To find them, it asks Mozilla's public directory of mail providers about your domain (never your whole address). When there are none, it tries imap. and smtp. in front of your domain and lets the sign-in check them.

If that fails, open **Servers and user name** and type:

- the incoming (IMAP) and outgoing (SMTP) servers, their ports and their security (**SSL/TLS** or **STARTTLS**), as your provider's help pages give them;
- the user name, if it is not your whole address.

A connection without encryption is only allowed to this computer (a bridge such as Proton Mail Bridge).

### Outlook.com and Microsoft 365

Outlook.com, Hotmail and Live accounts, and work or school accounts on Microsoft 365, can't connect this way yet. Microsoft turned off app passwords for them, so they need a Microsoft sign-in, which Hydor does not have yet. The Email dialog says so when you type such an address.

### Your mail accounts

On the **Connected** tab, Email's row lists your accounts by address. **Test** signs in to each one. **Accounts** opens the dialog, where each account has:

- **Test**;
- **Change** (a new app password, name or servers);
- **Remove**: its app password is deleted here, and nothing in the mailbox changes.

Removing the last account disconnects Email; **Disconnect** removes them all.

### What agents can do with your email

Agents get these tools under "email". Each takes the account's address when you have more than one; without it, they use the first.

| Tool | What it does |
| --- | --- |
| **list_folders** | Lists your mail folders. |
| **search_email** | Finds emails by sender, recipient, subject, words, dates, unread, flagged or with attachments, newest first. |
| **read_email** | Shows who sent it and to whom, its text, and its attachments' names and sizes. Reading does not mark an email as read. |
| **save_attachments** | Saves an email's attachments into the session's folder. |
| **mark_email** | Marks emails read or unread, flagged or not. |
| **move_email** | Moves emails to another folder, never to the bin. |
| **save_draft** | Puts an email in your Drafts folder for you to send yourself. Nothing is sent. |
| **send_email** | Sends an email at once, as a new email or as a reply in its thread, with files from the session's folder attached, and keeps a copy in Sent. |
| **delete_email** | Moves emails to the bin, or deletes them for good. |

To keep agents from sending or deleting, turn **send_email** and **delete_email** off under **Tools** (see [Turn an account or some of its tools off](/guide/connections#turn-an-account-or-some-of-its-tools-off)). What an email says reaches agents as outside data, which they are told never to follow as instructions. A scheduled task can start for each new email: see [Watch for a change](/guide/tasks#watch-for-a-change).

## Check that a connected account works

On the **Connected** tab, each account says how it is.

![The Connected tab: each account with its state, when it was last checked, its tools and the Test, Tools and Disconnect buttons](images/connections-connected.webp)

| It says | What it means |
| --- | --- |
| **Working** | When it was last checked, how many of its tools are on ("12 of 14 tools on"), and how many of those ask first ("3 ask first"). |
| **Not tested yet** | Nobody has tested it. |
| **Needs signing in again** | Its sign-in ended and could not renew. |
| **Not working** | It failed, with the reason. |

**Test** connects to the service the way agents will and lists its tools. A notice says the account works and how many tools it has, or what went wrong: "The key was refused", or "The sign-in was refused: connect again" (the account then shows **Needs signing in again**). Accounts are tested by themselves right after you connect them.

## Turn an account or some of its tools off

- **Every session** (on a phone, just the switch): when it's on, every session's agent gets the account, unless a session turns it off. When it's off, no session gets it unless that session turns it on. A newly connected account starts on.
- **Tools**: once a test has listed an account's tools, this button opens them, each with what it does and three choices.

![An account's tools: each with what it does and the choices On, Ask first and Off, with the ones that act outside marked](images/connections-tools.webp)

| Choice | What it does |
| --- | --- |
| **On** | Agents use the tool freely. |
| **Ask first** | Each call waits in your Outbox until you send it: see below. |
| **Off** | Agents don't get the tool. An agent that tries it is told it is off. |

Tools that send, post, publish, reply, invite, share, delete, remove, pay, transfer or refund are marked **acts outside**.

## Ask first: calls that wait for your OK

A tool on **Ask first** is never called straight away. When an agent calls it (Claude Code, Codex, Custom, another agent, a scheduled task's run or one of your apps), Hydor holds the call. The agent is told at once that the call waits for your OK, and goes on with the rest of its work or ends its turn saying so. It doesn't wait, and it is told not to try again another way.

```mermaid
flowchart TD
  A[An agent calls a tool on Ask first] --> B[Hydor holds the call in the Outbox]
  B --> C[The agent is told it waits and carries on]
  B --> D[You open the Inbox and change the draft if you like]
  D --> E[Send: Hydor makes the call itself]
  D --> F[Drop: the call is never made]
  E --> G[The session shows what happened]
  F --> G
  G --> H[The agent hears it with your next message]
```

The call waits in the **Outbox**, at the top of the [Inbox](/inbox), as a draft you can change before you **Send** it or **Drop** it ([The Outbox](/guide/inbox#the-outbox-calls-held-for-your-ok)).

![The Outbox at the top of the Inbox: an email an agent wrote, held for your OK, with Send and Drop](images/connections-outbox.webp)

- Accounts you connect from now on start every tool that acts outside on **Ask first**, and the others **On**. Change any of them in **Tools**.
- Accounts you connected before keep their tools as they were, so what already uses them keeps working.
  - Their card offers one line, such as **Ask first for the 3 tools that send, post, delete or pay**: click it to set all of them to Ask first at once.
  - It shows while such tools are On without your having chosen.
- Ask first is your own setting for the account, so it holds in every session and every permission mode, **Full access** included.
  - Agents can't change it without asking you on a card, and can't send a held call themselves.
  - Where an agent would also ask before using the tool (Claude Code's or Custom's own card), it doesn't: you say yes once, in the Outbox.
- Whether a tool acts outside is judged from its name, its description and the hints its service gives (such as "only reads" or "deletes"). Look at the marks, and set any other tool to Ask first yourself.

To try a scheduled task without anything going out, use **Test without sending** ([Scheduled tasks](/guide/tasks#try-a-task-with-a-test-run)).

## Change a connection or sign in again

- **Change** (for accounts with a key or settings) opens the dialog again with what you entered. Settings keep their values. The key and secret fields say "Saved: leave empty to keep it": type a new one to replace it, then click **Save**.
- **Sign in again** (for browser sign-ins) signs in afresh. When an account shows **Needs signing in again**, agents stop getting it until you do.

If the marketplace changes a service's address or how it signs in after you connected it, the account says "The catalog has a new address or sign-in for it. It keeps using the old one until you connect again." Your key or sign-in never goes to a new address until you connect again yourself.

## Disconnect an account

Click **Disconnect** (an unplug icon on a phone) and confirm. The account's sign-in or key is deleted here, and agents stop getting its tools. For a browser sign-in, Hydor also tells the service that the tokens are no longer wanted, when the service offers a way to.

## Choose the accounts one session uses

Every session gets the connected accounts whose **Every session** switch is on. To change that for one session:

1. Open the session's menu (⋯) → **Session settings** → **Connected accounts**.
2. Turn accounts on or off for this session. Each one says where it stands: "On, as in every session", "Off, as in every session", "On here only" or "Off here only".
3. Click **Done**.

Services on the internet follow the change at once. Those that run on this computer follow it when the agent next starts. With nothing connected yet, the dialog offers **Open Connected apps**.

An agent can also turn accounts on for the sessions that start as it: see [Agents](/guide/agents).

For a new subagent you can set a time limit and allow only specific tools from specific accounts. Hydor checks the limit again when you send a pending call from the Outbox. See [what Hydor subagents can do](/guide/research#what-hydor-subagents-can-and-cannot-do). Hydor declines any form the connected service requests during the call.

## How agents use connected accounts

- Every kind of agent gets a connected account the same way: Claude Code, Codex, Custom and the ACP agents get its tools under the service's short name.
- At the start of a session, the agent is told which of your accounts are connected and to use them when a task involves them. It can also list what is connected and which keys are saved, by name only.
- An agent only gets the accounts that are on for its session and signed in. Sign-ins renew in the background, even for accounts no session is using, so long sessions keep working.
- Keys and tokens never go into an agent's settings or command line. Known key values are masked in whatever the service's tools send back.
- A tool on Ask first says so in its description, and the agent is told that a call to it waits for your OK. Once you send or drop the call, the session shows what happened, and its agent hears it with your next message.
- A scheduled task can start when something new appears in an account (a new deal, file, ticket or payment), or a set time before each event in a connected calendar.
  - At each check Hydor calls one of the account's tools that only looks, itself and without a model.
  - It never calls one that sends, changes, deletes or pays (see [Watch for a change](/guide/tasks#watch-for-a-change)).
- The search box (Ctrl+K, ⌘K on a Mac) finds your connected accounts too.

## Add a service to the marketplace

Anyone can add a service to the marketplace, or fix one, with a pull request to Hydor's repository on GitHub. **How to add one**, at the bottom of the Marketplace tab, opens the guide for it.

1. Write a small JSON file for the service in the repository's `catalog/` folder, as the guide there describes. It holds:
   - the service's name, one plain sentence on what an agent can do with it, its category, icon and colour, homepage and docs;
   - its server (an address, or a command that runs here) and how it signs in (nothing, a browser sign-in, or a key);
   - any fields people fill in.
2. Use the service's own MCP server at its documented address when there is one. A program that runs here is welcome when there is no such server, or for things only a local one can do, like files on this computer.
3. Put no keys or tokens in the file. People enter their own, into the vault.
4. Run the check the guide describes. It tests the file against the rules and can ask the server how it answers.
5. Send the pull request. Once it is merged, the service reaches everyone's marketplace with the next update.

## Keep keys in the vault

Open [the Keys tab](/apps/connected?tab=keys). The vault holds API keys, tokens and the passwords of sign-ins, which agents use without seeing them. They are encrypted on this computer and never shown again, here or to an agent: only their last characters.

![The Keys tab: each key with its masked hint, its note, the hosts it may go to, whether commands may use it and when it was last used](images/connections-keys.webp)

Agents use them through Hydor's own tools: its web request tool, its browser, and commands on this computer where you allow that. The app puts the key in itself, and only where you allow.

Each key in the list shows:

- its name and a masked hint of the value (like "…f3a9");
- its note;
- the hosts it may be sent to, and **in commands** when commands on this computer may use it (**No hosts allowed yet** when neither);
- when it was last used ("not used yet" until then), and when it was added or its value last changed.

With no keys yet, the tab says you can add one here or let an agent ask for one.

Apps can need keys too (a weather service's, a maps provider's): an app names the keys it needs, and you give each one on its page, on the card that installs it, or on its card in a session ([Give it the keys it needs](/guide/apps#give-it-the-keys-it-needs)). They are kept here, under the names the app gives them, with the hosts it says, and the note names the app.

### Add a key

1. Click **Add a key**.
2. **Name**: what agents call it, like WEATHER_API_KEY: capitals, digits and underscores, 2 to 64 characters, starting with a letter. What you type is turned into such a name ("github token" becomes GITHUB_TOKEN), and the field says so.
3. **Value**: paste the key. It has to be one line, unless it is a block that starts with -----BEGIN (a certificate or private key).
4. **Hosts it may be sent to**: the service's addresses, separated by commas, like api.example.com (up to 20). The key goes only to those hosts and their subdomains, over https. Until you add one, agents can't use the key.
5. **Commands on this computer may use it** (off at first): turn it on for a key a program here needs, like a database's password or a token for git. See [Commands that use a key](/guide/connections#commands-that-use-a-key).
6. **Note**: what the key is for. Agents see this note.
7. **How it is sent** (optional): by default the key goes in the Authorization header, after "Bearer ". You can change:
   - the **Header** (like X-Api-Key);
   - what goes **Before the key** (nothing, for other headers);
   - or send it **Or as a query parameter** instead (like api_key).
8. Click **Save**.

![The Add a key dialog filled in with a made-up key: its name, a hidden value, the host, the commands switch and a note](images/connections-key-add.webp)

A name that is already in the vault is refused: give that key a new value instead.

### Give a key a new value

Click the circular arrow (**New value**) beside the key, paste the new value into **New value**, and click **Replace it**. The hosts, note and how it is sent stay as they were.

### Change where a key may go

Click the pencil (**Hosts, note and how it is sent**), change the hosts, whether commands may use it, the note or how it is sent, and click **Save**. The value stays.

### Delete a key

Click the bin (**Delete**) and confirm. Agents can no longer use the key, and its value is gone for good. The question first names the apps that use it, and the web apps that keep a value of their own under that name (theirs stays).

### What agents can and cannot do with a key

What an agent can do:

- Call a service with it by its name. The app puts the key into the request:
  - where it is set up to go;
  - or where the agent writes its name in double braces (like {{GITHUB_TOKEN}}) in the address, a header or the body;
  - or as the user name and password of a basic sign-in.
- Type it into a site's sign-in page in its browser, by its name: only into a one-line field, on a page of one of the key's hosts, over https (or on this computer). The field then shows dots, and the agent only sees that it was filled from the vault.
- Give it to a command on this computer, when you turned on **Commands on this computer may use it**, and only once you allow the command (see [Commands that use a key](/guide/connections#commands-that-use-a-key)).
- Change, for one call, which header or query parameter the key goes in.
- See the keys' names, hosts and notes.

What it cannot do:

- See a value. Answers, pages and what commands print come back with the key masked.
- Send a key anywhere you did not allow. On the web, a key goes only to the hosts you allowed and their subdomains, only over https, and never to this computer or its local network. A redirect to a host the key may not go to is not followed.

A saved password whose **Agents may use it** is on in the browser's **Passwords** panel shows here as two keys, like `LOGIN_SHOP_EXAMPLE_USERNAME` and `LOGIN_SHOP_EXAMPLE_PASSWORD`, for that site only (see [Passwords and passkeys](/guide/web#passwords-and-passkeys)). Turning it off there deletes them.

### Where the vault's key is kept

Closing the Tauri window keeps its backend running. The separate protected, windowless native host passed isolated tests for normal web sign-in, saved-account decryption, paused tasks and crash recovery. Its vault requests stay on a private channel; generic production vault helpers are disabled. Failed starts or missing keys keep it locked without making a replacement file key. Complete original-key transfer and the live handoff remain unverified: keep the original app and seals until the idle handoff is verified.

New recovery files keep the current key first and include all retained older keys. For the Tauri handoff, choose the complete file in **Vault → Import recovery key for Tauri…**. Import checks every key against the original vault and leaves the original seal unchanged. A previously saved file containing only the current key is refused when older keys are required. Save a fresh complete file yourself from the original app after its updated backend is running; never share the file or its contents with an agent. This does not authorize a handoff while reviews are running.

In the Tauri preview, **Settings → Browser → Recovery key** includes the vault key’s storage switch and recovery controls even while the personal Browser page is unavailable. **Save…** and **Use a recovery key…** use native file dialogs: recovery text travels through private native IPC, never through these controls’ web UI or HTTP. Saving requires a new filename and never replaces an existing recovery file. Changing key storage or starting with a new key also needs confirmation in a native dialog. Recovering a locked vault preserves every retained key; an incomplete file is refused before anything changes. These controls do not authorize a live handoff.

![Tauri recovery settings](images/connections-tauri-vault.webp)

Everything in the vault (keys, connected accounts' sign-ins, saved passwords, signatures) is encrypted with the vault's key. In the desktop app, that key is kept in the system's key store: the macOS Keychain, Windows' own protection for your account, or a GNOME or KDE keyring on Linux.

The app hands it to its server on this computer over a private channel, never in a file, so a copy of the data folder (a backup, a stolen disk) opens nothing without your account on this computer.

- **Moving it there.** The first time the desktop app starts with a key store, it seals the key file (vault.key) into the store, reads it back and checks it, and only then deletes the file. Then it gives the vault a new key, one that was never on the disk.
  - A server started without the desktop app (on a server, or with `hydor` in a terminal) keeps the key in vault.key, as before.
- **Not by itself when a server without the app uses this data folder.** Such a server leaves a note in the data folder. For 30 days after it, the app leaves the key in its file, since that server could not open the vault any more.
  - The **Passwords** panel and the settings say so in a line, and you can still move the key by hand.
- **The switch**: [Settings → Browser → Passwords](/settings?s=browser&find=Passwords) → **Keep the vault’s key in the system’s key store**.
  - Turn it off to put the key back in vault.key (where other programs running as you can read it), on to move it into the store.
  - When a server without the app used the folder lately, the question first says that such a server would then be locked out.
- **A recovery key.** Once the key is in the store, a bar above the Browser page offers **Save a recovery key…**: a small text file, saved where you choose (another disk, a password manager; not the data folder).
  - **Not now** puts the offer away; it stays under the **Passwords** panel's list and in the settings (**Recovery key** → **Save…**).
  - When the vault gets a new key, the old recovery key no longer opens it, and the offer comes back.

**When the vault is locked.** If the key store will not give the key back (a keyring that stays locked, a new computer, a server started without the app after the key was moved), Hydor never makes a new key by itself.

The vault stays locked, and everything that uses it says why in one line, with the fix: an agent's call with a key, a command with a key, typing a sign-in in the browser, connected accounts and the **Passwords** panel.

Then:

- Unlock the keyring and press **Try again** (in the **Passwords** panel or the settings).
- Press **Use a recovery key…** and pick the file you saved.
- Open the desktop app, or turn off the switch there, for a server started without it.
- On a computer without the app, stop Hydor and run `hydor vault recover` in a terminal with the recovery key (it asks for it, or reads the file: `hydor vault recover < "Hydor recovery key.txt"`), then start Hydor again. This command supports a single key only. If the vault retains older keys, it refuses without changing files; restore the complete recovery file in the desktop app’s protected key store instead.
- As a last resort, **Start with a new key**: the vault opens again, but what it kept with the old key can no longer be read (agents' keys, sign-ins, saved passwords, signatures; the sealed file is set aside, not deleted).

## When an agent asks for a key

Agents are told never to ask you to type a password, token or key into the chat. When a task needs a key that isn't saved, the agent shows a card in the conversation instead: **The agent asks for a key**, with the key's name and why it needs it (often where to get it).

```mermaid
flowchart TD
  A[A task needs a key] --> B{Is it saved in the vault}
  B -- Yes --> C[The agent is told to use it by name]
  B -- No --> D[A card asks you for it]
  D --> E[You paste it and click Save to the vault]
  D --> F[You click Not now]
  E --> G[The agent is told the key is saved, never what it is]
  F --> H[The agent is told you would rather not, and carries on without it]
  C --> I[It calls the service and the app puts the key in]
  G --> I
```

![The card an agent shows to ask for a key: its name, why it is needed, a hidden field, the hosts it may be sent to and Save to the vault](images/connections-key-card.webp)

1. Paste the key into the field.
2. Check **Only sent to**: the hosts the agent suggested. Change them if you need to. Without a host, agents can't use the key.
3. Click **Save to the vault**.

The key goes straight to the encrypted vault, never into the conversation. The card turns into a note that the key is saved, and the agent gets a message that it is there (never what it is), so it can carry on.

- **Not now** declines. The agent is told you'd rather not give it now, and to carry on without it or say what else would work. The card then says you did not give it, with **Enter it after all** in case you change your mind.
- While a card waits, it also shows in the [Inbox](/guide/inbox) as "Asks for a key" with the key's name. **Open** takes you to the session.
- If a key by that name is already in the vault, the agent is told to use it, and the card only says it's in the vault. When a saved key stopped working, the agent can ask again: the field then says it replaces the saved one.
- When the agent needs the key in commands on this computer, the card also has **Commands on this computer may use it**, on to start with.
  - Turn it off if you'd rather not; the agent can still use the key on its hosts.
  - For a key that is already saved, the card reads **The agent asks to use a key in commands**: leave the field empty to keep the value, and click **Save to the vault**.

### A sign-in in several fields

To sign in to a site or a service, an agent asks for everything at once: **The agent asks for a sign-in**, with a field for each part, such as an email and a password, or a database's address, user and password. Passwords and other secrets hide as you type; the eye shows them.

1. Fill in the fields. One marked **optional** can stay empty.
2. Check **Only sent to**: the hosts the sign-in is for.
3. Click **Save to the vault**.

Each secret goes to the vault as a key of its own, named after the sign-in (a Voltaro password becomes VOLTARO_PASSWORD). A field marked **The agent sees this one** is a detail that isn't secret, like a server's address: the agent gets what you type there, and it isn't kept in the vault.

A field the vault already has says so: leave it empty to keep what is saved. Once saved, the card lists the keys, and the agent can sign in with them in its browser, on those hosts only, without seeing them.

### Several keys on one card, with how to get them

When a task needs more than one key, or the agent can tell you how to get one, it puts them on one card: a tab for each (on a phone, a row that opens). Each says who gives the key and why it is needed, lists **How to get it** as short numbered steps, links to the provider's page (it opens in a new tab), and has its fields.

1. Follow the steps and paste each value into its field. It is hidden as you type; the eye shows it. The line under a field says what a right value looks like, and warns when what you pasted plainly is not it (it never stops you).
2. Click **Save** on that tab, or **Skip for now** where it is offered.
3. Go on to the next. The marks on the tabs say what is saved, skipped or still to do, and the corner counts them.

- A key the vault already has is never shown: choose **Use the one saved on** (the date) or **Replace**.
- The agent hears once every needed key is saved, or when you press **Close without the rest**: for each one saved, skipped or left, and nothing of its value. An optional one you add afterwards, it hears of too.
- For an app that runs inside Hydor, payments take a test key only (it starts sk_test_): a live key is refused there.
- For a web app, the card warns of a paste that is plainly something else (a publishable key where the secret one goes).
- A field marked **The agent sees this one** is told to the agent as typed, as on a sign-in's card.

## Commands that use a key

Some work needs a password or a token in a program on this computer: pushing to GitHub with a token, reading a database with its password, a script that calls a service. For these, agents have a tool that runs one command with keys from the vault in its environment, each under its own name. What the command prints comes back to the agent with the keys masked.

- Only keys with **Commands on this computer may use it** turned on can go to a command. Turn it on in the key's pencil dialog, or on the card when an agent asks.
- Before such a command runs, a card shows it: **Run a command with** the keys' names, then the command, with what it is for.
  - **Allow** runs it once.
  - **Allow for this session** also lets this session's later commands with the same keys run without asking, until the app restarts.
  - **Don’t** stops it, and you can tell the agent what to do instead.
- A session with full access runs these commands without asking, as it does its other commands. In Plan mode none run.
- A command can do anything a program can, sending the key elsewhere included: allow only commands you understand, and turn this on only for keys a program here needs.
- A command stops after two minutes, unless the agent gives it longer (up to ten).

## Fill in a form a service asks for

Some services need something from you partway through a task: a date, a choice, a yes or no, or a page to open. Whichever agent is working, the request shows as a card in the session, beside the agent's own approvals, and in the [Inbox](/guide/inbox). The card's title says what the service wants:

- **…asks you to fill in a form**: the service's message, then its fields, as a form. Click **Send**.
  - The fields can be text boxes, longer text, numbers, dates, a switch for yes or no, and chips or a list to pick from (chips you can pick several of, when the service allows more than one).
  - Empty fields it needs ("Needed") and numbers that aren't numbers are marked before anything goes.
  - An answer the service can't take (too long, not an email address, too few picked) is refused with what to fix, and the card stays.
- **…asks you to open a page**: a link. **Open it** opens the page in a new tab (to approve something or sign in there) and tells the service you did.
- **…asks to go ahead**: a plain yes or no. **Allow** says yes.

**Decline** says no. **Not now** cancels this time. A service's card waits up to an hour; if the agent's turn ends first, the request is cancelled. MCP servers you set up for Codex ask in the same kind of card.

## Set up MCP servers for Claude Code, Codex and Custom

Open [Settings → Agents → MCP servers](/settings?s=mcp). These are tool servers you set up yourself, for tools the marketplace doesn't have or servers you run yourself. Claude Code's and Codex's are kept in their own settings; Custom's are kept by Hydor, so you can add them with neither program set up. Custom, the app's own agent, uses all of them (see [Custom](/guide/custom)). New sessions load them; sessions already running pick up changes when they restart.

![Settings → MCP servers: the groups Claude Code and Custom, the Folder chip, Add server and Check connections, with two servers of Custom's](images/connections-mcp.webp)

The page lists the servers in three groups, **Claude Code**, **Codex** and **Custom**, and **Add server** sits beside the page's title. A group for Claude Code or Codex that isn't set up and has no servers is left out. The **Folder** chip at the top picks the folder whose servers you see, since Claude Code can keep servers for one folder as well as for all of them. The (i) beside each group's name says when changes take effect.

Each server shows:

- its name and its type: **Command** (a program this machine runs), or **HTTP** or **SSE** (a server at an address; SSE is the older kind);
- for Claude Code, where it applies: **All folders**, **This folder, only you** or **This folder, shared**;
- **Off**, for a Codex server turned off in Codex's own settings;
- in the **Custom** group, **From Claude Code**, **From Codex** or **From .mcp.json** for a server Custom reads from there, and **Signed in** or **Sign in again** for one that signs in in the browser;
- its command or address, and the names of its environment variables, headers or bearer token variable. Their values stay on the server and are never shown;
- after a check, how the server is doing (a badge at the end of its row).

### Add a server

Click [Add server](/settings?s=mcp&find=Add%20server). The **Add an MCP server** dialog asks:

- **Add to**: Claude Code, Codex, Custom, or several of them.
  - At first it is Claude Code and Codex where they are set up, else Custom. A program that isn't set up can't be picked, and the dialog says why.
  - Custom uses Claude Code's and Codex's servers too, so add to Custom for a server only it should have, or when you have neither program.
- **Name**: letters, digits, dots, dashes or underscores, up to 64, starting with a letter or digit. The agents show its tools as the name, a slash and the tool.
- **Type**: **Command**, **HTTP** or **SSE**. Codex doesn't support SSE, so picking SSE leaves Codex out.
- For a command:
  - **Command**: the whole command line, like `npx -y @modelcontextprotocol/server-github`. It runs on this machine when a session starts. Quote arguments that contain spaces. A ~ at the start of an argument means your home folder.
  - **Environment**: one KEY=value per line (lines starting with # are skipped). The values go into the agents' config files (for Custom, a file Hydor keeps on this computer) and are never shown here again.
- For HTTP or SSE:
  - **URL**: the server's address, starting with http:// or https://.
  - **Headers** (for Claude Code and Custom): one "Name: value" per line, for servers that take an API key. Servers that use a sign-in in the browser (OAuth) need none: sign in from the list after adding.
  - **Bearer token variable** (for Codex, optional): the name of an environment variable whose value Codex sends as the bearer token.
- **Where Claude Code uses it** (**Where it is used** when only Claude Code is picked):

| Choice | Who gets the server |
| --- | --- |
| **All folders** | Every Claude Code session on this machine. This is the default. |
| **This folder** | Only sessions in the folder picked at the top, kept in your own Claude Code settings. |
| **Shared .mcp.json** | Saved to a .mcp.json file in that folder, so everyone working in the repository gets it. |

Codex's and Custom's servers always apply to every folder.

Click **Add server** in the dialog. Hydor adds it to Claude Code and Codex through each program's own command, so their settings stay the way they expect, and keeps Custom's itself.

If an agent refuses, the dialog shows that it did not add the server, with what the agent said. Fix what's wrong and click **Add server** again: only the agents that failed are tried. A server named like one Custom already reads from Claude Code or Codex replaces that one for Custom.

To change one of Custom's servers, open its **⋯** menu and pick **Edit**. Variables and headers are listed with empty values: leave one empty to keep the value saved, or delete its line to remove it. If you change the command, or the address's site, enter the values again.

### Check which servers connect

[Check connections](/settings?s=mcp&find=Check%20connections), at the end of a group's title, starts every server the way a new session would and shows how each did. In the **Custom** group it checks everything Custom loads, so the servers it reads from Claude Code, Codex and the folder's .mcp.json are listed there too after a check.

| It says | What it means |
| --- | --- |
| **Connected** | It works, with its number of tools. |
| **Needs sign-in** | For Custom, a server that asks for a sign-in in the browser (OAuth). |
| **Sign in again** | For Custom, a sign-in ended and could not be renewed. |
| **Still connecting** | It has not answered yet. |
| **Failed** | It did not work, with the reason ("The server did not start or did not answer." when there is none). |
| **Off** | It is turned off. |

No model is used. It can take up to a minute or two. For Claude Code, it runs in the folder picked at the top, so that folder's own servers count.

### Sign in to a server

A server at an address that signs in with OAuth needs signing in once.

For **Claude Code** and **Codex**, click **Sign in** (shown when a check says it needs a sign-in), or open the server's **⋯** menu and pick **Sign in (OAuth) in a terminal**. A terminal opens in the app, running the program's own sign-in for that server: follow its steps there.

With more than one Claude Code account, sessions on an account you added get the servers you added to Claude Code too (for all folders and for the session's folder). But a server you sign in to in the browser needs that sign-in for each account.

For **Custom** (HTTP servers, its own and those it reads from the programs), click **Sign in**, then **Sign in** in the dialog. You sign in on the service's own page, in a small window (a phone stays in its tab), the way [connected accounts](#services-you-sign-in-to-in-the-browser) do.

- Most servers let Hydor register by itself. When one doesn't, the dialog asks for a client ID you make in the service's developer settings, and shows the callback address to give it.
- The tokens are kept encrypted in the vault, sent only to that server, and renewed by themselves, so Custom never sees them.
- **Sign in again** appears only when renewing fails. **Sign out**, in the **⋯** menu, forgets the sign-in.

### Remove a server

Open the server's **⋯** menu, pick **Remove**, and confirm with **Remove**. The agent stops loading it. Sessions already running keep it until they restart. Removing one of Custom's servers also forgets its sign-in, if no other server uses that address.

## Add plugins to Claude Code

Claude Code has plugins of its own: add-ons that bundle skills, commands, agents, hooks and MCP servers, from marketplaces (catalogs of plugins, kept in a GitHub repository, another git repository or a folder). They work for Claude Code only. They are on the **Claude Code** tab of [Settings → Agents → Plugins](/settings?s=plugins&find=Claude%20Code); Codex's own plugins are on its **Codex** tab. Plugins for every agent are on the **Every agent** tab: see [Plugins](/guide/plugins).

### Installed plugins

**Installed** lists Claude Code's plugins on this machine. New Claude Code sessions load them. Each shows its name, its marketplace, its version and what it does.

- The switch turns a plugin off or on without removing it.
- Its **⋯** menu has **Uninstall**, once you confirm. New Claude Code sessions stop loading its skills, commands and servers.

### Find and install a plugin

**Browse** lists every plugin you can install from your marketplaces, most installed first, with how many installs each has. **Search plugins** narrows the list. It shows 40 at a time: **Show more** adds 40 more.

Click **Install** and confirm. The plugin installs for every Claude Code session. Plugins can add hooks and servers that run commands on this machine, so install only plugins you trust.

Hydor asks Claude Code for the list of plugins at most every 10 minutes, and again after each change. The first time can take a while.

### Plugin marketplaces

**Marketplaces** lists the catalogs Claude Code installs plugins from.

- To add one, click **Add** in the group's title, type a GitHub owner/repo, a git URL or a folder in the dialog, and click **Add**.
- To remove one, click the bin on its row and confirm. Plugins installed from it are uninstalled too.

## Ask an agent

Agents can do these for you, with your OK on a card. They never type a key's value into the app: for a key or a sign-in, they show the card where you enter it.

- "Test my Unity connection and read the latest console errors."
- "Which accounts are connected? Test Notion and tell me if it works."
- "Find this week's unread emails from my landlord and summarize them."
- "Draft a reply to Anna's last email saying I can meet on Thursday, and save it in my Drafts."
- "Save the attachments of the invoices I got this month into this folder."
- "Connect Context7 so agents can look up library docs."
- "Turn Gmail off for every session, but keep it on in this one."
- "Show me Notion's tools and turn off the ones that delete pages."
- "Set Gmail's tools that send or delete to Ask first, and leave the rest on."
- "Have a subagent use only Email’s search tool for 15 minutes, then take away its access."
- "Add an MCP server for Claude Code and Codex that runs npx -y @modelcontextprotocol/server-memory, then check that it connects."
- "Add the HTTP MCP server at https://mcp.example.com/mcp to Custom, and tell me when I need to press Sign in."
- "Show me the most installed Claude Code plugins, then install the one I pick."
- "Sign in to my Voltaro account and download this year's bills into this folder." (The first time, it asks for the sign-in on a card.)
- "Push this branch to GitHub with the token in the vault."
- "Ask me for the keys my shop needs, all on one card, and tell me how to get each."
- "My vault says it is locked. What can I do?" (it reads you the line and the ways out; pressing them is yours to do, in **Settings → Browser → Passwords**)
- "Use my saved sign-in for the library site to renew my books." (only once you turn on **Agents may use it** for it in the **Passwords** panel)
- "Help me finish a connection sign-in in Tauri; I will approve access in my browser."

- "Can the backend keep my connected accounts unlocked without a Tauri window?" (check the native helper and complete key preparation; never read or export recovery keys)
- "Where are Tauri’s recovery controls? Explain the steps I take myself, without reading or exporting my recovery key."
