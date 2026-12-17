# Scheduled tasks

The schedule list appears first; the week or month calendar is below it.

Open **Scheduled tasks** below Search in the left icon rail, or below **New session** in the session sidebar. On a phone, open the menu first. The shortcut keeps the current window open and stays selected for the task list and its calendar.

A scheduled task is agent work that starts by itself. It can start:

- at a time of day, every few minutes or hours, or once;
- when another service calls its webhook;
- when something you watch changes;
- when a new email or a new record in a connected app arrives;
- a set time before each event in your calendar.

Use one for a morning brief, a reminder, a price or a page to keep an eye on, a weekly report, each new invoice that comes by email, a first reply to each new lead, a brief before each client call, a review of each new pull request or a look into each failed CI run, and the result comes to you without you having to start a session.

![Settings → Scheduled tasks: work that starts by itself](images/tasks.webp)

## What a scheduled task is

A scheduled task is a prompt with a trigger. Each time the trigger fires, the app starts a run: a new session with the task's agent, model and folder, whose first message is the task's prompt (or, if you choose, the prompt goes into a session you already have).

The agent works as it does in any session. At the end it says how it went in one line, and the task's history keeps that line, the cost and a link to the session.

```mermaid
flowchart TD
  A[Trigger fires] --> B[The app starts a run]
  B --> C[New session with the task's agent, model and folder]
  C --> D[The agent works on the prompt]
  D --> E[The agent says how it went in one line]
  E --> F[History keeps the line, the cost and the session]
  E --> G{How did it go}
  G -- Done with something to tell --> H[Notification with the line]
  G -- Nothing new --> I[Stays quiet]
  G -- Failed or blocked --> J[A notice always comes]
```

A task can start:

- **At a time**: a time of day on the days of the week you pick, or by a cron expression.
- **Repeating**: every so many minutes (at least 5) or hours.
- **Once**: at a date and time.
- **Watch**: when a watcher sees a change. A watcher looks without a model, so its checks cost no tokens; the agent wakes only when something changed. It can look at:
  - a feed, a web page, a value in JSON, a folder or a command's output;
  - a new email in one of your mail accounts;
  - something new in a connected app (a deal, a file, a ticket, a payment);
  - a set time before each event in a connected calendar.
- **Webhook**: when another service (GitHub, Gitea, a form, a script of yours) calls the task's own address.

A task can also run one of your apps in place of a prompt: each time its trigger fires, the app runs with the answers you set, and the task's history links to that run (see [Run an app by itself](/guide/apps#run-an-app-by-itself)).

Times are in your time zone, which the app takes from your browser. A run that could not start at its time, because the computer was off or asleep or the app was not running, runs at the next chance.

Your tasks are in [Settings → Scheduled tasks](/settings?s=tasks) (**Settings → Agents → Scheduled tasks**). The search box (Ctrl+K, ⌘K on a Mac) also finds a task by its name and opens it there. There are five ways to make one:

- **New task** in Settings, where you set every part yourself.
- **Start from an example**: a short form for a common task.
- Asking an agent in any conversation ("remind me Friday at 9"): it shows a card you confirm.
- **Make this an automation** in a session's menu: it drafts a task from a session that worked.
- **Add a schedule** on an app's **Runs**: a task that runs that app.

Continuing a session by itself once a plan's usage limit resets is a separate switch: [Settings → General → Resume after usage limits](/settings?s=general&find=Resume%20after%20usage%20limits) (see [Usage, limits and costs](/guide/usage)).

## See your scheduled tasks

[Settings → Scheduled tasks](/settings?s=tasks) has a group, **Your tasks**, whose line names your time zone (its (i) adds that a run that could not start, because the computer was off, runs at the next chance), and lists your tasks, oldest first. The list updates by itself as runs start and end. **Week view**, beside **New task**, shows them all on a calendar (see [See the week: what ran and what runs next](#see-the-week-what-ran-and-what-runs-next)). Each row shows:

![Your tasks in Settings → Scheduled tasks: each with its trigger, its latest runs and the menu (⋯) open on one](images/tasks-row.webp)

- An icon for the trigger (a calendar, an eye for a watcher, a webhook sign), the task's name and its agent's icon.
- When it runs and where, such as "Weekdays at 09:00 · new session in reports · next in 14 h 20 min", or "posts into a session".
- For a watcher, its last look: "Looked 5m ago: 12 items, 2 new" (in amber when the look failed).
- When the task paused itself, why, with "Turn it on to try again."
- Dots for its latest runs (up to six, oldest first: green for done, amber for partly done or blocked, red for failed or an error, grey for nothing new) with **History** beside them; **Last run 3h ago** (in red, with the reason, when the last run could not start); and **Open**, which opens the last run's session.
- For a webhook task, its address with a copy button, and, for one made from an example, where to paste it in the service that calls it.
- For a message you set to send later from a session, the **Message** mark, its words, when it goes and the session it goes into ([Messages sent later](#messages-sent-later)).

At the right of each row are a switch that pauses the task or turns it on, and the task's menu (⋯): **Run now**, **Test without sending**, **Edit**, **History**, **Duplicate**, **Move to another machine…** (only when you have another machine to move it to, and not for a task that posts into a session), **New address** (webhook tasks only) and **Delete**.

A board card that keeps itself up to date is listed too, as the board's: "Shop · Sales by day: refresh". Its row has its switch, **Refresh now** and **Open the board**, which opens the card's settings on the board: its question, schedule and tier are changed there, and **Stop refreshing** there (or taking the card off, or deleting the board) removes it from this list ([Keep cards up to date](/guide/library#keep-cards-up-to-date)).

With no tasks yet, the list says "No scheduled tasks yet: start from an example below, or ask an agent to set one up".

## See the week: what ran and what runs next

Everything that runs by itself is in one place: [Agents → Schedules](/agents/schedules), the **Schedules** place in the Agents page's column (a tab at the top on a phone). **Week view** in Settings → Scheduled tasks opens it too, and so does the search box.

![Schedules: a week with each run as a block at its time, coloured by how it went, and the runs to come drawn faintly](images/tasks-week.webp)

It brings together your scheduled tasks, your agents' schedules, your apps' schedules (**Update automatically** too), the board cards that keep themselves up to date, watchers and webhooks, so you can see what runs tomorrow, why several started at 08:00, and how last week went.

- **The week**: seven days side by side, Monday to Sunday, the hours down the side and today marked, with a line at the time now.
  - Each run that happened is a block at its time, coloured by how it went: green for **Done**, grey for **Nothing new**, amber for **Needs you** (partly done or blocked), red for **Failed** (or an error).
  - Runs still to come are drawn faintly, with a dashed edge and their name.
  - When more than three start at once, two show and a **+2** block (or more) lists the rest.
- **Each day's column** says what its runs cost and how many failed.
- **Every few minutes, watchers and webhooks**: what runs more than eight times a day, watchers and webhooks show as one band per task above the hours, rather than a block for each run.
  - Each day has a bar of how its runs went, how many ran, and **+48** (say) for those still to come.
  - Click the line to fold them away.
- **Click a block** for its card:
  - how it went, when, how long it took and what it cost, what started it (when it was not its schedule), the agent's one-line summary;
  - **Open its session** (or **Open its run**, for an app), **Edit**, **Pause** (or **Turn on**) and **Delete**.
  - A run to come says when it runs, with the same three buttons (**Edit**, **Pause** or **Turn on**, **Delete**).
  - A band's day counts its runs by how they went, with **Open the latest** when it has a session and the same three.
  - A board card's refresh has no **Delete**: stop it on its board.
- **Right-click an entry** (a block, a run to come or a band's day) or a row of the list for a menu: **Edit**, **Pause** (or **Turn on**), **Move to another machine…** (see [Move a task to another machine](#move-a-task-to-another-machine)) and **Delete…**, which asks "Delete *name*?" first.
  - **Move to another machine…** shows only when you have another machine to move it to, and not for a schedule that posts into a session.
  - For a board card's refresh the menu says **Stop it on its board** instead, and takes you there; it has no **Move to another machine…**.
  - With the keyboard, the menu key or Shift+F10 on a focused entry opens it and Esc closes it.
  - Where there is no right-click (a phone or a tablet) press the entry: its card has the same buttons.
- **‹** and **›** go to the week before or after, and **Today** comes back.
- **Week** and **Month**, at the top right, switch to a month: each day with a bar of how its runs went, how many ran and failed, how many are to come (and **+48 repeats** for what runs every few minutes), and its cost. Click a day to open its week.
- The line above the calendar adds up what is shown: how many ran, how many failed, what they cost and how many are to come, then what the colours mean and your time zone.
- **The chips** at the top (**All**, **Tasks**, **Agents**, **Apps**, **Boards**, **Watchers**, **Webhooks**, **Paused**, each with how many) show only those: on the calendar, in its totals and in the list.

Under the calendar, **Everything that runs by itself** lists each one: what runs next first, then watchers and webhooks, then what is paused. A row shows:

- its name and whose it is (**Agent ·** and the agent, **App ·** and the app, **Board ·** and the board, or **Task**);
- when it runs and when next, and why it paused itself;
- dots for its latest runs with **Last run 3h ago:** and how it went, the agent's summary and **Open**.

At the right of a row:

- The switch pauses it or turns it on.
- The bin deletes it after asking (not for a board card's refresh).
- The pencil opens it where you change it:
  - an agent's schedule on the agent's page;
  - an app's under the app's **Runs** (or its page's **Settings**, for **Update automatically**);
  - a board card's refreshes on its board (its **Keep it up to date…**: [Keep cards up to date](/guide/library#keep-cards-up-to-date));
  - any other task here in Settings → Scheduled tasks, with its form open.

Times are in your time zone. On a phone, Schedules shows one day at a time: **‹** and **›**, or a swipe sideways, go to the day before or after.

## Make a new task

1. Open [Settings → Scheduled tasks](/settings?s=tasks) and select [**New task**](/settings?s=tasks&find=New%20task), the button beside the page's title. The **New scheduled task** form opens.
2. Type a name, pick the agent and the folder, and write the prompt.
3. Under **When**, pick when it runs.
4. Under **Each run**, pick where each run goes and its limits.
5. If you like, select **Test run** to try it once without saving (see [Try a task with a test run](/guide/tasks#try-a-task-with-a-test-run)).
6. Select **Create task**.

![The New scheduled task form: name, agent and folder, the pickers, the prompt, When and Each run](images/tasks-form.webp)

**Create task** and **Test run** wait until the task has a name and a prompt. A new task is set to run at 09:00 on weekdays, with the agent you picked last on the start page, in the app's default folder (usually your home folder).

### Name, agent and folder

- **Name** (the box that says "Name, e.g. Morning CI summary"): how the task shows in the list, in notifications and in the titles of its runs' sessions ("Morning brief · 3 Nov, 07:30"). Up to 120 characters.
- The agent chip: who runs it. Claude Code, Codex, Custom or another agent you added (see [Agents, accounts and models](/guide/agents-models)). Picking another agent clears the model and effort and sets that agent's usual permissions.
- The folder chip: the folder each run works in. Type a path or pick one, then select **Use this folder**. The folder must exist.

### Model, effort, permissions and other options

The row under them has the pickers of the start page:

- **Model** and **Effort**: the model and how hard it thinks. Left alone otherwise, the agent's defaults.
  - **Automatic** comes first in the **Model** menu, as on the start page: the task's sessions start on Best, and their main agent may move itself to Max when a problem proves too hard (see [Tiers: a model for each kind of job](/guide/agents-models#tiers-a-model-for-each-kind-of-job)).
  - It is offered when [**Lead with subagents**](/settings?s=models&find=Lead%20with%20subagents) is on and the program has tiers (for Custom, once its Best tier names a model), and not for a confidential task.
  - A new task starts on Automatic wherever it is offered; a task you saved before keeps its model, and you can change it here at any time.
  - In a terminal, `hydor tasks new … --model auto` does the same (see [Hydor in a terminal](/guide/terminal)).
  - A model picked by name is used as named.
- **Permissions**: what the agent may do without asking you. A new task starts on **Ask** for Claude Code, **Auto** for Codex and **Auto** for Custom (routine steps go ahead, risky ones ask). Nobody may be watching when a run happens: a run that needs your approval waits for it, in its session and in the [inbox](/guide/inbox).
- **Agent**, **Memory** (when memory is on), **Spending cap**, **Swarm** and **Research**: each run's new session starts with these, as a session started from the start page would (see [Sessions](/guide/sessions), [Agents](/guide/agents) and [Memory](/guide/memory)).
  - A task that runs as one of your agents is one of that agent's schedules: it shows on the agent's page, and its runs get the agent's tier and count towards its monthly budget.
  - A run that fails or stops with an error on the agent's tier runs again a tier up, up to Best, unless the agent's **Step up when a check fails** is off.
  - An agent that thinks with a tier still runs on its tier, whatever the task's model says.
  - When the agent keeps a conversation of its own, each run posts into that conversation instead of starting a new session.

### The prompt

What the agent should do each time. Write it as complete instructions: a run starts fresh and cannot see the conversation where you had the idea. It can be up to 50,000 characters.

Each run's first message carries more than your prompt: a line naming the task, how often it runs, why this run started and the time now; a request to report how it went; and the task's notes from earlier runs. In the run's session all of this shows as one line, such as "Scheduled task Morning brief · Weekdays at 07:30". Select it to read the prompt and, under "Added by the app for this run", the rest.

### When it runs

**When** has five choices: **At a time**, **Repeating**, **Once**, **Watch** and **Webhook**. For the first three, a line under them ("Next: …") lists the next runs, up to three, in your time zone.

- **At a time**: a time of day and the days of the week (S M T W T F S). Select a day to turn it on or off; all seven means every day, and at least one always stays on.
- **Cron expression…** (under **At a time**) turns the time and days into a cron expression, a standard way of writing schedules, which you can then change; **A time of day instead** goes back.
  - It has five fields: minute, hour, day of the month, month and weekday (0 or 7 is Sunday), in your time zone.
  - `*/15 9-17 * * 1-5` runs every 15 minutes from 09:00 to 17:45 on weekdays.
  - Month and day names (`jan`, `mon`) and the shortcuts `@hourly`, `@daily`, `@weekly`, `@monthly` and `@yearly` work too.
  - An expression that does not work is refused, with the reason, when you save.
- **Repeating**: "Every [number] minutes" or "hours". The shortest interval is 5 minutes; a new repeating task runs every hour. The first run comes one interval after you save.
- **Once**: a date and time (an hour from now to start with).
  - After a run that went well (**Done** or **Nothing new**) the task is deleted, since it has nothing left to do.
  - After one that failed or needs you, it turns itself off and stays in the list, so you can see why and run it again with **Run now**.
- **Watch**: see [Watch for a change](/guide/tasks#watch-for-a-change).
- **Webhook**: see [Start runs from another service with a webhook](/guide/tasks#start-runs-from-another-service-with-a-webhook).

In the desktop apps, the computer doesn't go to sleep by itself from a few minutes before a run is due until it starts, nor while it works (see [Keep the computer awake](/guide/app#keep-the-computer-awake)); a watcher's looks don't keep it awake. Closing a laptop's lid still puts it to sleep, and a computer that is asleep at the time runs the task once it wakes. For runs that must happen at any hour, use a computer that stays on.

### Each run

- **Starts a new session** (the default), or **Posts into:** one of your recent sessions with the same agent (the 40 most recent that are not archived).
  - Posting into a session keeps every run in one conversation, which uses its own model and settings.
  - When the agent there is busy, the run's message waits in its queue until the turn ends, and the run's cost counts only its own part.
- **Stops past $**: a spending cap for each run, at API prices. The run's session stops once it has spent that much (checked after each model call). Empty means no cap. It is the same cap as the **Spending cap** chip above, and like it, applies to new sessions.
- **At most [ ] runs a day** (webhook and watcher tasks): the task starts no more runs than this between midnights (your time zone). Empty means no limit.
  - A webhook call past it is answered with why and starts nothing; a watcher keeps what it saw and starts the run on the next day.
  - You are told once a day when it holds one back.
  - Runs started by hand and test runs do not count.
- **Pause after [3] failures in a row**: the task pauses itself after this many failed runs in a row, and tells you why. 0 means failures never pause it; the most is 50.
- **Notifications of its sessions**: **All** or **Only when it needs me** (see [Notifications from a task](#notifications-from-a-task)).

The line under them sums it up: "A run tells you how it went; one with nothing to report stays quiet, and failures always notify."

## Watch for a change

A watcher is a cheap check that runs every few minutes without a model and wakes the agent only when something changed. Pick **Watch** under **When**, then what to look at:

![The When part of a new task with Watch picked: a page, the part to look at, and how often](images/tasks-watch.webp)

- **Feed**: the **Address** of an RSS or Atom feed (the list of new posts that many sites, blogs and code hosts publish). Each new item wakes the agent, with its title, link, date and summary (up to 25 at a time).
- **Page**: the **Address** of a web page, and **Which part** counts:
  - **Whole page**: any change to its readable text.
  - **Near a text**: only the lines with this text, and the line before and after each (for a price, "Price").
  - **Selector**: the part a simple CSS selector picks (the names a web page gives its parts): a tag, `#id`, `.class` or `[attribute=value]`, combined or nested, like `main .price`.

  The run gets the lines that appeared and the lines that went. The watcher reads the page as the server receives it, without running the page's scripts, so use **Test** to check that it sees what you see.
- **JSON**: the **Address** of a JSON answer (the data format many services' APIs give), **Value at** a path such as `data.price` or `data.items[0].price`, and **Wake when it** changes, equals, is not, is above, is below or contains a **Value**.
  - Numbers compare as numbers.
  - A condition wakes the agent when it starts to hold, not at every check while it holds.
- **Folder**: a **Folder** on this computer and, if you like, **Only files like** a pattern such as `*.pdf` (`*` stands for any text, `?` for one character). New files wake the agent, with their names, sizes and dates. Hidden files and subfolders are left out.
- **Command**: a **Command** that runs with your shell in the task's folder at each check, for a minute at most, and whether to wake **When its output changes** or **When its exit code changes** (the number a command ends with: 0 usually means it worked). The run gets the output and what changed in it.
- **Email**: new email in a mail account you connected (see [Connect your email](/guide/connections#connect-your-email)).
  - Pick the **Account** and the **Folder** (the Inbox unless you pick another), and if you like only mail whose **From contains** or **Subject contains** some text, or **Only mail still unread**.
  - Each new email starts a run of its own, at most 10 at a check: who sent it and to whom, the date, the subject and its text, as outside data, with its attachments saved in the task's folder under email-attachments.
  - When more than 10 arrive between two checks, the newest 10 get runs and the first run lists the older ones in a line. An email never starts two runs, even after the app restarts.
- **Connected app**: something new in one of the apps you connected (see [Connected apps](/guide/connections)), such as a new deal or contact in a CRM, a new file in a cloud drive, a new ticket or a new payment.
  - Pick the **Account**, then the **Tool** it calls at each check: only its tools that look (list or search) are offered, never one that sends, changes, deletes or pays, and only those that are On for it.
  - **Start from** offers ready starting points where the app holds such things (**New files**, **New contacts**, **New deals**, **New tickets**, **New payments** and others): each picks one of the account's own tools and fills in its fields.
  - Fill in the tool's fields as you like; in a field, `{{now}}` stands for the time of each check and `{{now+2d}}` for two days later (`{{today}}` and `{{tomorrow}}` too).
  - **Try it** calls the tool once and shows what came back: where the items are in its answer (**The items are in**), the field that tells them apart (**Told apart by**, such as an id or an address), the first items, and **What it answered** in full.
    - Pick another list or field there if the one it found is not right.
  - Each new item then starts a run of its own, at most 10 at a check, with the item as outside data; when more come at once, the first run names the others in a line. An item never starts two runs, even after the app restarts.
  - Ask the tool for the newest first, and enough of them, where its fields let you.
  - **Before each event**: for a connected calendar, a run a set time before each of its events rather than one for each new item.
    - **Start a run** **15 min**, **30 min** or **1 hour** before each event, or **The evening before** **At** a time you pick, and if you like only events whose **Title contains** a text, or **Only events with other people**.
    - Use the tool that lists your events, with fields from `{{now}}` to `{{now+2d}}` or so, and pick the field with each event's start under **Start time in** after **Try it**.
    - The watcher reads the upcoming events at each check and once more at each event's moment. An event that moves gets its run before its new time; a cancelled one gets none.

Then:

- **Check every [number] minutes**: how often it looks, from 1 minute to a week. A new watcher looks every 15 minutes.
- **Allow addresses on this computer or its network** (feeds, pages and JSON): off unless you tick it, so a watcher reaches only public sites. Only you can allow this, here in the form; a watcher an agent proposes never reaches your own network.
- **Test**: shows what the watcher sees now, with a line such as "12 items (first look)" and a sample of what it read, or what went wrong.

How a watcher behaves:

- Its first look after you save only takes note; changes after that wake the agent. Changing what a task watches starts it afresh.
- What it read reaches the agent marked as outside data, to work with and never to follow as instructions.
- A change that comes while the run for the last one is still going waits for the next look. New email, a connected app's new items and calendar events are the exception: each starts its own run.
- When a look fails (the site is down, the text is no longer on the page, a connected app is signed out or its answer changed), the row says so, and no run starts on what it could not read.
  - After as many failed looks in a row as **Pause after … failures in a row** allows, the task pauses: "Paused after its check failed 3 times in a row: …".
- **Run now** on a watcher task runs the agent with what the watcher sees now, rather than with a change.

## Start runs from another service with a webhook

A webhook is an address another service calls when something happens: GitHub when a pull request opens, a form when someone sends it, a script of yours. Pick **Webhook** under **When** and save the task to get its webhook address. It shows in the task's row, with a copy button.

![A webhook task's form: the signing secret, the signature header and the filter that lets only opened pull requests through](images/tasks-webhook.webp)

The address works without signing in to the app, because the secret part of it is the permission: keep it private, and prefer a permissions mode that asks before changes. The service has to be able to reach this app at that address.

Parts of the call can go into the prompt:

- `{{body.path.to.field}}`: a value from what the service sent (JSON, a form or plain text), such as `{{body.pull_request.html_url}}`.
- `{{headers.name}}`: one of the call's headers. Headers that carry credentials (Authorization, cookies, signatures, tokens) are never filled in.
- `{{query.name}}`: a value from the address's query (the part after `?`).
- `{{body}}` for all of the body, `{{request}}` for the body, headers and query together.

They reach the agent marked as outside data. **Run now** on a webhook task sends its prompt as written, with no call to fill it in.

The options under the address:

- **Signing secret (optional)**: type one or select **Generate**, and give the same secret to the service. Calls must then carry an HMAC-SHA256 signature of their body made with it (a code only someone who knows the secret can make), as GitHub, Gitea and others send; GitLab's token header works too. Calls without it are refused.
- **Signature header**: shows once there is a secret. Leave it empty for the usual ones (X-Hub-Signature-256, X-Gitea-Signature, X-Signature-256…), or name the one your service uses.
- **Filter (optional)**: **Run only when** or **Skip when** a path into the call **is** a value: `body.action` is `opened`, `headers.x-github-event` is `push`, `query.kind` is `daily`.
  - A path without `body.`, `headers.` or `query.` reads the body.
  - A call the filter leaves out is answered and starts nothing.
  - Some examples add more conditions to the filter (a label, for instance); they stay as they are, and the form says so.

What the address does with calls:

- A delivery sent again with the same Idempotency-Key or delivery id (GitHub, Gitea and GitLab give each delivery one) runs once. The ids are remembered for a week.
- With **Default (no subject key)**, a call within five seconds of the task's last run is turned away, so a burst of calls starts one run.
- A paused task refuses calls. A call can carry up to 2 MB.
- The call is answered at once, with a link to the run's session. Add `?wait=60` to the address to wait up to 60 seconds for the agent's reply in the answer (up to 300); a run still going by then answers with a link to it.

### Webhook concurrency

Choose what happens when a call arrives for a subject that already has a run. Enter one field in **Subject key**, such as `{{body.pull_request.number}}`. It must give a number, non-empty text, or true or false. Include the repository in the field's value if the same task receives pull requests from several repositories. Calls with a missing or invalid subject are skipped.

- **Queue in order** starts waiting calls for that subject in the order they arrived.
- **Keep only the latest waiting call** replaces any waiting call for the subject. Its current run continues.
- **Skip while busy** skips a new call while the subject has a run or a delivery waiting.

Different subjects can run at the same time. Use this with tasks that start new sessions or run an app. **Run now** and manual re-runs have no subject key.

A task can hold up to 50 waiting calls, with up to 256 KiB of filled input per delivery. The queue survives restarts and pauses. If accepted calls are still waiting when the daily limit is reached, they can start after midnight. Editing the webhook's routing, signing or filter settings, prompt or app answers clears its waiting calls.

Open **Webhook deliveries** in the saved task's editor to see how recent calls were handled. A queued or coalesced call returns a receipt immediately, even with `?wait=60`. Once it starts, retrying with the same delivery id returns its run. An interrupted start is recorded as a failure, then the queue can continue.

## Give a webhook task a new address

If the address leaked, or a service should stop calling it: the task's menu (⋯) → **New address**, then confirm **New address** ("The current address stops working. Update the services that call it."). Editing a webhook task keeps its address; a duplicate gets an address of its own.

## Start from an example

Below the list, [**Start from an example**](/settings?s=tasks&find=Start%20from%20an%20example) ("A short form each; change anything later") holds ready-made tasks as rows, the first four showing and the rest behind **Show all examples** (**Show fewer examples** folds them again). Here they are in three groups: **Everyday**, **Watch** and **Engineering**.

![Start from an example: ready-made tasks as rows, each opening a short form](images/tasks-examples.webp)

To use one:

1. Select it to open its short form.
2. Fill it in, and pick who runs it under **Run by**.
3. Select **Create task**. **More options…** opens the full task form with everything filled in instead.

Fields marked (optional) can stay empty; the others are needed. Switches (such as **Open pull requests**) say what the agent may do: on or off, as you like.

**Everyday**

- [**Morning brief**](/settings?s=tasks&find=Morning%20brief): the weather, news on what you follow, and your day, each morning. You give the time (07:30 to start with), the days, the city for the weather and the topics for the news; it adds today's events and urgent mail when a calendar or mail account is connected.
- [**News on a topic**](/settings?s=tasks&find=News%20on%20a%20topic): what is genuinely new about a subject, with sources, at the time and on the days you pick (every day at 09:00 to start with); quiet when nothing is.
- [**Weekly report from a folder**](/settings?s=tasks&find=Weekly%20report%20from%20a%20folder): on a day of the week (Friday at 16:00 to start with), what changed in a folder or repository in the last seven days and what looks unfinished, with three suggestions for next week. It changes no files.
- [**Inbox digest**](/settings?s=tasks&find=Inbox%20digest): what came into your mail since the last run, the messages that need you first. It only reads, and it needs a connected mail account (see [Connected apps, keys and tools](/guide/connections)).
- [**Habit check-in**](/settings?s=tasks&find=Habit%20check-in): a friendly question about a habit at the time you pick (every day at 20:00 to start with), keeping your streak in the task's notes.
- [**Reminder**](/settings?s=tasks&find=Reminder): a nudge at a set time on the days you pick (weekdays at 09:00 to start with). For a single reminder, see [Reminders](/guide/tasks#reminders).

**Watch**

- [**Price watch**](/settings?s=tasks&find=Price%20watch): watches a product page every 60 minutes (only near a text such as "Price", if you give one) and tells you when the price changes, or when it is at or below the target you give.
- [**Page change alert**](/settings?s=tasks&find=Page%20change%20alert): watches a page, or the part near a text, every 30 minutes, and says what changed and whether it matters; trivial changes stay quiet.
- [**New releases**](/settings?s=tasks&find=New%20releases): watches a GitHub repository's releases (owner/name) every 6 hours and sums up what is new and what could break.
- [**Site up check**](/settings?s=tasks&find=Site%20up%20check): checks an address every 10 minutes. When the site goes down, the agent finds out why (DNS, certificate, HTTP status, time-out); when it comes back, it says so in a line.
- [**Disk space alert**](/settings?s=tasks&find=Disk%20space%20alert): checks a disk (`/` to start with) every 30 minutes. When it fills past a mark (90%), the agent finds what takes the space and suggests what to clean up, deleting nothing.
- [**New files in a folder**](/settings?s=tasks&find=New%20files%20in%20a%20folder): watches a folder every 15 minutes (only files like `*.pdf`, if you say so) and does what you write under **Then** with each new file, or tells you in a line what each one is.

**Engineering** (more in [Engineering](/guide/engineering))

- [**Review new pull requests**](/settings?s=tasks&find=Review%20new%20pull%20requests): a webhook task in a repository folder that GitHub or Gitea calls for each new pull request (it runs only when the call says `opened`). The agent reviews the change and suggests fixes, without pushing or merging.
  - Once it is saved, copy its address into the repository's webhook settings, as its row says (only **Pull requests** under the individual events).
- [**CI doctor**](/settings?s=tasks&find=CI%20doctor): a failed run on GitHub Actions, GitLab CI, Buildkite or CircleCI wakes an agent that reads the logs, tells flaky from real, re-runs it or opens a draft pull request with a fix, as you allow, and sums it up. See [CI doctor](/guide/engineering#ci-doctor).
- [**Issue triage**](/settings?s=tasks&find=Issue%20triage): each new issue is labelled, checked for duplicates, answered with a kind request for what it lacks, and, when the fix is small, tried as a draft pull request. See [Issue triage](/guide/engineering#issue-triage).
- [**Fix new issues**](/settings?s=tasks&find=Fix%20new%20issues): a new or newly labelled issue on GitHub, Gitea or GitLab (by webhook, or a watcher on GitHub and GitLab) wakes an agent that reproduces it first, fixes it in a worktree, runs the project's checks and opens a draft pull request that links the issue, with a comment on it.
  - It never merges, asks in your inbox when an issue is unclear, and has a limit of issues a day and a spending cap for each. See [Fix new issues](/guide/engineering#fix-new-issues).
- [**Dependency gardener**](/settings?s=tasks&find=Dependency%20gardener): once a week (Mondays at 09:00 to start with), upgrades in worktrees with the tests run, security fixes first, one pull request per level of risk, or a report. See [Dependency gardener](/guide/engineering#dependency-gardener).
- [**Incident first responder**](/settings?s=tasks&find=Incident%20first%20responder): an alert from Sentry, Grafana, Datadog, Better Stack or another service wakes an agent that tells you at once, finds the likely cause, and asks before any rollback. See [Incident first responder](/guide/engineering#incident-first-responder).

A webhook example's form says, under its fields, where its address will go; once the task is made, its row says the same under the address.

## Try a task with a test run

**Test run**, in the form's footer, runs the task once now, as the form has it, without saving it. It runs like a real run, in a session of its own titled "Test: <name> · <time>", and a strip in the form shows **Test run** with how it went once it ends, and **Open its session**.

A test run never counts toward the failures that pause a task. Testing a task you are editing reads its notes and shows in its history as a **Test run**; a new task has no notes yet.

To try a task that sends, posts or deletes without anything going out, open the menu beside **Test run** (**More ways to test**) and pick **Test without sending**, or pick **Test without sending** in a saved task's menu (⋯).

It runs the same way, but every call to a connected account's tool that acts outside (sends, posts, publishes, replies, invites, shares, deletes or pays), and every call to a tool on Ask first, is kept as "would have sent" and never made. The agent is told so, and carries on as if it had gone.

Its strip, its run in **History** and its session list what it **Would have sent**, and nothing waits in the Outbox afterwards. Reading works as usual. See [Connected apps, keys and tools](/guide/connections#ask-first-calls-that-wait-for-your-ok).

## Run a task now

The task's menu (⋯) → **Run now** starts a run at once, whether the task is on or paused, and opens its session.

## See how the runs went

The task's menu (⋯) → **History**, or **History** beside the dots, opens the task's runs, newest first (the latest 50 show; the app keeps 100 per task). Each run shows:

- How it went: **Running**, **Done**, **Partly done**, **Blocked** (the agent needs you: access, or a decision), **Failed**, **Nothing new** or **Error** (it could not start, or its turn stopped with an error).
- When it started, what started it (**On schedule**, **Webhook**, **Watcher**, **Run now**, **Re-run**, **Test run** or **Test without sending**), how long it took and what it cost.
- For a test without sending, what it **Would have sent**: each call, with the account, the tool and who it would have gone to.
- The agent's one-line summary. Select a long one to read the agent's whole last reply.
- **Open its session**, and **Run again with the same input**, which runs the task again with what that run got: the same webhook call, or the same change a watcher saw.

![A task's History: each run with how it went, when, what it cost and the agent's line, and the notes below](images/tasks-history.webp)

The outcome is what the agent reported at the end. When it reported nothing, the app decides: **Error** if the turn stopped with one, **Nothing new** if the reply begins with [SILENT] or only says there is nothing to report, and **Done** otherwise. In the run's session, the agent's report shows as a step: "Reported done: …".

## Notes a task keeps between runs

Under the history is the task's notepad, **Notes its runs keep**: what the next run should know, such as what was already reported, a running total or where it stopped. Each run reads it at the start, and the agent adds to it or rewrites it. Select **Edit** to change it yourself, then **Save** (or **Cancel**). It holds up to 8,000 characters; past that, the oldest lines go.

A run is also given the last run's [plan](/guide/sessions#the-plan) (its steps and notes, from the session of the latest run that made one), so it picks up where that one stopped; the agent writes its own with `plan_set` or its to-do list, and it is handed on in turn.

## Notifications from a task

A run tells you how it went with its session's usual notification, titled with the session's name and saying the agent's one-line summary. It follows your notification settings (see [Inbox and notifications](/guide/inbox)).

- A run with nothing to report sends nothing.
- A failed run, or one that ended with an error, always sends a failure notice.
- A blocked run sends a notice that it needs you, beginning "Blocked:".
- A run that could not start (its folder is gone, the session it posts into was deleted) sends a failure notice, "Could not start: …".
- A task that pauses itself sends a notice saying why.
- A run that ends its task says so: "Its job is done, so its schedule was deleted."
- A run that posts into one of your conversations leaves that conversation's notices as they are.
- **Notifications of its sessions** in the task's form (under **Each run**): **All** (the default) or **Only when it needs me**.
  - On the second, the sessions its runs start have their [notifications](/guide/inbox#mute-a-session-or-a-project) on **Only when it needs me** from the start: a run that went well stays quiet, and its approvals, questions and failures still notify.
  - A task that runs a template does the same for the run's notice.
  - You can change one session's choice from its menu.

An agent can also send you a notification while it works (its notify_user tool), for something that cannot wait for the run's end; so can any agent, and an app's step.

## Pause, turn on, edit, duplicate or delete a task

- **Pause or turn on**: the switch on the task's row. A paused task does not run or look, and its webhook refuses calls. Turning a task on again clears its count of failures and the reason it paused.
- **Pausing by itself**: after the set number of failures in a row, the task pauses and its row says why ("Paused after 3 failed runs in a row. The last: …").
- **Edit**: the task's menu (⋯) → **Edit** opens the form as **Edit task**; select **Save**. A saved task's form has **Delete** in its footer too, with the same question first.
- **Duplicate**: opens a new task form with a copy named "<name> (copy)", to change and save.
- **Move to another machine**: the task's menu (⋯) → **Move to another machine…** makes it run on another machine instead (see [Move a task to another machine](#move-a-task-to-another-machine)).
- **Delete**: asks first: "It stops running, and its history goes. Sessions it started stay."
- **Deleting by itself**: a task that is no longer needed goes by itself, about a minute after its last run ends:
  - a one-off task after a run that went well;
  - a task whose run found its job done, because what it waited or watched for has happened and its prompt said to stop then (the run's notification says so).
  - An agent's schedules are deleted with the agent.

## Move a task to another machine

If Hydor runs on more than one machine (see [Use other machines from one app](/guide/devices#use-other-machines-from-one-app)), a task can move to another one and run there instead. It runs on one machine only: after the move it no longer runs on the machine it left.

**Where.** **Move to another machine…** is in:

- the task's menu (⋯) in [Settings → Scheduled tasks](/settings?s=tasks) (and in the same list under an app's **Runs**);
- the right-click menu of an entry in [Schedules](/agents/schedules), which also has your agents' schedules and your apps'.

It shows once you have another machine to move to, that is, one in [Settings → Machines](/settings?s=machines) that this one can open (a machine that only uses this one is not one of them), or, on another machine's pages, this machine. It doesn't show for a board card's refresh, which stays with its board, nor for a task that posts into a session, which stays where that session is.

**The dialog**, "Move “*name*” to another machine":

- **To**: the machines, each with its state; one that doesn't answer is greyed out, with why ("Not reachable", "Restarting"). The first one that is up is picked. Hydor then looks at what the task needs there ("Looking at what it needs…").
- **Where it works there**:
  - for a task that works in a project, a list of the other machine's projects, the one that fits first with why ("Kept in sync with this one", "The same folder", "The same name"), and its folder under it;
  - for one that works in a folder alone, the folder, which you can change: the same place under the other machine's home folder, or the same path, to start with; type a whole path or one that starts with `~/`.
- **Starts as**: only for a task that starts as an agent the other machine doesn't have. Pick one of its agents, or **No agent**.
- **What it needs**: one line, "Everything it needs is there", or a row for each thing the task needs, with a mark:
  - a green tick for **There**;
  - an amber triangle for **Worth knowing** (it can move, but see what it says);
  - a red cross for **Stops it** (it can't run there like this: **Move** stays grey until you pick another place, agent or machine, or fix it there).
  - It looks at the project and folder, the agent, what runs it (Claude Code, Codex or another agent), the app it runs, the connected accounts it uses and the folder it watches, and at the keys, time zone, webhook address and command it has.
  - A folder it watches is looked for at the same place in the project there, then at the same place under the home folder there, then at the same path.
- A line says what happens: "It stops here and runs only on *GPU box*. What it remembers between runs and its past results go along; the sessions it started stay here." A paused task adds "It is paused now, so it stays paused there."

Click **Move**. When it is done the dialog says "“*name*” runs on *GPU box* now" and when it runs next, or "is on *GPU box*, paused" and why, and "It no longer runs on *this machine*." **Open it there** opens it in Settings → Scheduled tasks on that machine.

**What goes along:** the task itself with its settings, its notes (see [Notes a task keeps between runs](#notes-a-task-keeps-between-runs)), what a watcher knows of its last look, and the last 50 of its runs in its history, with how each went. **What stays:** the sessions it started, since they belong to the machine they ran on, and every sign-in and key: Hydor only looks whether they are there.

**It never runs on both.** It is made on the other machine paused first, then taken away from this one, and only then turned on there.

```mermaid
flowchart TD
  A[You select Move] --> B[A paused copy is made on the other machine]
  B --> C{Can it leave this machine}
  C -- yes --> D[It is taken away from this machine]
  D --> E[It is turned on there, unless it was paused]
  C -- no, it is running or looking --> F[The paused copy is deleted and the task stays here]
  C -- this machine does not answer --> G[The copy stays paused there and the message says which to delete or turn on]
```

- If it can't leave this machine (it is running now: "It is running now: move it when the run has ended", or it is looking at what it watches), the paused copy is deleted again and the task stays here.
- If this machine doesn't answer at that point, so that Hydor can't tell whether it is still here, the copy stays on the other machine paused, and the message says which of the two to delete or turn on.
- A task that was paused stays paused there ("turn it on when you want it to run").

**What stops a move:**

- It posts into a session, or refreshes a board's card: these stay on this machine.
- It is running now, or looking at what it watches.
- The project it works in isn't on the other machine ("There is no such project there: pick one"), or the folder isn't ("There is no such folder there").
  - A folder with no project says "Neither the project “…” nor this folder is there: send the project there first, or give a folder": see [Send a project to another machine](/guide/projects#send-a-project-to-another-machine).
  - A task that works in a project there is matched with the project that is kept in sync with this one, then the one of the same folder, then of the same name.
- The agent it starts as isn't there ("There is no agent of that name there"): pick another, or **No agent**.
- The app it runs isn't there; an agent it runs as (not Claude Code or Codex) isn't set up there; a mail account it watches isn't connected there; the account its watcher uses isn't connected or is signed out; the folder it watches isn't there.

**What it only warns of** (it can move, but it won't work well until you do something there):

- Claude Code or Codex isn't signed in there, or an agent isn't installed ("its runs fail until you sign in"); a ready-made app it runs isn't installed there.
- A connected account it uses isn't connected, is signed out or is switched off there.
- A key its words name isn't in the vault there ("The key is not in the vault there"). Add it there (see [Keep keys in the vault](/guide/connections#keep-keys-in-the-vault)).
- The other machine's time zone differs, so its times mean something else there; the warning says what time it becomes.
- A webhook task gets a new address there: give it to what calls it (see [Give a webhook task a new address](#give-a-webhook-task-a-new-address)). A signing secret doesn't travel: set it again there.
- A watcher's command runs on that machine.

To bring it back, do the same from the other machine's pages: open that machine (see [Switch between machines](/guide/devices#switch-between-machines)), pick **Move to another machine…** on the task there and pick the machine it came from under **To**. An agent can do it for you ("Move my Morning brief to the GPU box").

## Let an agent set up a task

Ask in any conversation, in your own words: "remind me Friday at 9 to call the dentist", "every Monday morning, sum up last week's issues", "tell me when this page changes". The agent proposes the task, and a card shows it in the conversation. Nothing is saved until you answer.

The card asks **Schedule this task?**, with the task's name and **Waiting for you**, and shows:

- **When**: the schedule in words, with the next runs in your time zone. For a watcher, what it watches and how often, with the address, the command or a connected app's tool, and "It looks right after you confirm, and the agent wakes only when something changed."
- **Does**: the prompt (**All of it** opens a long one).
- **Runs**: the agent, its model (**Automatic** when the conversation is on it), and where: a new session in a folder, or in this conversation.

Then choose:

- **Schedule it**: saves the task and turns it on.
- **Edit…**: opens the task form with everything filled in, to change any part first; its button says **Schedule it** too.
- **Not now**: declines.

The agent hears your answer as a message, including any parts you changed, so you need not tell it. The card stays in the conversation with the outcome ("Scheduled", "Next run …", a link to **Scheduled tasks**), and shows the same on your other devices.

Unless you ask for something else, the task runs with the conversation's agent, model, permissions and folder (a conversation on **Automatic** makes a task that starts on Automatic too), and each run's session starts with the conversation's settings: its agent, memory, spending cap, connected accounts and project. Ask for the runs to post here, and each one posts into this conversation instead of starting a new session.

Agents can also change, pause, turn back on or delete your tasks, always with a card first. Each card has its own yes and no:

- **Change this task?** (the parts that change, the old value struck through above the new): **Change it** or **Keep it as is**.
- **Pause this task?**: **Pause it** or **Keep it running**.
- **Turn this task back on?**: **Turn it on** or **Keep it paused**.
- **Delete this task?**: **Delete it** or **Keep it**.

They can also list your tasks with when each runs next and how the last run went.

Agents delete a task that is no longer needed rather than pausing it. For one that should stop when something happens ("until the new version is out", "once my parcel has arrived"), they say so in its prompt, and the run that sees it happen ends the task.

Some limits keep this in hand:

- One conversation can have up to five proposals waiting for your answer.
- An agent cannot propose a new task once you have 100.
- A scheduled run cannot schedule or change tasks; it is told to suggest one in its summary instead. It can only end its own task, once its job is done.
- A watcher an agent proposes never reaches addresses on your own computer or network.

## Messages sent later

A message you set to send later from a session's message box (the arrow beside send: [Send later and repeat](/guide/sessions#send-later-and-repeat)) is a task of its own kind. Each time it fires it posts your words into that session as your own message, word for word: it has none of what a run adds (no "Scheduled task" line, no request to report how it went, no notes), no run history, and the session's own agent, model and permissions work on it. If the session is at work, it goes into its queue.

It is in the list of tasks with a **Message** mark in front of its words, when it goes, the name of its session and, for a repeat, "until" its end date. Its switch pauses it (a paused one is out of sight in the session until you turn it on); its menu (⋯) has **Send now**, **Open the session** and **Cancel it**. It is changed in its session, above the message box, not in the task form. A one-time message deletes itself after it is sent.

Agents tell these apart in their list of tasks, and can set one up with the same card as any task when you ask them to send something into the conversation later ("on Monday at 9, send this to me"). The card says **Sends** where a task says **Does**.

## Turn a session into a task

When a session did something you want done again: the session's menu (⋯) → **More** → **Make this an automation**. The [helper model](/settings?s=models&find=Helper%20model) reads the conversation and drafts a task: a prompt that can run again by itself (without this time's one-off details, with your corrections folded in) and a trigger that fits.

The agent, model, effort, permissions, folder and the session's settings come from the session (a session on **Automatic** gives a task that starts on Automatic); a session in a worktree runs in the repository it came from.

The form opens as **New automation from this session**, with a line saying why it picked that trigger. Change anything, try a test run, then save; the task is then in [Settings → Scheduled tasks](/settings?s=tasks). A session with no messages of yours cannot be turned into a task.

## Reminders

A reminder is a task whose run tells you something at a set time, as a notification and in its session. Three ways to set one:

- Ask an agent: "remind me tomorrow at 8 to take the bins out". It proposes a task that runs once, and you confirm it on the card.
- Use the [**Reminder**](/settings?s=tasks&find=Reminder) example for one that repeats on the days you pick.
- Make a **New task** with **Once** under **When**, and a prompt such as "Remind me, in one friendly line, to call the dentist."

## On a phone

[Settings → Scheduled tasks](/settings?s=tasks) works the same on a phone, and [Schedules](/agents/schedules) shows one day at a time. The task form, the examples' forms and the confirmations (before **Delete** or **New address**) open as sheets from the bottom of the screen.

The choices under **When** and a watcher's kinds scroll sideways when they do not fit, and the examples are one column of rows. To hear from your tasks with the app closed, turn on notifications for the phone (see [Inbox and notifications](/guide/inbox)).

## Ask an agent

- "Every weekday at 7:30, give me the weather in Athens and the AI news since yesterday."
- "Remind me on Friday at 9 to call the dentist."
- "Make my morning brief run on Automatic."
- "Watch this product page and tell me when the price drops below €99."
- "Whenever an email with an invoice arrives from my accountant, save the PDF in ~/Invoices and add a row to my expenses sheet."
- "Start a task when a new deal comes in HubSpot: look up the company and draft a first reply to its contact."
- "Thirty minutes before each client call in my Google Calendar, brief me on who I'm meeting and what we last discussed."
- "Which of my scheduled tasks failed this week, and why?"
- "In this conversation, on Monday at 9, send me: check the deploy."
- "Which messages are waiting to be sent later, and to which sessions?"
- "What on my boards refreshes tomorrow morning, and what do those refreshes cost a month?"
- "What runs by itself tomorrow, and at what time?"
- "Why did so many of my tasks start at 08:00 on Monday? Spread them out."
- "Pause my Morning brief", or "Run the weekly report now."
- "Move my Morning brief to the GPU box, and tell me what it needs there that is missing."
- "Which of my scheduled tasks can't move to another machine, and why?"
- "Delete the weekly schedule I put on the Researcher by mistake."
- "Check every 30 minutes whether my parcel has been delivered, tell me when it has, and then stop."
- "Which of my scheduled tasks are no longer needed? Delete them."
- "Test my invoice reminders without sending anything, and show me the emails it would have sent."
- "Make this conversation a task that runs every Monday at 9."
- "Run my Reading list app whenever this feed has a new post, with the post's link."
- "For my pull request webhook, run different pull requests in parallel and keep only the latest waiting update for each."
- "Set up a CI doctor for ~/code/shop on GitHub Actions that may re-run flaky jobs."
- "Fix new issues in ~/code/shop labelled fix-me, three a day at most, as draft pull requests."

- "Where is the Scheduled tasks shortcut on my phone?"
