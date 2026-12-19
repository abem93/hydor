# Usage, limits and costs

Use **Usage** to see what your sessions would cost at API prices and how much of each plan you have left. You can also check when a limit resets, have sessions resume automatically and set your own model prices.

![Usage with a shortcut to Plan limits, estimated API costs for seven days and a breakdown by program](images/usage.webp)

## Open the Usage page

Open **Usage** on the rail (on a phone, open the sidebar first). A thin bar under the Usage icon shows at a glance how much is left across all your paid Claude Code, Codex, Grok Build and Antigravity CLI subscriptions.

- Each subscription is counted by the limit it is closest to. If you only have free subscriptions it counts those, and with none it does not show.
- It turns red when nothing is left.
- Hover over it to see what each subscription has left. Antigravity CLI counts as it was last read.

The [Usage page](/usage) opens on **7 days**, including today. **30 days** also shows one bar per day in your time zone. **24 hours** shows one bar per hour, including the current hour. If that option is unavailable on a computer running an older version of Hydor, update it there.

- Pick a total above the chart to plot it. **API cost (est.)** shows the estimated value of the recorded tokens in USD at API prices. It excludes subscription fees. Your bill may differ.
- **Total tokens** includes regular input, cached input and output. **Output tokens** counts what the models wrote. **Prompts** includes messages from apps and scheduled tasks as well as your own.
- Under **Breakdown**, choose **Program**, **Model** or **Project**. The colours in the bars match the rows. Each percentage is that row’s share of the selected total. Sessions outside a project appear under **No project**. On a phone, the table shows the cost and one other figure. Tap a total to change which figure you see. If you switch programs during a conversation, **Usage** and **Activity** count each part under the program that ran it. If Hydor can no longer identify an ACP program, its usage appears under **Other agents**.
- Select a bar to see the breakdown and estimated cost for that hour or day. The totals above the chart still cover the whole range. Select the bar again, click the **×** beside the date or change the range to clear the selection. With the chart focused, use the left and right arrows to move, Enter to select and Esc to clear.

Beside **Usage**, open **Activity** (`/stats`) for lines changed, tokens and sessions over time, or **Arena** (`/arena`) to compare models on your tasks. From either tab, choose **Limits** to return to the chart and **Plan limits**.

### How often the numbers are read

Hydor reads plan usage when you open the page and every five minutes while the app is open. **Refresh** beside **Plan limits** updates both the limits and the chart. Each account also shows the latest information its sessions received from the provider, so a newly reached limit appears right away.

- **Grok Build**: its usage is read from its agent a few minutes apart, and **Refresh** reads it at once too.
- **Antigravity CLI** is an exception. Google asks apps to avoid automatic checks. Hydor reads the plan when you open **Usage** (reusing a reading less than two minutes old), when you choose **Refresh** and right after sign-in. The card shows how old the reading is and treats a limit as unused once its reset time passes.
- **Two or more accounts of an agent**: the app also reads them when it starts, and when a session starts or gets a message and the numbers are old.

## Read a plan's limits

Choose **Plan limits** beside **Usage** at the top of the page to jump straight to your accounts. On both desktop and phone, you can also scroll down to the full-width section below **Breakdown**.

Use **Search accounts** to filter by program, account name, email or plan. If you see **No matching accounts**, clear the search to show all accounts again.

The list includes Claude Code and Codex. Grok Build and Antigravity CLI appear once you sign in under **Accounts** or add them in [Settings → Agents → More agents](/settings?s=agents). Each account you add in [Settings → Agents → Accounts](/settings?s=accounts) has its own row. If a program’s own account is signed out and you’ve added another, sessions use the added account and only that account appears.

![Plan limits with one row per account, usage bars and reset times for Claude Code and Codex](images/usage-limits.webp)

Each account card fits in one compact row. It shows the email, plan and time since the last update. When there’s room, the limits appear together beside the account information.

Each limit caps usage over a period of time. A bar shows how much you’ve used, with the percentages used and left and the time until the limit resets (“resets in 2 h 15 min”). Hover over the countdown for the exact time. A warning appears at 90% or more.

The limits vary by agent.

- **Claude Code**: **Current session (5 h)**, **Weekly · all models**, and weekly limits for one model, such as **Weekly · Sonnet only**.
- **Codex**: **5-hour window**, **Weekly**, or windows of other lengths. When Codex reports several limits, each bar is labelled with the limit’s name. After a plan change, choose **Refresh** to see the plan name Codex reports with your limits.
- **Grok Build**: how much of the plan's usage the period has used, **Weekly** as a rule (or **Monthly** or **Daily**, as your plan's period is), with when it resets.
  - The numbers are Grok's own. The card also names the plan (SuperGrok Heavy, say).
  - Grok Build's own account has its card, and each Grok account you added has one.
- **Antigravity CLI**: **5 hours · Gemini models** and **Weekly · Gemini models**, and the same two for **Claude and GPT models**, which have limits of their own in Google's plans.
  - Its Google AI Pro and Ultra plans refresh every five hours up to a weekly limit; Free and Plus have a weekly limit.
  - The numbers are Google's own, from the `/usage` command of Antigravity CLI, which runs no turn and uses nothing of the plan.
  - The card also names the plan (Google AI Pro, say) once a session has opened.

### More on a card

Depending on the plan, the card also shows:

- **Extra usage** (Claude): whether paid use beyond the plan's limits is on, and how much of its monthly limit is spent.
- **Credits** (Codex, Grok Build, Antigravity CLI): your credit balance, or "Unlimited".
  - For Grok Build it is its prepaid balance in dollars; for Antigravity CLI, the Google AI credits left.
- **Pay as you go** (Grok Build): when the plan has it turned on, what you spent on it this month against its cap ("$12.00 of $50.00 this month").
- **Limit resets**: resets you can use now (see [Use a limit reset](#use-a-limit-reset)).

If the account has charts, expand **Details** in its row to see them.

- **This week by surface** (Claude): how this week's use splits between the places you use Claude.
- **Tokens per day** (Codex): a chart of the last 30 days, with your lifetime total. A token is a piece of a word; models count their reading and writing in tokens.

### When something is wrong

The card says so:

- "Not signed in." with **Sign in in Settings**, when the account is signed out.
- "No usage limits reported for this plan".
- An error with **Check the sign-in in Settings**.
- "Showing the last known numbers: …" when the latest read failed.
- For Antigravity CLI, "Google asks you to verify this account before Antigravity CLI works again." with **Verify your account**, which opens Google's page to verify it, and **Check again**, which reads the plan again once you have.

## What happens when you hit a limit

When a plan's usage runs out, the agent's turn stops. A notice says whose limit it hit, which limit it is and when it resets.

For Grok Build that means its plan's limit used up with neither prepaid credits nor pay as you go left (the notice says "Weekly limit", or "Spending cap" when that cap is what ran out). A short rate limit (a burst of requests) is not one, and passes by itself.

![The notice on the start page: You've hit the Claude Code usage limit, which limit it is, when it resets, and Use a reset](images/usage-limit-hit.webp)

What the notice says depends on your accounts of that agent (accounts that are signed out don't count):

| Your accounts | The notice says |
| --- | --- |
| One signed-in account | "You've hit the Claude Code usage limit" (or Codex, Grok Build or Antigravity CLI) |
| Several, none has usage left | "All your Claude Code accounts have hit their usage limit" |
| Several, another still has some | The account by its name or email: "Work has hit its usage limit" |

The notice shows:

- on the start page, above the message box, for the agent (and account) you picked; on **Automatic**, only when every signed-in account is at its limit, and about the one that comes back first;
- in a session, above the message box;
- on that plan's card on the Usage page.

The notice offers what you can do:

- **Resume at reset** (in a session, while **Resume after usage limits** is off): the session continues by itself a minute after the limit resets, with the message "Continue where you left off." The notice then says "This session continues by itself when it resets", with **Cancel**.
- **Use a reset**, when the account holds a limit reset you can use now ("2 resets available").

Once usage is back but a session is still due to continue, the notice reads "Continues by itself in …", with **Cancel**.

### Antigravity CLI at its limit

Antigravity CLI says its limit the same way. When its quota runs out ("Individual quota reached… Resets in 2h39m52s"), the turn stops, and the notice says it hit its usage limit and when it resets.

- Like the others, it continues by itself after the reset when **Resume after usage limits** is on, or at the time you set with **Resume at reset**.
- It has one sign-in, so **Switch accounts at a limit** never moves it.
- The notice also tells you when Google AI credits run too low ("AI credits").

### What the app tries, in order

Which of these happens depends on the settings in the next section:

```mermaid
flowchart TD
  A[A plan runs out of usage] --> B[The turn stops and a notice appears]
  B --> C{Account switching on and another eligible plan has usage left?}
  C -- yes --> D[The session carries on with that account]
  C -- no --> E{API credit on and a key saved for this Claude Code or Codex session?}
  E -- yes --> F[The session carries on, billed to your API key]
  E -- no --> G{Resume after usage limits on, or Resume at reset pressed?}
  G -- yes --> H[The session continues a minute after the reset]
  G -- no --> I[The session waits for you: Use a reset, or send a message]
```

## Continue sessions automatically after a limit

To have every session that hits a limit continue by itself, open [Settings → App → General](/settings?s=general&find=Resume%20after%20usage%20limits) and turn on **Resume after usage limits** (when a turn stops because a plan's usage ran out, the session continues by itself a minute after the limit resets). It is off until you turn it on. It works while no browser is open, and it applies to every agent with a plan: Claude Code, Codex, Grok Build and Antigravity CLI.

With it on, a session shows no warning when a limit stops it. A line above the message box says whose limit it hit (as the notice does), which limit and "Continues by itself in …", with **Use a reset** when the account holds one, and **Cancel**.

![A session the limit stopped: whose limit it hit, which one, and Continues by itself in 1 h 32 min, with Use a reset and Cancel](images/usage-resume.webp)

### How the timing works

This holds with the switch or with **Resume at reset**.

- **When it continues.** The session is due a minute after the limit resets, as the provider last reported it.
  - The app reads the usage now and then while a session waits, more often as the reset nears, and moves the time if the provider moves the reset.
- **If the limit lifts early** (you used a reset, or signed in with another account), the session continues right away.
  - If it was continued that way in the last 15 minutes and hit the limit again, it tries again once those 15 minutes are up (or at the reset, if that comes first), and the notice says when.
  - Using a limit reset continues it at once.
- **Only a turn the limit really stopped** is continued, not one that finished just as the plan's usage reached 100%.
- **A planned continue is dropped** when the session goes on without it: you send a message or press **Stop**, or a turn gets through normally.
  - A turn the agent starts by itself while it waits (when a background task or subagent of its own stops at the same limit) does not drop it.
  - A session you stopped with **Stop** is never continued by itself, even when the limit's error came first, until you send it a message.
- **Cancel** on the notice stops a planned continue.

### Carry on with another account instead

For Claude Code, Codex and Grok Build, [**Switch accounts at a limit**](/settings?s=accounts&find=Switch%20accounts%20at%20a%20limit) first tries another eligible account with usage left (see [Agents, accounts and models](/guide/agents-models#use-all-your-accounts-switch-at-a-limit)).

If no eligible account is available or account switching is off, Claude Code and Codex can carry on with [**Use API credit at a limit**](/settings?s=accounts&find=Use%20API%20credit%20at%20a%20limit), billed to a saved key for the same program (see [Use API credit when every account is at its limit](/guide/agents-models#use-api-credit-when-every-account-is-at-its-limit)). OpenAI API charges are separate from your ChatGPT subscription and credits.

## Use a limit reset

Some plans give you limit resets: Codex reset credits and Claude reset grants (Grok Build has none). Using one clears the plan's usage limits now instead of waiting for them to reset.

Each card lists them under **Limit resets**, with how many you have. Each reset shows:

- its name (and how many uses are left on it);
- "Expires in …" (in warning colour when less than a day away) or "Does not expire";
- notes such as "Works once you hit a limit" or "Not usable yet".

A reset another limit holds back says which, and when it lifts: "Blocked while your weekly limit is used up (usable in …)". Some Claude resets clear only part of your allowance, so they cannot be used while your weekly limit is used up; they become usable once it resets. When there are none: "No limit resets right now", with when the next one comes, if the plan says.

The app checks a Claude account's resets about every ten minutes, since Anthropic refuses checks that come more often, and shows the list it last read in between, even after the app restarts. So a reset can take a few minutes to show as usable. One you use leaves the list at once.

1. Click **Use** next to a reset, or **Use a reset** on a limit notice (it takes the first reset in the list that works now).
2. Read the confirmation. It says which reset it uses, when that expires, and how many will be left. If you aren't at a limit, it warns you ("You are not at a limit right now").
3. Click **Use reset**.

![The question before a reset is used: Use a Claude Code limit reset?, which reset it uses, when it expires and how many will be left](images/usage-reset.webp)

The app says how it went, for example "Codex usage limits are reset.", "Claude is not at a usage limit right now, so nothing was reset.", "Resets are cooling down. Try again later." or "That reset was already used." When it works, a session waiting for the limit continues right away.

Claude resets need Claude Code signed in with a Claude subscription (not API billing).

## See what the agents did over time

The **Activity** tab (`/stats`) counts what the agents did, from the sessions the app knows on this computer.

![The Activity tab: the period and agent pickers, the tiles with their totals and the first chart](images/usage-activity.webp)

### The top of the page

- **Daily**, **Weekly**, **Monthly** or **Yearly**: the period the numbers count, and one bar per day, week, month or year in the charts. The page remembers your pick.
- **All**, or one agent: **Claude**, **Codex**, **Custom**, and any other agent that has done something here (Gemini CLI, OpenCode…).
- A model's chip, when you picked one model in **By model** below: the page then counts that model alone. Click the chip (its **✕**) to see every model again.
- A project's chip, when you show one project alone (with **Show this project alone** in **By project** below, or **See it in Activity** on a project's page): the page then counts that project's sessions alone. Click the chip (its **✕**) to see every project again.
- **Charts** or **Table**.

The line beside them names the range the charts and the table cover (the last 30 days, the last 26 weeks, the last 12 months or since your history starts, or every year) and your time zone. Days, weeks and months follow your time zone, and a week starts on Monday.

### The tiles

Under them is the period so far, **Today**, **This week**, **This month** or **This year**, with its dates. The tiles show its totals:

- **Agent time**: the hours the agents worked in the period, from each turn's start to its last step. Agents at work at the same time add up, and a session's Hydor subagents count with it.
- **Work per prompt**: the agent time for each message you typed, with the number of typed prompts under it. A scheduled run's task, an app's run, a message from another session, a subagent's reply and the app's own notices are not prompts you typed, so they leave this count, but the time the agents spent on them counts in **Agent time**. The first message of a session that a subagent, an app or a scheduled task started is theirs too.
- **Lines added** and **Lines removed**
- **Input tokens** (what the models read: fresh and cached) and **Output tokens** (what they wrote)
- **Output speed**: tokens per second, while replies were being written
- **API cost (est.)**: what the same tokens would cost through the API
- **Prompts** (with the number of turns), **Sessions**, **Commands** (with the number of tool calls) and **File edits**

**Agent time** and the typed prompts count from the day the app first read them: sessions read before that have their prompts, lines and tokens but no agent time, and a short line under the tiles says from when it counts. Nothing is worked out for the earlier days.

The small arrow on a tile compares with the period before, up to the same point: on a Wednesday at 15:00, this week with last week from Monday until Wednesday 15:00; today with yesterday until the same hour. The line beside the period's name says so ("compared with last week up to the same day and hour"). It's neutral: more isn't better or worse.

### Pull requests

When the app knows pull requests (those you opened from a session, in **Source control**), a **Pull requests** row follows the tiles for the same period: how many pull requests were opened and merged (**Pull requests opened** and **Pull requests merged**), the **Merge rate** (the share of those closed in the period that were merged) and the **Median time to merge** (from opened to merged, for those merged in the period). Each has the arrow for the period before. The row is left out when the app knows of none. It uses the dates the host gives (opened, merged, closed), which the app keeps from when it first reads each pull request; an older one gets its dates the next time the app checks it. The agent, model and project you pick apply to it too.

### Charts and table

**Charts** shows lines changed (added up, removed down), **Agent time**, **Work per prompt**, input tokens (fresh and cached), output tokens, output speed, and small charts for prompts, sessions, commands and file edits, one bar per day, week, month or year over the range; the last bar is the period so far. **Table** lists the same numbers per period, newest first, with the total for the whole range.

### By agent, by project, by model

Below, in both views, the period so far again, as the tiles count it:

- **By agent**: each agent by name (Claude Code, Codex, Custom, Gemini CLI and the others that did something), with sessions, prompts, agent time, lines, input and output.
- **By project**: each project's sessions, agent time, lines, input, output and API cost, the costliest first, and **Not in a project** last, for the sessions in none.
  - A session counts for the project it is in, and a subagent for its lead's.
  - Click a project to see its models under it, each with its sessions, input, output and API cost. **Show this project alone** under them makes the whole page count that project alone (**Show these sessions alone** for the sessions in no project).
  - With more than twelve projects, **Show all** lists the rest.
- **By model**: each model's sessions, prompts, input, cached input, output and API cost.
  - It lists Custom's models (OpenRouter, Ollama, vLLM…) as much as Claude's and Codex's, and those of Grok Build and Antigravity CLI, which say what each turn used as it ends.
  - Click a model to see the whole page for it alone.
  - Except for OpenRouter, a model without a known price shows **set a price** instead. Hover over a model for its price per million tokens and where it comes from ("your price" or "public price table").

On a phone the tiles sit two to a row, and some table columns are left out.

### Today on the start page

The start page sums up today in a line below the recent sessions once the agents did something today: "Today · 7 sessions · 12 file edits · $0.84", leaving out a part that is zero. The money is the day's **API cost (est.)**: on a plan (Claude Code, Codex) you pay your plan's fee instead, as its hover says.

Hover over the line for the lines added and removed, the input and output tokens, and the prompts; click it to open Activity.

## How costs are estimated

Claude and ChatGPT subscriptions have a flat fee. To see what the same work would cost through the API, expand **Model rates** below the chart. It shows each model’s prices in USD per million tokens for **Input**, **Cached** and **Output**, and how many tokens of each kind the whole range includes.

The same estimate shows in several places:

- on each finished turn's line in a session ("≈ $0.12", with its parts under **Time and cost**);
- in the start page's **Today** line (on a plan, both say so when you point at them);
- for each project: on its card on the Projects page, for its last four weeks, and in the **Usage** card of its Overview (see [Overview](/guide/projects#overview)).

How the prices are worked out:

- The prices come from a public price table (LiteLLM's), which the app fetches at most once a day and keeps for when it is offline.
- Prices you set yourself win over the table.
- Each session's tokens are priced at its model; a session that changed models is priced at the one it used last.
- Cached input (text the model read before, served from its cache) is priced at the cached price, or at the input price when there is none.
- If a model's price is unknown, its tokens still count. A dash in the cost column means no estimate is available. An asterisk marks a partial estimate, and a note below the chart gives the number of tokens excluded from the cost. A known price of zero counts as free.

OpenRouter models use prices fetched automatically from OpenRouter, including cached input prices. You do not need to enter them. If OpenRouter has no price available, **By model** shows a dash rather than asking you to set one.

Spending caps use the same prices, but take an agent's own figure where it reports one: Claude Code's cost, or what OpenRouter says each Custom call cost. A model on this computer costs nothing there.

## Set your own price for a model

1. On **Usage**, expand **Model rates** below the chart and choose **Model prices** above the rates table. You can also open **Activity** and click **Model prices** above **By model** or **set a price** beside a model.
2. **Model prices** lists models used in the last 30 days when opened from **Usage**, or the models in view from **Activity**, plus any you priced before. Prices are in USD per million tokens. Leave the whole row empty to use the public price when available.
3. Enter both **Input** and **Output**. Leave **Cached** empty to use the input price for cached tokens.
4. To price a model that isn't listed, type its ID in **Another model ID** and click **Add**.
5. Click **Save prices**.

![The Model prices dialog: a model with its Input, Cached and Output prices in dollars per million tokens, Another model ID and Save prices](images/usage-prices.webp)

The bin icon on a row (**Use the table's price**) clears your price for that model. To count a model on this computer as free, give it 0 for input and output.

## Every session is kept

The app keeps every session and its numbers, whatever the agent's own program does. Claude Code deletes its conversations after 30 days unless told otherwise, so the app tells it to keep them (in every Claude Code account whose settings don't say how long).

The app also keeps its own link to every conversation file of Claude Code and Codex: a conversation the agent's program (or anyone) deletes comes back, listed and openable as before. The link is the same file under a second name, so it takes no extra disk space.

What goes is what nobody uses: sessions inactive for a year are deleted, unless you change that in [Settings → General → Delete inactive sessions](/settings?s=general&find=Delete%20inactive%20sessions) (see [Delete inactive sessions](/guide/app#delete-inactive-sessions)). Their numbers stay in Activity.

Conversations Claude Code deleted before this, while the app wasn't keeping them, can't come back; Activity's history starts where the app first counted them.

## Cap what a session spends

A spending cap stops a session once it has spent a set amount at API prices, whatever plan you pay with. Subagents it starts count too.

- **For a new session**: on the start page, **Options** → **Spending cap**. Pick $1, $5, $10 or $25, or type an amount and click **Set**. **No cap** takes it off.
- **For a running session**: the session's menu (⋯) → **Session settings** → **Spending cap**. The dialog shows what it has spent so far. Type a cap (from $0.01) and click **Set the cap** or **Change**; **Remove the cap** takes it off.

![A session's Spending cap dialog: what it has spent so far, the cap with $1.00 to $25.00 shortcuts and the Ask me at checkpoints](images/usage-cap.webp)

While a cap is set, a bar above the message box shows "$1.20 of $5.00", with **Change**. When the cap is reached, the agent stops right after the model call that reached it, a note under the turn says "Stopped at the spending cap", and new messages wait until you raise the cap (**Raise the cap…**) or remove it. See [Sessions](/guide/sessions) for more.

### Ask me at checkpoints

A cap that only stops at the end is a blunt tool, so a session with a cap also asks you on the way. The session's **Spending cap** dialog has **Ask me at**: the points where the turn pauses and asks, by default at 50% and 80% of the cap.

- Click a point to take it off, or add your own: a share ("30%") or an amount ("$2.50").
- You can have up to eight, and none at all if you don't want to be asked.
- **Save checkpoints** keeps them.

When the session passes a checkpoint, it pauses (its running Hydor subagents too) and a card names the session and says "Spent $3.00 of $5.00", with four answers:

- **Keep going**: the agent carries on from where it stopped.
- **Raise the cap to $10.00**: doubles the cap, then carries on.
- **Switch to Standard (…)**: moves the session to the next cheaper [tier](/guide/agents-models#tiers-a-model-for-each-kind-of-job) and carries on. It is left out when there is none, or the agent keeps its own model.
- **Stop**: the session stays stopped, and new messages wait until you raise the cap or remove it.

```mermaid
flowchart TD
  A[The session passes a checkpoint] --> B[The turn pauses and a card asks]
  B --> C[Keep going]
  B --> D[Raise the cap to double]
  B --> E[Switch to the next cheaper tier]
  B --> F[Stop]
  C --> G[The agent carries on]
  D --> G
  E --> G
  F --> H[The session stays stopped until you raise or remove the cap]
```

Answer on the card in the conversation, in the [Inbox](/guide/inbox), on the notification's buttons, or in a chat app you have linked (Telegram, Discord and Slack show all four buttons; a phone's push notification shows **Keep going** and **Stop**, and the rest wait in the app). A message you send to the session instead counts as **Keep going**, and the card goes away.

Each checkpoint asks once. If one jump passes two checkpoints, you get one card. If you change the cap or the checkpoints later, the ones already behind what was spent do not ask again. The bar above the message box shows the checkpoints as ticks, and "Paused: asking" while a card waits.

Sessions that run by themselves (Hydor subagents, scheduled tasks, apps) have no checkpoints unless you set them, because nobody would be there to answer; they stop at the cap itself, as before.

### A share of your plan's window

On a plan (Claude, ChatGPT, Grok or Google) a checkpoint can also be a share of the plan's usage window: type "w30" and the session asks once it has used 30% of, for example, your 5-hour window.

- The dialog says how much of it this session has used, and what the whole window is at.
- Hydor counts the rise while the session works, but the window is one number for your whole account, so other sessions that run at the same time add to it.
- When the plan's usage can't be read, the checkpoint shows as unmeasured and never asks.

## Daily and monthly budgets

A budget is a cap across all your sessions: [Settings → Usage → Budgets](/settings?s=usage) has a **Daily budget** (it starts over at midnight) and a **Monthly budget** (it starts over on the first of the month), both in your computer's time zone and at API prices, counting every session and subagent. Leave one empty for no budget.

![Settings → Usage → Budgets: the daily and monthly budget with what is spent so far, the checkpoints and what happens at the limit](images/usage-budgets.webp)

Each budget has:

- **Checkpoints** (**Daily checkpoints**, **Monthly checkpoints**): shares or amounts of the budget, by default 50% and 80%. A checkpoint puts a card in the [Inbox](/guide/inbox) and sends a notification; it never stops a turn that is running.
  - The card's answers are **Keep going**, **Raise today's budget to …** (for this period only: it doubles), **Move sessions to Quick models** (or the tier you picked) and **Stop new turns**.
- **At the daily limit** / **At the monthly limit**: what happens once the budget is used up.
  - **Stop new turns**: turns already running finish; new messages wait until the period ends, or you raise the budget.
  - **Ask**: a card in the Inbox asks what to do, and new messages wait for your answer.
  - **Move to a cheaper model**: each session goes on, at its next message, on a cheaper tier. **Cheaper model for the daily limit** (and **…monthly limit**) picks the tier: Quick by default.
- The page shows what has been spent so far in the period, and what is left.

**Keep going** lets every session go on for the rest of the period. When a new day or month begins, the spending counts from zero and the budget is open again. Changing a budget's amount, checkpoints or action also opens it again for the current period.

## The Arena tab

The **Arena** tab (`/arena`) shows which models win on your own tasks. On the start page, **Options** → **Arena** sends your prompt to one or two more models as well; you keep the best answer.

The tab ranks the models by a rating (an Elo rating, starting at 1000) over the matches you decided, with how often each was kept and its win rate, and lists recent matches, decided or still open. See [Deep research, second opinions and several agents](/guide/research).

## Can I reset the numbers?

You can clear the time selection without deleting any data. There is no button to clear all activity. Deleting a session yourself (its menu → **Delete session**) removes its numbers from **Usage** and **Activity**. Sessions deleted for inactivity keep their numbers. The provider resets your plan limits on its own schedule. You can also use a [limit reset](#use-a-limit-reset).

## Ask an agent

- "How do I find my work Codex account and see how many tokens I used each day?"
- "I changed my Codex plan. How do I refresh it in Hydor?"
- "How much of my Grok plan is left this week?"
- "How much of my Antigravity CLI plan is left, and when does it reset?"
- "Turn on resuming sessions after usage limits."
- "Continue my session 'Refactor auth' when the Codex limit resets."
- "Will my ChatGPT credits cover a Codex session that continues on an OpenAI API key?"
- "I switched from Codex to Antigravity CLI. How much did each program use today?"
- "Which day in the last 7 days cost the most at API prices? Break it down by project."
- "For the last 30 days, show cached input by model and flag any models missing a price."
- "What would last month's work have cost at API prices, by model?"
- "What did each of my projects cost at API prices this month, and with which models?"
- "How does this week compare with last week so far?"
- "How many hours did the agents work this week, and how much work did each of my prompts buy?"
- "Which project took the most agent time this month?"
- "How many pull requests were merged this month, and how long did they take?"
- "Why does the Today line on my start page show $3.10 when I am on a plan?"
- "Count my Ollama models as free in the cost estimates."
- "How much did Custom do this month, and with which models?"
- "Delete sessions after two years of inactivity instead of one."
- "Show my OpenRouter usage and costs without entering model prices."
- "Put a $5 spending cap on this session, and ask me at 30%, 60% and 90%."
- "Ask me when this session has used 30% of my Claude 5-hour window."
- "Set a daily budget of $20 across all my sessions, and move them to Quick when it is used up."
- "Set a monthly budget of $300 that asks me at 50% and 80%."
- "How much of today's budget have I spent?"
