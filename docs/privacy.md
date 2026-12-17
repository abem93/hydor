# What leaves your computer

Every connection Hydor makes to the outside, what it sends and how to turn it off. [Back to the README](../README.md).

## The short answer

- **Hydor has no telemetry.** No analytics, no usage counters, no crash reports, no account with us, no
  install ID, nothing that says who you are or how you use the app. There is no Hydor server in the middle: the
  app does not report to anyone.
- **The app you open loads nothing from other sites.** Its fonts, scripts and pictures come from your own
  server, and its security policy forbids the page from loading more. The one exception is the video players of
  YouTube and Vimeo, which a reply or an app can show in a frame.
- **Your conversations go to the model you chose, and nowhere else.** Claude Code talks to Anthropic, Codex to
  OpenAI, Custom to the model service or the model on your computer you picked. Hydor adds no copy or middleman.
- **What else leaves is small and listed here**: update checks, price and model lists, one-time downloads, and
  the lookups your agents ask for (a web search, a paper, a font). Most of them are on a page below with the
  host they go to. Most carry no words of yours; the few that do are marked.
- **A confidential session sends nothing out.** It runs on a model on your computer and Hydor turns every tool
  that would reach the internet off for it (see [Confidential sessions](#confidential-sessions)).

This page lists what Hydor itself does. What the agents do on a task (run commands, browse, call a service you
connected) is theirs to decide, and no list could cover it. What the model companies do with your conversations
is in their own terms.

On macOS, Hydor reads Claude Desktop's local session metadata to show side sessions beneath their parent in the sidebar.
The link is sent only to signed-in Hydor administrators viewing the session list or conversation.

### Where your data goes

| Data | Where it goes |
| --- | --- |
| Your conversations | The model you chose: Anthropic (Claude Code), OpenAI (Codex), or the service or model on your computer you picked for Custom. |
| Small jobs by the helper model (names, memory notes, commit messages…) | The same way a session goes, so they carry words of yours. A helper model on your computer keeps them there. |
| Web searches and lookups your agents ask for | The search provider or public source involved: the search words, a DOI or the name of the thing, as the tables below list. |
| Update checks, price and model lists, one-time downloads | GitHub, npm, PyPI, Hugging Face and the like. Most carry no words of yours. |
| Search by meaning, word suggestions, speech recognition on this machine, the picture tools | Downloaded once. The models then run on your computer: what you write, say or make stays on it. |
| A confidential session | Nowhere. |
| Telemetry, analytics, crash reports | None exist. |

```mermaid
flowchart LR
    You[Your computer running Hydor] -->|conversations and helper jobs| M[The model you chose]
    You -->|search words and lookups agents ask for| S[Search providers and public sources]
    You -->|checks and one-time downloads| U[GitHub, npm, Hugging Face, price tables]
    You -.->|nothing| T[A Hydor server or telemetry]
```

## What was checked

Every place the server, the desktop apps, the command line, the web app, the installer and the Docker image
make a network request: web requests, sockets, hard-coded hosts, downloads and package installs.

- **Dependencies** were read too for analytics or crash-reporting libraries; there are none, and nothing in the code sends an identifier of the install or the person.
- **Programs Hydor starts** are asked to send no usage statistics where it can (vLLM, for one). Claude Code and Codex are separate programs, with settings and policies of their own, and Hydor leaves those as they are.
- **Every host** you read below sees your IP address and the usual headers of the request, as any website would. Hydor adds the name of the program (`Hydor`, with its version only to the update check) and no identifier that stays the same from one request to the next.

You can check it yourself: the code is open, and a network monitor (Little Snitch, OpenSnitch, Wireshark, or
`ss -tp` on Linux) shows each connection as it happens.

## On by default, in the background

These need nothing from you and are on from the first start, except where noted.

| Host | When | What is sent |
| --- | --- | --- |
| `github.com` (and the download servers it redirects to) | **Desktop apps:** a minute after they start, then every 4 hours. **Installs from git** (the installer, Docker): 3 minutes after the server starts, then once a day. | The apps ask for one small file that names the newest version for your system, with `hydor/<version>` as the program's name. A copy from git runs an ordinary `git fetch` against the address it was cloned from. GitHub sees your IP address, as any website would. With **Update automatically** on, a new version of the app is downloaded too. |
| `registry.npmjs.org` (or the registry your npm is set to) | About 10 minutes after the app starts, then once a day. Also the first time an agent program is needed and not installed. | npm asks for the newest version of each agent program on the computer (Claude Code, Codex, Gemini CLI…), by its package name, with npm's usual headers (npm and Node.js versions, your system). With **Update automatically** on, newer versions are downloaded. |
| `naget.com` | While Naget Search is on (it is by default): when the server starts if the list is older than a day, then once a day. | A request for Naget Search's list of categories. No search words and no key of yours are in it. |
| `raw.githubusercontent.com` | The first time after a start that the app works out what usage would cost, then at most once a day. | A request for a public price table (LiteLLM's). Nothing of yours. |
| `pypi.org`, `files.pythonhosted.org`, `huggingface.co` | Once, a minute after the first start, to set up search by meaning (about 350 MB with its Python packages). | The names of three Python packages, and the model's files at a fixed version. The model then runs on your computer: your notes and searches never go anywhere. |
| `api.anthropic.com` | While the app is open and reads your Claude plan's usage, and while a session waits for a limit to lift. With more than one account of an agent, also when the app starts, and when a session starts or gets a message, so that it runs on an account with usage left. Only for the Claude Code accounts signed in with claude.ai. | The sign-in token Claude Code already keeps for that account, to read your plan's limits and any limit resets you hold. Nothing from your conversations. |

### Small jobs by the helper model

By default the helper model is Automatic: Claude Haiku through Claude Code (or Codex if Claude is not signed in), on one of your accounts that is signed in; with neither signed in, one of your Custom models, and neither program is started. Those jobs go to Anthropic or OpenAI the way a session does (or to your Custom model's provider), so they carry words of yours.

- **Always, on its own:**
  - names new sessions from your first message;
  - with memory on (it is on by default), writes memory notes, tidies them and learns from your conversations;
  - checks steps in Auto mode, drafts agents and reads pages for one question;
  - before a Naget Search, reads the filters the words of a web search state (a site, dates, a kind of page).
- **In your own browser, when you ask:**
  - translates the words of a page (or for a language you set to always be translated);
  - groups your tabs by their titles and addresses when you press the button;
  - makes cards and a quiz from an article, a YouTube video's captions or your highlights when you press **Quiz me on this page** or **Make cards**;
  - writes a change to a site from your words and a map of the page's structure when you press **Make the change**.
- **When you ask for them:** commit messages, pull request descriptions, terminal commands and drawings' code.

![Settings, Models, Helper model: the Model menu, set to Automatic](guide/images/agents-models-helper.webp)

## Only when you turn something on or use it

None of these happens until you do the thing in the first column.

### Models and speech

Keys, model services and the downloads that let models run on your computer.

| You | Host | What is sent |
| --- | --- | --- |
| Add an OpenRouter key and use it (Custom, pictures, videos, sound, captions) | `openrouter.ai` | The conversation or the prompt, and your key, as the model needs. The app names itself in the headers (`Hydor`, with its GitHub address). The model list, and its prices, are fetched without a key: when you open the pickers, while you have pinned models, and when a session runs on one. |
| Add another model service or a server of your own to Custom | The address you give | The conversation and the key you gave. |
| Look at, install or run Hugging Face models | `huggingface.co` | Model names, and your token if you gave one, to read sizes and to download files. |
| Turn on speech recognition on the server, "On this machine" | `github.com`, `huggingface.co` | Downloads of whisper.cpp and the model, once. Your voice stays on your computer. |
| Type in a message box or a document for the first time, with word suggestions on (they are on at first) | `github.com`, `huggingface.co`, `pypi.org`, `files.pythonhosted.org`, `download.pytorch.org` | Downloads, once, made by the Grayling engine on your computer (a program of its own, shared with the other programs that use it, which has a process of its own for downloads and never sees what you type): the engine's program itself (from GitHub), only when it did not come with the app; llama.cpp (from GitHub); the language model and the small model (from Hugging Face; after an update brings a new version of it, only the files that changed); and, the first time learning runs, the Python it learns with (from GitHub and PyPI) and PyTorch (PyTorch's own address: the processor build, about 200 MB, or the graphics card build, about 2.5 GB, the first time it learns on an NVIDIA card). Nothing you type, and nothing it learns from what you write, leaves your computer: the models run on it. |
| Pick "A service" for speech recognition | The address you give | Your recordings, and the key you gave. |
| Set up the picture tools on this computer | `huggingface.co`, `pypi.org`, `files.pythonhosted.org` | Downloads of three models and Python packages, once. Your pictures stay on your computer. |
| Dictate with the browser's own recognition | Whoever makes your browser (Chrome: Google; Safari: Apple) | Your voice. This is the browser, not Hydor. Choose **The server** in the Voice settings to keep it on your machine. |

### The Browser page

Everything here is in your own browser, and most needs a button pressed first.

| You | Host | What is sent |
| --- | --- | --- |
| Press **Make the change** or **Write it again** under the Browser page's **Change this site…** | The helper model's provider (nowhere for a model on this computer) | Your words (with **Write it again**, your first words and the old rules) and a map of the page's structure, about 6 KB at most: element names, ids, classes, roles and test ids, how much of the screen each part covers, the shapes of its links with ids masked and no query, how many headings of each level, the labels of its main parts and of a few buttons, and the part you picked if any. Never the page's text, a field's value, what is in a text box or an address with a query. **Show what is sent** shows it. If nothing matches, it is asked once more. **Pick what to hide** and the tweaks you keep send nothing. |
| Press **Check for breaches** in the Browser page's **Passwords** panel | `api.pwnedpasswords.com` (Have I Been Pwned) | The first five characters of each saved password's SHA-1 hash, one request per different five, asking for a padded answer. Never a password, a username or a site: the answer lists the hashes that start the same way, and the rest is compared on your computer. |
| Press the download in the Browser settings | `googlechromelabs.github.io`, `storage.googleapis.com` | A request for Chrome for Testing, once. |
| Add a Chrome extension from the Chrome Web Store (a link, an id, or **Add to Hydor**) | `clients2.google.com`, and the address it sends the download to | The extension's id, and a request for its file, once for each time you add it. |
| Type something that is not an address in the Browser page's address bar | The search engine you chose in the browser's settings (Google at first; DuckDuckGo, Bing, Brave, Ecosia, Startpage or your own address) | Your search words, as the page you open. This is your own browser. |
| Press **Quiz me on this page** (the right-click menu, or **Quiz me** under **Aa** in reader view), or **Make cards** on highlights, in your own browser | The helper model (Claude Haiku through Claude Code, or your choice in Settings → Models → Helper model) | The article's text or a YouTube video's captions (read from the page you have open, by pressing its own Show transcript button, with nothing sent to YouTube beyond what that button does), up to 36,000 characters in up to three calls, or the words and notes of up to 40 highlights in one; never the page's address, your sign-ins or your history, and never from a private tab. The cards and your reviews stay in the app's database on this computer; agents are refused them. |
| Press **Check this product** on a product page in your own browser | Your search providers (`naget.com` first); the shops and review sites the searches find; the helper model; `www.saferproducts.gov` (the US Consumer Product Safety Commission's recall list) | To the search provider: the product's name, brand, barcode and part number, and in some searches your country (Settings → Apps → About you). The server fetches up to 14 of the pages found (those sites see the server's address, as for any visit); their passages and the product's name go to the helper model (with a Naget key, Naget picks the passages from the fetched text first). To the recall list: the brand's name. Never the page's address, your account or your history. |
| Press **Check claims** on an article in your own browser (reader view's **Aa** box or the right-click menu; never a private tab) | Your search providers (`naget.com` first); the helper model; with **Dig deeper**, the **Deep research report** app and the search and model providers it uses | To the helper model: the article's text (up to about 12,000 characters) to pick the claims, then the claims with the search results' passages to weigh them. To the search provider: each claim's search words, with the page's own site left out of the results. **Dig deeper** sends the claim's text with the article's title, site name and date to the app. Never the page's address, your account or your history. The server does not fetch the pages found: it reads only the snippets the provider returns. Kept 30 days on this computer and cleared with the history. |
| Type in the Browser page's address bar, with **Search suggestions** on (it is at first) | The suggestion service of the search engine you chose (`suggestqueries.google.com`, `duckduckgo.com`, `api.bing.com`, `search.brave.com` or `ac.ecosia.org`; Startpage and your own address have none) | What you type, as you type it, as in any browser. Turn **Search suggestions** off in the browser's settings to stop it. |
| Browse in the Browser page (and when its ad blocker first starts, then whenever a list expires, about every 8 hours for uBlock Origin's quick fixes and every few days for the others, or when you press **Update now**) | The sites you open; for the blocker's lists: `ublockorigin.github.io`, `ublockorigin.pages.dev` and `cdn.jsdelivr.net` (uBlock Origin's lists and its copies of EasyList, EasyPrivacy and EasyList's cookie notices; `easylist.to` as a fallback), `pgl.yoyo.org` (Peter Lowe's list), `malware-filter.gitlab.io` or `curbengh.github.io` (the malicious URL list), `raw.githubusercontent.com` (uBlock Origin's page-fix scripts as Ghostery's adblocker packages them, and some language lists) and, for the lists you turn on, `filters.adtidy.org` (AdGuard's lists and several language lists), `easylist-downloads.adblockplus.org`, `easylist.to` and the other language lists' own hosts | What any browser sends the sites you open: your own browser connects to them directly. For the blocker's lists, only the requests for the lists go out, with nothing about the pages you visit but what any download sends. Your own browser keeps its sign-ins in a profile of its own on this computer; a private tab keeps its own apart, in memory, and forgets them when the last private tab closes. What the blocker counted (totals, hosts, sites) stays on this computer. |
| Browse in the Browser page of the desktop app (the layouts it reads search results pages by: when your browsing starts and they are due, then every 4 days while the desktop app is connected, an hour later after one could not be fetched, or when you press **Update now** under Browser settings → Search results) | `raw.githubusercontent.com` | Requests for six small public files of the app's repository, one layout each for Google, Bing, DuckDuckGo, Brave, Ecosia and Startpage. Nothing of yours: no search, no address, none of your lists. |
| Press **Fill** in **Fill this form** (the Browser page of the desktop app) | The [helper model](guide/16-agents-models.md) (Claude Haiku online on Automatic; a model on this computer keeps it here), once for a form | The form's questions (their words, headings and choices) and the parts of your profile, notes and documents picked for them, exactly as **What goes** shows, with anything kept in the vault taken out. Nothing else of the page goes: not its address, its other words or what its fields hold. The program that carries the call adds details of its own, such as the date and your account's email address. |
| Turn on **Keep my chats** or **Add what Hydor knows** for ChatGPT, Claude or Gemini (Browser settings → AI sites; desktop app) | `raw.githubusercontent.com` | Requests for three small public files of the app's repository, one for each site, which say where its pages keep the messages and the message box: with a switch on, when the app starts and they are due, then every 4 days. Nothing of yours. Your chats are read from the page in front of you and kept on this computer; **Add what Hydor knows** matches your notes there too, and only puts words into the box, never sending anything. |

### Accounts, chats, machines and mail

Connecting something of yours sends it your requests, with the token you gave.

| You | Host | What is sent |
| --- | --- | --- |
| Link a Telegram bot | `api.telegram.org` | Your bot's token, and what the chat carries: your messages, the agents' replies, buttons and notices. Hydor asks Telegram for new messages (long polling) while the bot is linked. |
| Press **Notify this device** | The push service of your browser (Google, Mozilla or Apple) | An encrypted message that a session finished or needs you. The push service cannot read it; it sees that one was sent, its size, and your server's address. |
| Connect GitHub or Gitea to open pull requests | `api.github.com`, or the address you gave | Your token, and requests for the pull requests of your sessions, every 3 minutes while one is open. |
| Add another machine, or connect an app (MCP) | The address you give | Your requests for that machine or app, with the token you gave. |
| Add a server of your own for a web app, and launch to it | That server, over SSH, and the app's address over https (the server itself then reaches Docker Hub, Docker's apt repository, the app's package registry and a certificate authority) | The app's saved files and the keys saved for it for that server, to your server only. Hydor makes its own SSH key for it and never reads `~/.ssh`. |
| Type an address in the Email connection's form | `autoconfig.<your domain>`, `<your domain>`, `autoconfig.thunderbird.net` (Mozilla), your DNS | Only for a provider the app does not know: your address's domain (never the whole address), to find its mail servers. |
| Connect an email account, or let agents and watchers use it | Your mail provider's IMAP and SMTP servers | Your address and app password, to sign in; the mail agents read, search, move, draft, send or delete, and the checks of a New email watcher. |

### Tasks and packages

Plain requests, and package names to install.

| You | Host | What is sent |
| --- | --- | --- |
| Schedule a task that watches a page | The page's own address | A plain request, as a browser would make. |
| Install an app, a plugin or a skill that needs packages | `registry.npmjs.org`, `pypi.org`, `files.pythonhosted.org`, and what the plugin names | Package names, to install them (without running their install scripts for Node packages). |
| Read or look at a PDF on a computer without poppler | `registry.npmjs.org`, once, or `cdn.jsdelivr.net` | A request for the pdf.js library. The PDF stays on your computer. |

## When an agent uses a tool Hydor gives it

Hydor gives its agents tools. The agent decides when to call one, and the call is what leaves.

| Tool | Host | What is sent |
| --- | --- | --- |
| Web search | `naget.com` (Naget Search, the first provider), then `html.duckduckgo.com` if it cannot answer. Also `api.search.brave.com` with a key, and your own SearXNG address. | **The search words** and the filters the agent set (sites, dates, languages), the name `Hydor`, and your IP address. Without a key, Naget Search gives a free daily allowance counted per network. |
| Reading a page with a question | `naget.com`, only with a Naget key | The page's address (a public one only) and the question; the page's text too when Naget cannot fetch it. Without a key the page is read on your computer. |
| Pictures and videos for things | `en.wikipedia.org`; the sites a search finds; `api.openverse.org`, `commons.wikimedia.org`, `upload.wikimedia.org` for photos | The name of the thing. A YouTube video is found by a web search, not by asking YouTube. |
| Papers and references | `arxiv.org`, `export.arxiv.org`, `doi.org`, `api.crossref.org`, `api.openalex.org`, `api.datacite.org`, `dblp.org`, `api.semanticscholar.org`, `aclanthology.org`, `api2.openreview.net` | A DOI, an arXiv id, or a title and authors, to find or read a paper or check a reference. `api.unpaywall.org` is asked only when you set `HYDOR_CONTACT_EMAIL`, and then gets that address, as Unpaywall requires. |
| Looking up integers (`oeis_lookup`) | `oeis.org` | The terms, words or A-number looked up. |
| Exporting a document, slides or a PDF | `fonts.googleapis.com`, `fonts.gstatic.com` | The names of the fonts used, to embed them. For text in a PDF that no font on your computer can draw, **the characters themselves** (at most 100 per request) are sent so that Google returns a font that has them. |
| Showing a source, a picture or a video in a reply or a deck | The sites involved, `i.ytimg.com`, `vimeo.com` | The server fetches the cited site's icon and the pictures a reply or deck shows, so your browser doesn't. Those sites see your server's IP address, not your browser. |
| Pages and slides the agent makes | `cdn.jsdelivr.net`, `unpkg.com`, `cdnjs.cloudflare.com`, `fonts.googleapis.com`, `fonts.gstatic.com`, `tiles.openfreemap.org`, YouTube and Vimeo players | A page may load a chart library, a font, map tiles or a video from these. They sit in a sandboxed frame, and **your browser** makes the requests, so they see your IP address and the page's address. |

### reading_search and Naget Search

`reading_search` searches the AI chats you keep (**Keep my chats**, or brought in from an export) and, once you turn
on **Remember what pages say**, the pages you read. It runs on your computer and calls no host.

- It is offered to your agents once a site keeps its chats, some are kept, or pages are remembered, and they use it without asking.
- What it finds becomes part of the agent's conversation, so it goes to that session's model like anything else the agent reads.
- Never in it: private tabs, temporary chats, sites switched off, the kinds of site that are never remembered (mail, banking, health, tax, chat apps, password managers, sign-in pages, local addresses) and chats or pages you forgot or cleared.

**Who runs Naget Search.** Naget (`naget.com`), which by its own privacy policy is a project of the Artificial
Intelligence Research Translation Initiative (AIX) and the Center for Intelligent Information Retrieval (CIIR) at the
University of Massachusetts Amherst.

- Its policy says what it keeps and for how long, and that it does not sell personal information: [naget.com/privacy](https://naget.com/privacy).
- To keep your searches away from it, turn it off (below) or put your own SearXNG first.

## Turning each one off

### Updates, prices and downloads

- **Update checks of the apps.** There is no switch that stops the look itself.
  - **Update automatically** (Settings → General) stops the download and install.
  - To stop the look, point `HYDOR_UPDATE_FEED` at an address that does not answer.
  - For a copy from git, `git branch --unset-upstream` makes it stop asking.
- **Agent programs' updates.** **Update automatically**, under Settings → Agents → Accounts → Agent programs, stops installs: the daily run then only reads the newest versions from npm.
  - The look has no switch.
  - An agent program that is missing and needed is installed once, and the Docker image starts with Claude Code's own updates off.
- **Price table.** Set `PRICES_URL` to nothing (an empty value). Estimates then use only the prices you set.
- **Claude plan usage.** Nothing is sent while no Claude Code account is signed in with claude.ai.
- **Model lists and prices from OpenRouter.** Do not add a key, pin no models and open no OpenRouter pickers.

### Search and models

- **Naget Search.** Turn it off in Settings → Capabilities → Search: the app then sends it nothing, not even the daily request for its categories.
  - Searches go to the next provider, and DuckDuckGo is on by default too.
  - Turn off every provider you do not want, and add your own SearXNG address to keep searches on your own server.
  - With none on, Claude Code and Codex use their own built-in search.
- **Helper model.** Pick a model on your computer under Settings → Agents → Models → Helper model. Then titles, memory notes, Auto mode's checks and the rest stay on your computer. Turn **Memory** off in Settings → Capabilities → Memory to send no conversation to it for notes.
- **Search by meaning.** Turn off **Search by meaning** in Settings → Capabilities → Memory, or start with `HYDOR_EMBED=off` to never set it up.
  - `HF_ENDPOINT` sends the model download to a mirror, and `HYDOR_EMBED_PYTHON` uses a Python you already prepared, which needs no Python packages from the internet.
  - While it is on, the titles and addresses (without query strings) of your own browser's history, bookmarks and downloads are also made into vectors on your computer, kept apart in the app's database; nothing of them is sent anywhere, and agents never see them.
  - So are the AI chats you keep, which agents reach only through `reading_search`.
- **Word suggestions.** Turn off **Word suggestions** in Settings → Capabilities → Word suggestions before you first type, or start with `HYDOR_SUGGEST=off` to never set them up.
  - `HF_ENDPOINT` sends the models' download to a mirror.
  - `GRAYLING_MODEL_DIR`, `GRAYLING_GGUF`, `GRAYLING_LLAMA_SERVER` and `GRAYLING_BIN` (or the older `HYDOR_SUGGEST_MODEL_DIR`, `HYDOR_SUGGEST_GGUF` and `HYDOR_SUGGEST_LLAMA_SERVER`) use what you already have, so nothing is downloaded.

![Settings → Search: the providers in the order they are tried, each with its switch and its menu](guide/images/web-providers.webp)

### What the browser reads

- **AI chat sites.** **Keep my chats** and **Add what Hydor knows** are off at first, a switch for each site (Browser settings → AI sites, or the site's padlock); with all of them off nothing is read and nothing is asked for. **Clear browsing data → AI chats** deletes the chats kept.
- **Remember what pages say.** Off at first (Browser settings → Pages).
  - On, the text of the pages you read (30 seconds on one, a quarter scrolled, reader view, or one you highlight, save or put on Read later) is kept in the app's database on your computer, cut into passages.
  - Each passage gets a vector when search by meaning is on, so the address bar and the search box find a page by its words.
  - It is read from the page in front of you: nothing is fetched, no model is asked and nothing is sent anywhere.
  - Never kept: private tabs, pages with a password, card or code field, local and intranet addresses, AI chat sites (kept apart), and the sites you add.
  - Also never kept: the list of sites that comes with the app (mail, banking, health, tax, chat apps, password managers, sign-in pages). A site's own switch can turn one of them on, but never a local address or an AI chat site.
  - A site's padlock switches it off, **Forget this page's text** and **Forget all page text** delete it, and so does removing the page from your history, clearing history for a time range, and the history's own trimming: the words, index entries and vectors go, and nothing of a deleted page stays in the database file.
  - Agents reach it only through `reading_search`, and every route behind its settings refuses them.
- **You've seen this before.** Off at first (Browser settings → Pages → **Show “You’ve seen this before”**).
  - While it is on, the title, description and first words of the page you are looking at (never in a private tab, never on search results or on the sites that are never remembered) are made into a vector by the model on your computer and compared with the vectors of your own notes, documents, wiki and highlights.
  - Nothing is sent anywhere, no model is called, and the page's words are not kept; only counts of what the chip showed, and the matches you marked not useful, stay in the app's database.
  - Agents never see it. **Clear browsing data** forgets the marks and counts.

### Everything else

- **Everything under "Only when you turn something on".** Leave it off, or take it away where you added it: remove the key, the bot, the machine or the connected app; use **Off** or the browser's own switch for speech recognition.
- **Pictures, videos and sound.** The switches **Let agents make images**, **videos** and **audio** (Settings → Capabilities → Images) keep agents from calling those tools.
- **Pages and slides that load libraries.** Their requests come from your browser, so your own firewall, browser settings or a blocker apply. In a confidential session they load nothing.

## Confidential sessions

For work that must not leave your computer, start a session with **Options → Confidential**. It runs on a model
on your computer or your private network.

![The Options menu on the start page: Effort, Permissions, Confidential, Memory, Spending cap, Swarm, Goal, Research and Arena](guide/images/sessions-options.webp)

- Hydor turns off everything that reaches the internet for it: web search and pages, the browser, connected apps, picture, video and sound tools, publishing and share links.
- Its title comes from a local model or your first words.
- Its notices carry no words of it, and its pages load nothing.
- Agents in other sessions cannot read it.

The guide, under "Keep a session confidential", lists what stays on.

## Running with no connection to the outside

Hydor works with no internet at all if you use a model on your computer.

1. Start with `HYDOR_EMBED=off`, `HYDOR_SUGGEST=off`, `PRICES_URL=` (empty) and `HYDOR_UPDATE_FEED` pointing nowhere.
2. Choose a helper model on your computer.
3. Use Ollama or vLLM for Custom.
4. Block the host list above with your firewall.

Each of the checks, lists and downloads is something the app can do without: a refused one fails and the app carries on.
