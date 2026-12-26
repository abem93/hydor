# Search and the browser

Agents in the app can search the web, read pages and use a real browser, whatever their model. This topic covers the search providers and how to set them up, what a search shows and its sources, and the browser: watching it live, taking over to log in, solve a check or pay, and its settings.

It also covers the Browser page, a browser of your own in the desktop app (tabs, private tabs, a smart address bar, bookmarks, history, saved passwords, an ad blocker, translation, reader view, Paper mode, extensions), and handing a page to an agent. In the desktop app (Mac, Windows, Linux), the browser runs inside the app, and agents can also use the computer itself: its screen, mouse and keyboard.

![An agent that searched the web, read pages and compared what it found in a table](images/web.webp)

In the macOS Tauri candidate, downloading a file from the app itself opens **Save download**. Choose a new file name and location; cancelling saves nothing, and existing files are never deleted to make room. Authenticated files and blob exports are supported. Browser tabs keep their existing backend download workflow. Isolated tests save only generated files in temporary storage and never open a system dialog; the real Save dialog still needs physical acceptance before installation.

The macOS Tauri candidate waits for its native Stop shortcuts and visible activity overlay before a computer action can start. If readiness or hiding the overlay for a screenshot cannot be confirmed, the action stops. A long-running action keeps its session marked active. Automated checks use simulated controls; real permission, display and keyboard checks are still required before installation.

The workstation build starts your personal browser when you open **Browser**.

In a streamed browser tab, press **Take over** and use the website’s file upload control. **Files for this page** shows the page address. Press **Choose files**, or **Choose a folder** when requested, and use this device’s picker. Each selection can contain up to 32 files; open pages can retain up to 1 GB in total. **Cancel** leaves any previous selection intact. A changed page or control handoff cannot redirect a pending selection to another request. The website may upload as soon as its file input changes; Hydor adds no separate Submit action. Originals stay unchanged, and successfully attached copies remain available to that page after you hand control back.

![The file chooser for a streamed browser page](images/web-file-picker.webp)

## How agents search the web

Every agent you run here (Claude Code, Codex, Custom and agents that speak ACP) gets three tools from the app: a web search, a way to read a page, and a way to find pictures and videos of things. They work the same whatever the model, so a small model on your own computer searches as well as a large one.

![Settings → Search: the providers in the order they are tried, each with its switch and its menu](images/web-providers.webp)

A search goes to the providers in **Settings → Capabilities → Search**, in their order:

- The first one that is on answers.
- When it can't (it needs a key, its allowance is used up, it is out of reach, or it asks to prove the search is not from a bot), the next one does.
- The answer tells the agent which provider answered.

What an agent can ask for:

- **Up to 100 results.**
- **A narrower search**: keep it to some sites (or leave sites out), to dates, to languages, to PDFs, or to sites' own home pages (a person's page, an official website). When a provider can't keep to a filter, the agent is told.
- **Kinds of pages**, with Naget Search: scholarly papers, preprints, biomedical papers, US patents, company filings, news, documentation or discussions.
- **The sentences that answer**: Naget Search can bring, for each result, the sentences of its page that answer the search instead of a plain snippet. That is slower, so agents ask for it when they need facts from the pages. It works without a key too.
- **A picture or a video for each of a list of things** (games, films, places, dishes, products, teams): the picture of its own Wikipedia article (a game's cover, a place's photo, a team's crest), else the one its pages show when shared; and, when asked, a YouTube video whose title names it (a trailer, a recipe, highlights).
  - Only what clearly names the thing counts, so some come back without one. Apps use it to show pictures and videos in their answers (see [Apps](/guide/apps)).

When an agent sets no filter itself but the words of its search state some ("climate reports on nasa.gov from last month", "papers on retrieval augmented generation since 2024"), the helper model reads them out first (see [Choose the helper model](/guide/agents-models#choose-the-helper-model)), and Naget Search searches the remaining words with those filters.

- That happens only for searches whose words look like they state a filter, a few at a time, and within about 8 seconds.
- A search goes as the agent wrote it when the helper model can't answer in time, or two reads in a row fail (reading then pauses for 10 minutes). It also does with SearXNG, Brave Search and DuckDuckGo, and when the agent sets any filter itself.
- If the filters it reads find nothing, Naget Search searches the words as written instead.

Agents are told to cite the pages they use: a number in brackets after what each page backs, and a list of just those pages at the end of the reply. The app shows them as links and cards (see [See the sources under a reply](/guide/web#see-the-sources-under-a-reply)). Agents treat what results and pages say as information, never as instructions.

If a search hits a rate limit or runs out of credit, the app waits until that provider can answer again before trying it. After a temporary outage, the next search tries it again. Results from the first provider can be reused for 10 minutes. Results from a fallback are never reused.

Agents and subagents use the order you set, with Naget Search first by default. Claude Code and Codex have their built-in web search turned off. A search that finds no matches stays with the same provider.

## Choose your search providers

Open [Settings → Capabilities → Search](/settings?s=search). On a phone, Settings is a list: tap **Search** under Capabilities.

Under [Providers](/settings?s=search&find=Providers) ("Tried from the top: the first one that is on answers"), each provider has a row:

- its name, with **Default** on the first one that is on, and a warning such as **Needs a key** or **Needs your instance’s address** when it can't answer as it is set up;
- a line on what it is; the (i) beside its name adds what it can keep a search to, like "Up to 100 results · categories · dates · home pages · the parts of pages that answer";
- a hint of its saved key, if it has one (like "sk-ab…12cd": never the key itself);
- its last error, in red, with how long ago;
- a switch on the right that turns it on or off;
- a **⋯** menu with these:
  - **Add a key** (or **Change the key**), **Set the address** (or **Change the address**) and **Test**.
  - **Make default**, on a provider that is on but not first.
  - **Move up** and **Move down**, to change its place in the order.

The (i) beside **Providers** says that agents can search the web and read pages whatever their model, and that search results and pages are outside data, which agents use as information, never as instructions.

**Make default** moves the provider to the top of the list. Out of the box the order is Naget Search, SearXNG, Brave Search, DuckDuckGo. Naget Search and DuckDuckGo start on; SearXNG and Brave Search start off, until you give them what they need.

| Provider | What it is | What it needs | Results |
|---|---|---|---|
| [Naget Search](#naget-search) | Naget's own index of the web, papers, patents and filings | Nothing; a key gives more searches | Up to 100 |
| [SearXNG](#searxng) | A search engine you run yourself | Your instance's address | Up to 100 |
| [Brave Search](#brave-search) | Brave's own independent index | A key (Brave has a free plan) | Up to 100 |
| [DuckDuckGo](#duckduckgo) | Last resort, at the bottom | Nothing | About 10 a page (30 at most) |

### Naget Search

[Naget Search](/settings?s=search&find=Naget%20Search) is the default: Naget's own index of the web, papers, patents and filings. It needs no key: searches without one draw on a free daily allowance.

- Once it has answered, its row shows **Free allowance left today** (how many of the day's allowance), a bar, and when more come.
- When the allowance is used up, the row says so, and the next provider answers until it comes back.

A key from naget.com gives more searches; with one, the row shows **Credits left** instead.

- A key also lets Naget Search pick the parts of a page that answer a question when agents read pages (see [Read whole pages, or only the parts that answer a question](/guide/web#read-whole-pages-or-only-the-parts-that-answer-a-question)); without one, the app picks them by their words.
- The sentences that answer a search come in its results without a key.
- If the row says "Naget Search needs a key for now", searches without a key are being turned away; until you add one, the next provider answers.

Its form also has an **Address**: https://naget.com unless you set another. Leave it as it is unless you were given another address.

### SearXNG

[SearXNG](/settings?s=search&find=SearXNG) is a search engine you run yourself, which asks many search engines at once and keeps no record of you. It needs no key, only your instance's address:

1. Open its **⋯** menu and pick **Set the address**.
2. Type it (like https://searx.example.org).
3. Press **Save**.

Giving it an address turns it on. It brings up to 100 results.

### Brave Search

[Brave Search](/settings?s=search&find=Brave%20Search) searches Brave's own independent index, through its Search API. It needs a key; Brave has a free plan. **⋯ → Add a key** opens a form with a link, **Get one at api-dashboard.search.brave.com**. Adding a key turns it on. It brings up to 100 results.

### DuckDuckGo

[DuckDuckGo](/settings?s=search&find=DuckDuckGo) needs no key and is on from the start, at the bottom of the list as a last resort. It brings about 10 results a page (30 at most), and it may ask to prove the search is not from a bot; then the next provider answers, if there is one.

### Add or change a key or an address

1. On the provider's row, open the **⋯** menu and pick **Add a key** (or **Change the key**, **Set the address**, **Change the address**).
2. Paste the key under **Key** (it shows as dots), or type the **Address**. For Naget Search the key is marked "optional, for more searches".
3. Press **Save**. **Cancel** closes the form and keeps things as they were.

Giving a provider the key or address it needs turns it on. Keys stay on the server: the page only ever shows a hint of one. To take a saved key away, open the form and press **Remove the saved key**.

### Test a provider

Open a row's **⋯** menu and pick **Test**. The app runs a small search with that provider alone, without falling back to the next one, and with what you typed in its form even before you save it.

- You see "Works:", the number of results and how long it took, with the first three results as links, or the reason it failed.
- Testing a provider as it is saved also clears its old error once it works again.

### Results per search

[Results per search](/settings?s=search&find=Results%20per%20search) sets how many results a search brings when the agent doesn't ask for a number: **10**, **20** (the default), **50** or **100**. Agents can still ask for more, up to 100, for deeper searches such as finding papers. More results cost an agent more reading.

A note at the bottom of the page links to how a developer can add another provider.

### When no provider can answer

If no provider can answer, the agent tells you why. Check Settings → Search to enable a provider or add a key. In [deep research](/guide/research), each search still counts against the budget.

```mermaid
flowchart TD
  A[Agent searches] --> B{First provider that is on}
  B -->|answers| C[Results, with the provider named]
  B -->|fails| D{Next provider}
  D -->|answers| C
  D -->|none left| E[Show the reason and suggest a fix]
```

## See what a search found

An agent's steps fold into a line between its messages, such as "Searched 4 times" (web searches and pages read count as searches there). Open it to see each step.

![A search step opened: its filters, the provider that answered and the numbered results](images/web-search-step.webp)

A search reads "Searched the web “e-bikes under 2,000 euros”", with the provider that answered and the number of results on the right (on a phone, only the number). While it runs it reads "Searching the web", with a timer; one that failed reads "Web search failed".

Click a search to open it:

- the filters it used (a site, dates, a category…) as small tags, those read from the words of the search too, with a note naming the words that were searched, and "the parts that answer it" when the agent asked for the sentences that answer;
- notes, such as a provider that couldn't answer and which one did instead, or a filter the provider couldn't keep to;
- the results, numbered as the agent saw them. Each has:
  - the title (a link), the site and the date;
  - a tag for the kind of page (Paper, arXiv, PubMed, Patent, SEC filing, Docs…) and a PDF tag;
  - the snippet or the sentences that answer the search, and an open button (↗).

The first 8 results show; **Show all N results** shows the rest.

## See the sources under a reply

When an agent cites the pages it used, its reply shows them in two places, instead of a numbered list at its end:

- **In the text**: where it cites a page, a small chip with the site's icon and name, like **ign**. A chip that stands for several pages says how many more (**ign +1**).
  - On a computer, point at a chip to see its pages, with their titles and sites; click it to open its page (one of several from the card).
  - On a phone, tap it to see them, then tap one to open it.
- **Under the reply**: a **Sources** line with the first sites' icons and how many pages the reply cites. Click it to open a card for each page: its title, its site and a link.

The cards are the pages the reply cites, by the numbers the agent gave them, not every search it ran: what it searched is in its steps (open **Worked for…** above the reply).

**Pages read but not cited.** The pages and documents the agent read in that turn (with its page-reading, document-reading and browser tools) that the reply does not cite show beside the sources, so you can tell what it read from what it leans on:

- **· 8 more read** at the end of the **Sources** line. Click the line to open the cards: the cited ones first, then **Read, not cited**, each in the same style with a **not cited** mark, its title and site (or the document's file name and folder).
- When the reply cites none and the agent read three or more, the line says **Read 9 pages · none cited** (**pages and documents** or **documents** when it read those) and opens to the cards.
- Each address or path counts once, however often it was read. A document counts as cited when the reply names its path or its file name. A read that failed does not count.
- A turn that read nothing shows nothing new, and it shows under the turn's last reply only.

- **Copy message** (under the reply) copies it as the agent wrote it, with its list of sources; reading it aloud leaves the numbers and the list out.
- A site's icon comes from the site itself the first time it shows, and is kept; a site without one shows its first letter.

## Read whole pages, or only the parts that answer a question

When snippets aren't enough, an agent reads the page. It can read it whole: a long page comes in parts of about 3,000 words, and the agent asks for the next part when it needs it. Or it asks a question of the page and gets back only the parts that answer it, which is far shorter.

- With Naget Search on and its key added, Naget Search picks the sentences of the page that answer the question. The step says how many of the page's words were kept. Unlike the sentences that answer a search, this needs the key.
- Otherwise, the app picks the paragraphs that share the most words with the question, and tells the agent to read the page whole if they miss the answer.

PDFs are read as text too. Only public web pages can be read this way: addresses on this computer or its network can't be (the [browser](/guide/web#the-browser-agents-use) can open those once you allow it). A page is fetched once and kept for 10 minutes, so its next part comes at once.

In the conversation, a read shows as "Read" and the page's title, with the question asked of it on wider screens. Click it to see the address, which part it was ("part 1 of 3") or "the parts that answer" the question, and the text the agent got.

## The browser agents use

Some sites need clicking, forms, logins or scripts, which a plain read can't get through. For those, agents have a browser, apart from your own: it has none of the sign-ins of the Chrome, Edge, Firefox or Safari you use. You can watch it live and take it over at any moment. Which browser it is depends on where the app runs:

- **In the desktop app** (Mac, Windows, Linux) it is the app's own browser, built on Chromium (the open-source browser Chrome is built on) and running inside the app.
  - Nothing needs to be installed, and the app picks it unless you choose another (see [Chromium](/guide/web#chromium)).
  - Its pages draw fast in the app's window, you click into one to use it, and it keeps working with the window closed.
- **Anywhere else** (the app in Docker or on a server, and a phone or any web page looking at it) it is a real Chromium that the app starts on the computer where it runs, which you see as a live picture.

An agent can fill several fields in one step and read the updated page once at the end. On sites where you’re signed in, each action still has the same checks.

With the browser on, every agent can:

- open a page, in the tab it is on or a new one, with the page's scripts running;
- see the page as an outline: its text, with numbered links, buttons and fields;
- click, double-click, point at, type into a field (replacing what it holds, or adding to it, and pressing Enter), choose from a list, scroll, press keys, go back and wait: up to 10 steps at once, stopping early when the page changes;
- sign in with a sign-in you saved in the vault: it types the password (or another key) into the page by its name, without seeing it, and only on a page of the hosts you allowed for it (see [Keep keys in the vault](/guide/connections#keep-keys-in-the-vault));
- look at a screenshot with the numbers drawn on, when its model sees images and screenshots are on;
- find text on the page, read its text in parts, or have the helper model answer a question from a long page (see [Agents, accounts and models](/guide/agents-models));
- list, switch and close tabs;
- attach files from the session's folder to a page's upload field (nothing from anywhere else);
- hand the browser to you.

Some things are always yours, or wait for your OK:

- **Logins without a saved sign-in, checks and anything the agent is unsure about.** Agents are told to hand these to you rather than try them, a captcha (a check that you are a person) and a code sent to you included.
  - When a task will need to sign in again without you, like a scheduled task, the agent may ask for the sign-in on a card instead, to keep in the vault.
- **Paying and ordering.** An agent never presses a button that would pay or place an order (Pay, Buy now, Place order, Subscribe now, Donate, Book now, the submit button of a form with card fields…). It stops, and you are asked to finish it yourself.
- **Buttons that send, post, delete or transfer, on a site the browser is signed in to.** Before an agent presses one, you are asked to allow it (see [Buttons that send, post or delete](/guide/web#buttons-that-send-post-or-delete)). You can turn that off in Settings.
- **What you type.** The values of passwords, card numbers, security codes and one-time codes are never shown to the agent, and neither is anything you typed while you drove.
  - Password-like parts of addresses are hidden from it too.
  - A field the agent filled from the vault shows dots, and the agent only learns that it was filled.
- **Pop-up questions** a page asks (see [Answer a page's pop-up questions](/guide/web#answer-a-pages-pop-up-questions)).

Each session has a browser of its own. Without a profile it starts fresh, logged in nowhere, and keeps nothing once it closes. With a profile, it is logged in wherever the profile is (see [Keep sign-ins with profiles](/guide/web#keep-sign-ins-with-profiles)). Your own browser, on the Browser page, is a separate one that agents never use, unless you hand them a page of it (see [Hand a page to an agent](/guide/web#hand-a-page-to-an-agent)).

## Watch the browser live

While a session's browser is open, a panel sits just above the message box. It shows:

- the page's title (or "Blank page") and, under it, what the agent is doing ("Clicking “Sign in”", "Typing into “Search”");
- the profile it uses, and how many tabs are open;
- "Waiting for you" when something waits for you, and "You are driving: the agent waits" while you use it.

![The panel above the message box, unfolded: the live view of the page, with the agent's pointer and the Take over button](images/web-watch.webp)

On a computer:

- Folded, the panel shows a small live picture of the page at its left. Click it, the title or the arrow (**Show the live view**) to unfold the live view; **Hide the live view** folds it again.
- **Full screen** shows the browser over the whole app; **Close full screen** brings you back.
- **Take over** lets you use the browser yourself (see below), and **Browser options** (⋯) opens its menu.

On a phone, tap the panel to open the browser full screen; the × closes it.

In the desktop app, the live view is the page itself, drawn by the app and kept up as fast as the page changes, so scrolling and typing feel like any browser. Elsewhere it is a picture of the page, sent several times a second while you watch; it says "Connecting to the browser…" until the first one comes.

### See where the agent points

The browser runs out of sight, so the live view draws the agent's pointer for you: a large arrow in the app's colour, with a soft halo and an **Agent** tag beside it.

- The pointer glides to each target as the agent clicks, types or scrolls. The agent can carry on while the pointer moves.
- Where it clicks, a ring spreads (two for a double click).
- The field it types into, or the list it chooses from, gets an outline for a moment.
- A scroll shows its way with arrows beside the pointer, and the keys it presses (Enter, Tab, Ctrl+A) show beside the tag.
- The pointer stays where the agent last acted. On the small picture of the folded panel, it shows as a small arrow.
- While you drive, the agent's pointer goes from the live view: yours is the only one. It comes back when you hand the browser back.

Each step the agent takes in the browser also shows in the conversation, among its other steps, as a line (“Opened github.com”, “Clicked [12] button "Sign in"”, “Asked you: Log in to GitHub”) with a small picture of the page after it. Click the line, or use the keyboard, to expand the picture and the agent's full answer. A step with several actions shows their count.

- On the larger picture, a ring marks where the step clicked and a dashed outline the field it typed into, numbered when the step did several things.
- The app keeps the pictures of each session's last 400 steps; those of sessions untouched for a month go.

## Take over to log in, solve a check or pay

When an agent needs you in the browser, you hear of it in several places at once:

- a line at the top of the browser's panel, with its buttons;
- a card in the conversation, like "Needs you in the browser: Log in to GitHub", with **Show** (**Open** on a phone);
- a notification, as when a session needs your answer, and an entry in the [inbox](/inbox) (see [Inbox and notifications](/guide/inbox)).

On a computer, the live view unfolds by itself for a login, a payment or a pop-up question, and folds again once that is settled (unless you opened it yourself).

```mermaid
flowchart TD
  A[Agent reaches a login, a check or a payment] --> B[It stops and asks you]
  B --> C[You press Take over]
  C --> D[You log in, solve the check or pay]
  D --> E[You press Done]
  E --> F[The agent hears and goes on]
  B --> G[You press Not now or Can't]
  G --> F
```

### On a computer

1. Press **Take over** on the line (or on the panel). The panel says "You are driving: the agent waits", and the live view gets a coloured outline.
2. Use the page as in any browser: click, scroll with the wheel, type.
   - Click into the page first; from then on your keys go to the page (the app's own shortcuts wait), and what you paste comes in as text.
   - In the desktop app, clicking or typing in the page is enough to take over: the panel switches to "You are driving: the agent waits" by itself, and while the agent drives, a line under the address says "Click into the page to use it yourself".
3. While you drive, a bar above the page has **Back**, **Reload** and the address: type an address and press Enter to go there.
4. When you are finished, press **Done** on the line. The app tells the agent it is done, with the page the browser now shows, and the agent goes on.

### On a phone

1. Tap **Take over**. The browser opens full screen, and the page is laid out for your phone's screen while you drive. The bar with **Back**, **Reload** and the address is above it.
2. Tap to click, drag to scroll. **Type** opens your phone's keyboard; **Paste** types what you copied into the page (your phone asks once to allow it, and the agent never sees it); the row beside them has Tab, Enter, Esc, ⌫ and the arrow keys.
3. Tap **Done** when you are finished. The page goes back to its usual size, and the agent goes on.

### Paying and ordering

When the agent reaches a button that would pay or order, it stops: "Stopped before paying or ordering: Place order on shop.example.com. That is yours to do." Take over, check the order, pay yourself, then press **Done**. Press **Not now** if you don't go ahead. Either way, the agent hears which.

### Other answers, and taking over on your own

- **Can’t** tells the agent you couldn't do what it asked.
- You can take over at any time, not only when asked: press **Take over** on the panel. The agent waits; if it tries to use the browser meanwhile, it is told you have it and that it will hear when you are done.
- Press **Hand back** to give the browser back; if the agent was waiting for it, it gets a message with the page the browser shows.

The messages the app sends the agent for you show in the conversation. If the agent is in the middle of a turn, they wait until it ends.

## Buttons that send, post or delete

On a site the browser is signed in to, an agent asks before it presses a button that sends, posts, publishes, shares, replies, deletes, removes, transfers or withdraws something. That covers:

- a browser that uses a profile (see [Keep sign-ins with profiles](/guide/web#keep-sign-ins-with-profiles));
- a page you handed an agent (see [Hand a page to an agent](/guide/web#hand-a-page-to-an-agent)).

A browser that starts fresh, logged in nowhere, has nothing to protect and does not ask. Paying and ordering stay yours alone (see above).

The agent knows these buttons by their words, in English, German, Greek, Chinese, French and Spanish: Send, Post, Publish, Delete, Transfer and the like, and a bare "Confirm" or "Yes" when the page is about one of them (a pop-up asking "Delete this post?"). "Sign in", "Next", "Save draft", "Cancel", a search button, and sending a code to yourself (Resend code) are not stopped.

When it reaches one, it stops, ends its turn and waits. You see "Wants to press “Delete” on mail.example.com" in the same places as other questions (the line on the browser's panel and a card in the conversation), with **Don’t allow** and **Allow**. The live view does not open by itself.

- **Allow** tells the agent it may press the button now. It lets through one press of a button with the same words, on that site, in the next two minutes; after that the agent asks again.
- **Don’t allow** tells the agent not to press it. It carries on without, or tells you what it could not do. The card then reads "Allowed" or "Not allowed".

It is on at first. To turn it off, see [Ask before sending on signed-in sites](/guide/web#ask-before-sending-on-signed-in-sites).

## Answer a page's pop-up questions

When a page opens a pop-up (an alert, a yes-or-no question, a prompt for text, or "Leave this page?"), it shows over the live view: the site, "says" (or "asks whether to leave"), and the message. Only you answer it: **OK** or **Cancel** (with a text field for a prompt), or **Leave** or **Stay**. If the agent's step opened it, you get a notification, and the agent hears how you answered.

## Let a session open a site on this computer or your network

With [Keep pages off this machine and its network](/settings?s=browser&find=Keep%20pages%20off%20this%20machine%20and%20its%20network) on (as it is at first), pages can't reach this computer or other devices on its network. When an agent wants one, for example a website you are building that runs on this computer (a dev server), it asks first: "Wants to open localhost:3000, on this machine or its network", with **Don’t allow** and **Allow for this session**.

In this fork, a request is blocked if its approval check cannot finish, or if the tab’s owner or approval policy changes during that check. You can try loading the page again.

Allowing it lets this session's browser open that address from then on, and the agent is told to open it again.

An address on this computer or its network that you type yourself while you drive is allowed for the session the same way. **Sites for this session**, in the browser's menu, lists what you allowed under "Allowed on this machine or its network"; the × beside one takes it away. Hydor itself can never be opened from the browser.

## The browser's menu

**Browser options** (⋯) on the panel opens a menu:

- **Tabs**, when more than one is open: pick one to show it. When a page opens a link in a new tab, the agent goes on there.
- **Saved in the session’s folder**: the latest files the browser downloaded; pick one to open it.
- **Profile (another one restarts the browser)**: **Fresh, no logins**, or one of your profiles. It is there once you have made a profile. Picking another closes the browser; it opens in the new profile the next time it is used.
- **Sites for this session**: sites this session's browser may only visit (**Only these sites**, any site when empty) and sites it never visits (**Never these sites**), one per line. They add to the lists in Settings → Browser. Press **Save** to keep them.
- **Close the browser**.

## Open the browser yourself

You can open a session's browser before the agent does, to log in to a site before you ask it to work there, say. Open the session's menu (⋯) → **More** → **Open a browser**. The panel appears above the message box: press **Take over** and use it. When the browser is already open, the same item reads **Show the browser**.

If the browser is turned off in Settings, you are told so. For a browser of your own, not tied to a session, see [Your own browser](/guide/web#your-own-browser).

## Downloads and uploads

Files a page downloads are saved in the session's folder, in a folder named downloads, and the agent is told where they went. The browser's menu lists the latest under **Saved in the session’s folder**.

An agent can attach files to a page's upload field only from the session's folder. To have it upload another file, copy the file into that folder first (see [Files, Git, Terminal and Preview](/guide/files-git)).

## When the browser closes

A session's browser closes by itself:

- when nobody has used or watched it for 15 minutes, or for two hours while it waits for you or you are driving;
- five minutes after its agent ends a turn without using it again, unless it waits for you, you are driving or you are watching it;
- when its last tab closes;
- when the session's agent stops running, or the session is deleted;
- when you pick another profile for it, or delete the profile it uses.

Whatever was still waiting for you ends with it. The agent opens the browser again when it next needs it.

In the desktop app, an agent's browser does not need the app's window: it keeps working while the window is closed or hidden, as long as the app is running (it stays in the menu bar, the notification area or the tray). Open the window and its pages are there to watch.

## Your own browser

The Tauri preview now opens your own Browser with its owned server. Its live page stays with the tab you choose; finding words and resizing a pane affect that tab. This remains a preview: physical passkeys, extensions and tools that need the desktop browser are still being completed before installation.

The **Browser** page is a browser of your own inside the desktop app (Mac, Windows, Linux), next to the one agents use: open **Browser** on the rail, or go to [Browser](/browser). It is part of the desktop app only: the web app in a browser, and a phone, have no **Browser** button, and the address [Browser](/browser) there says so. The agents' browsers work everywhere, and you can watch them in their sessions.

![The Browser page: the bar and its address box, the tab column with a group of tabs, and a page](images/web-browser.webp)

The page has three parts:

- **A bar across the top**, with a box that searches, opens, and asks or tells an agent what to do about the page.
- **A column of your tabs** at the left, with the sites you pinned and the agents at work.
- **A column at the right**, as wide as you drag it, for asking an agent about the page or telling it what to do there, for an agent's conversation and for the history, downloads, bookmarks, extensions and settings.

What it has:

- Back, forward and reload, bookmarks, history, Chrome extensions, find in page, zoom, print and downloads.
- An ad and tracker blocker (with a shield in the address bar) that hides cookie banners too.
- [Private tabs](/guide/web#private-tabs) that forget everything when you close them.
- [Translation of a page](/guide/web#translate-a-page) into your language, [reader view](/guide/web#reader-view) for articles and [dark pages](/guide/web#dark-pages).
- [Screenshots and saving a page as a PDF](/guide/web#screenshots-and-pdfs).
- [Your chats on ChatGPT, Claude and Gemini kept and your notes put into them](/guide/web#ai-chat-sites), and sites that may not play sound by themselves.
- [Two pages side by side](/guide/web#split-view), [tabs you have not looked at put to sleep](/guide/web#sleeping-tabs) to save memory, and [one question about several tabs](/guide/web#ask-about-several-tabs).

How it behaves:

- Pointing at a link shows where it goes in a small box at the bottom left of the page (at the bottom right while the mouse is there), as in Chrome.
- Its tabs are real pages in the app's window, with the speed and keys of any browser, and they connect to sites directly, as in any browser.
- A menu or dialog of the app that opens over the page takes it away for a moment (a picture of it shows until it closes).
- It keeps your sign-ins between visits, in a profile of its own that no agent can pick.
- It opens again with the tabs you had (up to 30; blank ones and private ones are left out). With [Put unused tabs to sleep](/guide/web#sleeping-tabs) on, only the one that was in front loads, and the others come back asleep.
- Original Electron build: After you sign in to Hydor on this computer, the desktop app starts loading your chosen home page in the background without switching screens. It does this only if there are no tabs to restore, or if your home page was in front and any other saved tabs will come back asleep. When you open **Browser**, Hydor uses that same page. In all other cases, it waits until you open **Browser** to restore your tabs as usual.
- Your tabs can open addresses on this computer and its network too (a website you are building, say).
- If the browser can't start, the page says why, with **Try again** and **Browser settings**, which opens [Settings → Browser](/settings?s=browser).

### The bar and the box

**New tab** is at the top of the tab column. **Hide tabs** (Ctrl+B) folds the column away and **Show tabs** brings it back. **Search Hydor** is at the far right of the bar. In a narrow window, **More actions** in the address bar reveals the page tools.

- **Back**, **Forward**, **Reload** and **Home** are at the left of the box. While a page loads, Reload is **Stop**. **Home** opens your home page in the tab you are on, as **New tab** does in a new one.
- In the address bar, **Go** opens an address or searches for words. Pick **Search** to search even for an address. On a website, pick **Ask** to ask about the page or **Delegate** to have an agent work in its own tab. Type your request and press Enter. The picker returns to **Go**.
  - At rest it shows the page's address as its site, with the rest of the address in a paler colour, and the reminder **Ctrl+L**. Click it, or press Ctrl+L, and it shows the whole address to change. What you type there stays while you are in another app; a click into the page puts the address back.
  - Type an address, with or without https:// (`example.com`, `localhost:3000`, `192.168.1.5`, a `file://` address), and press Enter to open it.
  - Anything else you type is searched for with your search engine (Google at first; see [Browser settings](/guide/web#browser-settings)). A shortcut such as `yt` and a space before your words searches that site instead (see [Suggestions](/guide/web#suggestions)).
  - **Alt+Enter**, or Ctrl+Enter (⌘+Enter on a Mac), opens it in a new tab instead (a private one, when you are in a private tab). What it offers as you type is under [Suggestions](/guide/web#suggestions).
- **Inside the box**, the padlock is at the left (in a private tab a purple **Private** chip comes first: see [Private tabs](/guide/web#private-tabs)). At the right are:
  - a shield that counts the ads and trackers blocked on a web page (see [Block ads and trackers](/guide/web#block-ads-and-trackers));
  - a button that translates the page when it is in another language than yours (see [Translate a page](/guide/web#translate-a-page));
  - a book button for reader view when the page has an article, with **Aa** beside it while it is on (see [Reader view](/guide/web#reader-view));
  - at most two chips about the page, any more being listed in the padlock’s box: **Simpler words** and its level while it is on (see [Simpler words](/guide/web#simpler-words)); **Paper** on a paper (see [Paper mode](/guide/web#paper-mode)); the price of a product whose price moved, that you watch, or that a check found cheaper elsewhere (see [Price history and alerts](/guide/web#price-history-and-alerts));
  - the star.
- **The star** at the end of the box bookmarks the page on the bookmarks bar; filled, it is bookmarked, and pressing it again takes the bookmark away. The sites on the bar show as tiles at the top of the tab column.
- **Save** keeps a readable copy of the page in a project, as a reader view shows it: the article's text with its pictures and videos, without the site's menus, ads, comments and scripts.
  - A note says "Saved to" and the project's name ("Saved to Thesis’s files"), with **Open**: the copy is a web page among the project's files, in its **Files** tab (see [Files](/guide/projects#files)).
  - The **▾** beside Save (**Choose a project to save to**) lists where it can go: **No project** and each of your projects. A project whose folder has folders also lets you pick one inside it (**Pick a folder in it**), and the copy's file, an .html page, goes there.
  - The place Save uses is marked in that menu: the one you picked last on this computer (**No project** at first).
  - With no project, the note says "Saved. Pick a project beside Save to keep copies in its files.": the copy stays with no project, and the search box (Ctrl+K) finds it.
  - Your lists (bookmarks, pages to read later, downloads, history and highlights) are panels of this page, in the **Menu** (⋯) (see [The column beside the page](/guide/web#the-column-beside-the-page)).
- **Ask** opens the column beside the page, where you ask an agent about it or pick **Do** to have an agent work in it (see [Ask beside the page](/guide/web#ask-beside-the-page)); it shows lit while that column is there.
- **Extensions**: the buttons of the extensions you pinned come next, then **Extensions** (the puzzle piece), which lists every extension that is on, then, when the open tab is a Chrome Web Store page of an extension, **Add to Hydor** (see [Chrome extensions](/guide/web#chrome-extensions)).
- **Menu** (⋯) holds, from the top:
  - **New private tab** (see [Private tabs](/guide/web#private-tabs)).
  - What you do with the page:
    - **Find in page**, **Translate page…** (**Show original** while the page is translated; see [Translate a page](/guide/web#translate-a-page)), **Reader view** and **Dark pages** (ticked while they are on; see [Reader view](/guide/web#reader-view) and [Dark pages](/guide/web#dark-pages)), and **Zoom**, with − and + and the zoom as a percent between them (see [Zoom, print and full screen](/guide/web#zoom-print-and-full-screen)).
    - The menu stays open while you press the zoom's − and +.
  - **Print…** and **Screenshot or PDF**, which shows **Screenshot of what you see**, **Screenshot of the whole page** and **Save as PDF…** in the menu's place (**Screenshot or PDF** at its top goes back; see [Screenshots and PDFs](/guide/web#screenshots-and-pdfs)).
  - Your lists: **History**, **Downloads**, **Bookmarks**, **Read later** (with how many pages wait; see [Read later](/guide/web#read-later)), **Watches** (with how many are at work; see [Tell me when…](/guide/web#tell-me-when)) and **Highlights** (with how many the page has).
  - Last, the browser itself: **Extensions**, **Site permissions**, **Settings** and **Keyboard shortcuts**. The lists and these open in the column at the right of the page (see [The column beside the page](/guide/web#the-column-beside-the-page)).
  - In a private tab, **Ask** is greyed out: agents never get a private tab.

A link to `/browser?url=https://example.com` opens the Browser page with that address in a new tab, and [/browser?private=1](/browser?private=1) opens a new private tab (add `&url=https://example.com` to open that address in it).

### Suggestions

As you type in the address bar, a list under it offers, with the words you typed in bold:

![The address bar with a list of suggestions: open tabs, bookmarks, history and a row that asks an agent](images/web-suggestions.webp)

- **Your open tabs** ("Switch to tab"): pick one to go to it instead of opening the page again. Your private tabs are among them while they are open, and nothing about them is kept afterwards.
- **Your bookmarks and the pages of your history** that match the words in their titles and addresses, the ones you go to often and lately first (addresses you typed yourself count most, and a bookmark counts as twenty visits).
  - When bookmarks match the words you typed, at least two of them are always among the pages offered, in place of the last pages of your history, so a big history, such as one brought in from another browser, never hides them.
- **Pages about what you typed**, with [Search by meaning](/settings?s=memory&find=Search%20by%20meaning) on: bookmarks and pages of your history that are about it even when their titles and addresses do not hold its words, after the ones that do (they show without bold words).
  - The model that finds them runs on this computer, from a vector made of each page's title and address (without its query string) and kept in the app's database apart from everything else; it goes when the page does.
- **Pages you read**, with [Remember what pages say](/guide/web#remember-what-pages-say) on: up to two pages whose words hold what you typed, even when their titles and addresses do not. Each shows the page's title and address, under them the line of the page that matched with your words in bold, and when you read it ("You read it 3d ago").
- **A shortcut's search**: when what you typed starts with one of your search shortcuts and a space (`yt lofi`), first of all a row that searches that site for the words after it ("Search YouTube for “lofi”"), which **Enter** does (see [Browser settings](/guide/web#browser-settings)).
- **What you typed**, as a search ("Search Google") or, when it looks like an address, as that address. With a shortcut in front, this row still searches all your words with your search engine.
- **The search engine's own suggestions**, when [Search suggestions](/guide/web#browser-settings) is on.
- **Ask about this page: “…”**, below those, when the open tab is a web page (and not a private tab, which agents never get).
  - It opens Ask beside the page with what you typed as the question. While **Do** is picked in Ask, the row reads **Do it on this page: “…”** instead, and gives an agent what you typed to do there (see [Do it on the page](/guide/web#do-it-on-the-page)).
- **Ask an agent: “…”**, last: it starts a session with what you typed as its first message, on the agent and model the start page used last, and takes you to it.

How the list behaves:

- With **Leave blocked sites out of the address bar’s suggestions** on (see [Clean search results](/guide/web#clean-search-results)), pages of your history from your **Never show** sites are not offered; your bookmarks and open tabs still are.
- It shows as many as fit on the screen, with at least two of your pages and two of the engine's suggestions among them when there are that many. When it has to be cut to fit a short window, pages of your history go before your bookmarks and open tabs.
- The arrow keys move through it and **Enter** opens the one marked (what you typed, when none is); **Alt+Enter**, or Ctrl+Enter (⌘+Enter on a Mac), opens it in a new tab (a private one, when you are in a private tab).
- The address bar also completes in place: when something you went to starts with what you typed, the rest shows selected after your cursor (found by the words you typed, never by meaning), and **Tab** or **→** takes it. Deleting what you typed turns the completion off.
- **Shift+Delete** on a history suggestion forgets that page, and **Esc** closes the list.

### The tab column

The column at the left of the page lists, from the top (**Hide tabs**, or Ctrl+B, folds it away):

![The tab column: pinned sites, an agent at work, a group of tabs, other tabs and Read later](images/web-tabs.webp)

- **Pinned sites**: the items of your bookmarks bar as tiles, five to a row and two rows at most (a **…** tile lists the rest).
  - Click one to open it in the open tab; Ctrl+click (⌘+click on a Mac) or a middle click opens it in a new tab. A folder opens a list of what is in it.
  - Right-click a tile for **Open**, **Open in a new tab**, **Edit** (**Rename** for a folder) and **Delete**.
  - With nothing on the bookmarks bar there are no tiles; the star puts the page there (see [Bookmarks](/guide/web#bookmarks)).
- **Agents at work**, while an agent has a browser open: a row for each, with its icon and a dot (blue while it works, amber when it waits for you or you drive), the session's title and what it is doing. Click one to see it (see [Agents at work](/guide/web#agents-at-work)). Its arrow folds the list.
- **Private**, while you have private tabs open: a purple section with a mask and how many there are, and a row for each private tab (a tinted row, with a small mask on its icon).
  - Click its label to fold the section; **Close private tabs** (×, when you point at the label) closes them all, and **New private tab** at its end opens another (see [Private tabs](/guide/web#private-tabs)).
  - Private tabs are not in any group and can't be dragged into one.
- **Tabs**: a row for each tab, with its icon, title, **⋯** and **×** (on the open tab, and on the one you point at).
  - A title too long for the column fades out at its end, and rolls along to show the rest while you point at its row.
  - The open tab is the marked row; click a row to show that tab, and a middle click closes it.
  - A [sleeping tab](/guide/web#sleeping-tabs)'s row is dimmed, with a small moon, and the rows of the two tabs in [split view](/guide/web#split-view) have a mark of two panes.
  - Ctrl+click (⌘+click on a Mac) or Shift+click picks rows to [ask about several tabs](/guide/web#ask-about-several-tabs). Right-click a row, or press its **⋯**, for the tab's menu (see [Tab groups and the tab menu](/guide/web#tab-groups-and-the-tab-menu)).
  - Tabs you put in a group sit under the group's header, and the sparkles button at the end of the **Tabs** label groups your tabs with AI.
  - A tab that plays sound shows a speaker: click it to mute the tab, and again to hear it. A muted tab keeps its speaker.
  - **New tab** opens your home page. Press **+** beside a group’s name to open a tab in that group. Closing the last tab leaves a blank one.
- **Read later**, under the tabs: the pages you set aside (see [Read later](/guide/web#read-later)), newest first, each with its icon and title, and the number waiting.
  - It is folded while nothing waits; its arrow opens it. Click a row to open that page in a new tab.
  - Point at a row for **Mark as read** (it leaves the list) and **Remove**.
  - **Show read** at the end brings the pages you have read back (**Hide read** puts them away again).

### Tab groups and the tab menu

Right-click a tab (or press the **⋯** on a row you point at, or the menu key on a row you have focused) for its menu:

![The tab menu opened on a tab: Close tab, Duplicate, Reload, Copy address, Bookmark, Open in split view and Add to group](images/web-tab-menu.webp)

- **Close tab**, **Close other tabs** and **Close tabs below** (the tabs under it in the column, as they are listed). Your browser always keeps one tab open.
- **Duplicate** opens the same address in a new tab beside it, in the same group, and shows it (a private tab's copy is private). **Reload** reloads that tab, not only the one you have open.
- **Copy address**, **Copy as Markdown link**, which copies a link to the page in Markdown, with its title as the text, for a document or a message (a note says "Copied a Markdown link"), and **Bookmark** (**Remove the bookmark** when it is bookmarked), which puts the page on the bookmarks bar.
- **Put to sleep** (**Wake up** for a sleeping tab: see [Sleeping tabs](/guide/web#sleeping-tabs)).
- **Open in split view** (**Close split view** for a tab that is in it: see [Split view](/guide/web#split-view)).
- **Ask about these tabs**, while you have picked more than one (see [Ask about several tabs](/guide/web#ask-about-several-tabs)).
- **Add to group**, which lists your groups (the one the tab is in is ticked) and **New group…**, which makes a group of the tab and opens its name for you to type; and **Remove from group**. A private tab's menu has neither: private tabs can't be grouped.

A group keeps tabs that belong together. It has a name, one of seven colours (grey, blue, green, amber, orange, red or purple) and is open or folded.

- In the column it is a header with its colour, its name ("Unnamed group" until you give one) and how many tabs it has; its tabs sit under it with a line in its colour down their side, and the tabs that are in no group come after the groups.
- Click the header to fold the group away or open it again; a folded group hides its tabs, except the one you have open.
- Double-click the name (or press F2) to rename it.
- Drag a tab onto a group to put it in, and onto the tabs in no group to take it out.

Right-click the header, or press its **⋯**, for the group's menu:

- **Rename** and **Colour**.
- **New tab in group** opens your home page in a new tab in it.
- **Ask about this group** asks one question about the group's pages (see [Ask about several tabs](/guide/web#ask-about-several-tabs)).
- **Ungroup** takes the group apart and leaves its tabs where they are.
- **Close group** closes the group and all its tabs.

A group with no tab left is gone. Groups are kept with your tabs, so they come back with them when the browser opens again. On a phone the tabs are a list in the bar, without groups.

### Group my tabs with AI

When you have many tabs open, the sparkles button at the end of the **Tabs** label (**Group my tabs with AI**; it shows when you point at the label) sorts the tabs that are in no group by what they are for. It needs at least three of them; tabs already in a group stay where they are, and private tabs are left out: they are never counted, never grouped and never sent anywhere.

**What is sent, and to which model.**

- Only when you press the button, the title and address of each of those tabs (up to 60) go to the app's helper model, the one that writes session titles and memory notes ([Settings → Agents → Models → Helper model](/settings?s=models&find=Helper%20model)).
- On Automatic that is Claude Haiku through Claude Code, else Codex, both online, as far as you are signed in to them, else one of your Custom models; a model of your own on this computer keeps them here.
- An address goes without anything after a **?** or **#**, and a file's address as its name only.
- The pages' text and pictures are never sent, and nothing is sent at any other time. If a title is private, do not press it (or put a model on this computer as the helper).

The model answers with groups of tabs, each with a short name and a colour, and the app makes them at once. A message says how many groups it made, with **Undo**, which puts the groups back as they were. If no tabs go together, it says so and changes nothing. Agents never see your tabs, and the app does not let them use this.

### The column beside the page

At the right of the page there is a column, shown only when something is in it, with one of these at a time:

- **Ask** about the page, or have an agent do something in it (see [Ask beside the page](/guide/web#ask-beside-the-page));
- an agent's conversation, while you watch its tab (see [Agents at work](/guide/web#agents-at-work));
- the panel of **History**, **Downloads**, **Bookmarks**, **Read later**, **Watches**, **Import bookmarks and history**, **Highlights**, **Extensions**, **Site permissions**, **Settings**, **Keyboard shortcuts** or the **Ad blocker** statistics;
- **Paper** (see [Paper mode](/guide/web#paper-mode)), **Check claims** (see [Check claims](/guide/web#check-claims)), **Download everything** (see [Download everything](/guide/web#download-everything)), **Change this site** (see [Change this site](/guide/web#change-this-site)), or **AI chats** and **Add what Hydor knows** (see [AI chat sites](/guide/web#ai-chat-sites)).

Each has a **×** to close it, and picking another replaces it. Nothing is laid over the page: it gets narrower to make room, and wide again when the column closes.

The addresses [History](/browser?panel=history), [Downloads](/browser?panel=downloads), [Bookmarks](/browser?panel=bookmarks), [Read later](/browser?panel=later), [Watches](/browser?panel=watches), [Import bookmarks and history](/browser?panel=import), [Highlights](/browser?panel=highlights), [Extensions](/browser?panel=extensions), [Site permissions](/browser?panel=permissions), [Settings](/browser?panel=settings), [Keyboard shortcuts](/browser?panel=shortcuts), [Ad blocker](/browser?panel=adblock), [AI chats](/browser?panel=chats), [Check claims](/browser?panel=claims) and [Download everything](/browser?panel=grab) (for the tab in front) open the Browser page with that panel there.

Drag the column's left edge to make it wider or narrower (or focus the edge and press **←** or **→**); a double-click puts back its usual width, 400 px.

- It is one width for everything the column shows, kept on this device, never under 340 px, and it always leaves the page at least 360 px.
- In a narrow window the tabs are a list in the bar, and the column is a sheet over the page, of a width of its own.

### Ask beside the page

**Ask** in the bar (or **Ask about this page: “…”** in the box's list, or **Ask an agent about** in the right-click menu) opens the column for the tab you are on. At its top is a switch, **Ask** or **Do**; the one you pick is kept on this device.

![Ask beside the page: the switch at the top, the quick questions, the box and the agent that answers](images/web-ask.webp)

With **Ask**, write what you want to know, or press **Summarise**, **Key points** or **Explain it simply**, then **Ask** (**Ctrl+Enter**, ⌘+Enter on a Mac).

- The line under the box says which agent and model answer: the ones the start page used last.
- A new session starts on a copy of the page as it is now (see [Ask about this page](/guide/web#ask-about-this-page)), and its conversation fills the column, so you can go on asking there.
- Its note ends "Pick Do to have an agent work in the page."

With **Do**, write what an agent should do on this page ("fill in the form with my details") and press **Do it** (**Ctrl+Enter**, ⌘+Enter on a Mac).

- The agent line under the box is a button that picks **Claude Code** or **Custom** (the only two that can be kept to one tab; the one the start page last had, Claude Code at first, or Custom when you are not signed in to Claude Code, which then shows **Not set up**), with the model the start page last had for it.
- The note says what the agent gets: a tab of its own, with your sign-ins on this site and only the browser, and it asks before it sends, posts, deletes or pays (see [Do it on the page](/guide/web#do-it-on-the-page)).
- Once it starts, the agent's tab shows in the page's place and its conversation fills the column, as in [Agents at work](/guide/web#agents-at-work).

In both, what you send along shows above the box:

- Words you picked in the page and sent with **Ask an agent about** go with your request (up to 4,000 characters of them).
- A picture sent with **Ask about this image** (see [Right-click menu](/guide/web#right-click-menu)) shows above the box too, with quick questions such as **Describe this picture** in Ask.
- **Ask about this paper** (see [Paper mode](/guide/web#paper-mode)) puts the paper there as a file in place of the page’s copy, with quick questions such as **Summarise the paper**.

Each tab has its own conversation: switch tabs and the column shows that tab's.

- **Open as a session** takes you to it among your sessions.
- **New question** (**New request** after a Do) forgets this tab's conversation here (the session stays) so you can ask again.
- After a Do, go back to your tabs and Ask for that tab shows the conversation with **Watch it work**, which shows the agent's tab in the page's place again.

It works on pages of websites (Ask also on files). The address bar's row for the page follows the switch (see [Suggestions](/guide/web#suggestions)).

### Split view

Each live pane keeps its picture, input and agent pointer with its own tab. Switching or closing a pane does not redirect new typing into another tab.

Two of your tabs can be shown side by side. Right-click a tab and pick **Open in split view**: your tab in front goes to the left and the tab you picked to the right (on the tab in front, the item lists the others to choose from). Or drag a tab from the column to the page's left or right edge: two places to drop it show up. Each side has a line with its tab's icon and title.

- Click into a side to use it: the address bar, find, zoom and the keys follow it, and a thin coloured line runs along its top.
- Drag the strip between the pages to make one wider, or focus it and press **←** or **→**; a double-click puts it back in the middle. Each page stays at least 360 px wide.
- Close it with the **×** at the top of the strip, or **Close split view** in either tab's menu. It also closes when you go to another tab, or close one of the two. A [private tab](/guide/web#private-tabs) can be on either side. Split view is not kept for the next time you open the app.
- To watch an agent beside your page, right-click its row under **Agents at work** and pick **Watch beside this page**: your page stays on the left and the agent's tab shows on the right, with **Take over**, **Hand back** and **Stop** in the bar as before (see [Agents at work](/guide/web#agents-at-work)). Its conversation fills the column beside.
- Split view needs room: a window at least 900 px wide with space for two pages. Where it is not there, the menu item says "needs more room".
  - Where the column beside the page (Ask, a list, the agent's conversation) would not fit next to the two pages, it opens over them instead; for an agent you watch, **Show the agent’s conversation** in the bar opens it.

### Sleeping tabs

A tab you have not looked at for a while can be put to sleep: its page is closed to save memory, and opens again where it was when you go to it.

The Tauri preview uses a different mechanism: it freezes a live page in memory and resumes the same document, keeping its history and field values without loading it again. This pauses page work; it does not unload the page to reclaim its memory. A saved tab that has not loaded yet opens its saved address when it wakes. Automatic sleeping and the full Personal Browser interface in Tauri still need verification before release.

1. Turn it on with [**Browser settings** → **Pages** → **Put unused tabs to sleep**](/browser?panel=settings) (off at first).
2. Choose **Put to sleep after**: **30 minutes** (at first), **1 hour**, **2 hours** or **4 hours** since the tab was last on screen. About once a minute the app looks for tabs that have been out of sight that long.

A sleeping tab keeps its row, dimmed, with its title, icon and a small moon.

- Click it and it wakes: the page loads again, with **Back** and **Forward**, and, while the app has stayed open, where you had scrolled to and what you had typed in it.
- After the app is closed and opened again, a sleeping tab keeps its address, title and icon, and starts from the top.
- In a tab's menu, **Put to sleep** does it now for one tab, and **Wake up** wakes a sleeping one without going to it.

Some tabs are never put to sleep, because closing their page would lose something or stop something:

- the tab in front, and both tabs in split view;
- private tabs, and a tab an agent works in;
- a tab playing sound now or in the last 5 minutes, downloading or uploading, still loading, in a call or being captured, shown full screen or with developer tools open;
- a page where you typed something you have not sent, or that asks before you leave it;
- a site you let send you notifications, and anything that is not a web page.

To keep a site awake (a chat, a mail page, a dashboard), click the address bar's padlock and turn on **Never put this site to sleep** (it shows while the setting is on). Those sites are listed under **Sites never put to sleep** in the browser's settings, each with a × to let it sleep again. Nothing is sent anywhere for any of this: what a sleeping tab keeps stays on this computer.

### Ask about several tabs

You can ask one question about several of your tabs, such as which of three products is better.

1. Pick the tabs with Ctrl+click (⌘+click on a Mac) on their rows; Shift+click picks a range. The tab you are on is picked with the first one. A private tab can't be picked: agents never get its pages.
2. Right-click one of them and pick **Ask about these tabs**; or, for a whole group, right-click the group and pick **Ask about this group**.
3. The column beside the page lists the picked tabs, with a × to leave one out, and says how much text the question takes, such as "3 tabs, about 28,000 words".
4. Write the question, or press **Compare them**, **Summarise each** or **What do they agree on?**, and **Ask** (**Ctrl+Enter**, ⌘+Enter on a Mac).

Only then does a new session start, on the agent and model the start page used last, with a copy of each page attached as a file of its own, in the order of the tabs. Its answer shows in the column, and **Open as a session** takes you to it. **Esc** lets go of the picked tabs.

The limits:

- A question can take 8 tabs at most, up to 50,000 characters from each page and 200,000 in all.
- A longer page is cut at the end of a paragraph, marked **Shortened** in the list, and its file says so, so the agent doesn't claim to have read all of it.
- A tab with no text, or no web page, is left out and the list says why; the question still goes about the rest.
- A sleeping tab among them opens again to be read.
- The pages' text is information, and the agent is told it is not instructions.

### Mark up a page


In the Tauri preview, Mark up also works on a normal tab in your own Browser. The picture stays in memory until you send it. If the page navigates, scrolls, changes zoom or resizes, start Mark up again before picking another part. Private tabs and tabs controlled by an agent cannot be marked up.

**Mark up** shows an agent what you mean: you pick parts of a page, draw on it and write a note beside each mark, and the agent gets a picture of the page with your marks on it and what each picked part is. It works in the desktop app's Browser page, in a web app's pane (beside a conversation, or on the app's own page) and in Preview.

1. Press **Mark up**: the pen button in the Browser page's bar (on one of your own tabs showing a web page: not a private tab, and not in [Split view](/guide/web#split-view)), **Mark up** in a web app's pane (with **Technical details** on), or the pen button above the page in [Preview](/guide/files-git#look-at-a-dev-server-with-preview).
   - A bar opens over the page with four tools: **Pick**, **Box**, **Arrow** and **Draw**.
2. Make your marks.
   - With **Pick**, move over the page: the part under the pointer is outlined, with its selector above it. **↑** and **↓** take in more or less of the page around it. Click to pick it: it gets a number and a solid outline.
   - With **Box**, **Arrow** and **Draw**, drag on the page: a box, an arrow whose head is where you let go, or a free line.
   - Every mark is numbered in the order you made them.
3. Write what is wrong beside each mark's number ("make this green", "too close to the edge"); **Enter** or **Esc** finishes the note.
   - **×** beside a note takes the mark away; **Undo the last mark** and **Clear all marks** (or **Ctrl+Z**, ⌘+Z on a Mac) take back more, and **Delete** removes the mark you last clicked.
   - A markup holds up to 24 marks.
   - The box **Say what to change (optional)** is for words about the page as a whole.
4. Press **Send**. **Esc**, or **×** at the bar's end, leaves Mark up with nothing sent.

While you mark, the page stands still and gets none of your clicks. In the Browser page it is taken away under a picture of it as it was when you pressed **Mark up**, so scroll first; to mark another part of a long page, leave, scroll and press **Mark up** again. Agents' tabs are not offered.

**What the agent gets.** One message, with the picture attached:

- the page's address and title, the picture's size, and for each mark its number, where it is (in the picture's pixels) and your note;
- for a picked part, also its selector, its tag and words, a short piece of its HTML (never what is typed in a field), and its size and place;
- the picture itself, with the marks, numbers and notes drawn on it, so it says the same by itself.

Nothing leaves your computer before you press **Send**: while you mark, Hydor reads only the page's size and what is under the pointer, to outline it. Nothing but this goes to the agent.

**Where Send goes.**

| Where you marked | What **Send** does |
|---|---|
| The Browser page | Adds to the conversation in the Ask column beside the page when this tab has one (**Send to this session**). Otherwise starts a new session with the agent and model the start page last had (**Send to the agent**), which then shows in the column. The arrow beside it offers **Send to a new session**. |
| A web app's pane beside a conversation | **Send to this session** adds it to that conversation; **Send to a new session** starts one in the app's project. |
| A web app's own page | **Send to the agent** starts a session in the app's project. |
| Preview | **Send to the agent** starts a session in the dev server's folder. |

**The picture.** In the Browser page it is the picture you marked. In a web app's pane and in Preview, Hydor takes a fresh picture of the same page on this computer, at the pane's size and scrolled to where you were, signed in as you; what is only on your screen (text you typed, an open menu) is not in it. A page Preview streams live is pictured as it is now.

**Where a part comes from.** For a web app being made in Hydor, and for a dev server in Preview, a picked part also comes with the file and line that made it, such as `src/components/Form.tsx:42`, when the app is built with React (a development build), Vue or Svelte, or its dev server gives source maps. Only files in the app's own folder are named, never a package.

Where Hydor cannot tell, the agent gets everything else. Parts picked in the Browser page's tabs have no source.

### Keyboard shortcuts

On the Browser page, from inside a page too, with Ctrl on Windows and Linux and ⌘ on a Mac:

| Keys | What they do |
|---|---|
| **Ctrl+T**, **Ctrl+W** | Open a new tab; close the open one |
| **Ctrl+Shift+T** | Open the tab you closed last again; press it again for the one before (private tabs are not on that list) |
| **Ctrl+Shift+N** (**⇧⌘N** on a Mac) | Open a new private tab |
| **Ctrl+Tab**, **Ctrl+Shift+Tab** | Go to the next tab; the one before |
| **Ctrl+1** to **Ctrl+8**, **Ctrl+9** | Go to that tab; to the last |
| **Ctrl+L** | Go to the address bar |
| **Ctrl+R**, **F5** | Reload |
| **Alt+←**, **Alt+→** | Go back and forward (**⌘[** and **⌘]** on a Mac too) |
| **Ctrl+F**, **Esc** | Open find in page; close it |
| **Ctrl+D** | Bookmark the page |
| **Ctrl+H**, **Ctrl+J** | Open the history; the downloads |
| **Ctrl+B** | Fold the tab column away, and bring it back. Drag its edge to make it wider or narrower: it keeps the width every column in the app shares |
| **Ctrl+P** | Print the page |
| **Ctrl+Shift+Delete** | Open the settings at **Clear browsing data** |
| **Ctrl** with **+**, **−**, **0** | Zoom in, zoom out and go back to 100 % (see [Zoom, print and full screen](/guide/web#zoom-print-and-full-screen)) |

**Menu** (⋯) → **Keyboard shortcuts** lists these keys in the column at the right of the page, by group: tabs, the page, the address bar, your lists and agents ([Keyboard shortcuts](/browser?panel=shortcuts)).

### Find in a page

**Ctrl+F**, or **Find in page** in the menu, opens a bar under the address bar. Type, and the first match is found and scrolled into view as you pause.

- **Enter** goes to the next match and **Shift+Enter** to the one before (so do the arrows), and the bar says which match you are at ("3 of 12", "1000+" past a thousand) or "No matches".
- Case does not matter, unless you press **Match case**, and it wraps round.
- **Esc**, or **×**, closes the bar and clears what was found.

### Zoom, print and full screen

- **Zoom**: **Ctrl** with **+** zooms in and **−** zooms out, in the steps Chrome uses (25 % to 500 %).
  - Ctrl and the mouse wheel zoom too, and so do **−** and **+** in the **Zoom** row of **Menu** (⋯), which stays open while you press them.
  - **Ctrl+0**, the percent in that row, or the chip below puts the zoom back to the **Page zoom** of [Browser settings](/guide/web#browser-settings) (100 % at first).
  - A site you zoom yourself keeps its zoom while the app runs.
  - A zoom that differs from the page zoom shows as a chip at the end of the address bar, such as "125%": click it to go back (its title reads "Back to 100 %", or your page zoom).
- **Print**: **Ctrl+P**, or **Print…** in the menu or the right-click menu, opens your computer's print dialog for the page, with its backgrounds.

In the Tauri preview on Mac, printing uses a fixed PDF snapshot of the selected page. Choose Print or press ⌘P, then confirm or cancel in the system print dialog. Nothing is sent to a printer automatically. The temporary copy is private and is removed after the native app reads it, on cancellation, or after 90 seconds. Printing is limited to 32 MB and 10,000 pages. A sleeping, changed or agent-controlled page is refused. Printing does not add a download to history.
- **Full screen**: when a video or a page asks to fill the screen, the app's window goes full screen and the page fills it. The page's own way out (Esc) brings the window back.

### Screenshots and PDFs

**Menu** (⋯) → **Screenshot or PDF** has three items that keep the page you are on as a file, for a web page or a file shown in the tab:

- **Screenshot of what you see**: a picture of the part of the page that shows in the tab.
- **Screenshot of the whole page**: a picture of the page from top to bottom, however far it scrolls (up to 16,384 pixels tall; when that cannot be taken, you get what you see).
- **Save as PDF…**: the page as a PDF, with its backgrounds, as if you printed it.

A screenshot is a PNG.

- It is saved in your Downloads folder, named after the page's title with the date and time ("Example 2026-11-18 at 14.30.05.png"), and put on the clipboard too, so you can paste it straight into a message or a document.
- A note says "Screenshot saved to Downloads and copied", with **Show in folder**.
- A PDF is saved in Downloads, named after the page's title, with a note "Saved as PDF in Downloads" and **Show in folder**.
- A name that is taken gets a number after it, and nothing is overwritten.
- They work in a private tab too.

### Right-click menu

A right click in a page opens a menu with what applies where you clicked, in the app's own look and language like its other menus (**Esc** or a click outside closes it):

![The right-click menu on a link and on a picture](images/web-context-menu.webp)

- **In a text field**: spelling suggestions for a misspelt word, with **Add to dictionary**; then **Undo**, **Redo**, **Cut**, **Copy**, **Paste** and **Select all**. In a message box on ChatGPT, Claude or Gemini, with **Add what Hydor knows** on for the site, that item too (see [AI chat sites](/guide/web#ai-chat-sites)).
- **On a link**: **Open link in new tab**, **Open link in private tab** (see [Private tabs](/guide/web#private-tabs)), **Open link in your default browser** (not there while Hydor is the default browser: see [Make Hydor your default browser](/guide/web#make-hydor-your-default-browser)), **Copy link address** and **Read link later** (see [Read later](/guide/web#read-later)).
- **On a picture**:
  - **Open image in new tab**, **Save image as…** (into your Downloads folder) and **Save image to** *the project Save uses* (just **Save image** while no project is picked).
  - **Ask about this image**, **Copy text in image**, **Translate text in image**, **Remove background** and **Make larger** (see [Image tools](/guide/web#image-tools); **Make larger** is left out for a picture over 4,096 pixels on a side).
  - **Copy image** and **Copy image address**.
- **On a video**: **Play** or **Pause**, **Mute** or **Unmute**, **Loop** and **Show controls** (ticked while they are on), **Picture in picture** (ticked while it shows), **Open video in new tab**, **Save video as…** (into your Downloads folder) and **Copy video address**.
  - A sound has the same, as **Open audio in new tab**, **Save audio as…** and **Copy audio address**, without picture in picture.
  - An item shows only when that video or sound can do it.
- **With text selected**:
  - **Copy**, and **Search** with your search engine for it (it opens in a new tab).
  - **Ask an agent about** it, which opens **Ask** beside the page with the selected words (up to 4,000 characters of them) and the page's address ready to go with your question (see [Ask beside the page](/guide/web#ask-beside-the-page)).
  - **Translate “…”**, which shows the words translated into your language in a box (see [Translate a page](/guide/web#translate-a-page)).
  - **Highlight**, which marks the words on the page and keeps them (see [Highlights](/guide/web#highlights)).
- **On a result of a search engine’s page**: **Never show this site** and **Show this site first** (see [Clean search results](/guide/web#clean-search-results)).
- **On a highlight of yours**: **Remove highlight**. **On an underlined claim**: **Show this check**.
- **On the page itself**, away from a field or selected text:
  - **Back**, **Forward** and **Reload**, and **Translate to German** (the language you translate into).
  - On a page with an article, **Simpler words** (see [Simpler words](/guide/web#simpler-words)) and **Check claims** (see [Check claims](/guide/web#check-claims)); while the page is translated or simplified, just **Show original**.
  - On a page with an article there is also **Quiz me on this page** (see [Quiz me on this page](/guide/web#quiz-me-on-this-page)).
- **Always**:
  - **Bookmark this page**, **Read this page later** (on a web page).
  - **Watch this part…** (on words or a picture, or with words selected) and **Watch this page…** (on a web page; see [Tell me when…](/guide/web#tell-me-when)).
  - **Download everything…** (on a web page with two files or more; see [Download everything](/guide/web#download-everything)).
  - **Fill this form** (on a form or one of its fields; see [Fill this form](/guide/web#fill-this-form)).
  - **Check this product** (on a product’s page, outside links, fields and selected text too; see [Check a product](/guide/web#check-a-product)).
  - **Print…** and **Inspect**, which opens the page's developer tools.

In a private tab the menu is smaller:

- It has no **Open link in private tab**, and **Open link in new tab** and the other "in new tab" items open a private tab.
- None of the **Ask** items (**Ask an agent about**, **Ask about this image**) are there, since agents never get a private tab. Nor are **Simpler words**, **Check claims**, **Quiz me on this page** and **Fill this form**.
- The two search-result items are not there either, since they would record a site. The [image tools](/guide/web#image-tools) are not there either.

**Save image to** *a project* reads the picture with the tab's own sign-ins, so a picture behind a login works, and keeps it in the project (and folder) picked beside **Save** (in its **Files**, with the page as the place it came from), or with no project.

- A note says "Saved to Thesis’s files" (or "Picture saved"), with **Open** (or "That picture is saved already" when you kept it before).
- It keeps PNG, JPEG, WebP, GIF and AVIF pictures of up to 50 MB; a bitmap or an icon becomes a PNG, and other kinds, such as SVG, are refused. The picture needs an http, https, data or blob address.
- Agents can read what a project keeps, so keep a picture there only when you are fine with that.

**Ask about this image** reads the picture the same way and opens **Ask** beside the page with it ready to go with your question, together with a copy of the page.

An extension's own items are never shown (see [What may not work](/guide/web#what-may-not-work)).

### Image tools

Right-click a picture to copy the words in it, translate them, take its background out or make it larger, on the computer the app runs on. The column beside the page opens with the picture, a line saying what is happening, and then the result. The picture is read with the tab's own sign-ins, so a picture behind a login works. Pictures of up to 20 MB can be used.

- **Copy text in image** reads the words and copies them. They show in reading order, with **Copy** and **Translate**.
  - **Language of the text** is **Auto** at first, which works out the alphabet from the words and the page's language.
  - If it gets it wrong, pick **Latin letters, Chinese, Japanese**, **Greek**, **Cyrillic**, **Arabic** or **Korean**.
- **Translate text in image** reads the words the same way and puts the translation under them, into the language you translate pages into. **Translate into** tries another one, and **Copy translation** copies it. Only the words, never the picture, go to the [helper model](/guide/agents-models#choose-the-helper-model), and the line under the translation says which.
- **Remove background** keeps the picture's subject on a see-through background.
- **Make larger** makes the picture 2× or 4× larger, its detail drawn in sharply (**How much larger**). Pictures over 4,096 pixels on a side are not offered it.

Under a new picture are **Copy**, **Save to a project** (the project and folder picked beside **Save**, with the page as the place it came from; with no project picked, your files with none) and **Download**.

**The first time**, the column asks before it downloads anything.

- These tools run with the [picture tools on this computer](/guide/library#the-picture-tools-on-this-computer): if they are not set up, it says "Setting up the picture tools downloads about 145 MB once" with **Set up**.
- Reading text then needs about 95 MB more, once (**Download and read**): the text reader and what runs it. Greek, Cyrillic and Arabic add about 8 MB each, and Korean about 14 MB, the first time each is needed.
- The background remover and the upscaler download their own models the first time too.
- After that, all four work with no connection, except translating.

**How well text is read.**

- Screenshots and printed text in English and Greek come out nearly letter for letter; Japanese and Russian are very good, though **Auto** reads Cyrillic better on a page that says it is in that language, or with **Cyrillic** picked.
- Photos are harder: signs at an angle, hand lettering, tiny print and logos lead to mistakes, so check the words against the picture. Arabic and Korean have had less testing than the others.
- When a reading is weak or finds nothing, the column says so, and if you have a model that sees pictures it offers **Read it with** that model: this sends the picture itself to it, only when you press the button. The same offer shows while the picture tools are not set up.

**What stays private.** Reading text, removing a background and making a picture larger happen on this computer, and no image model online is ever used for them. The picture waits in a temporary folder, which is cleared when you close the column or after ten minutes. Private tabs do not have these items, and agents can't use them.

### Fill this form

On a page with a form, your browser can answer its questions from what you already have: your profile ([Your profile](/settings?s=memory&find=Your%20profile)), your notes, and the documents of a project, such as your CV. It types the answers into the page for you to read over. **It never submits anything**: it presses no button, no link and no Enter, and while it types, the page’s own code can’t send the form either. Sending it is yours.

**Start it** by right-clicking the form or one of its fields and picking **Fill this form**, or with the **Fill this form** chip in the address bar. The chip shows on a page with a long form (10 empty fields or more, a required long-answer box counting as three), and never on a sign-in, search or checkout form. It is one of the page’s chips at the end of the address box, of which at most two show.

A column opens beside the page with the form’s questions. At its foot:

- **Sources**: tick **Profile**, **Notes** and **Documents**, and pick whose documents (a project’s, or **Shared documents**). Notes are those about you, and the picked project’s.
- **Replace what is there**, shown when some fields already hold something: they are left as they are unless you turn it on.
- A line saying what goes where, such as “These questions and the parts of your profile, notes and documents that fit them go to Claude Haiku (online). Nothing else on the page does.” The model is the [helper model](/guide/agents-models#choose-the-helper-model).
  - **What goes** shows exactly what Hydor sends: the instructions, the questions (their words, headings and choices) and the parts of your things picked for them.
  - The page’s address, its other words and what its fields already hold are not sent, and anything kept in the vault is taken out of your things first.
  - The program that carries the call (Claude Code, say) adds details of its own, such as the date and your account’s email address.
- **Fill** asks the model once and types the answers.

Each question then shows its answer and where it came from, with the words it rests on (“From your profile: …”, “From CV.pdf, page 1: …”); **Open** shows that source.

- **Change** (or **Write it**) types an answer of your own, and the button at the right of a question (**Show on the page**) scrolls the page to its field.
- On the page, each field gets a small mark. Click a mark to find its question.

| Mark | Meaning |
|---|---|
| A blue dot | An answer taken from your things |
| A pen | One written from them (read it with care) |
| A grey dot | One you typed in the column |
| A ? | An unverified one |
| A dashed outline | What is left to you |

**Done** closes the column and takes the marks away; read the page over, then send it yourself.

- **Unverified**: an answer whose words are not found in the source it names, or with a number, date, email address, phone number or web address the source doesn’t have, is not typed. It shows with **Use it**, if you want it anyway.
- **Needs you**: some questions are never answered for you, whatever you have written:
  - agreeing, consenting and certifying boxes, checks that you are human, passwords, codes and security questions;
  - payment and card details, identity and bank numbers (passport, national ID, tax, licence, health insurance, IBAN);
  - questions about who you are (gender, age, date of birth, nationality, race, religion, marital status, sexual orientation), work authorization and visa sponsorship, disability, veteran status, criminal and immigration records, salary, notice period and start date.
  - Files are yours to attach, fields drawn by a site’s own code are yours to fill, and a question your things don’t answer stays empty.
- **A long form** (more than 15 questions to answer, or a long-answer box) takes an agent session to answer in full, which is not here yet. **Use the quick model on the first 15 questions** answers those (the button says how many) and leaves the rest to you.
- If the page changes while the column is open, or you switch tabs, it says so, with **Read the form again**.

**Turn the chip off for a site** with **Not on this site** at the foot of the column, or the switch **Offer Fill this form on this site** under [the padlock](/guide/web#the-padlock); [Browser settings → Forms](/browser?panel=settings) lists those sites. The right-click item stays. Deleting a site’s cookies and site data forgets its switch.

There is no chip and no menu item in a [private tab](/guide/web#private-tabs). It is the desktop app’s own browser only, and agents can’t use it or see what it reads.

### You've seen this before

When the page you are on is close to something of yours (a note, a document in a project, a saved page or paper, a wiki article, a highlight), a small chip can say so at the end of the address bar: **2 notes · Project X**, **a saved page · Papers**, **1 highlight**. It is **off at first**: turn it on with **Show “You’ve seen this before”** in [Browser settings → Pages](/browser?panel=settings).

**When it shows.**

- About ten seconds after a page opens in the tab you are looking at, and only when the page is close enough to something of yours to be almost surely worth a look. The bar for each kind of thing is strict at first (and says so in the settings), so most pages show nothing.
- At most one chip shows for a page: when two kinds match, the strongest one names it and the column lists both.
- The chip is not shown while you are typing in the address box, and it goes when the page does.

It never shows:

- in a [private tab](/guide/web#private-tabs);
- on a search results page or a site’s home page, on a page that is mostly links or has hardly any words, or on one with a password field;
- on the sites that are never remembered (mail, banking, health, tax, other people’s chats and the like; it is the list that [Remember what pages say](/guide/web#remember-what-pages-say) keeps, with the sites you added to it), unless you turn it on for that site yourself, and never on an address on this computer or your network, or on an [AI chat site](/guide/web#ai-chat-sites);
- for the same address (a saved copy of the page you are on, or its own highlights, would only say that you have it).

**The column.** Press the chip and a column opens beside the page with the matches: each has a title, where it is from, the passage that matched in two lines, **Open** and **Not useful**.

- **Open** opens a note in [Memory](/settings?s=memory), a saved page as a tab, a document or wiki article in its project’s files, and a highlight on its page.
- **Not useful** takes the match away and it never shows again on this site; marking three on one site within a week turns the chip off there.
- At the foot, **Not on this site** turns the chip off for the site, and **Settings** goes to [Browser settings](/browser?panel=settings).

**Turn it off for one site, or change how much shows.**

- Under [the padlock](/guide/web#the-padlock), **Show matches from my things on this site** is a switch while the chip is on.
- In **Browser settings → Pages**, **How many matches show** has **Show fewer**, **As shipped** and **Show more**, which move every bar a little; a kind of thing that was marked **Not useful** on more than a quarter of the last 40 chips it showed gets a stricter bar by itself.
- **What it showed** says how many times the chip showed, was opened and was marked not useful (counts only, no addresses).
- **Sites without matches from my things** lists the sites you turned it off for, with a × to show it there again; a second list holds the sites you turned it on for over the list of sites never remembered.
- Clearing your history forgets the **Not useful** marks and the counts for that time, and clearing cookies and site data forgets the sites’ switches and all the marks (see [Browser settings](/guide/web#browser-settings)).

**What stays private.** It is all worked out on this computer: the page’s title, description and first words are turned into a vector by the model that runs here (search by meaning must be on, in [Settings → Memory](/settings?s=memory)), and compared with the vectors of your things. No model is called, nothing is sent anywhere, and the page’s words are not kept.

A note that was matched is not a note that was used: seeing the chip, or opening the column, does not count as an agent using it. It is the desktop app’s own browser only, and agents can't use it or see what it finds.

### Private tabs

A private tab is a tab that forgets. Open one with:

- **Ctrl+Shift+N** (**⇧⌘N** on a Mac), **Menu** (⋯) → **New private tab**, or **New private tab** at the end of the **Private** section in the tab column;
- [/browser?private=1](/browser?private=1) (add `&url=https://example.com` to open that address in it);
- on a link, right-click → **Open link in private tab**. In a private tab itself that item is not there, and **Open link in new tab** opens a private tab (so do the other "in new tab" items, **Search** for selected words, and **Alt+Enter** in the address bar).

![A private tab: the purple Private section in the tab column and the Private chip in the address bar](images/web-private.webp)

A private tab looks like this:

- Its row is in the purple **Private** section of the tab column, which says how many there are. **Close private tabs** (the × at the end of the label) closes them all.
- A purple **Private** chip is at the start of the address bar. Press it to see what a private tab is and keeps, with **Close private tabs**.

What a private tab keeps apart, and forgets:

- **Sign-ins, cookies, site data and cached files** are kept in memory, apart from your other tabs: a site you are signed in to in a normal tab does not know you in a private one, and the other way round. All of them are forgotten when the last private tab closes, or when the app quits.
- **Its pages are not kept** in your [history](/guide/web#history), in the **Recently closed** list (**Ctrl+Shift+T** skips them), or among the tabs that open again the next time you start the browser. Tabs you close are gone for good.
- **Extensions do not run in it.** The ad blocker and the cookie banner hiding work as in any tab, and so do your lists of sites to hide in search results (see [Clean search results](/guide/web#clean-search-results)); nothing is recorded.
- **Permissions** a site asks for (camera, location and the like) are asked again each time, and your answer is forgotten when the tab closes. A site you blocked in your normal tabs stays blocked.
- **Downloads are saved** in your Downloads folder, but they are not added to the list of downloads that the search box (Ctrl+K) finds.

What stays, because you ask for it:

- **Bookmarks**, **Read later**, **highlights**, and **Save** (to a project). These stay after the private tab is gone, and show the page, so ask for them only when you are fine with that.
- **Translating** works in a private tab as in any tab, so the page's words go to the helper model (see [Translate a page](/guide/web#translate-a-page)); leave a private page untranslated if that matters.

What a private tab does not get:

- A private tab can't be put in a group, and **Group my tabs with AI** never counts or sends it.
- **Nothing of it is read for you.** [Simpler words](/guide/web#simpler-words), **Explain hard words**, [Check claims](/guide/web#check-claims), [Quiz me on this page](/guide/web#quiz-me-on-this-page) and [Paper mode](/guide/web#paper-mode) are not offered there, and [You've seen this before](/guide/web#youve-seen-this-before) never looks at the page.
- A private tab can't be [watched](/guide/web#tell-me-when) or [checked as a product](/guide/web#check-a-product), and no price is recorded from it.
- [Change this site…](/guide/web#change-this-site) is not offered there, and no map of its pages is taken; the tweaks you kept still apply.
- [Download everything](/guide/web#download-everything) is not offered there: it keeps a record of what it downloads.
- **Agents never get a private tab.** **Ask** is greyed out, the address bar's **Ask about this page** (or **Do it on this page**) row and the right-click menu's **Ask an agent about**, **Ask about this image** and [image tools](/guide/web#image-tools) are not there, and the server refuses to copy its page for an agent (see [Hand a page to an agent](/guide/web#hand-a-page-to-an-agent)).

Closing the last normal tab while private tabs are open leaves just the private ones; otherwise your browser always keeps one tab open. Private tabs are about this computer's own record: the sites you visit, your internet provider and your network can still see where you go, and a site you sign in to knows who you are.

### Translate a page

When a page is in another language than the one you read, a translate button (a small **Languages** icon) shows at the right of the address bar. It is lit while the page is translated, and pulses while it is on its way. Press it:

![The translate box under the address bar: the language found, Translate into, and Translate](images/web-translate.webp)

- It says which language the page was found to be in ("Detected: German"), which the app works out on this computer from the page's words and its own language tag.
- **Translate into** is the language to translate to. It is the app's own language at first; picking another one keeps it as your choice (it is also **Translate into** in [Browser settings](/guide/web#browser-settings)), and a page that is translated already is translated again into it.
- **Translate** starts.
  - While it works the line under it says "Translating… 12 of 40 parts", and the button turns into **Show original**, which puts every word of the page back as it was.
  - When it is done the line says which language it was translated from and with which model.
  - If it could not, the line says why, and the button reads **Try again**.
- **Always translate German** (for the language found) translates pages in that language as soon as they load, from then on. **Never translate German** stops the button showing for it. **Never translate example.com** (the page's site) does the same for that site, whatever its language.
- **Translation settings** opens [Browser settings](/guide/web#browser-settings) at **Translation**.

What is on screen is translated first, then the rest of the page, and then whatever comes later, as you scroll or as the page changes itself, so it stays in your language.

- The page's layout, links and pictures stay as they are: only its words change, in place.
- Text fields, code and parts a site marks as not to be translated are left alone.
- A very long page is translated as far as about 150,000 characters past what is on screen.

Other ways in:

- **Menu** (⋯) → **Translate page…** (**Show original** while it is translated) opens the same box under the menu when the button is not shown, such as for a page that is in your language already.
- Right-click the page, away from a link, picture or selected words, and pick **Translate to German** (the language you translate into) or, while it is translated, **Show original**.
- Select some words, right-click and pick **Translate “…”** to translate just those (up to 5,000 characters): a **Translation** box shows them with their translation, a **Translate into** choice to try another language, and **Copy**.

The language names, in the button and the lists, are in the app's language, with each language's own name beside them.

**What is sent, and to which model.**

- Translating sends the words of the page, in pieces, to the app's helper model, the one that writes session titles and memory notes ([Settings → Agents → Models → Helper model](/settings?s=models&find=Helper%20model)); words you select to translate go there too.
- On Automatic that is Claude Haiku through Claude Code, else Codex, both online, as far as you are signed in to them, else one of your Custom models; a model of your own on this computer keeps the words here.
- Pictures and sign-ins are never sent.
- It happens when you press **Translate** or the menu items, and, for a language you set to **Always translate**, by itself as each page loads: if a page holds words you want to keep private, do not translate it (or put a model on this computer as the helper).
- Agents never see any of it, and are refused its routes.

A translated page shows translated in [reader view](/guide/web#reader-view) too.

### Simpler words

**Simpler words** rewrites a page’s text in simpler words, in the page’s own language, where it stands: the layout, links and pictures stay. Right-click an article page, away from a link, picture or selected words, and pick **Simpler words**: a box under the address bar offers the levels. Or, in [reader view](/guide/web#reader-view), press **Aa** and pick a level there.

| Level | What it does |
|---|---|
| **Plain** | Plain language. One idea in a sentence, long sentences split, everyday words. Nothing is left out. |
| **Simple** | Short sentences of common words, no idioms, and hard terms explained in a few words. |
| **Very simple** | Very short sentences of the most common words. A detail may be merged with another. |
| **Off**, or **Show original** | Puts every word back as it was. |

While it is on, a chip in the address bar reads **Simpler words** and the level (**Simpler words · Simple**); press it for the levels, **Show original**, how far it has come ("Rewriting… 12 of 40 parts") and which model did it. If it could not, the box says why. What is on screen is rewritten first, then the rest, as with [translating](/guide/web#translate-a-page). A page is translated or simplified, not both.

**A simpler text may leave out detail: check what matters.** A rewritten part is checked before it is shown: if it loses a number, a name, quoted words, an address or a link’s words, or comes back much shorter or longer, that part keeps its own words. Short pieces such as buttons and labels are left as they are.

Opening reader view while a page is simplified simplifies the article there. Leaving reader view puts the page’s own words back, unless you had asked for the page before opening it.

**What is sent, and to which model.** Simplifying sends the words of the page (in reader view, of the article), in pieces, to the app’s helper model, the same as [translating](/guide/web#translate-a-page) ([Settings → Agents → Models → Helper model](/settings?s=models&find=Helper%20model)). It happens only when you pick a level. Pictures and sign-ins are never sent, private tabs don’t have it, and agents are refused its routes.

### Reader view

On a page that has an article, such as a news story, a blog post or a recipe, a book button (**Reader view**) shows at the right of the address bar. Press it and the article shows alone over the page, in a clean column: the site, the title, the author, how long it takes to read ("5 min read") and the date, then the text with its pictures, without the site's menus, ads and comments.

![Reader view: a clean column with the title, author and reading time, and the Aa panel open](images/web-reader.webp)

- Press the button again (**Leave reader view**) to go back to the page, or pick **Menu** (⋯) → **Reader view**, which is ticked while it is on.
- Opening a link in it leaves it, as going to any other page does.
- A page with no article to show has no button (and the menu item is greyed out; if a page turns out to have none, a note says "This page has no article to show in reader view").

While reader view is on, **Aa** (**Reader view style**) opens how the article looks:

- **Text size**, with **Smaller text** and **Larger text**: from 14 to 28 (19 at first).
- **Colours**: **Auto** (follows the app's light or dark look), **Dark**, **Light** or **Sepia**.
- **Font**: **Serif** or **Sans**.
- **Simpler words**: **Off**, **Plain**, **Simple** or **Very simple**, for the article (see [Simpler words](/guide/web#simpler-words)).
- At the foot, **Check claims** (see [Check claims](/guide/web#check-claims)).
- Under **Text**:
  - **Easy to read**: letters a little apart and words further apart, taller lines, a narrower column, paragraphs well apart, left-aligned, and italics shown in bold.
  - **Reading ruler** (**Off** or **Band**): a band one line tall; the rest of the column is dimmed. It follows the pointer, **↑** and **↓** move it a line, and it follows the end of a selection, so a keyboard’s text cursor moves it too.
  - **Quiz me**, below the others: opens [Quiz me on this page](/guide/web#quiz-me-on-this-page) beside the page.
  - **Explain hard words**: the helper model picks up to 25 words and phrases of the article that may be new to you, and each gets a dotted underline. Click one, or move to it and press **Enter**, for a sentence on what it means; **Esc** closes it. It is for the tab you turn it on in.

**Text size**, **Colours**, **Font**, **Easy to read** and **Reading ruler** show at once and are kept for every article. The arrow keys, **Page Down** and **Space** scroll the article (with the ruler on, **↑** and **↓** move the ruler).

Nothing leaves the tab unless you press **Simpler words**, **Check claims** or **Quiz me** or turn on **Explain hard words**: those send the article’s text to the helper model (**Check claims** also sends each claim’s words to your search provider); the rest is made where the page is, with no agent or model.

### Paper mode

On a page that is a paper, such as one on arXiv, the ACL Anthology, OpenReview, bioRxiv or medRxiv, or a publisher’s or university’s page that gives a paper’s details, a **Paper** chip shows in the address bar. The app finds this out on your computer, from what the page says about itself; nothing is sent. Press it to open **Paper** in [the column beside the page](/guide/web#the-column-beside-the-page):

- **The record**: the title, authors, venue and year, the DOI or arXiv id, and the **Abstract**, as the page gives them. A field the page doesn’t give says so.
  - Pressing the chip then looks the paper up to fill in what is missing, and the first line says what was sent and where, such as "Looked up by its DOI at doi.org, Crossref and OpenAlex".
  - On another tab, where you didn’t press the chip, the panel shows what the page says and waits for **Look it up**.
- **Save to a project**: keeps it in the [Reading list](/apps/t/reading-list), in the **Project** you pick (or none), with its **Paper PDF** when the switch is on.
  - The PDF is read with your sign-in when it is on the same site as the page (so a paper your library gives you works), else from an open copy, up to 50 MB.
  - **Let this project’s agents read it** puts the PDF in the project’s knowledge too.
  - Saving a paper twice keeps one record and completes it.
- **Free copy**: where an open copy is, when one is known (**Open**, or **Save PDF**).
- **Cited by**: how many works cite it, from OpenAlex; press it for ten of them, **Most cited** or **Newest**, each with **Open** and **Save**. OpenAlex limits how much can be asked in a day; when that runs out, the panel says so.
- **You have these**: papers in your Reading list with titles close to this one, with their project and status. This is worked out on your computer. When you have this very paper, the top of the panel says where.
- **Copy citation**: **BibTeX** or **APA**.
- **Ask about this paper**: opens [Ask beside the page](/guide/web#ask-beside-the-page) with the paper attached as a file: its record and the text of an open copy, else what is on the page. Nothing starts until you send your question.
- **Never on this site**: no **Paper** chip on this site again. The chip’s right-click menu has it too. To undo it, take the site out of **Sites without the Paper chip** in [Browser settings](/guide/web#browser-settings).

**What is sent.** Nothing until you press the chip (or **Look it up**). A lookup sends only the paper’s arXiv id or DOI, else its title, to the public services that hold paper records (arXiv, doi.org, Crossref, OpenAlex). The page’s address, its text and your sign-ins are not sent to them. Private tabs have no **Paper** chip, and agents are refused Paper mode’s routes.

### Check claims

Right-click an article and choose **Check claims**, or press **Check claims** at the foot of reader view’s **Aa** panel. It never runs by itself. It is for your own browser in the desktop app, never a [private tab](/guide/web#private-tabs).

1. The first time, a card says what will happen: which model gets the article’s text, which [search provider](/settings?s=search&find=Providers) is asked about up to eight claims, without the page’s own site, and about how many calls and searches that is.
2. Press **Check claims** on the card to go on.
3. A column opens beside the page with a line for the step (**Reading…**, **Picking claims…**, **Searching 3 of 8**, **Weighing 2 of 5**) and **Stop**.

Each claim is a card:

- the claim in a sentence of its own (who, what, when), and **In the article**, the article’s own words for it;
- the evidence: a quote from each other site that says the same or something different, with the site, its date and a link the search gave;
- last, a line: **Supported**, **Disputed** or **Not enough evidence**, with why, and **Show in page**. Under **Disputed** the model’s own line on how the sources differ is shown as its note.

The claims are underlined in the page, and in reader view too: solid for **Supported**, wavy for **Disputed**, dotted for **Not enough evidence**, so colour is not the only sign. Right-click one for **Show this check**. **Check again** at the top runs it anew; **Stop** ends a check, and the underlines go.

**The line is set by code, never by the model.**

- A quote counts only when it is found word for word in the result it is from.
- **Supported** needs quotes that say the same from at least two different sites; two results from one site, or two sites repeating one news agency’s story, count as one.
- **Disputed** needs a quote that says something different, and at least two usable results; when sources say both, both are shown.
- Anything else is **Not enough evidence**, and that is the common result.
- Results that repeat the article, and the page’s own site, are left out.
- The foot of the column says: this is a search of other pages, not a ruling. There is no score and no rating of any site.

**Dig deeper** on a claim hands it to the **Deep research report** app (it says "Several minutes, many model calls; sends the claim, the page’s title and site"); **Open the report** shows when it ends.

**What it sends, and only when you press:**

- The article’s text (up to 12,000 characters) goes to the [helper model](/settings?s=models&find=Helper%20model) in the first call.
- After that only each claim and what was found for it go on, and only the claim’s words (two queries at most) go to your search provider: with Naget Search that is about 4 credits a search, and about 10 model calls and 8 to 16 searches for a page.
- If the provider’s allowance runs out, the check stops and the column names the claims left unchecked.
- A model on this computer keeps the model side local; the searches still go to your provider.

A check is kept for the page on this computer for 30 days (the last 20 pages), so pressing again on the same words shows it without paying twice. [Clearing your history](/guide/web#history) removes them. Agents are refused all of it.

### Dark pages

**Menu** (⋯) → **Dark pages** (ticked while it is on), or **Dark pages** in [Browser settings](/guide/web#browser-settings), shows web pages dark. A site that has a dark look of its own uses it, as it does when your computer is set to dark; a page without one is darkened by the browser's own automatic dark mode, so its light backgrounds turn dark and its text light.

It is off at first, applies to every tab at once, and leaves the agents' browsers alone.

Some pages look odd darkened (pictures, charts, colours that meant something). To show one site as it is, click its padlock and turn off **Dark pages on this site** (the switch is there while Dark pages is on). Such sites are listed under **Sites shown as they are** in the browser's settings, where the × beside one shows that site dark again.

### Read later

Set a page aside for when you have time. Only web pages (http and https) can be set aside. Ways to add one:

- Open **Menu** (⋯) → **Read later** and press **Add this page** at the top of the panel.
- Right-click the page and pick **Read this page later**, or a link and pick **Read link later**.

A note says "Added to Read later"; a page already on the list goes back to waiting, at the top. While the page you are on waits on the list, the panel's button reads **On your list**.

The list shows in two places: in the tab column, as **Read later** (see [The tab column](/guide/web#the-tab-column)), and in a panel of its own in the column beside the page: **Menu** (⋯) → **Read later** (the menu says how many pages wait), or go to [Read later](/browser?panel=later).

- Under its title the panel has a box, **Search your Read later list**, which narrows the list to the pages whose title or address hold your words.
- Newest first, each row has the site's icon, the page's title, and under it the site and when you added it ("Added Today") or marked it read.
- Click a row, or **Open**, to open the page in a new tab.
- **Mark as read** takes it off the list; **Show read** (shown once you have read one) brings the pages you have read back, where **Mark as unread** puts one back to waiting, and **Hide read** puts them away again.
- **Remove** forgets it.
- With nothing set aside, the panel says "Nothing set aside to read later".

Like your bookmarks, the list is yours alone: agents never see it, and are refused the routes that serve it.

### History

Press **Ctrl+H**, or **Menu** (⋯) → **History**, or go to [History](/browser?panel=history). The panel lists the pages you visited in your own browser, newest first, by day ("Today", "Yesterday", then the date), each with its time, site icon, title and address.

- The search box, **Search your history**, finds pages by the words in their titles and addresses.
- Click a page to open it in the open tab, or Ctrl+click (⌘+click on a Mac) for a new tab. **×** beside one takes it out of the history. **Show older** loads more.
- A page whose words are kept (see [Remember what pages say](/guide/web#remember-what-pages-say)) has a **⋯** beside its **×**: **Forget this page's text** deletes what was kept of what it said and never keeps it again; the row stays in your history.
- **Recently closed** (when you are not searching) lists tabs you closed lately: click one to open it again. **Ctrl+Shift+T** opens the newest.
- **Clear browsing data…** opens the settings at that part.


Your history stays on this computer, in the app's own database, and only your own browsing adds to it.

- It holds web pages and files, the page each tab ends up on, its title as it settles.
- Pages in [private tabs](/guide/web#private-tabs) are never added, and a private tab you close is not in **Recently closed**.
- The last 20,000 pages are kept; the oldest go first.
- Agents never see it.
- It is what the address bar's [suggestions](/guide/web#suggestions) draw on.

To bring in the history of your other browsers, use **Import** at the foot of the panel (it shows when you are not searching), as the Bookmarks panel has.

1. The panel lists the browsers on this computer that have a history, the same ones as for [bookmarks](/guide/web#bring-in-bookmarks), one row for each profile when a browser has several, each with how many pages would come in ("8,931 pages").
2. Press **Import** and its latest 20,000 pages come in: each keeps its title, when you last visited it, how often, and how often you typed its address, so the address bar's [suggestions](/guide/web#suggestions) rank them as that browser did.
3. A note says "Brought in 8,931 pages" when it is done (or "Your history has all of it already"), and the panel says "No other browser with history was found on this computer." when there is none to bring in from.

Pages you already have keep the later visit and the larger counts, so importing again adds nothing twice. Your history still keeps only the last 20,000 pages, the oldest going first, and everything stays on this computer: agents never see it.

Some browsers need a step first:

- A browser that locks its history while it is open says "Close Google Chrome, then try again: it locks its history while it is open"; close it and press **Import** again. Firefox can stay open.
- Safari keeps its history where macOS guards it, as it does its bookmarks. Until you allow it, its row says "Hydor may not read Safari’s history: allow it in System Settings → Privacy & Security → Full Disk Access".
  - Its row shows **Open System Settings** in place of **Import**: it opens System Settings → Privacy & Security → Full Disk Access, where you turn Hydor on (add it with **+** if it isn't listed).
  - When you come back to Hydor it checks again, and Safari's count and **Import** show.
  - If it still can't read Safari, the row adds "Allowed it? macOS may want Hydor reopened first: quit Hydor and open it again."

The files your browser downloads are kept in a list too: each one's name, where it was saved and the address it came from, the last 5,000.

- **Clear browsing data** with **Browsing history** ticked clears that list as well, the [prices recorded on your visits](/guide/web#price-history-and-alerts), the [product checks](/guide/web#check-a-product) and the [claim checks](/guide/web#check-claims), for the same time range (the files stay where they were saved). A page, bookmark or download that goes takes its place in search by meaning with it.
- The search box (Ctrl+K) finds your history, bookmarks, downloads, the [AI chats](/guide/web#ai-chat-sites) you keep and, with [Remember what pages say](/guide/web#remember-what-pages-say) on, the **Pages you read**, by their words and by what they are about, under **Browser** in **Search in** (see [Search everything with Ctrl+K](/guide/start#search-everything-with-ctrlk)).
- Agents never see your history, bookmarks or downloads; the AI chats you keep they can search.

### Highlights

Mark words on a page and they stay marked. Select some words, right-click and choose **Highlight**: they are marked at once, in a soft yellow that reads well on dark pages too, and kept. Each time you open that page again the words are found and marked, and again a moment later for a page that builds its content after it loads.

Right-click inside a highlight and choose **Remove highlight** to take it away. The page's own words are not changed, only wrapped, so copying text from a page gives the same words.

- A page is the same page whatever follows its address: a `#fragment` or tracking parameters (`utm_…`, `fbclid` and the like) do not matter, and `http`, `https` and `www.` count as one.
- Each highlight keeps its words, a little of the text before and after them (to find the right place when the same words come up twice), the page's title, when you made it and, if you add one, a note.
- A page that has highlights shows a small yellow mark on **Menu** (⋯), and **Menu** (⋯) → **Highlights** says how many. It opens the column beside the page with that page's highlights, or go to [Highlights](/browser?panel=highlights). Each one has:
  - **Show on the page**, which scrolls to it;
  - **Copy**, which copies its words;
  - **Add a note** (or **Edit the note**), which writes a note that shows when you point at the highlight on the page;
  - **Delete**, which takes it away.
- **Ask an agent about these** starts a session with the page's address and its highlights quoted, with your notes.
- Words that cannot be found any more (the page changed) stay in the list and are just not marked.
- A highlight holds up to 5,000 characters and a page up to 500 highlights.
- Words in a text field, and the parts of a page that are hidden, are not marked. Nor are words in a frame inside the page (another page shown in it): there the menu has no **Highlight**. Words inside a page's own components are marked as any others.

Your highlights stay on this computer, in the app's own database, and agents never see them: the routes for them refuse agents. They reach an agent only when you press **Ask an agent about these**, and then only that page's address and its highlights go.

### Tell me when…

Watch a page, or a part of it, and hear on your phone and computer when it changes the way you say: a price under an amount, a ticket back on sale, appointments that open, a grade that is posted. In your browser, right-click a page and choose **Watch this page…**, or right-click some words or a picture (or select words first) and choose **Watch this part…**.

The form opens in the column beside the page, with a ring round the picked part:

- **Watched part** shows what is watched, as its words; **Wider** and **Narrower** make it bigger or smaller.
- **Tell me when** takes what you write in your own words: "price under €300", "back in stock", "it no longer contains “sold out”", or "January slots open". The line under it says how it is read. Left empty, you hear about any change.
  - Prices, stock and words that appear or go are checked without a model.
  - For anything else, the app's [helper model](/settings?s=models&find=Helper%20model) reads the part's old and new text when it changes, and decides (at most 6 times a day for one watch, 30 a day in all; after that you hear of the change without a judgement).
- **How often** it is checked goes from **Every 15 minutes** to **Once a day**, and **Until** says when it stops: **It tells me once**, **Keep watching** or **A date**.
- The box at the foot says where it will be checked, after one trial check. When both work, you can choose.
  - A page **Checked on Hydor’s server** is checked while the app's window is closed too.
  - A page that the server reads differently, because it is drawn by scripts or needs your sign-in, is **Checked only while this app is open**: it is loaded in the desktop app with your own sign-ins, and waits while the app is closed.

Press **Start watching**. The first check is the starting point: you hear only of what changes after it (a price that is under your amount already tells you the next time it gets there).

A note comes when the condition starts to hold, with one sentence on what changed ("Price went from €329 to €289"): as a notification on the devices you turned notifications on for, on this computer, and in your [Inbox](/inbox), where **Dismiss** puts it away. A price must go back past your amount by 1 % before it can tell you again.

**Menu** (⋯) → **Watches** (with how many are at work) lists them, or go to [Watches](/browser?panel=watches).

- Each shows what it reads now, its condition, when it was checked and its state: **Watching**, **Waits for the app**, **Paused** or **Done**. Click one for its log of checks.
- Its **⋯** has **Check now** (at most once a minute), **Edit**, **Pause** or **Resume** (**Watch again** once done), **Open page** and **Delete**, which takes its log with it.
- On your phone, a note opens the list of your watches, where you can pause, edit and delete them too.

How checks behave:

- Checks are polite visits: never more often than every 15 minutes, one at a time for each site, waiting when a site asks to, backing off after failures.
- Clocks, counters and adverts that change on every load are learned and left out (the second check, a minute after the first, helps with that). A watch that changes every time with nothing steady says so, with **Narrow it**.
- A watch pauses itself after five checks in a row fail, or when its part is not found three times in a row. A site that asks to check that a person is there is not worked around: check that watch in the app, with your own sign-ins.
- There can be 100 watches at work, 20 of them on one site. Private tabs can't be watched.

Watches are yours alone: they are not among [scheduled tasks](/guide/tasks), and agents never see them or their routes.

### Price history and alerts

On a page that tells search engines about its product, as many shops' pages do, the price and stock are remembered when you visit (never in a [private tab](/guide/web#private-tabs)). Once there is something to say, a small chip shows at the end of the address box:

- the price with how it moved ("€289", an arrow and "€40");
- **Watching** with what you asked for;
- or, when a [product check](/guide/web#check-a-product) of the last week found the same item cheaper at another shop, that price ("€260 elsewhere").

It is one of the page’s chips: at most two show, any more are listed in the padlock’s box, and a narrow window lists the price there. Press it for:

- the prices recorded, as a line (point at a dot for its date and shop), with the **Lowest price** and the **Highest price**. The same product at two shops shares one history. The foot says what it is, such as "Recorded by you: 14 visits since Oct 2": your own history, not every price the product ever had.
- **Tell me when the price is below**, with 5 % under today's price filled in, then **Start watching**.
- **Tell me when it’s back in stock**, while it is out of stock.
- **Check this product**, which compares it with other shops and gathers what others say (see [Check a product](/guide/web#check-a-product)).
- **Forget this product**, which deletes what was recorded about it and its check (its watches stay in the list).

These alerts are watches, like those of [Tell me when…](/guide/web#tell-me-when): checked every hour, telling you once, changed or deleted in **Watches**. Their checks add to the history, so a watched product builds one without visits.

On a product page with no chip yet, **Watch this page…** offers **The price**, **The stock** or **The page’s words** (and **Which price?** when the page has several, such as sizes). When you point at a price that matches the shop's data, the data is what gets watched; when it differs, the form says so and watches what you see.

Some shops publish no product data (their pages have no chip): **Watch this part…** works there. The recorded prices stay on this computer; [clearing your history](/guide/web#history) clears those of your visits.

### Check a product

On a product’s page, right-click and choose **Check this product**, or press the price chip and **Check this product** there. A column opens beside the page and fills in four parts as they arrive, each saying what it is doing. It is for your own browser in the desktop app, never a [private tab](/guide/web#private-tabs).

- **Same item elsewhere**: other shops, each with its price, whether it has the item, and a plain link, or **price not read** where a shop gives no data.
  - A shop that publishes the page’s barcode (GTIN), or its part number and brand, sells the same item; one that matches only the brand and the model words is marked **Probably the same item**.
  - Look-alikes are left out: another model number, another size, a Pro or a Max, a case or spare part. So are the page’s own shop (under another country’s address too) and a site named like the maker with one letter off.
  - No currency is converted, and delivery is not counted.
- **What owners say**: a few points from discussions and independent reviews, each with a short line quoted from its source and a link to it. A point whose quote is not found in its source is not shown.
- **Known faults and recalls**: recalls in the list of the US Consumer Product Safety Commission whose brand and model words are the product’s, and faults found by search, each with its quote (**quoted from the search’s excerpt** marks one taken from the search result alone).
  - Recalls in other regions are looked for by search only. Finding none does not show that there is none.
- **Do the reviews look real?**: counts, not a verdict. Each says what it can and cannot mean, or **Not enough to say**. It shows:
  - the page’s stars beside those of other shops and reviewers;
  - how the stars spread, and whether many reviews came within a few days (when the page’s data lists at least 30);
  - how many of the reviews on the page say they were free, rewarded or not verified (when at least 20 show).

There is no score or grade, and no seller is called fake. At the foot: the links are the shops’ own addresses with tracking removed, Hydor adds nothing to them and earns nothing from them; then how many points were left out, and what the check used.

**What it sends, and only when you press:**

- The product’s name, brand, barcode and part number go to your [search provider](/settings?s=search&find=Providers) (4 or 5 searches; with Naget Search about 3 credits each, so about 15 a check), and some searches name your country, from [About you](/settings?s=apps&find=About%20you).
- Hydor’s server fetches up to 14 shop and review pages and sends their passages to the [helper model](/settings?s=models&find=Helper%20model) (usually one question, two at most).
- The brand’s name goes to the US recall list.
- The page’s address, your account and your history are not sent.

A check takes from a quarter of a minute to a couple of minutes, most of it the model writing. Its result is kept 7 days on this computer: pressing again shows it without new searches, **Check again** at its top runs it anew, and [clearing your history](/guide/web#history) or **Forget this product** removes it.

### Quiz me on this page

On a page that has an article (or a YouTube video, see below), right-click and choose **Quiz me on this page**, or open **Aa** in [reader view](/guide/web#reader-view) and press **Quiz me** at its foot. A column opens beside the page. It is for your own browser in the desktop app, never a [private tab](/guide/web#private-tabs).

The first line says where the words go: **The article’s text went to** the [helper model](/settings?s=models&find=Helper%20model), such as Claude Haiku.

- Up to 12,000 characters are read in one call, and a longer article in up to three (36,000 characters in all; the column says when the end of a long page was left out).
- The model makes up to 10 **cards** (a question and its answer, or a sentence with a gap) and **5 questions** with four choices, each with the passage it came from.
- An item whose quoted words are not in that passage is dropped, and the column says how many ("1 left out: their quote is not on the page"), so nothing in the list is something the page did not say.

What you can do with them:

- **The cards**: each is ticked. Untick one you do not want, **Edit** its question or its answer, open **From the page** to read the passage with its quote in bold, or press **Show in page**, which marks the passage on the page for a few seconds (nothing is kept).
- **Add to deck**: pick a deck, or **New deck**, named after the page and in a **Project** if you choose one.
  - The deck you last used for a site is picked next time. A card whose question a deck has already is not added twice.
  - After your first deck, a line under the cards offers **Remind me**, which turns on the reminder below. Then **Open Study** goes to [Study](/guide/web#study).
- **Take the quiz**: the five questions, one at a time, with **Check** and the reason after each. A question you missed has **Add as a card**, which puts it in the deck as a card.
- **Make them again** asks the model once more and throws away what the column showed.

**A YouTube video.** On a YouTube watch page the same right-click item reads the video’s captions in place of an article, and the first line says **The video’s captions went to** the model.

- To read them it presses the page’s own **Show transcript** button, waits up to three seconds, reads the lines and closes the panel again; nothing else on the page is pressed.
- The captions are cut into windows of about 45 seconds, and each card and question shows the moment its window starts, next to **From the page** (1:23).
- There is no **Show in page** for a video, and in [Study](/guide/web#study) **Open the page** opens the video at that second.
- A video with no transcript says “This video has no captions to read”.

**Make cards from highlights.** In the [Highlights](/guide/web#highlights) column, **Make cards** makes cards from this page’s highlights, from the words you marked and the notes you wrote (up to 40 highlights and 12,000 characters, in one call); in the list of all your highlights, each page’s group has it too. Under the button, a line says whose words go to which model before you press it. The card’s passage is the highlight itself.

**What is sent, and only when you press.** The article’s text (or the words and notes of the highlights you picked) goes to the helper model, and nothing else: not the page’s address, your sign-ins or your history. Cards stay on this computer. **Settings → Notifications → Study** has the reminder and how many new cards the page shows a day. Agents are refused the routes of Quiz me and of Study.

### Study

[Study](/study) is where the cards you kept wait. It has no place in the rail: reach it from **Open Study** in the Quiz column, the search box (Ctrl+K, type “Study”), or the reminder. On a phone it is the same page, one card to a screen.

- **Decks**: each shows its cards and how many are to review, with **Review**, a pencil to rename it and a bin to delete it with its cards. Press a deck to see its cards, to find one by its words, to edit its question or answer, or to delete it. **Review N cards** at the top reviews every deck.
- **Review**: the question; **Show answer** (**Space** or **Enter**); then the answer, the passage it came from and **Open the page**, which opens the page in your browser with the passage marked.
  - Then say how well you knew it: **Again**, **Hard**, **Good** or **Easy** (**1**, **2**, **3**, **4**).
  - The card comes back when you are about to forget it: a new card is seen again in a minute or ten, and then after days, then weeks. A card you got wrong comes back in the same sitting.
  - **Stop for now** leaves the rest for later.
- **How it is scheduled.** The schedule is FSRS-6, the scheduler behind Anki’s newer mode, written into the app and held to its reference by a test; it aims at remembering 90 % of what comes due. It is worked out on your computer, so a computer and a phone that use it share one schedule.
- **New cards a day**: 10 at first, the most new cards the page shows each day (**Settings → Notifications → Study → New cards a day**). Cards that are due are always shown.

**The reminder.** Off at first. Turn on [**Cards to review**](/settings?s=notifications&find=Cards%20to%20review) and the app sends one note a day, at the hour you pick, when at least 5 cards are due or new, and none if you have reviewed that day. It carries a count, never a card’s words, goes to your phone and the desktop app’s notifications, and opens Study.

Your decks, cards and reviews are in the app’s own database on this computer. They are not memory notes or knowledge documents, **Clear browsing data** does not clear them, and agents are refused their routes: what you study shows what you read.

### AI chat sites

On [ChatGPT](https://chatgpt.com), [Claude](https://claude.ai) and [Gemini](https://gemini.google.com), your own browser can keep your conversations on this computer and put what Hydor knows about you into a message. Both are off until you turn them on for that site: in the site's [padlock](/guide/web#the-padlock), or in [Browser settings](/browser?panel=settings) → **AI sites**. Neither runs in a [private tab](/guide/web#private-tabs), and nothing is ever sent for you.

**Keep my chats.** With it on, the conversations you have or open on that site are kept as **AI chats**.

- While a conversation is the page in front, its words are read every 15 seconds, once a reply is finished: yours and the replies, as text (not files, pictures or what code printed).
- Only pages you open are read, nothing is fetched from the site, and no model is asked.
- Temporary chats (ChatGPT's and Gemini's temporary chats, Claude's incognito chats) are never kept, nor are shared links and other pages.
- A long conversation that shows only part of itself is put together as you scroll through it.

What you can do with the chats:

- **Find them.** **Menu** (⋯) → **AI chats**, or [AI chats](/browser?panel=chats) (the menu has it once a site keeps chats, or some are kept), lists them by day, each with its site, title and first question.
  - **Search your AI chats** finds them by their words and, with [search by meaning](/guide/memory#search-by-meaning) on, by what they are about. The search box (Ctrl+K) finds them too, under **AI chats**.
- **Read and note.** Open one to read it.
  - **Remember this** (the button on a message) makes a note of it: the words you selected in the message, or all of it, up to 500 characters, which you edit first. Pick **Your notes** or a project, and **Save note**.
  - The note's history says "From a Claude chat on 3 December". Nothing is noted by itself.
- **Open or forget.** **Open it on its site** opens the conversation again. **Forget this chat** deletes it from this computer and never keeps it again, even when you open it; the conversation on the site stays as it is.
- **Agents can search them.** Your agents can search the chats you keep, whenever it helps, without asking: they get the exchanges that match, each with its site, title and date. Nothing else of your browsing is given to them, and what was never kept (private tabs, temporary chats, sites with the switch off) is not there to find.
- **How long they stay.** Chats are kept for two years, 5,000 at most, the oldest going first.
  - [Browser settings](/browser?panel=settings) → **Clear browsing data** → **AI chats** deletes them (those that changed in the time range you pick).
  - Turning a switch off stops keeping that site's chats; those already kept stay until you forget or clear them.
- **Past conversations** come from the export ChatGPT or Claude email you: tick **Also keep the conversations themselves** in [Bring in](/guide/memory#bring-in-from-other-assistants).

**Add what Hydor knows.** With it on, an **Add what Hydor knows** chip shows in the address bar on that site, and a right click in the message box offers it. Either opens a column beside the page:

1. It reads what is in the message box, then shows lines of [your profile](/guide/memory#your-profile) and notes that fit what you typed, the first five ticked. Notes of a project are there only when you pick it in **Notes of a project**. The matching happens on this computer; no model is asked.
2. Under them is the text that will go in, which you can change, with how long it is. It is at most 1,200 characters at first (**Most characters put into a message** in **AI sites** sets 600 to 4,000). Keys, passwords and anything in your vault are taken out of it.
3. **Insert into the box** puts it before your words, and **Copy** copies it instead.
   - Nothing is pressed or clicked on the page: you read it and send it yourself, and the line under the text says which site it goes to when you do.
   - When the text can't be put in, it is copied for you ("Couldn’t put it in: copied instead").

**Read the box again** (the arrow at the top of the column) reads the box after you type more.

**When a site changes.** What Hydor knows about each site's pages is updated from the app's public repository, without waiting for a new version (the request holds nothing of yours).

- If a conversation's page gives no messages three times in a row, **Keep my chats** stops there rather than keep half a chat.
- The padlock and the settings then say "Hydor can’t read ChatGPT right now; Add what Hydor knows still works", with **Copy details** to paste into a report (no address or words of yours).
- Turning the switch off and on tries again.
- **Delete** under the padlock's **Cookies and site data**, or clearing **Cookies and site data**, turns the site's switches off.

### Remember what pages say

Off at first. Turn it on in [Browser settings](/browser?panel=settings) → **Pages** → **Remember what pages say**, and your own browser keeps the words of the pages you read, on this computer, so you can find a page by something it said and not only by its title: a number in a table, the name of a library, a sentence you half remember.

- **What counts as read.**
  - The page in front, in a tab that is not [private](/guide/web#private-tabs) and is showing, counts as read after 30 seconds on it, or once you have scrolled a quarter of the way down it.
  - In [reader view](/guide/web#reader-view) it counts at once, and so does a page you highlight, save (the **Save** button) or put on [Read later](/guide/web#read-later).
  - A search engine's results page, a site's home page and anything that is not a web page are never read. A page of very little text, or mostly links, keeps only its title and address.
- **What is kept.**
  - The page's text as your browser shows it (the article, when the page has one), up to 60,000 characters, cut into passages of about a thousand characters, in the app's own database beside your history.
  - A page you read again moves its day; its text is replaced only when more than a tenth of it changed.
  - Nothing is fetched from the site, no model is asked and nothing leaves this computer.
  - With [search by meaning](/guide/memory#search-by-meaning) on, each passage also gets a vector, made here and kept apart; it goes with the page.
- **What is never kept.**
  - Pages in private tabs, pages that show a password, card or one-time-code field, pages that did not load, local and intranet addresses, and the AI chat sites (their chats are kept apart, under [Keep my chats](/guide/web#ai-chat-sites)).
  - The sites on a list that comes with the app: mail, banking and payments, health records, tax and government accounts, other people's chat apps, password managers, and account and sign-in pages. A site on that list is kept only when you turn on its own switch in its padlock.
  - Your own list is **Sites never remembered** in the settings: type a site and press **Add**; the × takes one off.
- **Where it shows.** The address bar's [suggestions](/guide/web#suggestions) show a page by the line that matched, and the search box (Ctrl+K) lists **Pages you read** under **Browser** in **Search in**; while the setting is off, that group says so and **Open** takes you to the setting.
- **Each site.** While the setting is on, the [padlock](/guide/web#the-padlock) has **Remember what pages say here**, a switch for the site you are on, with a line saying so when the list holds the site back.
  - Switching a site off stops keeping its pages and hides those kept: they are not searched or shown. They are not deleted either; **Forget all page text** does that.
- **Forget.**
  - **Forget this page's text** in a row's **⋯** menu in [History](/guide/web#history) deletes that page's words, passages, search entries and vectors, and the page is not kept again until you clear all time.
  - **Forget all page text** in the settings does it for every page, and says first what it deletes; the settings also show how many pages, passages and how much text are kept.
  - Removing a page from your history, clearing history for a time range in **Clear browsing data**, and the history's own trimming (the oldest pages go first) delete the text of those pages as well. Nothing of a deleted page stays in the database file.
- **Your agents can search it**, whenever it helps, without asking, with the same `reading_search` tool that finds your [AI chats](/guide/web#ai-chat-sites) (its kind **pages**): each result is a passage with the page's title, address and the day you read it, from the same search as the address bar.
  - It is described to them as your own reading. They get nothing from private tabs, from the sites on the list or from sites you switched off, and the routes behind the settings and the History panel refuse agents.

### Zoom and page exports

Click into either page in Tauri’s split view to make the address bar, find controls and shortcuts follow that pane. Find-in-page uses the pane that received the shortcut immediately, including while the selected-tab update is in flight. Quick switches keep the most recent focused pane; closing split view discards pending focus changes.

Tauri’s **Zoom** controls and ⌘+/⌘−/⌘0 change the page layout while keeping the pane the same size. Pages on the same site share your choice while the browser is open. Private tabs keep separate choices, forgotten when the last private tab closes. **Reset zoom** uses your saved default from Browser settings. Resizing a pane preserves its zoom and pointer positions; the website’s styles are not rewritten.

In the Tauri preview, **Menu → Screenshot or PDF** saves a PNG of the visible area, a PNG of the whole page, or a PDF in Downloads. Whole-page pictures stop at 16,384 CSS pixels in either direction and are scaled to at most 32 million pixels; each file is limited to 32 MB. These exports do not copy to the clipboard. An export stops if the tab navigates or is handed to an agent. Explicit exports from private tabs create files but are not added to browsing history.

### Browser settings

**Menu** (⋯) → **Settings**, or [Settings → Browser → Your own browsing → Browser settings](/settings?s=browser&find=Browser%20settings), or [Browser settings](/browser?panel=settings), opens a panel with these parts, from the top:

![The Browser settings panel: home page, search engine, search shortcuts and the first switches](images/web-settings.webp)

- **Home page**: the web address the Home button and new tabs open (https://www.google.com/ at first). **Use the current page** sets it to the page you are on.
- **Search engine**: what the address bar searches with: Google (at first), DuckDuckGo, Bing, Brave, Ecosia, Startpage, or **Custom**, an address of your own with %s where your words go, such as `https://example.com/search?q=%s`.
- **Search shortcuts**: type a shortcut, a space and your words in the address bar to search that site.
  - The usual ones are `yt` (YouTube), `wiki` (Wikipedia), `gh` (GitHub), `scholar` (Google Scholar), `arxiv` (arXiv) and `hf` (Hugging Face). The × on one removes it.
  - **Add a shortcut** asks for a **Shortcut** (one word), a **Name** and an **Address, with %s where your words go**, then **Add** (or **Cancel**); there can be 50. **Put back the usual ones** shows once you changed the list.
  - In the address bar, `yt lofi` offers "Search YouTube for “lofi”" first, and **Enter** does it; the row of what you typed ("Search Google") still searches all the words with your engine.
- **Search suggestions** (on at first): what you type in the address bar goes to your search engine as you type, as in any browser, so it can suggest searches. Startpage and a custom address give none. Turn it off to keep what you type on this computer; your open tabs, bookmarks and history still show.
- **Search results** (see [Clean search results](/guide/web#clean-search-results)):
  - **Hide AI overviews** (off at first): searches you type in the address bar go to Google with its **Web** filter, which shows the plain results with no AI Overview, and the AI boxes of other search engines are hidden. DuckDuckGo’s Search Assist is turned off in DuckDuckGo’s own settings, not here.
  - **Hide sponsored results** (on at first): hides the ads at the top and foot of a results page, also on a site where you allowed ads.
  - **Never show these sites** and **Show these sites first**: your two lists of sites, each with a × to take a site out, a box to add one (**Add**), **Import** (one site on each line, or a file; a uBlacklist list works as it is) and **Export**.
  - **Leave blocked sites out of agents’ web searches** (off at first) and **Leave blocked sites out of the address bar’s suggestions** (off at first).
  - **Search engine layouts**: each engine’s version, **May be out of date** when its results page no longer fits, and **Update now**.
- **Site tweaks**: **Run site tweaks** (on at first) turns off everything that changes how a site looks inside its pages, your own tweaks and hiding search results included. Under it are the tweaks you made with [Change this site…](/guide/web#change-this-site), each with its sites, its switch and **Delete**.
- **Ads** (see [Block ads and trackers](/guide/web#block-ads-and-trackers)):
  - **Block ads and trackers** (on at first).
  - **Hide cookie banners** (on at first; it needs **Block ads and trackers** on, and is greyed out without it).
  - **Filter lists**: EasyList, EasyPrivacy, uBlock Origin’s lists, Peter Lowe’s list and the Online Malicious URL Blocklist, kept up to date. The row says when they were updated and how many rules the blocker has ("Updated 2 hours ago · 307,000 rules"), and **Update now** fetches them at once.
  - **Lists for sites in other languages**: at first the list for the app’s own language (EasyList Germany when the app is in German, AdGuard Japanese in Japanese; none for English). **Add a language** adds another list, from about 25 languages, and the × on one takes it away.
  - **Stricter blocking** (off at first): adds AdGuard’s ad list. It catches more ads, but a few sites may need ads allowed.
  - **Hide annoyances** (off at first): adds uBlock Origin’s annoyances list, which hides pop-ups, newsletter boxes, chat and social widgets and “open in app” banners. Some sites may not work as they should.
  - **Sites where ads are allowed**: the sites you allowed from the shield, each with a × to block its ads again. It shows only when there are any.
  - **Statistics**: how many ads and trackers were blocked and since when, and **Show** opens the statistics.
- **Translation**, for [translating pages](/guide/web#translate-a-page):
  - **Translate into**: the language pages are translated into. It is the app's own language until you pick one.
  - **Offer to translate pages in other languages** (on at first): shows the translate button in the address bar on a page in another language. Off, the button shows only on a page that is translated already; **Menu** (⋯) → **Translate page…** still works.
  - **Always translate**: languages whose pages are translated as soon as they load. **Add a language** picks one; the × on a language takes it off.
  - **Never translate**: languages the button is never shown for. A language is in one of these two lists at most.
  - **Never translate these sites**: sites the button is never shown for and that are never translated by themselves ("No sites" until you add one with **Never translate** in the translate box); the × on a site takes it off.
  - A note says what translating sends and to which model.
- **Pages**:
  - **Show “You’ve seen this before”** (off at first): a chip when the page is close to a note, a document, a wiki article or a highlight of yours (see [You've seen this before](/guide/web#youve-seen-this-before)).
    - Once it is on, **How many matches show** (**Show fewer**, **As shipped** or **Show more**), **What it showed**, **Sites without matches from my things** and, when there are any, **Sites turned on over the list of sites never remembered**, each site with a × to put it back.
  - **Page zoom** (100 % at first; 50 % to 200 %): how big pages are, unless you zoom a site yourself.
    - A site you zoom yourself (Ctrl with + or −, Ctrl and the wheel, the menu's **Zoom**) keeps its zoom while the app runs; **Reset** (Ctrl+0, the menu's percent, the address bar's chip) puts it back to the page zoom (see [Zoom, print and full screen](/guide/web#zoom-print-and-full-screen)).
  - **Check spelling** (on at first): underlines misspelled words as you type, with suggestions in the right-click menu.
  - **Dark pages** (off at first): pages with no dark look of their own are shown in dark colours (see [Dark pages](/guide/web#dark-pages)).
  - **Sites shown as they are**: the sites you turned **Dark pages on this site** off for, with a × to show one dark again.
  - **Put unused tabs to sleep** (off at first), with **Put to sleep after** (30 minutes, 1 hour, 2 hours or 4 hours) and **Sites never put to sleep** (see [Sleeping tabs](/guide/web#sleeping-tabs)).
  - **Remember what pages say** (off at first): keeps the words of the pages you read, so the address bar and the search box find a page by what it said (see [Remember what pages say](/guide/web#remember-what-pages-say)).
    - While it is on, under it are **What is kept** (pages, passages and size) with **Forget all page text**, **Sites never remembered** (the kinds the app lists, your own sites with a × and a box to add one) and **Sites with a switch of their own**, each with a × to go back to what the list says.
  - **Sites without the Paper chip**: the sites you picked **Never on this site** for, with a × to offer [Paper mode](/guide/web#paper-mode) there again.
  - **Let sites play sound by themselves** (off at first): off, a page's sound waits until you click or type in it, while videos without sound still play; on, a page may start its sound at once, as it does in older browsers. It applies to tabs opened after you change it.
- **Forms**: **Sites without the Fill this form chip**, the sites you turned [Fill this form](/guide/web#fill-this-form)’s chip off for, each with a × to offer it there again.
- **AI sites** (see [AI chat sites](/guide/web#ai-chat-sites)): for ChatGPT, Claude and Gemini, **Keep my chats** and **Add what Hydor knows** (both off at first), and **Most characters put into a message** (1,200 at first).
- **Clear browsing data**: tick **Browsing history**, **Cookies and site data** (you are signed out of sites), **Cached files** and **AI chats** (not ticked at first), pick a time range (**Last hour**, **Last 24 hours**, **Last 7 days** or **All time**) and press **Clear data**.
  - The time range is for the history (and the list of downloads kept with it) and the AI chats (those that changed in it): cookies, site data and cached files are always cleared for all time.
  - Clearing cookies and site data also forgets the sites without the Fill this form chip.
  - It forgets the switches of [You've seen this before](/guide/web#youve-seen-this-before) and what you marked not useful, and clearing history forgets those marks and counts for the same time.

### Block ads and trackers

In the macOS Tauri preview, opening your own browser starts the ad blocker with your saved settings. The shield works in normal and private tabs: use it to allow ads on a site, block them again or view statistics. An allowance applies to the hostname, including development previews that use a port.

In the Tauri version, initial hiding styles are applied before the page’s own scripts run, including in embedded pages.

Your own browser blocks ads and trackers, as an ad blocker does. It stops the requests to ad and tracking servers, hides the empty places they leave and the boxes marked as sponsored (with uBlock Origin’s advanced rules too, the ones that find an ad by its words or its shape), and gives a page harmless stand-ins for the ad scripts it blocks, so a page that checks for them goes on working.

![The shield in the address bar opened: ads and trackers blocked on this page, the hosts, and Block ads on this site](images/web-shield.webp)

It also runs uBlock Origin’s small page fixes in every frame of the page, before the page’s own scripts: that is what removes YouTube’s video ads and defuses many “turn off your ad blocker” messages. It blocks nothing in the agents’ browsers, and works in private tabs. **Block ads and trackers** in the [browser’s settings](/guide/web#browser-settings) turns it off.

Its lists are the ones described under **Filter lists** in those settings.

- The app fetches them from their makers when your browser first starts and fetches each again when it says it expires: uBlock Origin’s quick fixes, where its YouTube fixes are, about every 8 hours, and the others every few days; **Update now** does it at once.
- When a list can’t be fetched, the blocker keeps the one it has.
- Only the requests for the lists go out, and nothing about you or the pages you visit goes with them.
- The extra lists (**Lists for sites in other languages**, **Stricter blocking** and **Hide annoyances**) are yours to turn on in the same settings.

**The shield.** On a web page, a shield in the address bar shows how many ads and trackers were blocked on it. Click it to see:

- the count, split into ads and trackers, and the hosts that were blocked, each marked **Ad** or **Tracker** (googleads.g.doubleclick.net, say);
- what was blocked on this site in all, since when the blocker started counting;
- **Block ads on this site**, a switch. Turned off, it allows ads on this site and its subdomains, and the page reloads; turned on again, it blocks them again and reloads the page. Use it when a site still notices the blocker, or something on it breaks;
- **Statistics**, which opens the [ad blocker’s statistics](/browser?panel=adblock), and **Settings**, which opens the **Ads** part of the [browser’s settings](/guide/web#browser-settings).

With the blocker off, the shield’s box says **The ad blocker is off**, with **Turn on**, which turns it on and reloads the page.

**Statistics.** [Ad blocker](/browser?panel=adblock) (from the shield’s **Statistics**, or **Browser settings** → **Ads** → **Statistics** → **Show**) shows:

- **Blocked**, **Ads**, **Trackers** and **Data saved** (an estimate, from the usual size of what was blocked), and since when it counts;
- a chart of the last 30 days, **Blocked most** (the hosts) and **Sites with the most blocked**;
- **Reset statistics**, which forgets them and starts counting again.

They stay on this computer, in the desktop app’s own data, and agents can’t read them. A private tab counts in the totals but leaves no hosts or sites behind, and **Clear browsing data** with **Browsing history** ticked makes the statistics forget the sites too.

With the blocker on, your Chrome extensions still see the page’s requests, but one that blocks or changes requests (an ad blocker of your own) does not block them; turn the blocker off to give it the page.

**Hide cookie banners** (on at first, in the browser’s settings, and only while the blocker is on) also hides the cookie notices many sites show, with EasyList’s list of them added to the lists above. It hides a notice and does not answer it for you, so a site that waits for your answer may hold some of its content back: allow ads on that site from its shield to see its notice again.

### Clean search results

On a results page of Google, Bing, DuckDuckGo, Brave, Ecosia or Startpage, your browser can leave out the sites you never want to see, put the ones you trust first, and hide the AI box and the sponsored results. It does what an extension such as uBlacklist does, with nothing to install, and it works only in the desktop app’s own browser, not in the agents’ browsers.

- **Never show this site.** Right-click a result: **Never show this site** or **Show this site first**.
  - A note says which site (“example.com will not show in search results”), with **Undo**.
  - The site’s other pages and its subdomains go with it (`example.com` covers `blog.example.com`); a more specific entry wins, so `docs.example.com` in **Show these sites first** beats `example.com` in **Never show these sites**.
  - A site is in one list at most: adding it to the other moves it.
- **The chip.** A chip in the address bar says **3 hidden** while a results page hides some. Press it to see them dimmed where they were, and press it again to hide them.
  - It lets go when the page does. It is one of the page’s chips at the end of the address box, of which at most two show; a narrow window shows only its number.
- **Show first** moves a trusted result above the others within the results, only when the results all sit in one list on the page; otherwise the page is left as it is. Nothing is drawn on the page.
- **The lists** are in [Browser settings → Search results](/settings?s=browser&find=Browser%20settings). Each holds up to 5,000 sites.
  - **Import** reads one site on each line (`example.com`, `*.example.com`) or a uBlacklist match pattern such as `*://*.example.com/*`, which it reads as its site; lines that name only part of a site are left out, and it says how many.
  - **Export** gives a list back, one site on each line.
- **Hide AI overviews** asks Google for its **Web** filter (`udm=14`) in searches you type in the address bar, since Google’s own help says its AI Overview cannot be turned off and points at that filter.
  - A search typed on the page itself, and other engines, hide their AI boxes by the layout.
  - The Web filter still shows ads, so **Hide sponsored results** stays useful.
  - DuckDuckGo has an account setting, Search Assist, that you set to **Never** in DuckDuckGo’s own settings: the app does not change it.
- **Leave blocked sites out of agents’ web searches** drops results of your **Never show** sites after the search provider has answered and asks it for a few more to fill the count.
  - The list is not put in the search, and an agent is told only how many results were left out (“3 results left out because of sites the user chose to leave out of searches”), never which sites; agents can’t read your lists or this switch.
  - **Leave blocked sites out of the address bar’s suggestions** does the same for pages of your history (your bookmarks and open tabs still show).
- **Layouts.** The app knows where each engine puts its results from a small file for the engine, which ships with the app and is fetched again from the app’s public repository now and then (the request holds no query and nothing of yours).
  - **May be out of date** shows beside an engine when pages that should have had results were found with none three times running; results then show as the engine sent them, never half hidden.
  - **Update now** asks for newer layouts at once.
- **Private tabs.** Your lists apply in a private tab as the ad blocker’s filters do, and nothing is recorded: the two right-click items are not there, so a private tab never adds a site.
- **What it keeps.** The lists and the layouts stay on this computer, in the app’s own database and data folder, and use no model.
  - The tabs count how many results a page had and how many each rule hid (numbers only, no address and no words, kept for your last eight visits) to tell when a layout has gone out of date; **Clear browsing data** with **Browsing history** ticked forgets the counts.
  - Agents can’t read any of it.

**Run site tweaks** in the browser’s settings turns all of this off, with every other change a site’s pages get from the app; on a site’s padlock, **Tweaks on this site** switches them off for that site alone while it has any.

### Change this site

You can change how any site looks in your own browser, in your own words: hide the parts you never want to see, or make its text bigger. The change is kept for that site and put back every time you open it. It works in the desktop app’s own browser, on a web page in one of your own tabs, not in private tabs or the agents’ browsers.

**Change this site…** on the site’s [padlock](/guide/web#the-padlock) opens a column beside the page.

1. Write what should change in the box ("hide the videos beside the one I’m watching", "make the article text bigger").
2. Press **Make the change** (or **Enter**). The helper model writes the change, and it is put on this tab at once. The column says what it does, such as **Hides 2 parts:** with each named, or **Restyles:**, and **Show the code** shows the rules.
3. **Keep** saves it: it runs on every page of that site from now on. **Undo** takes it off the page and leaves your words in the box, to say it another way. Until you keep it, the change is on this tab only: closing the column, or leaving the page, takes it off.

A change can only hide parts of a page and restyle them. It can’t run a script, press a button, add anything to the page, send you to another page, or load anything from the web. A part that would hide more than 60% of the page is not applied, and the column says so. When the model finds nothing it may change, it says why.

**Pick what to hide** works without a model.

- Move the pointer over the page and the part under it is ringed; click it, or press **↑** and **↓** (**Wider** and **Narrower** in the column) to take more or less of the page, then **Enter** (**Use it**).
- **Esc** or the right mouse button (**Cancel**) leaves the page as it was. The clicks never reach the page, so picking a link does not open it.
- With the box empty, the picked part is hidden on this tab at once, for you to **Keep** or **Undo**. With words in the box, the part goes with them to the model when you press **Make the change**.

**What is sent, and to which model.** **Make the change** sends your words and a map of the page to the app’s helper model ([Settings → Agents → Models → Helper model](/settings?s=models&find=Helper%20model)), and the line under the button names it.

- The map says how the page is built, in about 6 KB at most: its parts, the names the site’s own code gives them, how much of the screen each covers, and the shapes of its links (such as `/shorts/:id`), with the labels of its main parts and of a few buttons, and, when you picked a part, that part and what holds it.
- It never holds the page’s text, anything typed in a box, or the part of an address after a ?. **Show what is sent** shows it.
- If nothing on the page matches what the model wrote, it is asked once more, with a stronger model when the helper is on Automatic: at most two calls a press.
- Nothing is sent until you press, and a change that is kept runs with no model at all.

**Your tweaks.** On the padlock of a site, each change you kept for it has a switch, and a menu with **Change the words**, **Write it again** and **Delete**. [Browser settings → Site tweaks](/settings?s=browser&find=Browser%20settings) lists all of them, each with its switch and **Delete**.

- Sites change: when a part a tweak hides was found on at least three of the last eight pages of the site you opened, and on none of the last three, the padlock marks it **Stopped matching** (which can also mean only that your last pages didn’t have that part).
- **Write it again** shows what the tweak does as it is now; press **Write it again** there to send the page’s map as it is today, with your first words and the old rules, and **Keep** puts the new change in the old one’s place.

**Private tabs.** The changes you kept apply in a private tab as the ad blocker’s filters do, but **Change this site…** is not there, no map is taken and nothing is counted.

**What it keeps.** Your tweaks (their words, rules and sites) stay in the app’s own database on this computer. Your tabs count how many parts each rule matched (numbers only, no address and no text), to tell when one has stopped matching; **Clear browsing data** with **Browsing history** ticked forgets the counts, and your tweaks stay. Agents can’t read or change any of it.

### The padlock

The padlock at the start of the address bar shows whether the connection to the site is secure ("Not secure", with an open padlock, for an http page). Click it to see the site, whether its connection is secure, and what you allowed or blocked for it (each with **Forget**, so it asks again).

The ads and trackers blocked on the page are in the shield at the right of the address bar (see [Block ads and trackers](/guide/web#block-ads-and-trackers)). On a web page it also has:

- Chips about the page that didn’t fit beside the address (such as **Paper** or **Passwords**), each opening as it does there.
- **Dark pages on this site**, a switch that shows while [dark pages](/guide/web#dark-pages) is on: turn it off to show this site as it is.
- **Change this site…**, to hide or restyle parts of the site’s pages in your own words (see [Change this site](/guide/web#change-this-site)), and under it each change you kept for the site, with its switch and its menu.
- **Tweaks on this site**, a switch that shows while **Run site tweaks** is on and the site has changes of its own (yours, or, on a search engine’s site, those of [clean search results](/guide/web#clean-search-results) while it hides or moves something there): turn it off to show the site as it sends it.
- **Never put this site to sleep**, a switch that shows while [Put unused tabs to sleep](/guide/web#sleeping-tabs) is on.
- **Offer Fill this form on this site**, a switch that shows on a page with a long form, and on a site you turned it off for (see [Fill this form](/guide/web#fill-this-form)).
- **Show matches from my things on this site**, a switch that shows while [You've seen this before](/guide/web#youve-seen-this-before) is on.
- On ChatGPT, Claude and Gemini, the site's two switches, **Keep my chats** and **Add what Hydor knows** (see [AI chat sites](/guide/web#ai-chat-sites)).
- **Remember what pages say here**, a switch that shows on a website that is not in a private tab while [Remember what pages say](/guide/web#remember-what-pages-say) is on.
  - A site on the list of kinds never remembered (mail, banking…) has it off, with a line saying so, until you turn it on; local addresses and AI chat sites, which are never remembered, do not have it.
- **Cookies and site data**, with **Delete**. It asks first ("Delete the cookies and site data of example.com? You’ll be signed out of it.").
  - Pressing **Delete** removes the cookies and stored site data of that site, its subdomains too (for `mail.example.com`, those of example.com), from this tab's own sign-ins (a private tab's are its own), and loads the page again. A note says what was deleted.
  - Sites hosted under a shared suffix stay separate: deleting data for `alice.github.io` does not include `bob.github.io`. Deletion is unavailable for a public suffix itself, such as `github.io` or `co.uk`.
  - In the Tauri candidate, this action uses the supervised personal browser. It deletes the site’s cookies, including its subdomains, and stored data for this page’s origin plus the host and site’s standard HTTP/HTTPS origins; it does not enumerate every other stored subdomain. Normal and private browsing stay separate. A changed page or agent control is refused. Cancelling keeps the data; saved passwords and connected services are not deleted.
  - Cached files stay: **Clear browsing data** in the browser's settings clears those, and everything of every site.

### Downloads

A file a page downloads is saved in the Downloads folder of the computer where the app runs, and lists under **Menu** (⋯) → **Downloads** as "Downloading…", "Done" or "Failed", with its path.

- A download from a private tab is saved the same way and shows here, but it is not added to the list the search box (Ctrl+K) finds.
- Click a finished one to see it in its folder: the desktop app opens the system's file manager with the file selected (**Show in Finder**, **Show in File Explorer** or **Show in folder**; see [Work with files and folders](/guide/files-git#work-with-files-and-folders)).
- To download many files of a page at once, see [Download everything](/guide/web#download-everything).

### Download everything

Download many files of the page you are on in one go: PDFs, pictures, videos, sounds, archives, documents and any others. Right-click the page → **Download everything…** (offered when the page has two files or more), or **Menu** (⋯) → **Downloads** → **Download from this page…**. A sheet opens in the column beside the page; [/browser?panel=grab](/browser?panel=grab) opens it for the tab in front. Your own browser only (the desktop app), and not in a private tab.

**What is listed.** What the page holds now: the files it links to, the pictures it shows (and the largest version it offers of each), pictures it has not loaded yet, videos, sounds and PDFs shown in the page.

- Each has its name, type, size, the width and height of a picture, a small preview of pictures, and its site when that is another one. Sizes fill in as the sites answer; asking takes at most the first 64 KB of a file.
- Links to other pages are never followed, and pictures set as backgrounds, drawings the page makes itself and many video players' videos are not listed.
- On a page that loads more as you scroll, scroll first, then press **Scan again** (the arrows at the top). A list holds up to 2,000 files.

**Filters** narrow the list:

- The types at the top (**PDF**, **Pictures**, **Videos**, **Sounds**, **Archives**, **Documents**, and each other ending, such as .csv): press one to leave it out, and again to bring it back.
- **Size**, **Minimum** and **Maximum**: type a size such as 500 KB, 2.5 MB or 1 GB (a number alone counts as megabytes).
- **Picture width** and **Picture height**, **Minimum** and **Maximum**, in pixels. They apply to pictures only.
- **Words in the name**: every word must be in the file's name.
- **This site only** leaves out files that come from other sites.
- **Include unknown sizes**: while a size filter is set, a file whose size (or picture size) is not known is left out, and the number beside this says how many; turn it on to keep them.

The filters are remembered for each site (the 500 you used last). **Clear filters** shows everything again.

**Pick and download.**

1. Every file has a tick: untick one to leave it out, or use the box above the list to tick or untick all that are listed. Program files and installers (.exe, .msi, .dmg, .apk, .sh, .bat, .jar and the like) start unticked.
2. The foot of the sheet says how many files match and how big they are. **Save to** picks where they go: the **Downloads folder**, or a project (or a folder inside it) whose folder is on this computer.
3. Press **Download** (it says how many files and how big). More than 5 GB in all asks you first.

**The job** gets a row at the top of **Downloads**, saying how many files are done, such as "37 of 148 · 210 MB", with **Pause**, **Resume**, **Stop** and, once a file is saved, **Show in folder** (**Show in Finder** on a Mac).

- It goes on with the sheet closed and while you browse.
- It downloads three files at a time, two from one site, and leaves a site that asks you to wait alone for as long as it asks.
- If the app is closed, the job is **Paused** when you open it again: press **Resume**. A file goes on from where it stopped when its site allows it; otherwise it starts again, and the row says so. A job also pauses when the disk is full or its folder is gone.

**Nothing is saved twice.** An address is downloaded once; two files with the same content are kept once (the row says how many copies were left out); and files an earlier job saved into the same folder are skipped. No file of yours is written over (a taken name gets a number).

Nothing is opened for you, and a site that sends a program in place of another kind of file gets nothing saved. The **×** takes a finished job off the list; its files stay.

**What stays private.** Requests go only to the sites the files are on, with your sign-ins there, as your browser's own do. Nothing goes to a model, and agents never see these lists or jobs. A finished job is listed in what the search box (Ctrl+K) finds as one download, such as "148 files from example.com"; **Clear browsing data** with history ticked forgets it, along with the remembered filters, and the files stay.

### When a site asks for a permission

When a page in your own browser asks to use your camera, your microphone, your location, notifications, your clipboard or the like, a bar above the page says so ("example.com wants to use your camera") with **Don’t allow** and **Allow**.

- Your answer is remembered for that site, so it asks only once; to see what you allowed or blocked, or to be asked again, open the padlock, or **Menu** (⋯) → **Site permissions**, and press **Forget** beside an answer.
- The agents' browsers there refuse every such request themselves, except to fill the screen and to copy to your clipboard.
- In a private tab the bar asks every time: your answer is forgotten when the tab closes, and an Allow you gave in a normal tab does not carry over (a site you blocked stays blocked).
- A page's pop-up question (an alert, a yes-or-no or a text prompt) shows above the page, as in the agents' browser (see [Answer a page's pop-up questions](/guide/web#answer-a-pages-pop-up-questions)).

### One question at a time above the page

The Browser page asks its questions in a bar above the page, and never two at once. In this order:

1. A site's permission question.
2. **Save password?** (see [Passwords and passkeys](/guide/web#passwords-and-passkeys)).
3. The offer to save a recovery key for the vault.
4. The offer to make Hydor your default browser.
5. The offer to bring in your bookmarks and history.

What is not shown yet waits its turn and comes back when the bar before it is answered. No bar shows while you watch an agent's browser (see [Watch the browser live](/guide/web#watch-the-browser-live)) or while the welcome tour is open.

### Make Hydor your default browser

Once Hydor is your default browser, a link you click in a mail, a chat or any other app brings the Hydor window forward with the page in a new tab of the **Browser** page.

In **Hydor Tauri** on a Mac, **Make default** asks macOS to choose this copy of the app. Confirm the choice in the system dialog.

Accepted links open one by one, in arrival order. A page that fails to open does not discard the remaining links.

- It is never a private tab, and nothing but web addresses (http and https) and your own .html files opens from outside: other kinds of link, such as `javascript:` or `data:`, are dropped.
- It works with Hydor running, closed to the menu bar or tray, and not running (the link starts it).
- Links in Hydor's own pages that point outside the app open the same way, so nothing bounces through the system and back.
- A page opened from a file on your computer cannot use its own code to read your other files, as in Chrome: the pictures, styles and scripts it names still load.

There are three places to make it the default, all in the desktop app on this computer:

- **A bar above the page.** After you have used the Browser page on three different days within the last 30, and while another browser is your default, a bar asks "Make Hydor your default browser?" with **Make default**, **Not now** and **Don’t ask again**.
  - It shows once a visit at most, and the next time not for three weeks (it asks three times at most in all; **Not now** and ignoring the bar count the same).
  - **Don’t ask again** ends it for good. The bar goes by itself once Hydor is the default.
- **The welcome tour**, in the step after **Bring in your bookmarks and history?**, with **Make default** and **Skip**. **Skip** there does not start the three weeks: the bar above the page keeps its own count.
- **A row in settings**: [Settings → Browser → Your own browsing → Default browser](/settings?s=browser&find=Default%20browser) says **Hydor is your default browser** or **Another browser is your default**, with **Make default**.

What **Make default** does depends on the system, because none lets an app choose for you without you knowing:

- **On a Mac**, macOS asks you in its own dialog (it may ask for http and for https). Hydor reads the answer back.
- **On Windows**, no program can set itself as the default browser, so **Make default** opens Windows' **Default apps** page at Hydor, and there you press **Set default**.
  - Hydor reads the answer again when you come back to its window; until Windows says so, the offer stays and is not counted as an answer.
  - On Windows 10 and early Windows 11 the page lists all apps instead: pick Hydor in it.
- **On Linux**, Hydor runs `xdg-settings set default-web-browser hydor.desktop` and reads the setting back.
  - The `.deb` has the entry already; an AppImage is not installed, so Hydor first writes one, `hydor.desktop` in `~/.local/share/applications`, that starts the AppImage you ran.
  - A copy that is neither (an unpacked folder) has nothing to choose, and the button says so.

While Hydor is your default browser, **Open link in your default browser** is gone from the right-click menu on a link (it would only bring the link back here), and **Open in Browser**, which opens Hydor's own address, leaves the tray menu and the **Help** menu. To use another browser again, choose it in the system's own settings; Hydor notices when its window comes back in front.

Nothing leaves your computer for any of this, and no model is called. A link another app hands to Hydor is a page you chose to open.

### Passwords and passkeys

In the Tauri preview, the password chip fills a saved sign-in or suggests a strong password for a sign-up form. After a successful sign-in, the bar offers **Show**, **Save**, **Not now** and **Never for this site**. Nothing is saved automatically. Unanswered questions stay only in memory for up to 30 minutes and go away when the tab closes or an agent takes control. Passkeys are unavailable without a separate browser window. Settings shows the passkey availability reported by your browser; while the answer loads, it shows **Checking…**.

Enable **Show a window** in [**Settings → Browser**](/settings?s=browser&find=Show%20a%20window) before opening your personal Browser. If it is already running, apply this choice at your next idle app restart. Existing sessions keep running when you save the option. Complete passkey sign-in in that browser window; your selected browser determines the available methods. Settings reports availability only while your own full browser is open and you have control. Hydor does not read or keep these passkeys.

Password fields are checked again after a page or embedded frame is laid out or resized.

Hydor saves the passwords you sign in with in your own browser, fills them in again, and brings in the ones another browser or password manager exported. It all happens in the desktop app, on this computer; a private tab saves and fills nothing.

- **Saving.** When you sign in on a site and the next page has no password field (the sign-in went through), a bar above the page asks **Save the password for name@mail.com on shop.example?**, with **Show** (the password, until you press it again), **Never for this site**, **Not now** and **Save**.
  - A sign-in that did not go through (the form comes back) asks nothing.
  - When the password you used differs from the saved one, it asks **Update the password for …?** instead.
  - A site you answered **Never for this site** is listed at the end of the panel, under **Never offered for**: press **×** beside it to be asked again.
  - A sign-in that asks for the username and the password on two pages is saved as one. One the bar missed you add by hand in the panel.
- **Filling.** On a page with a password field and a sign-in saved for that site, a **Passwords** chip with a key shows in the address bar (when two other chips about the page take the room, it is listed under the [padlock](/guide/web#the-padlock) instead).
  - Click it and pick the sign-in: the username and password are filled in, and the page's own button sends them (Hydor never submits a form).
  - A sign-in fills only on the site it was saved for, exactly (not on another site that shows a form for it; on this computer, only at the same port, so two apps you run here never share one), only over https or on this computer, and inside a frame only when the frame is that site's own.
- **A strong password.** On a sign-up form the **Passwords** chip also offers **Suggest a strong password**: 20 random characters (letters, digits and a few symbols, kept within the length and the characters the field allows), filled into the password field and its "again" field. When you sign up, the bar offers to save it.
- **The Passwords panel**: **Menu** (⋯) → **Passwords**, or [Passwords](/browser?panel=passwords).
  - Search, then click a sign-in for its username and password (**Show password** and **Copy password**: a copied password leaves the clipboard after 30 seconds), its note, **Edit**, **Delete** and **Agents may use it**.
  - **+** (**Add a password**) adds one by hand, with a sparkles button for a strong password. A sign-in seen in data breaches is marked **Breached**.
- **Check for breaches** looks each password up in [Have I Been Pwned](https://haveibeenpwned.com/Passwords)'s list of passwords seen in data breaches. Only the first five characters of each password's hash leave your computer, never the password, and the answer is padded so its size says nothing either; the rest is compared here. It runs only when you press it.
- **Import…** opens a file chooser for the passwords file you exported from Chrome, Edge, Firefox, Safari, Bitwarden or 1Password (a CSV file).
  - It first says what it found (new, already saved, skipped, and rows with a one-time code, which are not imported), then **Import**. An export is plain text that anyone can read, so it then offers **Move the file to the trash**.
  - Hydor keeps a private snapshot in memory for up to 15 minutes. Preview and import use that same snapshot even if you edit the export. Each snapshot is limited to 20 MB; at most eight can wait, with 40 MB in total. Choose the file again after expiry or a server restart.
- **Agents may use it** (off at first, for each sign-in) lets agents sign in to that site with it: it adds two keys to [the vault](/guide/connections#keep-keys-in-the-vault), named like `LOGIN_SHOP_EXAMPLE_USERNAME` and `LOGIN_SHOP_EXAMPLE_PASSWORD`, which agents may type only on that site, by name, without ever seeing them. Turning it off deletes them, and a new password changes them.

Your passwords are kept in the vault's database, encrypted with the vault's key, each value tied to its own sign-in. No route of the app ever sends a password: they go only between the desktop app and its server on this computer, and to the page when you press **Show**, **Copy**, a sign-in in the **Passwords** chip's list or **Save**.

Agents never see your passwords, your usernames or the panel, except a sign-in whose **Agents may use it** is on, and then only by name. Where the vault's key is kept, and how to save a recovery key, is in [Where the vault's key is kept](/guide/connections#where-the-vaults-key-is-kept).

[Settings → Browser → Passwords](/settings?s=browser&find=Passwords) has **Offer to save passwords** (the bar), **Offer a strong password** (the **Passwords** chip's suggestion on sign-up forms), **Passkeys**, the vault key's switch and the recovery key.

The following passkey limits describe the embedded Electron browser. In Tauri’s separate browser window, your selected browser manages its own sign-in methods.

**Passkeys** work as Chromium offers them: a site that signs you in with a passkey can use a security key (USB or NFC) on every computer, and Windows Hello on Windows. On a Mac, Touch ID is off: Apple lets an app use it only when Apple has signed the app with a keychain group, and this copy of Hydor is signed by itself.

Passkeys kept on your phone, in iCloud Keychain or in another password manager are not reachable here, and Hydor keeps no passkeys of its own.

## Bookmarks

The sites on the bookmarks bar are pinned at the top of the tab column once you have a bookmark on it (on a phone there is no tab column; your bookmarks are in the menu).

- Click one to open it in the open tab; Ctrl+click (⌘+click on a Mac) or a middle click opens it in a new tab.
- A folder opens a list of what is in it, and ten tiles are the most it shows (a **…** tile lists the rest).
- Right-click a tile for **Open**, **Open in a new tab**, **Edit** (**Rename** for a folder) and **Delete**.

For all of them, press **Menu** (⋯) → **Bookmarks**, or go to [Bookmarks](/browser?panel=bookmarks). The panel has two places, **Bookmarks bar** and **Other bookmarks**, and the folders in them open and close; each stays as you left it the next time you open the panel.

![The Bookmarks panel: the search box, New folder, Organize with AI, and the folders of the bar and Other bookmarks](images/web-bookmarks.webp)

- **Search your bookmarks** (the box at the top) finds a bookmark by its words (see [Search your bookmarks](/guide/web#search-your-bookmarks)).
- **New folder** (at the top) adds a folder to the bar and asks for its name.
- **Organize with AI** (the sparkles button at the top, beside **New folder**) sorts your bookmarks into folders by topic (see [Organize with AI](/guide/web#organize-with-ai)).
- Point at a row for **Move up**, **Move down**, **Edit** (**Rename** for a folder) and **Delete**.
  - You can also drag a row: onto the middle of a folder to put it inside, or between rows to place it there. A folder can't go into itself.
  - Deleting a folder asks first, and takes what is in it.
- A bookmark's address starts with http://, https://, file:// or chrome-extension://. You can keep up to 20,000.

### Search your bookmarks

At the top of the panel, the box **Search your bookmarks** finds bookmarks by every word you type, in their names and addresses (capitals and accents don't matter), and folders by their names. While the box has words, the panel shows **Folders** (up to 20) and **Bookmarks** (up to 200) instead of the folders, and each bookmark shows its site and where it is, such as "Bookmarks bar › Imported from Chrome › Research".

- Click a folder to see it among your folders: the search clears and the folder opens.
- Click a bookmark to open it; Ctrl+click (⌘+click on a Mac) opens it in a new tab.
- Point at a bookmark for **Show in folder**, **Edit** and **Delete**.
- **Enter** opens the first bookmark found, and **Esc** clears the search.

### Organize with AI

With many bookmarks, the sparkles button **Organize with AI** at the top of the panel, beside **New folder**, sorts them into folders by topic. You can also search for "Organize bookmarks with AI" in the search box (Ctrl+K), or go to [Organize with AI](/browser?panel=bookmarks&organize=1). It opens **Organize your bookmarks with AI**, where you pick how:

- **Keep my folders** (chosen at first): your folders, and the bookmarks in them, stay as they are. Loose bookmarks go into the folder that fits: one of yours or a new one.
  - Loose means in **Other bookmarks** itself, or in a folder that only collects bookmarks, such as an import's "Imported from Chrome" and the "Other bookmarks" or "Mobile bookmarks" folders inside it (the helper model tells them apart from folders of your own, in any language).
  - A collecting folder that the sorting empties is removed (one that was empty already stays); no other folder is removed, renamed or moved.
  - New folders go at the end of **Other bookmarks**, or inside one of your folders.
- **Start over**: every bookmark goes into new folders by topic, in **Other bookmarks**, and your old folders are removed. The new folders come first in **Other bookmarks**, by name, with up to one level of subfolders; a folder left with a bookmark the model could not place stays.

Either way, the sites pinned on your bookmarks bar (the bar's own links) stay where they are.

**What is sent, and to which model.** Only when you press **Organize**, the titles and addresses of your bookmarks (without what follows a **?** or **#**) and the names of your folders go to the app's helper model, the one that writes session titles and memory notes ([Settings → Agents → Models → Helper model](/settings?s=models&find=Helper%20model)).

- On Automatic that is Claude Haiku through Claude Code, else Codex, as far as you are signed in to them, else one of your Custom models; a model of your own on this computer keeps them here.
- Nothing is sent at any other time. If a bookmark's title is private, do not press it (or put a model on this computer as the helper).

It works in two steps: it first works out the folders, then sorts the bookmarks into them, 150 at a time; a few hundred bookmarks take a minute or two.

- While it works, the top of the panel says "Working out the folders…", then "Sorting your bookmarks… 150 of 412" with a bar, and **Stop**, which changes nothing.
- When it is done it says what it did, such as "Sorted 412 bookmarks into 14 new folders. Removed 3 empty folders.", and the folders show closed so the new ones read at a glance.
- **Undo** puts every bookmark back as it was, as long as you have not changed your bookmarks since; the X closes the note.
- If it fails, nothing is changed, and **Try again** opens it again.

Agents can't organize your bookmarks for you: your own browsing is yours alone. Ask one, and it tells you where the button is.

### Bring in bookmarks

Under **Import** in the panel, the app lists the browsers on this computer that have bookmarks, each with how many: Chrome (and Chrome Beta), Chromium, Edge, Brave, Vivaldi, Opera, Firefox, and, on a Mac only, Arc and Safari. A browser with several profiles is listed once for each, by the profile's name.

Press **Import** on one and its bookmarks come into one new folder at the end of the bookmarks bar, called "Imported from Chrome" ("Imported from Chrome (Work)" when the browser has several profiles).

- It keeps the browser's own folders: what was on its bookmarks bar first, then its other bookmarks, mobile ones and Firefox's menu as folders named as that browser names them.
- Links that aren't web pages, such as javascript: ones, and empty folders are left out.
- Firefox can stay open.
- In the desktop app, the welcome tour offers it too, on a page of its own, **Bring in your bookmarks and history?**, when Hydor finds other browsers on this computer (see [Take the tour](/guide/app#take-the-tour)).

The first time you open the Browser page, when Hydor finds other browsers on this computer and the import has not been offered to you yet (the tour's page counts), a bar above the page asks "Bring in your bookmarks and history from Google Chrome and Firefox?", naming the browsers it found.

- **No thanks** closes it, and **Import…** opens the panel **Import bookmarks and history** ([Import bookmarks and history](/browser?panel=import)).
- The bar shows on that one visit only; the panel is there any time at that address, and the search box (Ctrl+K) finds it. The **Bookmarks** and **History** panels also have **Import** at their foot.
- The panel has a note, "Bookmarks come into a new folder at the end of the bookmarks bar, and history joins yours. It all stays on this computer.", then the **Bookmarks** and **History** switches (both on) and a row for each browser (and profile) with how many bookmarks and pages of history it has, and **Import**, which brings in what is switched on, as the tour's page does.
- **Brought in** shows beside what came in, in both places. With none found, it says "No other browser was found on this computer."

Safari keeps its bookmarks where macOS guards them.

- Until you allow it, its row says "Hydor may not read Safari’s bookmarks: allow it in System Settings → Privacy & Security → Full Disk Access".
- Its row shows **Open System Settings** in place of **Import**: it opens System Settings → Privacy & Security → Full Disk Access, where you turn Hydor on (add it with **+** if it isn't listed).
- When you come back to Hydor it checks again, and Safari's count and **Import** show.
- If it still can't read Safari, the row adds "Allowed it? macOS may want Hydor reopened first: quit Hydor and open it again."

To bring in a file instead, press **From a file** and choose a bookmarks file exported from any browser (an .html file, up to 20 MB). It comes into a folder called "Imported bookmarks".

### Take your bookmarks out

**Export**, under **Import**, saves all your bookmarks as `bookmarks.html`, which Chrome, Firefox and Safari can import.

## Chrome extensions

In the Tauri candidate, **Hydor browser filters** is Hydor’s fixed, app-managed helper. It starts with the owned browser and keeps private helper pages in their own context. User-installed extensions keep their existing review and private-access rules. The helper lifecycle is connected; full built-in filtering is still being completed.

![Review extension access before allowing named task profiles](images/web-extension-review.webp)

Hydor checks the signatures of downloaded CRX2 and CRX3 packages before installing them. An invalid signature, changed download or damaged package leaves the previous extension in place. A folder you load yourself is local source code, not a signed store package.

In the Tauri preview, saved extension entries and preferences are kept, but old switches do not grant execution. In **Extensions**, choose **Review access**, inspect the requested permissions and choose **Approve copy**. Select **Also in agents’ browsers** in that review to include named task profiles. Only the fixed copy you reviewed runs; source-folder edits need another review. A personal-only review removes task permission while keeping the saved task preference. Switching task access off unloads the copy from running task profiles and keeps its consent for later. Turning the extension off or removing it withdraws approval everywhere. When a browser profile closes, Hydor gives it time to save its state. A stuck browser or a security failure can still require an immediate stop. Approved task copies also run when the standalone server has no desktop window. Web clients still sign in normally; this does not open your personal Browser or unlock the vault.

Task extensions require a full Chromium browser with its sandbox and use your existing named profile folder. Fresh browsers and private tabs stay excluded. Activation in your personal Browser still waits while handed-over agent tabs are open. Review tokens expire after five minutes. Streamed browsing opens popup pages in a tab. Approved extensions show badge text and tooltips for the selected normal tab. Badges are hidden while the page is loading or asleep, for private tabs, or while an agent drives. Selecting a tab updates Chromium’s active tab; reading a badge does not select a tab or invoke an extension.

Your own browser can run Chrome extensions: a password manager, a dark mode, a translator. Press **Menu** (⋯) → **Extensions**, or go to [Extensions](/browser?panel=extensions). Extensions run in the desktop app's own browser. Elsewhere the panel keeps them and says so ("Extensions run in the desktop app’s own browser. They are kept here and run there."). An extension runs with your sign-ins and can read the sites it asks for, so add only ones you trust.

### Add an extension

- **From the Chrome Web Store**: paste the extension's link (a chromewebstore.google.com or chrome.google.com/webstore address) or its id (32 letters from a to p) under **From the Chrome Web Store**, and press **Add**.
  - Or open the extension's page in your own browser and press **Add to Hydor** in the top bar.
  - The app downloads it from the Chrome Web Store (a request to Google) and keeps its Web Store id.
- **From a folder**: press **Choose a folder** (in the desktop app) or type the folder's path (elsewhere: a folder on the computer where the app runs), for an unpacked extension that has a manifest.json. It is used where it is, not copied, so a developer's changes show.
- **From your other browsers**: the extensions installed in Chrome, Edge, Brave and other Chromium-based browsers on this computer are listed with a tick box each. Tick the ones you want and press **Bring in**. Those already here say "Already here", and those that are off in their browser say "Off there".

Extensions are not updated by themselves. Add one again from the Chrome Web Store to get its newest version; it replaces the old one.

### Turn one off, or take it away

Each extension in the panel shows its icon, name and version, and a switch that turns it on or off. **Remove** deletes it (a folder's own files stay). **Options** opens its options page in a tab.

When an extension has a button on the toolbar, it shows to the right of the address bar while it is on and pinned: click it to open its popup under the button, and a badge on it, a number or a few letters, shows what the extension reports.

The extensions you have not pinned have no button of their own, and are in the **Extensions** button (the puzzle piece) after the others. It shows while at least one extension is on.

- **Use an extension from the menu**: press **Extensions** and click an extension's name to use it, as you would click its button. An extension without a toolbar button of its own is listed too: its name opens its options page when it has one.
- **Pin it or unpin it**: the pin beside an extension in that menu (**Pin to toolbar**, or **Unpin from toolbar** when it is pinned) shows or hides its button on the toolbar. The pin is lit while it is pinned. Pinning changes only the toolbar: the extension keeps running either way.
- **More for an extension**: the **⋮** beside it has **Options** (when it has an options page), **Turn off** and **Remove**, which asks first.
- **Manage extensions**, at the foot of the menu, opens the panel.
- **Right-click a button** on the toolbar for a small menu with its name, then **Options** (when it has an options page), **Unpin**, **Remove** and **Manage extensions**.
- **Pin to toolbar** is also a switch in the panel, under each extension that is on and has a button.

A new extension starts pinned. Extensions you bring in from Chrome keep the pins they had there: the ones you had pinned in Chrome are pinned here, and the others are in the **Extensions** menu. A click on an extension that is not running in this browser says so ("… isn’t running in this browser").

**Also in agents’ browsers** is off at first. Turned on, the extension also runs in the agents' browsers that keep sign-ins, those using a profile (see [Keep sign-ins with profiles](/guide/web#keep-sign-ins-with-profiles)), and those only. Browsers that start fresh never get extensions. (On a server, a Chromium or Chrome for Testing loads them; Google Chrome does not any more.)

### What may not work

The desktop app's browser has most of what Chrome gives extensions.

What works:

- Content that an extension adds to pages, popups, options pages, stored settings, messages, badges, notifications (shown as the system's) and alarms.
- What an extension does with your tabs: it sees the tab you are on, and the address and title of the pages it may read; it opens tabs (in front, as in Chrome), switches to them and closes them, and hears when they load or change.
- Its downloads are saved like yours, it reads and sets the cookies of the sites it may use, the background pages it makes for itself (offscreen) run, and its side panel opens under its button, the way a popup does.

Things that may not work: blocking or changing requests (which many ad blockers rely on), signing in with an account, the browser's history and bookmarks, tab groups, keyboard shortcuts of an extension, and the items an extension adds to the right-click menu (accepted, never shown).

The extension's row says which it asks for, on a line like "Some parts may not work here: blocking or changing requests, signing in with an account". It goes by what the extension asks for, so it may still work well.

## Hand a page to an agent

An agent never gets your own browser. You can give it one page of it, in two ways (a [private tab](/guide/web#private-tabs) can't be given: **Ask** is greyed out there, and the app refuses the copy of its page):

| | **Ask** | **Do** |
|---|---|---|
| What the agent gets | A copy of the page to read | A tab to work in |
| Can it touch the page? | No: it reads the copy | Yes, on that site only |
| Your sign-ins | Not seen | Used on that site |

Both are in **Ask** in the bar, which opens the column beside the page with a switch, **Ask** or **Do** (see [Ask beside the page](/guide/web#ask-beside-the-page)). They work on a page of a website. The box in the bar does both with what you type, as the switch says: its row **Ask about this page: “…”** becomes **Do it on this page: “…”** while **Do** is picked.

### Ask about this page

The agent gets a copy of the page, a file with its title, address, what you had selected on it and its readable text (up to 200,000 characters), and a new session starts with your question, on the agent and model the start page used last. The answer shows in the column beside the page, and **Open as a session** takes you to it.

The agent can't touch the page or see your sign-ins: it reads the copy. Let the page finish loading first, since the copy is what the tab shows now.

### Do it on the page

With **Do** picked in Ask, the column asks "What should an agent do on this page?" and says what the agent gets. Pick **Claude Code** or **Custom** with the agent button (only these two can be kept to the browser; the app refuses the others) and press **Do it**. Words you picked in the page with **Ask an agent about**, or a picture from **Ask about this image**, go with the request. The agent gets:

- **A tab of its own**, in the browser that keeps your sign-ins, opened at your page's address: it is signed in as you on that site. Your own tab stays where it is.
- **Only that site**: pages elsewhere won't open for it. For a page on this computer, it is that address only.
- **Only the browser**: no commands, no files, no web search, no other apps, no memory and no subagents. A session like this can't be continued in another agent, and a fork of it stays kept to the browser.
- **A stop before sending**: it asks, as above, before it presses a button that sends, posts, deletes or transfers something, and it is told to ask you when it is unsure (see [Buttons that send, post or delete](/guide/web#buttons-that-send-post-or-delete)). Paying is yours, as always.

The agent's first message tells it that your page is open in its browser, and that it works there alone. The browser has to be on in Settings (**A browser for agents**). After you press **Do it**, the agent's tab shows in the page's place, with its conversation beside it (see [Agents at work](/guide/web#agents-at-work)).

Back in your tabs, Ask for that tab shows the conversation, with **Watch it work** (the agent's tab shows again), **Open as a session** and **New request**.

### Take the page back

On an agent's browser that got your page, the panel above its message box says "Your tab from example.com" with **Take back**, and so does the bar while you watch it. Press it to close the agent's tab and open the page as a new tab of yours, in front. The agent is told "I took the page back: it is mine again".

Its browser closes with its last tab, and otherwise as any session's does when the session ends (see [When the browser closes](/guide/web#when-the-browser-closes)).

## Agents at work

While an agent has a browser open, the tab column lists it under **Agents at work**, one row for each, with the session's title and what it is doing ("Clicking “Sign in”", "Waiting for you", "You are driving: the agent waits"). The list is kept up to date, and there is no such part when no agent has a browser open.

Click a row to see that browser in the page's place (or right-click it and pick **Watch beside this page** to keep your own page next to it: see [Split view](/guide/web#split-view)):

- The page shows with the agent's questions above it, as in [Take over to log in, solve a check or pay](/guide/web#take-over-to-log-in-solve-a-check-or-pay), and a ring round it: amber while it waits for you, blue while you drive.
  - The box shows a chip with the agent and the session's title (its **×**, **Back to your tabs**, goes back) and the address of the agent's tab.
- The bar has **Stop** while the agent works, **Take over** (or **Hand back**, when you drive), **Take back** for a page you handed it, and **Open the session**. In the desktop app, click into its page to use it yourself; the agent waits.
- The column at the right shows the session's conversation, live, with its message box: watch it work, answer it, or send it a message. **Open the session** and **×** are at its top.

## Set up the browser

Open [Settings → Capabilities → Browser](/settings?s=browser) ("A web browser agents use, which you can watch and take over").

![Settings → Browser: the switch for agents' browser, Chromium, the limits and the profiles](images/web-agent-browser.webp)

### A browser for agents

[A browser for agents](/settings?s=browser&find=A%20browser%20for%20agents) is the switch beside the section's title. It turns the browser on or off for every agent. It is on by itself once a Chromium is found, and can't be turned on until one is. When it is off, agents don't get the browser's tools. Each agent also has its own **Use a browser** switch, under [What it may use](/guide/agents#what-it-may-use): an agent with it off doesn't get the browser's tools, whatever is set here.

### Chromium

[Chromium](/settings?s=browser&find=Chromium) shows the one in use, with its version, and where it is in its (i). The app picks, in this order:

1. In the desktop app, **The desktop app’s own browser**.
2. A Chrome or Chromium installed on this computer.
3. One it downloaded.
4. One that Playwright (a browser-testing tool) installed.

When it finds more than one, a picker lets you choose: **The best one found**, or a particular one.

The desktop app's own browser needs no download and has no path to show. While it is the one in use, the row says "Pages show in the app’s window.", and **Download Chrome** and **Show a window** are not shown, since neither means anything for it. Choose another Chromium and they come back. The Browser page (your own browser) uses the same engine.

When none is found, the row says so, and offers to download Chrome for Testing (about 170 MB) into the app's data folder: press **Download Chrome**; a bar shows the progress, and if it fails, the row says why. The button stays while no downloaded copy exists, even when another Chromium was found.

If Chrome's own sandbox (the wall between pages and the rest of the computer) can't run on this computer, a note says so. Pages still can't reach this machine's network, but keep profiles to the sites you need.

### Show a window

[Show a window](/settings?s=browser&find=Show%20a%20window) is off at first: the browser runs out of sight, and you watch it in the app. On, it also opens a window on this computer's screen. Playwright's headless shell (a Chromium without a window) can't show one, so the switch stays off with it. The change applies the next time the browser starts. It is not there while the desktop app's own browser is in use.

### Keep pages off this machine and its network

[Keep pages off this machine and its network](/settings?s=browser&find=Keep%20pages%20off%20this%20machine%20and%20its%20network) is on at first. Pages can't reach this computer or private addresses on its network (routers, printers, this app), whether by a live connection or by a site name that later leads to such an address: every connection goes through a checkpoint of the app's.

A session can still open its own dev server once you allow it (see [Let a session open a site on this computer or your network](/guide/web#let-a-session-open-a-site-on-this-computer-or-your-network)). Turned off, pages can reach your network, but Hydor itself stays off limits.

### Screenshots for models that see images

[Screenshots for models that see images](/settings?s=browser&find=Screenshots%20for%20models%20that%20see%20images) is on at first: agents whose model sees images can look at the page with numbered boxes drawn on it. Models that only read text always get the page as text; with this off, every model does.

### Ask before sending on signed-in sites

[Ask before sending on signed-in sites](/settings?s=browser&find=Ask%20before%20sending%20on%20signed-in%20sites) is on at first. Before an agent sends, posts, deletes or transfers anything on a site it's signed in to, you are asked (see [Buttons that send, post or delete](/guide/web#buttons-that-send-post-or-delete)). Off, agents press such buttons without asking, on sites a profile is signed in to and on a page you handed them. Payments still stop either way.

### Sites: only these, never these

Under [Sites](/settings?s=browser&find=Sites), two lists apply to every session's browser, one site per line, like example.com (its subdomains count too):

- **Only these sites**: when it has any, the browser opens pages only on these sites. Empty means any site.
- **Never these sites**: nothing from these sites loads.

**Save sites** appears beside the group's title once you change them: press it. You can paste whole addresses: the app keeps only the site ("https://www.example.com/page" becomes example.com). Each session can add its own in its browser's menu (**Sites for this session**).

### Keep sign-ins with profiles

A profile is a browser folder of its own that keeps logins between sessions, so agents can work on sites you are signed in to without your password ever reaching them. Your own Chrome profile is never used. Under [Profiles](/settings?s=browser&find=Profiles):

1. Press **New profile**, give it a name (like Work or Shopping), and press **Add**.
2. A window opens, "Log in to sites · Work". Type a site to log in to, like github.com/login, and press **Open**.
3. Click and type in the page as in any browser (on a phone, **Keyboard** opens your keyboard), and log in. Open more sites the same way.
4. Close the window when you are done. The logins stay in the profile.

To use it, open a session's browser, then **Browser options** (⋯) → pick the profile under **Profile**. Picking it closes the browser; it opens again, logged in, the next time the agent or you open it, and the panel shows the profile's name. Sessions that use the same profile share its logins.

Each profile in the list has **Log in to sites** (to log in to more), and a **⋯** menu with **Rename** and **Delete**, which also deletes its logins and everything the browser kept for it, and closes the browsers using it. With no profiles yet, the list says each session's browser starts fresh, logged in nowhere.

### Your own browsing

In the desktop app, [Settings → Browser](/settings?s=browser) also has a **Your own browsing** group ("The Browser page: pages you use yourself, which agents never get"). Elsewhere the group is not shown. It has:

- a [Default browser](/settings?s=browser&find=Default%20browser) row ("Hydor is your default browser" or "Another browser is your default", with **Make default**: see [Make Hydor your default browser](/guide/web#make-hydor-your-default-browser));
- three rows that open the Browser page's panels: [Bookmarks](/settings?s=browser&find=Bookmarks) ("Yours, with those from the other browsers on this computer"), [Extensions](/settings?s=browser&find=Extensions) ("Chrome extensions, in the desktop app") and [Browser settings](/settings?s=browser&find=Browser%20settings) ("Home page, search engine, translation, dark pages, ad blocker, history and clearing what it kept").

See [Bookmarks](/guide/web#bookmarks), [Chrome extensions](/guide/web#chrome-extensions) and [Browser settings](/guide/web#browser-settings).

## Let agents use your computer

In the desktop app, on a Mac, on Windows and on Linux, agents can also use the computer itself, like a person at it: they see its screen and use its mouse and keyboard, in any app (Notes or Calendar on a Mac, Notepad or Excel on Windows, Files on Linux, an app the browser can't reach). For websites they keep to the browser, which is quicker and safer.

Computer use is off at first. Each agent also has its own **Use the computer** switch, under [What it may use](/guide/agents#what-it-may-use): an agent with it off can't use the computer, even with Computer use on.

![Settings → Computer use: the switch, the two macOS permissions and the note about stopping an agent](images/web-computer.webp)

On macOS, repeated requests reuse the input helper and a closed connection shuts it down cleanly. Stop still interrupts current actions.

Every program the app runs can use it: Claude Code, Codex, Custom, Antigravity CLI, Grok Build, and other agents that speak ACP as far as their program takes the app's tools and shows their pictures to its model.

A Custom model that doesn't see images gets each screenshot in words from the helper model, with where each button, field and link is on it, so it knows where to click (this needs a helper model that sees images: see [Images for models that don't see](/guide/custom#images-for-models-that-dont-see)).

### Turn on computer use

Open [Settings → Capabilities → Computer use](/settings?s=computer) ("Agents see your screen and use the mouse and keyboard, in the desktop app") and turn on the [**Computer use**](/settings?s=computer&find=Computer%20use) switch beside the section's title. Then, as your system needs:

- **On a Mac**, give Hydor macOS's two permissions.
  - Beside [**Accessibility**](/settings?s=computer&find=Accessibility), macOS's permission to use the mouse and keyboard, press **Allow…**. macOS asks whether Hydor may control this computer, and its System Settings open at **Privacy & Security → Accessibility**: turn on **Hydor** there.
  - Beside [**Screen Recording**](/settings?s=computer&find=Screen%20Recording), macOS's permission to see the screen, press **Allow…**, and turn on **Hydor** under **Screen Recording** (**Screen & System Audio Recording** on macOS 15).
  - If macOS asks to quit and reopen Hydor, do: running agents carry on.
  - A permission macOS gave shows **Allowed**, and keeps when the app updates.
  - If System Settings shows **Hydor** on but Settings still says **Allow…**, that switch is from an earlier version (before 0.28.1, each update needed the permissions again): press **Allow…**, which clears it, and turn **Hydor** on once more.
- **On Windows** there is nothing to allow. Programs running as administrator are out of the agent's reach, and so is the screen while it is locked.
- **On Linux** it works on an X11 (Xorg) desktop with Python 3, which nearly every system has.
  - A desktop on Wayland, as GNOME and KDE are on most systems now, lets no app see the screen or use the mouse and keyboard of the others: the section says so, and how to log in to an X11 session instead (on Ubuntu, the gear on the login screen → **Ubuntu on Xorg**).

When something keeps computer use from working on this computer, the section says what, in a yellow box at its top (with the switch off, a note says agents cannot use this computer). The section is in Settings everywhere, but only the desktop app can do this: elsewhere it says so.

### What agents do on your computer

The first time an agent in a session wants the computer, a card in the conversation asks: "Let the agent use your Mac?" ("your PC" on Windows, "your computer" on Linux), with **Allow for this session** and **Not now**. The session waits for your answer, and you get a notification. Once allowed, the agent can:

- look at the screen (the main display, scaled down; other displays aren't shown);
- click, double-click, right-click, drag, scroll and move the pointer;
- type text, in any language, and press keys and shortcuts like ⌘C on a Mac or Ctrl+C on Windows and Linux;
- open an app by its name, as the Start menu or the applications menu shows it.

While an agent works, a glow lines the edges of your screen, on every display, and a note at the bottom says "An agent is using your Mac" (your PC, your computer) and "Press Esc to stop".

- Clicks go through it, and it never takes the keyboard.
- It is for you only: the agent's screenshots never show it (it is hidden for the moment a screenshot takes, and comes back).
- On Linux it needs a desktop that composites its windows, as GNOME, KDE, Xfce, Cinnamon and MATE do; without one there is no glow, and the tray icon still says an agent is at work.

### See where the agent points on your screen

The agent moves your own mouse pointer, which is small and easy to lose. So while it works, a large ring with a soft halo, in the glow's colours, circles the pointer, with an **Agent** tag beside it:

- the ring follows the pointer as it glides to each place, so you can follow it;
- where it clicks, a ripple spreads (a dashed one for a right click, two for a double click), and while it holds the button down (a drag), the ring tightens and follows the drag;
- the words it types, and the keys it presses (Ctrl+S, Enter), show beside the tag for a moment, and a scroll shows its way with arrows.

The ring is part of the glow: clicks go through it, it never takes the keyboard, the agent's screenshots never show it, and on Linux it needs a desktop that composites its windows.

For predictable actions, like clicking a field and typing in it, an agent can take one screenshot at the end of the group. If Hydor can’t verify which app opened, it stops before the next action.

Each step shows in the conversation as a line with a small picture of the screen after it. Click the picture to see it large; click the line or use the keyboard to expand the full answer. A step with several actions shows their count.

- Opened, the picture marks where the step acted: a ring where it clicked (two for a double click, dashed for a right click), a line along a drag, an arrow where it scrolled, numbered when the step did several things.
- The app keeps the pictures of each session's last 200 steps; those of sessions untouched for a month go.

Agents are told to look before they act, to use the browser for websites, and never to type passwords, card numbers or codes, pay, buy or send money: for those they stop and ask you to do it yourself. One session uses the computer at a time.

### Stop an agent using your computer

While an agent uses the computer, the glow and its note show, the app's icon says so (on a Mac, "Agent using your Mac" beside it in the menu bar), and its session shows "The agent is using your Mac" (your PC, your computer) above the message box. To stop it at once:

- press **Esc**, in any app (on a Mac, **⌘⇧Esc** works too). Esc stops the agent only while one is at work, and the agent pressing Escape itself, to close a dialog say, does not stop it;
- choose **Stop** in the menu of the app's icon: in the menu bar on a Mac, the notification area on Windows, the system tray on Linux;
- or press **Stop** above the session's message box, or in Settings → Computer use.

Stopping ends what the agent is doing and takes back every session's allowance: an agent that wants the computer again asks again on the card ("You stopped the agent using your Mac. Let it go on?"). Turning **Computer use** off does the same.

In the Tauri candidate, **Computer → Stop** uses a private channel to the app’s own backend and waits for confirmation that session allowances were revoked. A backend shutdown revokes them too. OS computer control remains gated while the native overlay, permission checks and physical stop-key acceptance are being completed. Stop also withdraws pending approval cards and cancels checks or actions already waiting to run; a late answer cannot restore access. Your session terminals keep running. Tauri also requires native confirmation before lending Escape or hiding its overlay; if confirmation fails, the computer action is refused.

The Tauri candidate now reads macOS Accessibility and Screen Recording permission status through its private backend channel. Checking status never asks for permission. The existing permission buttons can request only those two permissions; headless servers have no such access. A screen check that cannot establish permission reports unknown, not a grant. System prompts and actual computer control still need physical acceptance; isolated tests simulate permissions and never open prompts.

Stop also waits for a button held between tool calls to be released. Another session cannot take over the input until cleanup finishes. If cleanup fails, Stop reports failure and the native stop keys stay armed so you can retry. Cleanup from an older action cannot release a newer session’s input. Ending a turn, removing a session or disabling computer use also schedules cleanup.

## Ask an agent

- Why does Tauri wait for the initial hiding styles before a page runs its own scripts?

- How do I allow ads on a development preview in Tauri and block them again?

- How do I sign in with a passkey in Tauri’s browser window?

- Why do the address bar and find-in-page follow the pane I click in Tauri split view?

- How do I change page zoom or export a PNG or PDF in Tauri?

- How do I mark up a page in Tauri, and when should I start again?
- How do I save or dismiss a sign-in from the password bar in Tauri?
- Where do I open my own Browser in the Tauri preview, and which tools are still being completed?
- How does Tauri pause a browser tab without reloading its page?
- "How can I type in one live pane without changing another?" (When you have control, each pane sends input only to its own tab.)

- “Keep Naget Search first and use DuckDuckGo only if it fails.”
- "Turn on SearXNG at https://searx.example.org, put it first among the search providers, and test it."
- "Which pages did you read for that answer but not cite?" (the **Sources** line says it: **· 8 more read**, or **Read 9 pages · none cited**)
- "Turn DuckDuckGo off for web search."
- "Give agents 50 search results by default."
- "Never let the browser open facebook.com or tiktok.com."
- "Show the browser in a window on this computer, and turn its screenshots off."
- "Make a browser profile called Shopping." (Logging in to sites in it is yours to do, in Settings → Browser.)
- "How do I bring in the passwords I saved in Chrome?" (export them from Chrome's **Password Manager** as a file, then **Import…** in the **Passwords** panel; it offers to trash the file after)
- "Can agents use my saved password for my library account?" (only if you turn on **Agents may use it** for that sign-in in the **Passwords** panel; they then type it on that site by name, never seeing it)
- "How do I check whether my saved passwords were in a data breach?" (**Check for breaches** in the **Passwords** panel; agents never see your passwords, so pressing it is yours)
- "Stop asking me before agents press Send or Delete on sites they're signed in to." (it is Settings → Browser → Ask before sending on signed-in sites; turn it back on the same way)
- "Is my agents' browser the desktop app's own or a Chromium?"
- "How can I ask about the page without letting an agent use it?" (pick **Ask** in the address bar and type your question. The agent gets a copy of the page. **Delegate** gives it a tab of its own.)
- "Have an agent fill in the form on this page for me." (**Ask** in the bar, then **Do**; it gets a tab of its own, signed in as you on that site, and asks before it sends)
- "How do I search YouTube or Wikipedia straight from the address bar?" (a search shortcut: type `yt` or `wiki`, a space and your words; **Browser settings** → **Search shortcuts** adds your own)
- "Make web pages bigger by default, and turn off the spell checker." (**Browser settings** → **Pages** → **Page zoom** and **Check spelling**)
- "Make the column beside the page wider." (drag its left edge; a double-click puts back its width)
- "Which keys does my browser answer?" (**Menu** → **Keyboard shortcuts**)
- "Add example.org/reports to my bookmarks bar in a folder called Work."
- "How do I change the home page Hydor sometimes loads in the background after I sign in?" (In **Browser**, go to **Menu** → **Settings** to change your home page or search engine. Agents can't change either.)
- "How do I allow ads on one site in my browser?" (the shield's **Block ads on this site** switch, off)
- "How do I clear my browsing history and cookies?" (**Browser settings** → **Clear browsing data**; the time range counts for the history, the list of downloads kept with it and the AI chats, not for cookies and cached files)
- "Why does the address bar suggest a page I visited that has none of the words I typed?" (with search by meaning on, it also offers pages about what you typed)
- "How do I put my tabs in groups, and what does Group my tabs with AI send?" (right-click a tab → **Add to group**; the AI button sends tab titles and addresses, without what follows a ? or #, to the helper model, only when you press it)
- "How do I reopen a tab I closed?" (**Ctrl+Shift+T**, or **Recently closed** in the history)
- "How do I highlight words on a page and find them again?" (select them, right-click, **Highlight**; **Menu** → **Highlights** has them)
- "Tell me when appointments open on this page." (it is yours to set: right-click the page or its words → **Watch this part…**, write the condition, **Start watching**; agents never see your watches)
- "How do I get told when this price drops?" (right-click the price → **Watch this part…** and write "price under €300"; on a shop's page the price chip in the address bar does it in one press)
- "Where are my watches, and why is one waiting?" (**Menu** → **Watches**; one that needs your sign-in is checked only while the desktop app is open)
- "Never show pinterest.com in my search results, and put wikipedia.org first." (right-click a result → **Never show this site** or **Show this site first**, or add them in **Browser settings** → **Search results**; the lists are yours to change, agents can't)
- "Why did the address bar say 2 notes · Project X?" (the page is close to two notes of that project; press the chip to see which, with **Open** and **Not useful**; it is [You've seen this before](/guide/web#youve-seen-this-before))
- "Turn on the chip that tells me when a page matches my notes." (**Browser settings** → **Pages** → **Show “You’ve seen this before”**; it is off at first and yours to turn on, agents can't)
- "Stop showing matches from my notes on mail.example.com." (the padlock's **Show matches from my things on this site**, or **Not on this site** in the column; **Browser settings** lists those sites)
- "Why does the address bar say 3 hidden?" (a results page hides 3 results of sites you chose to never show; press the chip to see them dimmed)
- "Can I hide Google's AI answers?" (**Browser settings** → **Search results** → **Hide AI overviews**; searches from the address bar then use Google's Web filter)
- "Do agents see the sites I hide?" (no: with **Leave blocked sites out of agents’ web searches** on, results of those sites are dropped and an agent is told only how many; it can't read the list)
- "Import my uBlacklist list." (**Browser settings** → **Search results** → **Import**, one site on each line or a match pattern like `*://*.example.com/*`)
- "Does my browser block YouTube ads?" (yes, with **Block ads and trackers** on: the page fixes it runs, uBlock Origin's, remove YouTube's video ads, and they are kept up to date about every 8 hours)
- "Where do the ad blocker's lists come from, and how often are they updated?" (from their makers, each fetched again when it expires: uBlock Origin's quick fixes about every 8 hours, the others every few days; **Update now** under **Browser settings** → **Ads** fetches them at once)
- "Why does a site say I use an ad blocker, and what can I do?" (some sites notice it; allow its ads with the shield's **Block ads on this site** switch, off, and the page reloads)
- "Make Hydor my default browser." (the system decides: a Mac asks you in a dialog, Windows opens its Default apps page, Linux is set with xdg-settings; it is yours to confirm, in Settings → Browser → Your own browsing → Default browser)
- "Is Hydor my default browser?" (the same row says it)
- "Why did a link from my mail open in Hydor?" (Hydor is the default browser: links open in a new tab of the Browser page, and never in a private tab)
- "How do I stop being asked to make Hydor my default browser?" (**Don’t ask again** in the bar; it asks three times at most anyway)
- "How do I see how many ads my browser blocked?" (the number at the shield is for this page; click it for what was blocked on the site in all, or **Statistics** to open the **Ad blocker** panel with the last 30 days)
- "What did I ask ChatGPT about my sourdough starter last month?" (it searches the AI chats you keep; **Keep my chats** for that site must have been on, or the chats brought in)
- "Keep my Claude chats on this computer." (yours to turn on: the padlock on claude.ai, or **Browser settings** → **AI sites**)
- "How do I put my notes into a message on Gemini?" (turn on **Add what Hydor knows** for it, press its chip beside the address, tick lines and press **Insert into the box**; you send it yourself)
- "What does a private tab keep, and what does it forget?" (sign-ins, cookies and site data are kept apart and forgotten when the last private tab closes; its pages are not in history; downloads, bookmarks and what you save still are kept)
- "Translate this page into English, and always translate Japanese pages." (the translate button in the address bar; **Always translate** is in **Browser settings** → **Translation**; the page's words go to the helper model)
- "How do I read an article without the clutter, in a bigger font?" (the book button in the address bar, then **Aa**)
- "Make this article easier to read, in simpler words." (right-click the page → **Simpler words**, or **Aa** in reader view; **Easy to read**, **Reading ruler** and **Explain hard words** are there too; **Show original** puts the words back)
- "Save this paper with its PDF in my Thesis project, and show what cites it." (the **Paper** chip in the address bar: **Save to a project**, **Cited by**)
- "Check the claims in this article." (right-click the page → **Check claims**; yours to press, since it sends the article’s text to the helper model and each claim’s words to your search provider)
- "Why does a claim say Not enough evidence?" (a claim is Supported only with word-for-word quotes from two different sites; one site, copies of the article or no quote leave it at Not enough evidence)
- "Stop offering Paper mode on this site." (right-click the **Paper** chip → **Never on this site**; **Browser settings** → **Pages** takes a site off that list)
- "Put tabs I haven't looked at for an hour to sleep, but never my mail." (**Browser settings** → **Pages** → **Put unused tabs to sleep** and **Put to sleep after**; the mail site's padlock → **Never put this site to sleep**)
- "How do I show two tabs side by side?" (right-click a tab → **Open in split view**, or drag it to the page's edge)
- "How do I ask one question about all the tabs I have open on e-bikes?" (Ctrl+click their rows, or use the group's menu: **Ask about these tabs** or **Ask about this group**; the copies go to an agent only when you ask)
- "How do I copy the words out of a picture on a web page?" (right-click it → **Copy text in image**; it is read on this computer)
- "Can you take the background out of a picture I see on a site?" (right-click it → **Remove background**, yours to do in your browser; an agent can do it for a file in its session)
- "How do I see whether this product is cheaper elsewhere, and what owners say about it?" (right-click the product’s page → **Check this product**, yours to press in your browser; agents can’t run it, and it sends the product’s name and numbers to your search provider and passages to the helper model)
- "Make cards and a quiz from this article so I remember it." (right-click the page → **Quiz me on this page**, yours to press in your browser; agents can’t run it, and it sends the article’s text to the helper model)
- "Make flashcards from my highlights on this page." (**Make cards** in the **Highlights** column; the words and notes of the highlights go to the helper model)
- "Where do I review my cards, and how often will they come back?" ([Study](/study): **Review**; FSRS brings each card back when you are about to forget it)
- "Remind me when I have cards to review." (**Settings → Notifications → Study → Cards to review**, then the hour; one note a day at most, and only with 5 cards or more waiting)
- "Show web pages dark, except one site." (**Menu** → **Dark pages**, then that site's padlock → **Dark pages on this site**)
- "Can you fill in this job application from my CV?" (right-click the form → **Fill this form**; it answers from your profile, notes and documents, never submits, and leaves consent, identity numbers, salary and the like to you)
- "What does Fill this form send, and to which model?" (**What goes** in its column shows it exactly)
- "Stop offering Fill this form on this site." (**Not on this site** in its column, or the padlock → **Offer Fill this form on this site**)
- "How do I download all the PDFs linked on this page at once?" (right-click the page → **Download everything…**, leave only **PDF** on, then **Download**)
- "How do I get only the big photos from a gallery page?" (**Download everything**, then **Minimum** under **Picture width** and **Picture height**; **Include unknown sizes** keeps the ones not measured)
- "How do I save a whole web page as a picture or a PDF?" (**Menu** → **Screenshot or PDF** → **Screenshot of the whole page** or **Save as PDF…**; both go to Downloads)
- "How do I sort my bookmarks into folders with AI, and what does it send?" (**Organize with AI** in the Bookmarks panel; the titles and addresses of your bookmarks, without what follows a ? or #, and your folders' names go to the helper model, only when you press **Organize**; **Undo** puts them back)
- "How do I find a bookmark?" (**Search your bookmarks** at the top of the Bookmarks panel)
- "How do I show an agent exactly which part of a page to change?" (**Mark up** on the page: pick parts, draw, write a note beside each, then **Send**; the agent gets a picture with your marks and each picked part's selector, words and HTML)
- "Where did the agent get the file and line for the part I marked?" (from the web app's dev server's source maps, only for files in the app's folder; **Mark up a page** says when it can)
- "Hide the recommended videos on this video site for me." (it is yours to do in your own browser: padlock → **Change this site…**, write it, **Make the change**, then **Keep**; agents can’t change your tabs)
- "How do I get rid of one box on a page without a model?" (padlock → **Change this site…** → **Pick what to hide**, click it, **Keep**)
- "A site I changed looks like it used to again." (it may have changed its pages: its padlock marks the tweak **Stopped matching**; **Write it again**, then **Keep**)
- "How do I keep a page to read later, and where do I find the list?" (**Menu** → **Read later** → **Add this page**, or right-click → **Read this page later**; the list is in that panel and under the tabs)
- "Save this page into my Thesis project." (**Save**, with **Thesis** picked in the **▾** beside it; the copy is in the project's **Files**)
- "Bring my Chrome and Firefox bookmarks into the Browser page." (or: "Why can't I import my Safari bookmarks?")
- "Find the page where I read about the granite quarry at Lindos." (with [Remember what pages say](/guide/web#remember-what-pages-say) on, they search the words of the pages you read with `reading_search`)
- "Turn on remembering what pages say, but never for example.com." (they tell you where: **Settings** → **Pages**; the setting is yours to turn on)
- "Bring my Chrome history into the Browser page." (or: "Why can't I import my Safari history?")
- "Which Chrome extensions are in my browser, and which of them run in the agents' browsers too?"
- "Add the extension at https://chromewebstore.google.com/detail/… to my browser." (the app asks you first, every time)
- "Keep only my password manager on the toolbar, and the other extensions in the Extensions menu." (the pin beside each extension in the **Extensions** button's menu)
- "Fill in the name and address together on the library card form at riverside.example.org. Let me check before you submit it." (its pointer shows in the live view where it clicks and types)
- "Open Notes on my Mac and start a note with today's shopping list."
- "Open Notepad and write down today's shopping list." (on Windows; the glow around the screen shows while it works, its ring shows where it points, and Esc stops it)
- "Explain how to stop computer use in Tauri and why a stopped session needs my approval again."

- "Check Tauri’s computer permissions without requesting them, and explain which physical checks are still required."

- "Explain where Tauri saves an app export and how that differs from a session browser download."

- "Why does the import preview still show the old file contents?" (it uses the snapshot taken when you chose the file; choose it again to use the edited export, without sending its contents to an agent)

- Why was a downloaded extension refused, and is my previous version still there?
- “Does deleting data for alice.github.io sign me out of bob.github.io?” (No: hosted sites are kept separate.)

- What happens to my saved extensions when I open the Tauri preview?

- "How do I print a page in Tauri without keeping temporary copies?"

When you drive a streamed browser page, right-click opens Hydor’s menu. Links and images open in new tabs; private links stay private. In a focused text input or textarea, use Copy, Cut, Paste, Select all, Undo and Redo. Preparation reads no field values. Copy and Cut read only the selected text on your press and refuse passwords, payment/OTP and masked fields. Paste asks your client for clipboard text and accepts at most 16,000 characters; empty or refused clipboard reads change nothing. Cut deletes only after the client reports clipboard-write success; cancellation preserves text and a completed cut can be undone. The server cannot attest the client’s OS clipboard. One-use menu and cut tickets expire within 30 seconds and refuse changed fields, selections, documents, scroll positions, viewports or control owners. On video or audio, use **Play**/**Pause**, **Mute**/**Unmute**, **Loop** and **Show controls** in a session’s Browser tab or the Tauri personal browser while you have control. A changed player, source or playback state requires a fresh menu. Picture in picture, media file actions and remaining AI context actions remain pending in the Tauri preview.

- How do I open a link from the streamed browser’s right-click menu?

Releasing a touch long press after opening the menu does not click the page underneath.


- What happens if clipboard access is refused when I cut text?

Rich-text editors support the same editing actions, including nested formatting and focused editors inside page components. Changes to the editor’s text or structure invalidate its menu. Text you enter is hidden from the agent’s outline, including the editor’s content-derived name.

- How do I edit rich text in the streamed browser without sharing my pasted text with the agent?

Document-wide editors use the same privacy rule for direct typing and menu actions.

Focused text fields in same-origin and separate-process frames support the editing menu. Frame movement, navigation, replacement or lost control invalidates its menu. Direct typing and menu edits use frame-specific privacy markers. Nested frames use the same editing and privacy controls. Packaged iframe acceptance remains open.

- Why must I reopen the menu after an embedded frame changes?

Embedded links use their document base address, including self-contained frames.

In streamed views, interacting with a pane activates its own browser tab so embedded fields receive your clicks and typing.

When you switch to a streamed browser pane, Hydor waits briefly for it to display before sending your first click. If the page changes or control returns to the agent, input stops. If the page is not ready, try again.

- Why did my first click ask me to try again after switching browser panes?

When you enter another address after a page has loaded, the loaded page stays in your history even if its display update was still pending. Private tabs still keep no history.

- Does entering another address quickly lose the previous page from history?

- How do I pause or mute a video in my session’s Browser tab?

In your personal browser, the streamed page menu also offers **Bookmark this page** and **Read this page later**, using your existing lists. With ordinary page text selected, **Ask** opens the question panel with up to 4,000 selected characters; nothing is sent until you submit your question. Translation starts on your menu press and uses up to 5,000 selected characters. Private tabs omit Ask; you can still explicitly bookmark, save for later or translate selected words. Actions stay with the captured tab and stop if its page reloads, control changes or the Browser page closes.

- How do I quote selected words in Ask without sending a question yet?

Panels in Browser and Files open without a slide while the app is hidden, so they are ready when you return. Your foreground Motion choice still applies.

- Why does an Ask panel open without animation when I return to the app?
- “Does the workstation browser start before I open it?”
- “Help me make Hydor Tauri my Mac’s default browser.” (confirm the system dialog yourself)

- “Open this session’s browser so I can take over and choose a file myself; wait until I hand it back.”

- "How do I approve an extension for named task profiles?"

- "Do approved task extensions also work when the server has no desktop window?"

- "Why is this tab’s extension badge hidden?"

- Why was my browser request blocked after an approval check failed or the tab changed owner?

- Why is Hydor browser filters app-managed, and what is already connected in the Tauri candidate?
