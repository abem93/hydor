# Agents, accounts and models

Hydor runs several AI agents: Claude Code, Codex, Custom (the app's own agent, for any model) and other agents that speak ACP, such as Gemini CLI, OpenCode, Qwen Code, Goose, Grok Build or Antigravity CLI (Google's agent for your Google AI plan).

This topic explains:

- how the agents differ;
- how their programs install and stay current;
- how to sign them in, more than one account too;
- where Custom's models come from: OpenRouter, Ollama, Hugging Face models run on this computer, or any OpenAI-compatible endpoint.

![Picking the agent on the start page: Claude Code, Codex or Custom](images/agents-models.webp)

## Which agent should I use?

An agent is the program that does the work in a session: it reads your message, uses tools (files, commands, the web) and answers. The model is the AI behind it. Every agent here gets the same help from the app (web search, the browser, memory, skills, your connections), but they differ in where their models come from.

- **Claude Code** (Anthropic). Runs on your Claude plan, or bills an Anthropic API account. Its models are Anthropic's (Opus, Sonnet, Haiku). It has its own usage limits, which the [Usage page](/usage) shows.
- **Codex** (OpenAI). Runs on your ChatGPT plan. Its models are OpenAI's. It has usage limits too, shown on the Usage page. Codex comes with the app.
- **Custom**, the app's own agent. It runs the models of your Claude, ChatGPT and Grok plans (through the sign-ins of Claude Code, Codex and Grok Build), and any model you add in [Settings → Agents → Models](/settings?s=models):
  - models through OpenRouter;
  - models on this computer (with Ollama or vLLM);
  - any OpenAI-compatible endpoint.

  Use it for open models, cheaper models, or models that never leave your computer. See [Custom, the app's own agent](/guide/custom).
- **Agents that speak ACP**: Gemini CLI, OpenCode, Qwen Code, Goose, Kimi CLI, Auggie, Grok Build (xAI's coding agent, with its Grok models), Antigravity CLI (Google's coding agent, with your Google AI plan) and others, or a command of your own.
  - ACP (the Agent Client Protocol) is a common way for an app to talk to an agent program.
  - Each signs in once and uses its own models. Most sign in in their own program. Grok Build and Antigravity CLI sign in under [Settings → Agents → Accounts](/settings?s=accounts), where they are listed from the start: **Sign in** sets them up.
  - Since 18 June 2026, Gemini CLI no longer serves Google AI Pro and Ultra (or Gemini Code Assist for individuals): for those plans Google's terminal agent is Antigravity CLI (see [Antigravity CLI](#antigravity-cli)). Gemini CLI stays for a Gemini API key or a Gemini Code Assist Standard or Enterprise licence.

What each can do in the app:

| What | Which agents |
| --- | --- |
| Goals (the app keeps the agent working, round after round, until checks you agree hold; see [Goals](/guide/goals)) | Every agent: Claude Code, Codex, Custom and the other ACP agents |
| Forks (a copy of the session from an earlier reply) | Claude Code, Codex and Custom. Not the other ACP agents |
| **Continue in…** (hand the conversation to another agent), right from the session's **Model** picker or its menu (⋯) | From any agent to any other: Claude Code, Codex, Custom, Antigravity CLI, Grok Build or another added agent |
| Effort (how hard the model thinks) | Claude Code, Codex, Grok Build and Antigravity CLI, and any other ACP agent whose models offer it |
| More than one account, and switching accounts at a limit | Claude Code, Codex and Grok Build |
| Plan usage limits shown on the Usage page | Those three, and Antigravity CLI, whose limits are read when you look |
| Tiers, **Automatic** and a main agent that leads subagents on cheaper tiers (see [Tiers: a model for each kind of job](#tiers-a-model-for-each-kind-of-job)) | Claude Code, Codex, Custom, Grok Build and Antigravity CLI. A session of another ACP agent keeps its own model |
| Limit resets and API credit at a limit | Claude Code and Codex only |

Two more points:

- A `/goal` typed in a Claude Code or Codex chat is that program's own, simpler goal.
- Antigravity CLI has one sign-in only, and runs only in sessions you start and as a subagent: see [Antigravity CLI](#antigravity-cli).

## Pick the agent and model for a new session

On the start page (`/`), you choose the program under **Options** and the model directly in the message box.

1. Open **Options → Runs on**. The list shows:
   - **Claude Code** ("Anthropic · Claude plan or API key");
   - **Codex** ("OpenAI · ChatGPT plan or API key");
   - **Custom** ("Any model: OpenRouter, Ollama, vLLM");
   - every agent you added in Settings → More agents ("ACP agent · " and its command; Grok Build says "xAI · Grok plan or API key" and Antigravity CLI "Google · AI plan (Gemini)").

   At the bottom, **Link a subscription** opens Settings → Accounts, **Models for Custom** opens Settings → Models, and **Add or manage agents** opens Settings → More agents.

![The Runs on menu on the start page: Claude Code, Codex and Custom, where it runs, and Link a subscription, Models for Custom and Add or manage agents at the bottom](images/agents-models-runs-on.webp)

2. Click **Model** and pick one.
   - **Automatic**, at the top and picked to start with, lets the tiers choose: Best, and Max if the problem proves too hard (see [Tiers: a model for each kind of job](#tiers-a-model-for-each-kind-of-job)).
   - Under it the list shows only that agent's own models. The agent's default is marked "default".
   - Older versions of a model wait behind a line such as "2 older models"; click it to see them.
   - When there are more than eight models, a **Search models** box sits at the top: type a few letters and press Enter to take the first match.
   - When the agent did not start as the app asked for its models, the menu says so, with the agent's own words on why, and **Try again** asks again.
3. Under **Options** you find **Effort** (for agents and models that have it: Default, Low, Medium, High and so on; for Grok Build, see [Effort for Grok Build](#effort-for-grok-build)) and **Permissions** (what the agent may do without asking you). Shift+Tab in the message box switches permissions too.

The start page remembers what you picked for each place you work in (each project, each folder and **New task folder**), on every device: each program's model, effort and permissions come back there as you left them (see [What the start page remembers](/guide/sessions#what-the-start-page-remembers)).

An ACP agent other than Custom shows its **Model** and **Permissions** choices only after its first session: they list what the agent offered when it last ran. Grok Build and Antigravity CLI are the exceptions: their models (with the efforts each takes) and their permissions modes show as soon as they are set up, because the app asks their programs for the models and knows the modes.

With **Options** → **Confidential** on, **Runs on** is **Custom** and **Model** lists only the models on this computer or your private network, the best of them picked first: see [Keep a session confidential](/guide/sessions#keep-a-session-confidential).

On a phone, each of these menus opens as a sheet from the bottom of the screen.

## Switch models in the middle of a session

In a session, the model, effort and permissions sit under the message box. They are one chip that reads like "Opus 5.5 · High · Plan": click it for **Model**, **Effort** and **Permissions**.

Pick another model and the session carries on with it:

- Claude Code switches at once.
- Codex uses the new model from its next turn on.
- Custom uses it from its next step, even in the middle of a turn.
- Another ACP agent switches if it offers a choice of models.

The session's **Effort** works the same way. Pick one and the running agent uses it from its next turn on. If the model you switch to does not take the effort you had, the picker shows that model's default, and the model runs with that.

The model menu starts on the session's own agent's models, those of all its signed-in accounts together, since one plan may have a model another has not. A confidential session's lists only those on this computer or your private network.

In any other session (except a browser-only one), tabs at the top of the **Model** menu, and its **Search models** box, let you pick a model from another program too:

- The tabs are **Claude Code**, **Codex**, **Custom**, **Antigravity CLI**, **Grok Build** or any other added agent, just like the session's menu (⋯) → **Continue in**.
- Claude Code and Codex appear only when you are signed in to them.
- Picking a model from another program stages a hand-off: your next message continues in that program in the same session, with the conversation still visible.

A stopped session picks up again on the model it last used, unless you pick another one before you send.

## Effort for Grok Build

Grok's models take a reasoning effort, the same choice Claude Code and Codex give you:

- Grok 4.6 (and newer models that offer the same): **xhigh**, **high**, **medium** or **low**. **High** is the default.
- Grok 4.5: **high**, **medium** or **low**.

On the start page, pick **Grok Build** under **Options → Runs on**, then **Options** → **Effort**: it lists the efforts of the model you picked, with **Default**. They show as soon as Grok Build is added, even before its first session.

A running Grok Build session changes its effort in its own **Effort** picker (the chip under the message box), and an [app](/guide/apps) run takes one too. When you switch a session to a model that does not take the effort you had (xhigh on Grok 4.5), the picker shows that model's default, and that is what the model runs with.

It is not only for Grok: any other agent that speaks ACP and whose models offer efforts gets the same **Effort** choice.

## Tiers: a model for each kind of job

Agents pick models by tier instead of by name:

- **Quick**: small, very clear jobs whose result can be checked.
- **Standard**: clear tasks of medium size.
- **Best**: a session's main agent, which plans, leads subagents and checks their work.
- **Max**: the hardest problems.

Most of a job is clear parts that a cheaper model does well, so a session costs less this way without the result getting worse: the strongest model in the room still plans the work and checks it.

On the start page, **Model** opens on **Automatic**: the session starts on Best (the same **Automatic** starts a [scheduled task](/guide/tasks#model-effort-permissions-and-other-options)'s sessions, and an [app](/guide/apps) can think with a tier instead of a model by name).

- Its main agent hands clear parts to subagents on Standard and Quick.
- It may move itself to Max when a problem proves harder than Best can manage (a fix that has failed twice, a cause it cannot find, a proof). A line in the conversation says so, with why.
- A request is not sent to Max on its wording alone: Best solves most of what reads as hard, for less.

Pick a model by name instead and the session thinks with that one; its subagents still get tiers. An agent of yours can think with one tier instead (see [What an agent thinks with: tiers](/guide/agents#what-an-agent-thinks-with-tiers)).

[Settings → Agents → Models → Tiers](/settings?s=models&find=Tiers) says what each tier means for each program:

- A row for each tier, with a switch beside the group's title to pick the program: **Claude Code**, **Codex** or **Custom**, and **Grok Build** and **Antigravity CLI** once they are among your agents. With more than three, the switch has the group's first line to itself.
- In each row, a model and, for every program but Custom, an effort. A tier's (i) says more about it.
- A Claude Code or Codex you are not signed in to is greyed in the switch, with a row that says it is **Not set up** and a **Set up** button.
  - The section opens on the first program you can use.
  - The tiers saved for the one you are not signed in to stay as they are, for when you sign in.
- A tier you leave alone follows its program's newest model of that kind.
- **Back to the defaults**, in the **⋯** menu beside the title, puts them back, Custom's picks included.

![Settings, Models, Tiers: a row for each tier with its model and effort, a switch to pick the program, and the two Tiers in sessions switches](images/agents-models-tiers.webp)

To start, each program's tiers are:

| Program | Quick | Standard | Best | Max |
| --- | --- | --- | --- | --- |
| Claude Code | Haiku | Sonnet | Opus | The newest Fable |
| Codex | Luna | Terra | Sol | Astra |
| Grok Build | The newest Grok, low effort | The newest Grok, medium effort | The newest Grok, high effort | The newest Grok, xhigh effort |
| Antigravity CLI | Gemini 4 Hydrogen, low | Gemini 4 Neon, medium | Gemini 4 Neon, high | Gemini 4 Carbon, high |

What the table leaves out:

- **Codex**: on a plan without one of them, the nearest it offers, with more effort for the higher tier where two share a model.
- **Grok Build**: the efforts are as far as the model takes them. A mini model, where the plan has one, is Quick. One named Fast is never picked, since it is the same model at twice the price.
- **Antigravity CLI**: on a plan without one of them, the nearest it offers, with more effort for the higher tier where two share a model, and with Hydrogen alone all four at more effort each.
- **Custom**: its tiers fill themselves in, as the next part says.

### Custom's tiers

A tier of Custom you leave alone takes the newest model of its kind from the models Custom has. It looks in this order and stops at the first that has any:

1. Your Claude plan: Haiku for Quick, Sonnet for Standard, Opus for Best and the newest Fable for Max.
2. Your ChatGPT plan: Luna, Terra, Sol and Astra.
3. Your Grok plan's models: its newest Grok, and a mini one for Quick where there is one.
4. The models you added that are not on this computer (OpenRouter, an endpoint) whose names say one of those families.

```mermaid
flowchart TD
  A[A Custom tier you left alone] --> B{Claude plan signed in?}
  B -- Yes --> B1[Haiku, Sonnet, Opus and the newest Fable]
  B -- No --> C{ChatGPT plan signed in?}
  C -- Yes --> C1[Luna, Terra, Sol and Astra]
  C -- No --> D{Grok plan linked?}
  D -- Yes --> D1[Its newest Grok, and a mini one for Quick]
  D -- No --> E{An added model in the cloud whose name says a family?}
  E -- Yes --> E1[The newest of that kind]
  E -- No --> F[The tier stays empty until you choose]
```

- A model on this computer is never picked for you, because its name does not say how strong it is.
- A small model (Haiku, Luna) never becomes Best.
- With only small or local models the tiers stay empty until you choose, and a Custom session then keeps the model it picked.
- Once Best names a model, the start page offers **Automatic** for Custom, and its sessions lead subagents (Hydor subagents, as in every session).
- On the **Custom** tab you can name any of its models for a tier (see [Where Custom's models come from](#where-customs-models-come-from)).

### Tiers in sessions

Two switches in the **Tiers in sessions** group under the tiers say how sessions use them:

- **Lead with subagents** (on to start): a session's main agent is told to plan, hand clear parts to subagents on cheaper tiers and check their work, and a subagent asked for with no tier gets Standard. Off, agents work alone unless they choose otherwise, and the start page and the task form have no Automatic.
- **Max for hard problems** (on to start): a main agent on Automatic may move itself to Max when a problem proves too hard for Best. Off, sessions on Automatic stay on Best.

## Agent programs install and update themselves

Claude Code, Codex, Gemini CLI, Grok Build and the others are programs on this computer. You don't have to install them by hand. Antigravity CLI comes from Google's own installer, which signing in to it runs (see [Antigravity CLI](#antigravity-cli)). It updates itself.

Open [Settings → Agents → Accounts](/settings?s=accounts&find=Agent%20programs) and look at the **Agent programs** group. It lists Claude Code, Codex, Gemini CLI, OpenCode, Qwen Code, Auggie, Grok Build and the agents that need an ACP adapter, each with the version the sessions run and where it comes from:

- **your own install**: you installed it yourself (for Grok Build, also with xAI's own installer, which puts it in `~/.grok/bin`).
- **installed by the app**: the app installed it in its own folder.
- **comes with the app**: Codex ships with the app.
- **Not here: installs by itself when first used**: missing. Click **Install** to get it now.

![Settings, Accounts, Agent programs: each program with its version and where it comes from, and below them Update automatically with Check now](images/agents-models-programs.webp)

A row also says "… is out" when a newer version is out. Codex's row adds "yours in the terminal: …" when you have a Codex of your own too: the sessions run the app's, and a terminal runs yours.

A missing program also installs by itself the first time it is needed:

- Claude Code, when you sign in to it or start a Claude Code session.
- An ACP agent, when you add it in Settings → Agents → More agents or start a session with it.
- Grok Build, when you press **Sign in** for it.

The app installs them with npm into its own folder, so you need no administrator rights.

Goose, Kimi CLI and some other agents aren't in this list: install them yourself (Settings → Agents → More agents shows where to get them). Antigravity CLI isn't either: **Sign in** under Accounts installs it. An agent that needs an ACP adapter installs in two parts, the adapter and the agent itself; the list shows one row for both.

## Keep the agent programs up to date

With [**Update automatically**](/settings?s=accounts&find=Update%20automatically) on, the last row of **Agent programs** (it is on unless you turn it off), the app brings each agent program up to its newest version once a day. The first run comes about ten minutes after the app starts.

How each program updates:

- The copies the app installed update with npm, in its own folder. Codex switches to a copy newer than the one the app came with.
- Your own installs update with their own updater:
  - `claude update` for Claude Code;
  - `codex update` for Codex (the one your terminal runs);
  - `opencode upgrade` for OpenCode;
  - `grok update` for Grok Build.
- Gemini CLI, Qwen Code, Auggie, Grok Build or an agent with an ACP adapter that you installed with `npm install -g` update with npm, when your user may write to that folder. Anything installed another way is left for you to update the way you installed it.
- Claude Code follows its own release line: the stable one when its settings say `"autoUpdatesChannel": "stable"`, else the latest.
- If you turned Claude Code's own updates off with `DISABLE_AUTOUPDATER=1` (the Docker image does), the app doesn't update your Claude Code by itself either. **Update now** still does.

The app keeps a new version only once it works the way the sessions use it:

- Claude Code must answer as a session starts and list its models.
- Hydor checks the version of the Codex executable it will actually run, then verifies that it starts its app server and lists its models.
- The others must start and say their version.

None of this needs a sign-in or uses any of your plan. Each gets a minute to answer, and only time the computer is awake counts, so a Mac that goes to sleep in the middle of the check doesn't use the minute up.

One that is slow to answer the first time (a Mac looks a new program over before it first runs it) is started again with two more minutes, and fails only if it doesn't answer then either.

A version that fails is undone:

- A copy the app installed, or one of yours it updated with npm, goes back to the version before.
- For your own Claude Code, the sessions keep running the version before, which Claude Code's installer keeps beside the new one. The `claude` command in a terminal stays on the new one. The row says "… did not work here".
- A version that failed isn't tried again by itself, but the next one is, and **Update now** tries it again.

Under that row, it says when the app last looked, like "Up to date · checked 2h ago", with **Check now** to look again. When newer versions are out it says so, with **Update now** to install them all at once (there is no button per program); it shows which program it is updating while it works. The lines below say what the last update changed, like "Claude Code 2.1.308 → 2.1.316", or why a version could not be installed.

Sessions that are running carry on with the version they started with; new sessions use the new one. With **Update automatically** off, the app still looks once a day and shows what is out, but installs nothing until you click **Update now**.

## Sign Claude Code, Codex and Grok Build in

Claude Code and Codex need a sign-in before they can work, and so do Grok Build and Antigravity CLI: they are listed here from the start, so there is no need to add them in More agents first (see [Add Gemini CLI, OpenCode and other ACP agents](#add-gemini-cli-opencode-and-other-acp-agents)).

Open [Settings → Agents → Accounts](/settings?s=accounts). On a phone, Settings is a list of sections: tap **Accounts** under Agents; the title at the top takes you back.

![Settings, Accounts: Claude Code, Codex, Grok Build and Antigravity CLI, each with its signed-in accounts, plan and a Sign in or Switch account button](images/agents-models-accounts.webp)

The **Accounts** group lists Claude Code, Codex, Grok Build and Antigravity CLI in that order, each with all its accounts: its own (the one the program in a terminal is signed in to) and the ones you added.

- Its (i) says each row is an agent's sign-in, which its sessions use; that signing in to one adds it to the agents you can start a session with; and that you can add another subscription, a work and a personal one say: each session starts on one with usage left, or on the one you pick.
- The accounts are all equal; the signed-in ones are listed first.
- Each shows its email, plan and sign-in method, or in red "Not signed in" or what went wrong.
- A Grok Build or Antigravity CLI that is not linked yet says "xAI · Grok plan or API key" or "Google · AI plan (Gemini)", with a **Sign in** button.
- A program's own account that is signed out while another of its accounts is signed in says quietly "Not signed in, and not needed: sessions use your other accounts".

To sign in:

1. Click **Sign in** next to the agent.
2. Pick how:
   - Claude Code: **Claude subscription** (your Claude plan) or **Console (API billing)** (an Anthropic API account).
   - Codex: **Device code** or **Browser redirect**.
   - Grok Build: nothing to pick, it always signs in with a code.
3. Click **Get sign-in link**.
4. Follow the steps the dialog shows:
   - Claude Code: open the link (**Open sign-in page**), approve access in your browser, then paste the code the page shows into **Paste the code from the page** and click **Finish sign-in**.
   - Codex, Device code: open the link on any device, sign in to ChatGPT and enter the one-time code shown in the dialog. The dialog notices by itself when you are done.
   - Codex, Browser redirect: after you sign in, your browser tries to open a "localhost" page and fails. Copy that page's address, paste it into **Paste the localhost address from your browser** and click **Finish sign-in**.
   - Grok Build: you get a link and a one-time code. Open the link on any device, sign in with your Grok account and confirm the code (**2. Confirm this code**). Nothing is pasted back: the dialog notices by itself when you are done.
     - When Grok Build is not on this computer, the dialog first says "Installing Grok Build first: this takes a minute or two."

When it works you see "Claude Code is signed in" (or Codex, or Grok Build). If it fails, the dialog says why; click **Try again**. When you signed in to Grok Build or Antigravity CLI from a terminal before, **Sign in** only links it ("Already signed in"). A finished sign-in adds the agent to those you can start a session with.

Antigravity CLI, Google's agent for your Google AI plan, has an **Antigravity CLI** row of its own in the same group. Its sign-in works the same way, with a code to paste back, and installs Google's program first when it is not here: see [Antigravity CLI](#antigravity-cli).

Once signed in, the button reads **Switch account**: it starts the same sign-in for another account (for Grok Build, a new code). **Sign out** is in the row's **⋯** menu: it signs the program out on this computer, for every terminal and editor that uses it, after you confirm.

If you start a Grok Build session while it is signed out, the new session's page says "Grok Build is not signed in. Sign in, and the session starts." and opens the sign-in; once you finish it, the session starts.

When Grok Build is signed out in the middle of a session, a banner above its message box asks you to sign in, and the session continues once you have (see [When an account is signed out](#when-an-account-is-signed-out)). An xAI API key in `XAI_API_KEY`, in the agents' environment, works for Grok Build instead of a subscription.

The welcome tour (from **Help** on the rail) asks which agents and models you want to use (Claude, ChatGPT, Grok and Google AI (Gemini) among them) and walks you through these sign-ins too, in one step.

## Add a second account (work and personal)

You can sign in more than one Claude Code, Codex or Grok Build account, for example a work plan and a personal plan. Hydor starts each session on the one with the most usage left, or on the one you pick.

1. Open [Settings → Agents → Accounts](/settings?s=accounts&find=Accounts).
2. Click **Add an account**, beside the title of the **Accounts** group.
3. Choose **Claude Code**, **Codex** or **Grok Build** (Antigravity CLI is never offered: it has one sign-in only, see [Antigravity CLI](#antigravity-cli)), type a name (up to 40 characters, like "Work" or "Personal") and click **Add and sign in**.
4. The sign-in dialog opens for the new account. Sign in as described above.

What an added account shares and keeps apart:

- Each added account signs in on its own and keeps its own session history.
- Your settings, instructions, skills and plugins are shared with the program's own account, so changes apply to both.
- For Claude Code, a folder you trusted with its own account is trusted with an added account too, so the folder's own permission rules apply in its sessions.
- Its sessions also get the MCP servers you added to Claude Code, for all your work and for the folder. A server you sign in to in the browser still needs that sign-in for each account.
- Two accounts of the same agent can't have the same name.
- An added Grok Build account has a folder of its own with its sign-in and Grok's own session history. It shares Grok Build's own settings: its config, rules (`AGENTS.md`), skills, plugins and MCP sign-ins.

Each added account has its own row, with **Sign in** or **Switch account**; its **⋯** menu has **Sign out**, **Rename** and **Remove**:

- **Rename** asks for a new name.
- **Sign out** signs the account out. A session that runs as it moves to another account with your next message (with **Switch accounts at a limit** on), or can't work until the account signs in again.
- **Remove** takes the account out of the app. Its sessions leave the list, but their history stays on disk, unless you also tick **Also delete its sign-in and the history of its sessions**. You can't remove an account while sessions are running as it: stop them first.

The [Usage page](/usage) shows a card for every added Claude Code, Codex or Grok Build account, with its own limits.

## Pick the account a session runs as

When the agent you picked has two or more accounts to pick from, the start page's **Options** shows an **Account** row (a program's own account that is signed out is left out once you have added another). Click it:

![The Account row on the start page: Automatic, then each account with how much of its usage is used, and Manage accounts](images/agents-models-account-pick.webp)

- **Automatic** ("Whichever has the most usage left") is the first row and the default. Hydor starts each session on a signed-in account with usage left for its model, the least used first.
  - Sessions at work count a little, so sessions you start together are spread over your accounts.
  - Accounts on a plan come first, then free plans, then accounts with no plan limits (billed by use).
  - An account that is signed out is never used, nor one whose plan turned the model away.
  - When every account is at its limit, the session starts on the one that resets first (a Claude Code session can go on with API credit instead, see below).
- Each account has a line under its name: how much of its usage is used ("49% used"), "At its limit · resets in 2 days", "No plan limits", or "Not signed in" (you can't pick that one).
  - A program's own account is named by its email, or "Claude Code's own account" while its email is not known.
  - The others have the names you gave them.
- **Manage accounts** opens Settings → Agents → Accounts.

Pick an account and new sessions of that agent start there, as long as it can take them; the start page remembers it, the same in every place. When it is signed out or used up, another takes over (with **Switch accounts at a limit** on, below). With that setting off there is no **Automatic**: a session starts on the account you picked, else on the first one that is signed in, and stays there.

Hydor subagents are on Automatic too, and so is work that starts by itself, such as scheduled tasks. When you picked an account for a session, the Hydor subagents it starts on its own program run on that one.

Once its agent has two or more accounts, a session shows its account's name, with a person icon, at the top of the session. If that account hits a usage limit, the limit notice above the message box is about that account. On the start page, the notice shows on Automatic only when every signed-in account is at its limit, and is about the one that comes back first; signed-out accounts don't count.

To move a session to another account yourself, click the session's own **Account** chip and pick one (it lists the accounts, without Automatic). This works for Claude Code, Codex and Grok Build sessions, and takes effect from your next message. A Grok Build session's Grok history moves with it; if Grok can't reopen it under the other account, it starts afresh there, with a note.

## Give an account environment variables (a proxy)

An agent program starts with the environment of your login shell, which Hydor reads once with `bash -lic`. Some setups need more: Codex behind a local proxy needs `https_proxy`, `http_proxy` and `all_proxy` set, as you would `export` them in a terminal before running `codex`. Give the account those variables:

1. Open [Settings → Agents → Accounts](/settings?s=accounts&find=Accounts).
2. Under the account's row, click **Environment variables**. Every account has one: the program's own sign-in and each added account. The box is there as soon as the page opens, while the rows still show a spinner for their sign-in check, so you can set a proxy before that check ends (behind a proxy it can take up to a minute).
3. Type one `NAME=value` per line, like `https_proxy=http://localhost:7890`. Blank lines and lines that start with `#` are ignored, and `export ` in front of a line or quotes round a value are fine.
4. Click **Save**. A line that isn't `NAME=value`, or a name Hydor refuses, shows its message under the box.

What to know:

- **They apply to sessions started after you save.** A session that is running keeps the environment it began with. The account's idle program (the one that reads its models and usage) starts again with them, and the row's sign-in is checked again at once (a spinner shows on the row while it is).
- **A network error opens the box for you.** When a row's sign-in check fails like a missing proxy (a timeout, a refused connection, a name that can't be resolved), the row says "Can't reach the network. Behind a proxy? Set it in Environment variables below." and its box is open. Claude Code's "Could not read Claude Code sign-in status" doesn't say why it failed, so there the line only asks "Behind a proxy?".
- **Before the first sign-in** the same box is in the sign-in dialog (**Sign in**, or **Add an account**): a folded **Behind a proxy?** section that saves the same variables for that account, before you ask for the sign-in link.
- **They come after your login shell's environment**, so a variable here wins over the same one there. The account's own folder variables (`CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `GROK_HOME`) are never changed.
- **Limits.** At most 50 variables per account, names of letters, digits and `_` (not starting with a digit), values up to 4,096 characters without a line break. Names Hydor sets itself are refused: `PATH`, `HOME`, `USER`, `SHELL`, `CODEX_HOME`, `CLAUDE_CONFIG_DIR`, `GROK_HOME`, `ANTHROPIC_API_KEY` (Hydor uses it for API credit) and anything starting with `HYDOR_`.
- **A proxy keeps this computer out of it.** When `http_proxy`, `https_proxy` or `all_proxy` (in lower or upper case) ends up set for an account, Hydor adds `localhost`, `127.0.0.1` and `::1` to `no_proxy` and `NO_PROXY` (after what you wrote, none twice), so the agent still reaches Hydor's own tools.
- **Hydor's own requests for the account use the proxy too**: Custom's requests to your ChatGPT plan's models, checking an Anthropic API key, reading Claude Code's limit resets. They go through an `http://` or `https://` proxy (with a user and password if the address has them), and skip hosts that `no_proxy` names. A `socks5://` proxy works for the agent program itself, which gets the variable as you wrote it, but not for these requests, which then go direct.
- **A proxy for everything Hydor itself requests** (model lists, OpenRouter, web search, reading pages…) goes in `~/.config/hydor.env` (`%USERPROFILE%\.config\hydor.env` on Windows), the file the service and the desktop apps read: `https_proxy=http://localhost:7890`, `http_proxy=…` and, for hosts that should go direct, `no_proxy=…`, one per line. Restart Hydor afterwards (quit and reopen the desktop app). Starting Hydor from a shell that exports them works too. `localhost`, `127.0.0.1` and `::1` always stay direct, an account's or endpoint's own proxy comes first for its requests, and a `socks5://` proxy isn't used for these requests. Agent programs don't get these variables: they use the account's variables above.
- **Your login shell is read with bash.** What you `export` in `.zshrc` or in fish's configuration isn't seen, so put it here, or in `~/.bashrc` or `~/.profile`.
- **Values show in the box** to anyone who can open Settings, so a proxy's password does too.

## Use all your accounts: switch at a limit

With two or more accounts for the same agent, the app uses them all: new sessions start on one with usage left, and when an account runs out, your work carries on with another.

Open [Settings → Agents → Accounts](/settings?s=accounts&find=Switch%20accounts%20at%20a%20limit) and find **Switch accounts at a limit**, in the **At a usage limit** group under **Accounts**.

![The At a usage limit group in Settings, Accounts: the switches Switch accounts at a limit and Use API credit at a limit](images/agents-models-limit.webp)

- It shows as soon as you have added any account, Grok Build's included.
- Its (i) says that new sessions start on whichever account has the most usage left, and that when a session's account runs out of usage or is signed out, the session moves to another of that agent's accounts with usage left and carries on.
- It is on from the start, and it works while no browser is open.
- Turn it off there if you would rather pick the account yourself: then there is no **Automatic**, and no session changes accounts by itself.

This is what happens when a session's account hits a limit:

```mermaid
flowchart TD
  A[A turn stops because the session's account hit its usage limit] --> B{Is Switch accounts at a limit on?}
  B -- No --> Z[The session stays on its account]
  B -- Yes --> C{Does another signed-in account of that agent have usage left for the model?}
  C -- Yes --> D[The session moves to the least used one, with all its history, and carries on]
  C -- No --> E{Claude Code, with Use API credit at a limit on?}
  E -- Yes --> F[The session carries on billed to an API key]
  E -- No --> G{Is Resume after usage limits on?}
  G -- Yes --> H[It continues on the account that resets first]
  G -- No --> I[It waits until you resume it]
```

### What happens when an account runs out

- When a turn stops because the session's account hit its usage limit, the app picks another signed-in account of the same agent that still has usage (the least used one) and moves the session there with all its history.
  - It sends "… reached its usage limit, so this session now runs on …. Continue where you left off."
  - A short note at the bottom of the screen says which account it moved to.
- All of a program's accounts count, its own and the ones you added. Claude Code accounts take over from Claude Code accounts, Codex from Codex, Grok Build from Grok Build. Antigravity CLI has no other accounts to move to, so this never applies to it (see [Antigravity CLI](#antigravity-cli)).
- A goal the app drives is the app's, so it keeps going on the new account. A goal typed as `/goal` in Codex moves with the session and keeps going.
- Sessions open in VS Code or a terminal stay on their account.
- Limit resets (Codex reset credits, Claude reset grants) and API credit are still for Claude Code and Codex only.

Subagents:

- The subagents a Claude Code session runs in the background carry on too. Those still working when the limit hits stop at their next step with their work kept, and the app waits for them (two minutes at most) before it moves the session. The message then names them, and the agent continues each one where it stopped.
- If only the subagents hit a limit (one for their model alone), the session moves once its turn has ended and none of them is still working.
- Hydor subagents (the sessions an agent starts to do part of its work) are sessions of their own, so each one moves by itself when a limit stops its turn. The agent that started it hears that it carries on, not that it failed, and gets its reply when it finishes.

### What counts as a limit

- What counts is the usage left for the model the session runs. A limit of one model alone, such as a weekly limit for Fable, holds back only sessions on that model: a session on Sonnet or Opus still moves to an account that has used up only its Fable share.
- An account whose plan doesn't include the session's model is passed over for it (Claude Code says the model "requires usage credits", as Fable does on a Pro plan). The session moves to an account whose plan includes the model, or waits for the first of those to reset, and the note says "…'s plan does not include …".
- A Grok Build account is at its limit when its plan's usage for the period (a week, as a rule) is used up and it has neither prepaid credits nor pay as you go left.
  - The session then moves to another signed-in Grok account with usage left (the least used one) and continues with "… reached its usage limit, so this session now runs on …".
  - A short rate limit (a burst of requests) moves nothing: it passes by itself.
  - The limit notice above the message box shows for Grok sessions too.

### A subscription billing problem

If Claude Code stops your request because of a subscription billing problem (it can't use the account's subscription, usually because a payment is past due), the turn is marked as failed, and that account is passed over from then on, also after a restart: no session moves to it or starts on it.

- It is used again once its usage shows its plan's limits again (after you pay or renew), once a turn on it gets through, or when you sign in to it again or pick it for a session. Otherwise it is tried again after a day at most.
- With **Switch accounts at a limit** on, Hydor continues your last request on another signed-in Claude subscription whose usage shows room for the model.
- When none has room, the session continues by itself on the first account back, with **Resume after usage limits** on, and its notice says when. The agent that started a Hydor subagent hears that it carries on, not that it failed.
- If Hydor can’t switch, the billing error stays visible in the session.

### When every account is at its limit

Nothing moves (unless **Use API credit at a limit** is on, below, for Claude Code). With **Resume after usage limits** on, the session continues when the first account resets, on that account. The limit notice on the start page then names that account and when it resets ("Work resets first, in 3 h 36 min"). This holds for Grok Build sessions too. More in [Usage, limits and costs](/guide/usage#continue-sessions-automatically-after-a-limit).

### When several sessions wait

- Just after an account's limit resets, the app reads its usage again before deciding where a waiting session goes, so the session moves there at once instead of being sent on to the account it is still at the limit of.
- Sessions that move by themselves go one at a time: when an account has usage again while several sessions wait, each moves only once what the one before it cost shows in that account's usage.
- Once the sessions moved there have used about half the room the account had when the first of them came, it takes no more while they work, so they have room to keep going.
  - The others wait for the next account back, and their notice says why ("Work 3 still has usage left, kept for the 4 sessions that moved there.").
- A message you send to a waiting session, or a new session you start, is never held back by this.

### When a session can't move, and new messages

- If a session can't be moved, a short note at the bottom of the screen says why, and the session stays on its account: with **Resume after usage limits** on, it continues when that account resets.
- A copy of the session's history that an earlier move left in the other account doesn't block the move: the history replaces that copy, and anything in the copy that differs goes to **Trash** on the Files page.
- A new session on an account you picked that is at its limit or signed out starts on one with usage left instead (when none has any left, on the one that resets first, so its notice says when it continues there).
- A message you send to a session whose account is at its limit or signed out moves the session first, so the message isn't turned away; so does a fork.
  - With your message, the agent learns that it now runs on an account with usage left, so it doesn't wait for the old account's reset.
  - It also learns which of its subagents can go on.

### Quick questions

The app's own quick questions to Claude Code or Codex (the helper model on **Automatic**, an app's quick model steps, commit messages, pull-request descriptions, command suggestions) ask your signed-in accounts with usage left first, and go on to the next when one can't answer. When neither Claude Code nor Codex can answer, one of your Custom models steps in (see [When an account is signed out](#when-an-account-is-signed-out)).

## When an account is signed out

An account of Claude Code, Codex or Grok Build can get signed out: its sign-in ended or was revoked, and the program says "Not logged in · Please run /login" or "401 Unauthorized". Hydor reads this from the program itself (its status and its usage), so it knows before a message is turned away.

- A signed-out account is passed over until it is signed in again, here or in a terminal (the app notices within a few minutes while it is open).
- A revoked sign-in can still look signed in to the program: when it is refused, the account is passed over for 15 minutes, then tried again.
- The app works around it where it can, and asks you to sign in again only when nothing else could do the job.
- For a Claude Code or Codex you never signed in to here, it asks you to sign in, without "again", and Hydor does not start its sessions or its Hydor subagents: it says why instead.

### Grok Build and Antigravity CLI sessions

When one of them is turned away for its sign-in in the middle of a turn, the session stops, and a banner above its message box says "<account> is signed out" with a **Sign in** button; once you are signed in, it continues by itself.

- An Antigravity CLI session does so only when you finished the sign-in yourself, in the prompt’s dialog or in Settings. When Hydor only notices a sign-in, the prompt goes and the session says "Antigravity CLI works again. Send a message to continue.", as Hydor sends Antigravity CLI no message you did not send.
- Antigravity CLI has no other account to move to, and its row in Accounts shows it signed out. A Grok Build session can also move to another signed-in account with your next message, with **Switch accounts at a limit** on.
- If you start a session while its account is signed out, the new session's page says "Antigravity CLI is not signed in. Sign in, and the session starts." (or Grok Build) and opens the same sign-in; once you finish it, the session starts. Close the sign-in instead and your message waits in the start page's box.

### What happens to your sessions and background work

- **Your sessions.** When a session's account is signed out, and [Switch accounts at a limit](/settings?s=accounts&find=Switch%20accounts%20at%20a%20limit) is on (it is from the start), the session moves, with all its history, to another signed-in account of the same agent that has usage left.
  - A message you send, or a fork, moves it first, so it isn't turned away. After a Claude Code or Codex turn that was turned away, the session moves and carries on there.
  - A short note at the bottom of the screen says "<session>: <account> is signed out, so it continues on <other account>", and the agent is told "… is signed out, so this session now runs on …. Continue where you left off."
- **When a session can't move.** With **Switch accounts at a limit** off, or when no other account of that agent has usage left, the session stops.
  - A banner above its message box says "<account> is signed out" and "This session continues once you sign in again.", with a **Sign in** button.
  - Once you are signed in again, here or in a terminal, the session continues by itself, and the agent is told "Signed in again. Continue where you left off."
- **Background work.** The small jobs of the [helper model](/settings?s=models&find=Helper%20model) on **Automatic** (session titles, memory notes, shortening [your profile](/guide/memory#your-profile), an app's quick model steps, commit messages, pull-request descriptions…) pass over a signed-out account.
  - Claude Code's signed-in accounts are asked first, those with usage left before those at a limit, then Codex's in the same way. A program you are not signed in to is not started at all.
  - When neither Claude Code nor Codex can answer (signed out, at a limit or not installed), one of your **Custom** models does the job.
  - It is the one the **Quick** tier of Custom names in [Settings → Agents → Models → Tiers](/settings?s=models&find=Tiers) (then **Standard**, and for the rare bigger jobs **Best**, then **Max**), or else the cheapest model you added (a model on this computer counts as free).
  - The models of a linked Grok plan count too, as they answer through Grok Build, another program than those two, so with only a Grok plan linked this work runs on it.
  - At most two are tried. What it costs counts like any Custom model's use.

### The prompt to sign in

Only when nothing could do the work and an account was signed out, a card shows on every page, at the bottom right (above the message box on a phone).

- Its title is "Sign in to Claude Code again" (or Codex, Grok Build or Antigravity CLI; "Sign in to Claude Code" when you never signed in to it here).
- Under it is "<account> is signed out." (the account's name or email, or "Claude Code's own account"), and why it asks: "Background work needs it (shortening your profile), and no other account or Custom model could do it." or, for a session it stopped, "… continues once you sign in."
- **Sign in** opens the same sign-in dialog as [Settings → Agents → Accounts](/settings?s=accounts).
- **Not now** hides the card for an hour; a session that stops because of it shows the card again, and the banner in that session stays. While a session it stopped is on screen, the banner above its message box asks instead, and the card keeps out of its way.
- At most two cards show at once, then "+N more" takes you to Settings → Agents → Accounts.
- A card goes away once the account is signed in again, from the card, from Settings or in a terminal (the app notices within a few minutes while it is open).
  - An Antigravity CLI sign-in made in a terminal is not noticed that way: use **Sign in** on the card.
  - It also goes once background work gets done again another way (another account or a Custom model answers).
- When both Claude Code and Codex are signed out, only Claude Code, which answers first, is asked about.

Your profile shows it too: when shortening it failed because an account is signed out, the reason under it says so ("Your Claude Code account “Work” is signed out, and no other account or Custom model could do this: sign in again (Settings → Agents → Accounts).", or "Claude Code is signed out, and no other account or Custom model could do this: …" for the program's own account while its email is not known) and the card appears.

### When Google asks you to verify the account

Google can ask for this before Antigravity CLI works again. Its sessions still open, but a message gets only "Verification Required" back. Hydor then reads your plan's usage once with Antigravity CLI, which is where Google's page comes from, and asks you in the session.

- A banner above its message box says "Google asks you to verify this account before Antigravity CLI works again." and "This session continues once you have.", with **Verify your account**, which opens Google's page, and **Check again**.
- On other pages a card says the same, with **Not now** as well.

- Once you have verified the account, press **Check again** on the prompt: when Antigravity CLI works again, the prompt goes and the session continues at once, and the agent is told "Account verified. Continue where you left off."
- A check elsewhere (opening the [Usage page](/usage), its **Refresh** or the **Check again** on its card) only clears the prompt, and the session says "Antigravity CLI works again. Send a message to continue."
- While Google still asks, a note says "Google still asks you to verify this account".
- Signing in again, with another account for instance, clears the prompt too, and the session continues.

## Use API credit when every account is at its limit

If you have an Anthropic API key (from [console.anthropic.com](https://console.anthropic.com) → API keys), your Claude Code sessions can carry on with it when every Claude Code account is at its usage limit, instead of stopping. It costs money: the session is billed by Anthropic at API prices for as long as it runs this way, not covered by your subscription.

1. Open [Settings → Agents → Accounts](/settings?s=accounts&find=Use%20API%20credit%20at%20a%20limit). On the row of a Claude Code account in **Accounts** (the program's own account, or one you added), click **⋯** and then **Add API key…**.
2. Paste the key in **Anthropic API key** and click **Save key**. The app checks it with Anthropic and keeps it encrypted on this computer. The row then shows an **API credit** tag. **Change API key…** replaces it and **Remove API key** deletes it.
3. Turn on **Use API credit at a limit**, in the **At a usage limit** group. It shows once Claude Code is signed in or you have added a Claude Code account.
   - Its (i) says that when every Claude Code account is at its usage limit, sessions carry on billed to an account's Anthropic API key instead of stopping.
   - It also says that the setting is off until you turn it on.

What happens then:

- When a Claude Code session's account hits its usage limit, the app first tries what **Switch accounts at a limit** does: another account with usage left. Only when none has any left, and the setting is on, the session carries on billed to the API key.
- The session stays on its own account, so its history does not move. If that account has no key, the key of another Claude Code account is used.
- The session shows an **API credit** tag next to its account at the top. Hover over it to see why.
- When a plan has usage again, the session goes back to it after its next turn ends: to its own account, or to another with usage left. You don't have to do anything.
- If the app can't read an account's usage, it never moves your work to API billing.
- Codex is not affected: it has no API credit.

## Add Gemini CLI, OpenCode and other ACP agents

Open [Settings → Agents → More agents](/settings?s=agents&find=Agents%20that%20speak%20ACP).

![Settings, More agents: Your agents (Custom and the ones you added) and the Agents that speak ACP you can add](images/agents-models-more-agents.webp)

- **Your agents** (they show next to Claude Code and Codex when you start a session) lists Custom first, then the agents you added. Each shows a check when its program is installed here, or a cross and "not installed".
- **Agents that speak ACP** (install one, sign in once in its own CLI, then add it here) lists the known ones you haven't added yet: Gemini CLI, OpenCode, Qwen Code, Goose, Kimi CLI, Auggie, Grok Build, Antigravity CLI and others.
  - The installed ones come first.
  - A row that says "Not installed" says how to get it.
  - The list shows the first few that are not installed; **Show all** shows the rest.

To add one:

1. Click **Add** at the end of its row. The button stands out when the program is already installed.
2. If the app knows how to install it (Gemini CLI, OpenCode, Qwen Code, Auggie, Grok Build and the agents that need an ACP adapter), it installs it now, in the background. Goose, Kimi CLI and the others you install yourself, with the command or address in their row. Antigravity CLI is installed when you sign in to it.
3. Sign in once in the agent's own program: open the [Terminal](/terminal), run its command (for example `gemini`) and follow its sign-in. If you skip this, a session tells you: "Gemini CLI is not signed in. Run gemini once in a terminal and sign in there, then try again."
   - Grok Build and Antigravity CLI are the exceptions: they sign in under [Settings → Agents → Accounts](/settings?s=accounts).
   - After **Add** of either, the note at the bottom of the screen has a **Sign in** button that leads there.

Gemini CLI is for a Gemini API key or a Gemini Code Assist Standard or Enterprise licence; its preset here starts it with `--acp`. Since 18 June 2026 it no longer serves Google AI Pro and Ultra (or Gemini Code Assist for individuals): use Antigravity CLI for those plans.

The agent now shows in the start page's **Options → Runs on** list.

To change an added agent, click **Edit**. To take it out, open its **⋯** menu, choose **Remove** and confirm: its sessions stay listed, but continuing them needs the agent set up again. Custom is built in: its row says "Built in: models from OpenRouter, Ollama and vLLM, in Settings → Models" and has a **Models** button instead of Edit and Remove.

### Grok Build

**Grok Build** is xAI's coding agent (the `grok` program). Press **Sign in** on its **Grok Build** row under [Settings → Agents → Accounts](/settings?s=accounts), and that is all (**Add** in its row here works too).

- The app installs it from npm (`@xai-official/grok`) the first time it is needed, or uses one that is already here, including one from xAI's own installer in `~/.grok/bin`.
- It then shows under **Agent programs** and is kept up to date with the others.
- Hydor runs it over ACP, with the app's own tools, approval cards and Grok's models.

**Permissions.** A session has **Ask**, **Accept edits** and **Bypass** under **Options**, as Claude Code's does (see [What each permissions mode means](/guide/sessions#what-each-permissions-mode-means)).

It signs in differently from the other ACP agents: not in the Terminal, but under [Settings → Agents → Accounts](/settings?s=accounts), where its **Grok Build** row is there from the start (see [Sign Claude Code, Codex and Grok Build in](#sign-claude-code-codex-and-grok-build-in)). You can add more Grok accounts there too.

### Antigravity CLI

**Antigravity CLI** is Google's coding agent for the terminal (the `agy` program), and the one that works with your Google AI plan. Since 18 June 2026 Gemini CLI no longer serves Google AI Pro and Ultra (or Gemini Code Assist for individuals). Gemini CLI stays for a Gemini API key or a Gemini Code Assist Standard or Enterprise licence.

**Installing it.**

Google asks that other apps do not bundle or change the program, and that it is installed with Google's own installer. So the app comes without it, and when `agy` is not on this computer, **Get sign-in link** on the **Antigravity CLI** row in [Settings → Agents → Accounts](/settings?s=accounts) first runs Google's installer, as it is, in the background: "Installing Antigravity CLI first, with Google’s installer: this takes a minute or two."

- There is nothing to open or type. It puts `agy` in `~/.local/bin` (on Windows in `%LOCALAPPDATA%\agy\bin`), and closing the dialog leaves it to finish.
- When it can't, the dialog says why and shows the command to run yourself; **Google’s page**, in the dialog, says more. Its row in [Settings → Agents → More agents](/settings?s=agents&find=Agents%20that%20speak%20ACP) shows the command too.

On macOS and Linux, the command is:

```
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

On Windows, in PowerShell:

```
irm https://antigravity.google/cli/install.ps1 | iex
```

It updates itself, so it is not among the **Agent programs** the app keeps up to date.

**Sign in.**

[Settings → Agents → Accounts](/settings?s=accounts) shows an **Antigravity CLI** row from the start, with a sign-in of its own (when you already signed in to `agy` in a terminal, **Sign in** only links it, and a finished sign-in adds it to the agents you can start a session with):

1. Click **Sign in**, then **Get sign-in link**. If Antigravity CLI is not installed yet, that takes a minute or two first.
2. Click **1. Open this link**: it is Google's sign-in page. Sign in with your Google account, a personal one with Google AI Pro, Ultra, Plus or Antigravity's free plan. The page then shows a code.
3. Paste the code into **2. Paste the code from the page** (or the whole address of the page you land on) and click **Finish sign-in**.

The row then shows the email, and the plan (Google AI Pro, say) once a session has opened.

- **Sign out**, in the row's **⋯** menu, signs Antigravity CLI out on this computer, for every program that uses it.
- In the terminal app, `hydor accounts sign-in antigravity` does the same sign-in.
- If you start a session while it is signed out, the new session's page offers the sign-in and starts the session once you finish it; one signed out in the middle of a session asks you to sign in there.
- Google may also ask you to verify the account before the program works again (see [When an account is signed out](#when-an-account-is-signed-out)).

**Models and effort.**

On the start page and in a session, **Model** lists Antigravity CLI's own models (Gemini 4 models, Claude models and others your plan offers) and **Effort** (in **Options** on the start page) the thinking levels of the one you picked, such as low, medium, high and xhigh.

- Google's Orchestrators (a model that plans, paired with Hydrogen that does the work) are left out of the menu: the [tiers](#tiers-a-model-for-each-kind-of-job) do that with subagents you can see, open and stop. A session that runs on one keeps it.
- **Permissions** has **Ask**, **Accept edits**, **Auto**, **Plan** and **Bypass**, as Claude Code's does: in **Bypass** it never asks (see [What each permissions mode means](/guide/sessions#what-each-permissions-mode-means)).
- Its approval cards work as for other ACP agents, and the app's own tools (search, pages, subagents) run without asking, as in Claude Code and Codex.
- Antigravity CLI shows its model only part of a long list of tools, so Hydor gives it the main ones directly (subagents, web search, the browser and computer use among them) and one more, `call_tool`, that reaches all the others.

**Automatic and subagents.**

**Model** opens on **Automatic**, as for Claude Code and Codex: a session you start thinks with Best (Gemini 4 Neon at high to start), hands clear parts to Hydor subagents on Standard (Gemini 4 Neon at medium) and Quick (Gemini 4 Hydrogen at low), and may move itself to Max (Gemini 4 Carbon at high).

Its subagents run on Antigravity CLI too, with your plan and in the session's own permission mode: they ask you before commands when it does, and never in **Bypass**. Their replies come back to it by themselves. When the plan's limit has stopped it, they wait in the queue above the message box until you press **Resume**.

**What Google's terms mean here.**

Since 30 November 2026, [Google's terms](https://antigravity.google/terms) (point 6) allow running the unmodified Antigravity CLI inside another app's interface (over ACP, as Hydor does), as a subagent of another agent, and headless. They do not allow its sign-in in other software, the program as a raw model behind another agent, or sharing or pooling a plan among people: Google can then suspend Antigravity access (you can appeal, and the Google account is not affected).

Once it is set up, the app says under its row: "Google allows Antigravity CLI in other apps’ sessions and as a subagent. Hydor keeps it to sessions you start and their subagents, on one sign-in: no schedules, nothing else that starts by itself." In Hydor that means:

- **One sign-in only.** Google does not support switching between accounts, so you can't add more Antigravity CLI accounts: **Add an account** does not offer it, and **Switch accounts at a limit** never applies to it.
- **Sessions you start, and their subagents.**
  - The start page, the terminal app, a chat app (Telegram and the like) and hands-free voice can start one, and it can be another model of an [arena](/guide/research#compare-models-in-the-arena) match you start.
  - An Antigravity CLI session leads subagents of its own; a session on another program hands it a part only when you ask for it by name ("let Antigravity CLI review this").
  - A schedule, an [app](/guide/apps) run or anything else that starts by itself is refused: "Antigravity CLI runs in sessions you start and as a subagent in them, not in work that starts by itself (schedules, apps): Hydor keeps your Google AI plan to what Google’s terms name. Pick another agent for this."
- **No messages of the app's own, but for its subagents' work.** What a session's agent asked for there is sent by itself: the brief and the messages its subagents get, the replies they send back, and the notice that runs it started in Experiments have ended, so it carries on with what it waited for.
  - Google's terms name both apps over ACP and subagents as allowed; before they were rewritten, Google's staff had called such replies out of bounds on a personal plan ([their answer on GitHub](https://github.com/google-antigravity/antigravity-cli/issues/1993), 30 November 2026).
  - If you would rather not have them, turn off **Lead with subagents** in [Settings → Models → Tiers](/settings?s=models&find=Lead%20with%20subagents): its sessions then work alone unless you ask for subagents.
  - What else the app would send (an app's answer, a reminder) shows in the session as a note followed by the text.
  - The note says "Not sent: Hydor starts no turns of its own on your Google AI plan, so Antigravity CLI gets only the messages you send, its subagents’ replies and the end of its runs in Experiments. To pass it on, send it yourself:"
  - What you do yourself (answering a card, saving a key, your voice) still reaches it.
- **Carrying on after a limit.** The one turn it takes by itself: a session you started, stopped by its plan's limit, continues after the reset as every agent's does when **Resume after usage limits** is on (a subagent on it too), or at the time you set with **Resume at reset**. See [Usage, limits and costs](/guide/usage#what-happens-when-you-hit-a-limit).
- **Not lent to other models.** Its models are not offered in Custom or to the helper model, because the terms do not allow its program to serve as a raw model behind another agent.

For unattended work, such as schedules and apps, a Gemini API key with Gemini CLI is the way.

Its usage shows as a card on the [Usage page](/usage), with the email, the plan and a meter for each limit, read when you look at it: see [Read a plan's limits](/guide/usage#read-a-plans-limits).

### Add an agent of your own

Any program that speaks ACP can run here.

1. Click **Add your own**, beside the title of **Your agents**.
2. Fill in:
   - **Name**: how it shows in the lists, for example "Gemini CLI".
   - **Command**: the program to start, for example `gemini`, or a full path.
   - **Arguments**: what starts it in ACP mode, for example `--acp`.
   - **Environment (optional, NAME=value per line)**: settings the program needs, such as an API key variable.
3. Click **Save**.

The command must start the agent in ACP mode, talking over its standard input and output.

### Agents you set up in their own program

Some agents in the list are programs you set up yourself, and a few things differ from the ones the app installs for you:

- Their row in **More agents** shows the command or address to install them with. The app doesn't run a script from the web for you (only Google's installer, when you sign in to Antigravity CLI): install it yourself, in the [Terminal](/terminal) or the way the row says.
- Sign in once in the agent's own program, also in the Terminal (for example run its command and follow its sign-in, or pick its model there). The app starts it from then on. It keeps its own sessions and memory in its own folder, and its approval cards are the ones it offers.
- One of them connects to a gateway of its own: set that up first, with the agent's own setup command, and keep the gateway running.
- When an agent doesn't speak ACP itself, it needs an ACP adapter. The app installs the adapter together with the agent, both with npm in its own folder, without running their install scripts. An agent you installed yourself is used when it's on the PATH.
- An agent that takes no MCP servers works with its own tools alone: the app's tools (pages, search…) don't reach it, and the session says so when it starts. It still gets the app's guidelines, memory notes and skills with the first message.

### What ACP agents can and can't do here

The app opens a session in the folder you pick, shows the agent's messages and steps, and asks you whenever the agent asks for permission. Some things work differently from Claude Code and Codex:

- Messages you send while it works, and **Send now** on a queued message, join the running turn. Custom, Antigravity CLI, Grok Build and Hermes steer the turn in place without cancelling it, and agents that only allow one prompt at a time stop the current step and continue straight away with your message.
- An agent that can't reopen earlier sessions starts afresh when you continue an old one, without the conversation above it. The session says so. The same happens when an agent could reopen a session before but can no longer: it carries on afresh, with a note, instead of failing.
- Pictures you attach reach it only if it accepts images.
- Forks and hand-offs aren't available (Custom has forks). Goals are: the app's own loop drives them for every agent.
- Antigravity CLI runs only in sessions you start and as a subagent, with one sign-in (see [Antigravity CLI](#antigravity-cli)).
- The app's tools (pages, search, memory…) reach an agent as an MCP server: by address when the agent accepts that, otherwise through a small program the app starts for it.
  - An agent that names them as the app knows (Grok Build and Antigravity CLI do) uses them without asking.
  - An agent that takes none of them works with its own tools alone, but still gets the guidelines, memory notes and skills.

## Check that your agents work as Hydor expects

Agent programs update often, and an update can take away something Hydor relies on (asking before it writes a file, reading a picture, picking a session up again) or add something Hydor does not use yet. [Settings → Agents → Check agents](/settings?s=agentchecks) tries every agent program installed here with the same short checks and marks each place where one differs from what Hydor expects of it.

![Settings, Check agents: what a run costs before it starts, the programs to try, the Run the checks button, and the weekly check](images/agents-models-checks.webp)

Every program goes through these checks in a scratch copy of Hydor of its own, where none of your sessions, projects or memory are, on its cheapest model and at its lowest effort. Custom runs on the model you picked for its Quick tier when that model comes from your Claude or Codex plan. Its models that need a key are not tried, because the checks never copy your keys; the row says so.

The checks:

- **Starts and answers**: it starts a session and answers a short message.
- **Hydor’s tool**: it uses one of Hydor's own tools and reports what it returned.
- **Asks for approval**: it asks before it writes a file, and writes it once you allow it.
  - The session is first put in the mode that asks, and the check waits until the session confirms it; if that mode cannot be set, the check is not tried, and it is not counted as a failure.
  - The message tells it to ask for approval when it needs it; a program whose model neither asks nor writes (it gave up) is not tried either, and that is no difference from what Hydor expects.
- **Respects a denial**: it leaves the file unwritten when you say no, and carries on. It runs in the same mode.
- **Reads a picture**: it looks at a small picture and names its colour.
- **Stops mid-turn**: it stops a long answer when asked, and takes the next message.
- **Resumes after a restart**: after Hydor and the program restart, it still knows what it was told. The check first waits until the session shows its earlier conversation again, and reads only the answer to its own message.
- **Forks**: a copy of the conversation knows what came before. If the copy does not name the code word at first, it is asked once more.
- **Reports usage**: it says what its turns used.
- **Switches model** and **Switches effort**: it moves to another model, or another effort, in the middle of a session and still answers.

Each one is judged by what happened, never by what the program says about itself: the file is there or it is not, the answer names the colour, the tool shows in the conversation.

### See what a run costs, then run it

1. Open [Settings → Agents → Check agents](/settings?s=agentchecks). **What this run costs, before it starts** shows how many model calls the run makes, the tokens it reads and writes, about what that comes to at API prices, and the longest it may take (a run takes a few minutes).
   - The tokens read include the cached ones: every call reads the program’s own instructions and Hydor’s tools again, so the figure is large.
   - When a program has been checked before, the figures are what its last run really used.
   - Claude Code, Codex, Grok Build and Antigravity CLI draw on their plans, so for them the dollars are what the same tokens would cost at API prices.
2. Untick a program to leave it out of the run; the figures follow.
3. Click **Run the checks**. The page says which program and which check it is at. **Stop** ends the run and every program it started.

Nothing of the run stays in your sessions or in the programs' own histories:

- Hydor leaves the sessions of a check out of your list while it runs, and removes them when it ends or is stopped (unless you keep the scratch folder with `--keep`).
- It first waits until every program of the run has really ended, since a program can write its history once more as it goes, and the run says how many files and folders it removed.
- What a run that was killed left is removed when the next run starts, and a little after the app starts.

### Read the result

**Result** is a table with a row for each program and a column for each check:

- ✓ it works;
- ✗ it does not;
- – the program cannot do it (or Hydor does not offer it for that program);
- · not tried (an earlier check it needs did not pass).

A cell with a ring around it differs from what Hydor's code says that program does. Click a cell to see what happened and what Hydor says. The differences are listed under the table, each one of three kinds:

- **Does not work**: Hydor expects it, and it did not work.
- **Not there**: Hydor expects it, and the program says it cannot.
- **Works beyond what Hydor offers**: it works, though Hydor does not offer it for that program (a fork of Gemini CLI, say).

A program that is not installed, not signed in or not set up says so in its row. After the table, the page says what the run used. **Earlier runs** keeps the last dozen, each opened as its table.

### Run it every week

Turn on **Check every week** to run the checks by themselves on the **Day and time** you pick.

- With **Only after a program updates** on, a week in which neither Hydor nor a program has a new version is skipped.
- When a weekly run finds a difference the run before did not have, or one that has gone, or a program that updated, it puts a note in your [Inbox](/inbox) that lists them, and **Dismiss** puts the note away.
- **Leave out** skips programs you do not want tried.
- The weekly run uses your plans, so it is off until you turn it on.

## Where Custom's models come from

Custom runs the models of your Claude, ChatGPT and Grok plans, models on this computer and models in the cloud, with the same tools, skills and MCP servers as the other agents. Pick Custom on the start page, then the model. They come from three places:

- **Your subscriptions**: the models of your Claude, ChatGPT and Grok plans, through the sign-ins of Claude Code, Codex and Grok Build on this computer.
  - There is nothing to set up but the sign-in. Custom's **Model** menu then offers:
    - Claude Opus, Fable, Sonnet and Haiku (always the newest of each), when Claude Code is signed in;
    - the models your ChatGPT plan lists (for example GPT-6 Luna), when Codex is signed in with ChatGPT;
    - the models Grok lists for it, when Grok Build is signed in to a Grok plan.
  - A program with no signed-in account loses its models from the menu until you sign one in. Codex signed in with an API key instead of ChatGPT lends none, nor does Grok Build with an xAI API key.
  - They use your plan's usage, not an API key and not money per token, so a Custom session on one shows $0 for those steps (Grok Build also makes one small call for a title with each step, on your plan).
  - Grok's models take no pictures: they are described for them. Google does not allow this for Google AI plans: use Antigravity CLI in a session.
  - The **Effort** menu offers each one the efforts its program lists for it; while **Default** is picked, the program's own is used.
  - The signed-in accounts of the program with usage left are asked first, as with other one-off work: an account at its usage limit or signed out hands the step to your next account (with **Switch accounts at a limit** on). Claude Code's and Codex's models are those of all their signed-in accounts together.
  - A [confidential session](/guide/sessions#keep-a-session-confidential) never uses them, because they run on Anthropic's, OpenAI's or xAI's servers.
  - See [Custom](/guide/custom#what-custom-is-and-when-to-use-it) for how they answer.
- **On this computer**: models installed here (Ollama, vLLM), and endpoints on your network.
- **In the cloud**: OpenRouter, endpoints elsewhere, and Ollama's cloud models.

You can pick them anywhere Custom's models can be picked: the start page, a session's model menu, Custom's tiers, the helper model, and an agent's or app's model.

[Settings → Agents → Models](/settings?s=models) has everything Custom's models need. The page has seven parts, from top to bottom:

- **Helper model**: the model for the app's small jobs.
- **Tiers**: a model for each kind of job (see [Tiers: a model for each kind of job](#tiers-a-model-for-each-kind-of-job)).
- **Your subscriptions**: a row each for Claude Code, Codex and Grok Build, with the models it lends Custom. A row can say:
  - "Signed out: sign in again to use these models", with a link to **Accounts**;
  - "Not installed on this computer";
  - for a Grok Build not linked yet, "Not linked yet: sign in to use its models", with an **Accounts** button.
- **On this machine**: what this computer has, and the models installed here.
- **Add a model from Hugging Face**: search, check and install open models.
- **OpenRouter**: hundreds of models through one key, in three groups: your key, the models you added, and a search to add more.
- **Runtimes and endpoints**: Ollama, vLLM, other OpenAI-compatible servers, and a Hugging Face token.

In Custom's **Model** menu, the models are grouped under **Your subscriptions**, **On this computer** and **In the cloud**, and each row says what it comes through: "Claude Code", "Codex", "Grok Build", "OpenRouter", "Ollama", "vLLM" or an endpoint's name. Hover over a model to see where it runs and how much it reads at once, for example "OpenRouter · 128K context" or "vLLM, on this machine · 32K context · starts when used". The lists refresh by themselves every minute.

## Choose the helper model

The helper model does small jobs beside your sessions, outside any conversation:

- naming each new session from your request (its title in the sidebar);
- checking steps in Custom's Auto mode, and judging the checks of a goal that a reviewer must find true (a reviewer is a model that did none of the work, and in a confidential session it is a model on this computer);
- tidying up memory about once a day, learning from the conversations since, and titling notes for the index agents start with;
- answering one question about a web page the browser has open;
- reading the filters (sites, dates, kinds of pages, languages) that the words of a web search state, before Naget Search searches (see [How agents search the web](/guide/web#how-agents-search-the-web));
- describing pictures for a Custom model that can't see them;
- writing a commit message, a pull request's description and its reading guide, a terminal command from your words, and the code of drawings and plots;
- summing up a long reply from a Hydor subagent;
- drafting an app or a scheduled task from a session;
- hands-free voice mode.

Open [Settings → Agents → Models](/settings?s=models&find=Helper%20model) and click the **Model** menu in the **Helper model** group (its (i) lists the small jobs).

![Settings, Models, Helper model: the Model menu, set to Automatic](images/agents-models-helper.webp)

- **Automatic** (the default): Claude Haiku through Claude Code, or Codex when Claude Code can't answer. The diagram below shows the order.
- Any of Custom's models, grouped as in Custom's **Model** menu (**Your subscriptions**, **On this computer** and **In the cloud**), with what it comes through (Claude Code, Codex, OpenRouter, Ollama, vLLM or an endpoint's name) and "sees images" for those that can see.
  - A model of your Claude, ChatGPT or Grok plan can be the helper too: it answers through Claude Code, Codex or Grok Build on your plan's usage.

On **Automatic**, a job goes like this:

```mermaid
flowchart TD
  A[A small job for the helper model] --> B[Claude Code accounts: signed in, with usage left first]
  B -- cannot answer --> C[Codex accounts, the same way]
  C -- cannot answer --> D[One of your Custom models]
  D --> E[The Quick tier of Custom, then Standard, else the cheapest you added]
  D -- none could --> F[A card asks you to sign in again, or an error says why for each]
```

How it works:

- Only the programs you are signed in to are asked: one you are not signed in to is never started.
- The signed-in accounts with usage left are asked first; an account at its usage limit hands the question to the next (with **Switch accounts at a limit** on), and a signed-out account is passed over.
- When neither program can answer, or you are signed in to neither, one of your Custom models does the job (the one the **Quick** tier of Custom names, then **Standard**, else the cheapest you added).
  - The models of your Claude and ChatGPT plans are skipped here, since they go through the same two programs.
  - A linked Grok plan's models count, since Grok Build is another program.
- A long question goes first to a model that can read all of it.
- Only when nothing could do it does a card ask you to sign in again to a program you used here (see [When an account is signed out](#when-an-account-is-signed-out)). If you never set up either and have added no model, the error says to add one in [Settings → Models](/settings?s=models) or set up Claude Code or Codex.
- When nothing answers, the error says why for each: "You've hit your weekly limit", a model your Codex plan doesn't offer…

Through Claude Code or Codex, Automatic can't look at pictures; when you are signed in to neither, it asks one of your Custom models that sees images. If you use Custom with a model that doesn't see images, pick a helper model that sees images, or Custom can't have your pictures described.

## See what this computer can run

The **On this machine** section of [Settings → Agents → Models](/settings?s=models&find=On%20this%20machine) starts with a summary of this computer:

- **Graphics**: the graphics cards (GPUs) and their memory; on a Mac with Apple silicon, its chip ("Apple M3 Max", whose graphics share the computer's memory); or "No GPU" (models then run on the processor).
- **Memory and disk**: the computer's memory, total and free, and the disk's free space with how much the installed models take.
- **Runs with**: whether **Ollama** and **vLLM** are installed, with their versions, or a link to install them.
- With a graphics card, how big a model fits: "Fits about 30B parameters at 4-bit on one GPU" (on a Mac: "Fits about 40B parameters at 4-bit"). Parameters are a measure of a model's size; 4-bit is a common compressed form that needs about a quarter of the memory.

Below it:

- **Downloads in progress**, each with a progress bar, how much is done, and whether it's for Ollama or vLLM. **Cancel** stops one. A failed or cancelled one shows why, with **Dismiss**.
- **Installed models** (the first few, then **Show all**), each with its runtime (Ollama or vLLM), size, details (such as its size and compression for Ollama models), "sees images" where it can, and whether it's running.
  - A vLLM model has **Start** and **Stop**. It starts by itself when a session first uses it (the first start takes a minute or two):
    - on the graphics card with the most free memory (at 8-bit when it would not fit there as it is);
    - or split across 2, 4 or 8 of them when no one card has room for it ("running on GPUs 1, 2");
    - on a Mac, on its Apple silicon.
  - It keeps running, even when the app restarts, until you click **Stop**. If it can't start, the reason shows under it.
  - **Remove**, in the model's **⋯** menu, deletes the model's files from this computer, after you confirm. You can install it again later.

When there are none yet: "No models here yet: add one from Hugging Face below."

## Add a model from Hugging Face

Hugging Face is the main site for open models. The [Add a model from Hugging Face](/settings?s=models&find=Add%20a%20model%20from%20Hugging%20Face) group (suggested for this computer, or search all of it) suggests a few, searches it, and tells you, before anything downloads, how each model would run on this computer.

![Settings, Models, Add a model from Hugging Face: the models suggested for this computer, each with how it would run and an Install button, and the search box](images/agents-models-huggingface.webp)

### Suggested for this computer

Before you search, the group lists the models the app recommends that run on this computer, by what it has:

- **LFM3-VL 2B** (Liquid AI): small and quick, and it reads pictures. Runs on almost any computer.
- **Gemma 4 12B** (Google): a capable all-rounder that reads pictures, for a computer with a good graphics card.
- **Flint** (Recursive): made for coding agents, for a Mac with Apple silicon and 32 GB or more.
- **GLM-5.3 Flash** (Z.ai): among the strongest open models, for a server with several large graphics cards.

Each shows whether it runs well or slowly here, how it would run ("vLLM at 8-bit, on GPU 0", "vLLM, split across 2 GPUs", "vLLM, on Apple silicon"), its download size, and **Install**. **Best here** marks the strongest one that runs well.

- They run with vLLM by default; a computer with neither an NVIDIA graphics card nor Apple silicon gets the small one's version for Ollama instead.
- A warning follows when what runs them isn't set up yet ("vLLM is not set up", "Ollama is not running"): see [Connect Ollama, vLLM or another endpoint](#connect-ollama-vllm-or-another-endpoint).
- The row **2 more for bigger computers** (or however many) shows the others, with what each needs.
- The welcome tour suggests the same ones.

### Search and filter

1. Type in **Search Hugging Face, or paste org/name**: a name such as `qwen3`, or a model's full name (`org/name`) or its huggingface.co address. Before you type, it suggests a few names, or **see the most downloaded**.
2. Narrow the list with the filters (you can combine them):
   - **Runs well here**: only models that would run well on this computer.
   - **GGUF · Ollama**: models in GGUF form, which Ollama runs.
   - **vLLM**: models in safetensors form, which vLLM runs on a graphics card.
   - **Sees images**: models that also read pictures.
3. Change the order with the menu on the right: **Most downloaded**, **Trending**, **Most liked** or **Newest**.

You get up to 40 models, the first eight at first and **Show all** for the rest. A model you named in full shows first, even when the search doesn't list it, and pressing Enter checks it straight away.

Each row shows the maker and name, its form (**GGUF** or **vLLM**), **Images** if it sees pictures, **Gated** if its maker asks you to accept terms first, its size in parameters, downloads in the last 30 days, likes, and when it last changed.

### The first verdict

Under each model, a coloured label gives a first guess from its size alone:

- **Runs well with vLLM** or **Runs well with Ollama**, with a rough speed ("about 40 tokens/s"; a token is a piece of a word): it fits in your graphics card's memory.
- **On the processor, slowly** or **On the processor, very slowly**: it only fits in the computer's memory, so it runs on the processor. Only Ollama can do that.
- **Too big for this computer**: it doesn't fit, or the download doesn't fit on the disk.
- **At 4-bit with Ollama: runs well…**: the model as stored is too big, but its compressed 4-bit version would run well with Ollama.

Hover over the label for the numbers behind it.

### Check before you download

Click **Check** on a model to see exactly how it would run here. The panel shows its size, how much it reads at once (its context), whether it sees images, and then:

- For a GGUF model: "Runs with Ollama", and each available size (smaller files trade a little quality for speed and memory), smallest first.
  - Each line gives its verdict, the memory it needs, about how fast it would run, and the download size, with an **Install** button.
  - Install is greyed out while Ollama isn't running here, or for a size that is too big.
- For a vLLM model: "Runs with vLLM, which starts it on a GPU when a session uses it", the same figures, notes on which graphics card it would use, and a **Download** button.
  - If vLLM isn't installed, or your vLLM can't run this kind of model yet, it says so.
  - When a GGUF version exists it offers **check** for that one instead.
- For anything else: "No weights this app can run (safetensors for vLLM, GGUF for Ollama)."

The figures assume a conversation of up to about 32,000 tokens, the length a model on this computer is given. **Close** folds the panel.

### Install, and what happens next

Click **Install** (Ollama) or **Download** (vLLM). The download shows in **On this machine** with its progress. When it finishes, the model appears in Custom's **Model** menu.

- A vLLM download that was cut off picks up where it stopped when you try again.
- A vLLM model too big for any one graphics card is stored at 8-bit (FP8) as it starts, which halves the memory its weights take for little loss (cards from NVIDIA's RTX 30 series and A100 on).
- If it still doesn't fit, it is split across several cards, if together they have room.

### Gated and private models

Some makers ask you to accept their terms first; their models show **Gated**. Accept the terms on the model's page on huggingface.co, then add a Hugging Face token (see [Hugging Face token](#hugging-face-token)). Private models need the token too.

## Use models through OpenRouter

OpenRouter (openrouter.ai) gives you hundreds of models from many makers through one key, paid per use.

![Settings, Models, OpenRouter: your key, the models you added, and the Suggested models to add](images/agents-models-openrouter.webp)

### Add your key

1. Get a key at openrouter.ai (the section links there).
2. In [Settings → Agents → Models](/settings?s=models&find=OpenRouter), click **Add key** in the **Your OpenRouter key** row, paste it into **Your OpenRouter key: sk-or-…** in the dialog and click **Save**.

The row then shows **Connected to OpenRouter** with the start and end of your key. **Remove key**, in its **⋯** menu, forgets the key. The key stays on the server and is never shown again.

You can also add it when it is first needed: an agent that goes to make a picture, a drawing, a video or a sound without one asks for it on a card in the conversation ([When an agent needs the OpenRouter key](/guide/documents-voice#when-an-agent-needs-the-openrouter-key)), and the editors' AI tools ask in their dialog. Either way it is kept here.

### Suggested models

Before you search, **Suggested**, in the **Add OpenRouter models** group, lists four models for Custom, each with why:

- **GPT-6 Luna** (Fast and cheap)
- **Grok 4.7** (Good, with fewer refusals)
- **GPT-6.1 Sol** (Better)
- **Claude Opus 5.5** (Best overall)

**Add** puts one in the pickers. For pictures, music, voices and videos, the app's choices are Seedream 5.0 Pro (and Flash, quicker and cheaper), Lyria 3 Pro, Seed Audio 1.0 and Seedance 2.5: see [Settings → Capabilities → Images, video and audio](/settings?s=images).

### Search the catalog

In the same group, type in **Search OpenRouter: deepseek, qwen, claude…**, or click one of the suggested names, or **see the newest**. Filters:

- **Tool calls**: models that call tools natively, the way Custom uses them best (Best match puts these first).
- **Sees images**
- **Reasoning**: models that think before they answer.
- **Free**

The menu on the right orders the results: **Best match** (while you search by name), **Newest**, **Cheapest** or **Longest context**. You get up to 50 models, the first eight at first and **Show all** for the rest.

Each model shows its maker, name and labels:

- **Latest** (always the maker's newest version);
- **New** (listed in the last three weeks);
- **Free**;
- **Reasoning**;
- **Images**;
- **No native tools** (Custom then describes its tools in the instructions and reads its calls from its text).

Below: how much it reads at once ("128K context"), its longest reply ("16K out"), its price per million tokens in and out, the month it was listed, a short description and its OpenRouter name.

### Add models to the pickers

Click **Add** on a model. Its row then says **Added**, and the model appears in the **Your OpenRouter models** group ("In the model pickers") above the search and in Custom's **Model** menu. Click the × on one of them to take it out of the menus. Until you add at least one, OpenRouter offers no models ("Add at least one model to use OpenRouter.").

### Effort for OpenRouter models

A model that reasons offers, in the **Effort** menu, the efforts OpenRouter lists for it, among **None** (no reasoning), **Minimal**, **Low**, **Medium**, **High**, **Xhigh** and **Max**.

- Custom asks for medium while **Default** is picked, and for the effort you pick otherwise.
- A model whose efforts leave out medium keeps its own default.
- A model that lists none has no **Effort** setting and is asked for medium.

## Connect Ollama, vLLM or another endpoint

The **Runtimes and endpoints** group connects the programs that run models. Open it at [Settings → Agents → Models](/settings?s=models&find=Runtimes%20and%20endpoints).

![Settings, Models, Runtimes and endpoints: Ollama and vLLM with their versions and addresses, the Add endpoint button and the Hugging Face token row](images/agents-models-endpoints.webp)

### Ollama

Ollama is a free program that runs models on your computer, on the graphics card or the processor. Its row says "running" with its version, or "not running at this address" with an **Install Ollama** link. Its address is `http://127.0.0.1:11434` unless you change it: type another one in the field, and **Save** shows beside it. Every model in that Ollama shows in Custom's model list, including ones you pulled outside the app.

### vLLM

vLLM is a fast server for models on NVIDIA graphics cards, and the way models from Hugging Face run here by default. A model too big for one card runs on it at 8-bit, or split across 2, 4 or 8 cards. On a Mac, vLLM runs on Apple silicon with its Metal plugin (vllm-metal).

The app finds it by itself on the PATH or in a conda or venv environment, and shows its version and where it is. If it says "not found (pip install vllm), or give its command", install it, or type the full path of its `vllm` command in the field and click **Save** (it shows once you type). Leave the field empty to let the app look by itself.

### Other OpenAI-compatible endpoints

Many programs and services answer the same way OpenAI's API does: LM Studio, llama.cpp's server, other providers. To add one:

1. Click **Add endpoint**, beside the group's title.
2. In the dialog, type a **Name**, its address (like `http://localhost:1234/v1`), a **Key (optional)** and, when the endpoint can only be reached through a proxy, a **Proxy (optional)** like `http://localhost:7890`.
3. Click **Add**.

The endpoint shows as a row with its address and how many models it offers, and "via a proxy" when it has one. Its models appear in Custom's list as "model (name)". The pencil changes it (leave **Key** empty to keep the saved key); the × removes it. Adding another endpoint with the same name replaces the first.

The proxy is an `http://` or `https://` address, with a user and password if it needs them (`http://user:password@host:3128`). Hydor lists the endpoint's models and sends Custom's requests to it through that proxy every time, whatever `no_proxy` says. The password isn't shown again once saved. A `socks5://` proxy isn't supported here.

Click **Set what each model can do** under the row to see its models, each with two choices: **Sees images** and **Reasoning effort**. Each is **Automatic**, **Yes** or **No**. A model that reasons has a third, **Effort levels**.

- A model that sees images gets screenshots and pictures as pictures, where a model that doesn't gets a description of them (see [Images for models that don't see](/guide/custom#images-for-models-that-dont-see)).
- A model that reasons offers its levels in the **Effort** menu (Low, Medium and High, unless you set others), and Custom sends the one you pick as `reasoning_effort`, the setting OpenAI-compatible servers take (nothing is sent while **Default** is picked).
- **Automatic** follows what the endpoint says of the model, and the menu shows what that is: servers that describe their models (OpenRouter's style, Mistral's, and others) say it with their list of models, and for a LiteLLM gateway Hydor also asks its model information, with the same key.
- An endpoint that says nothing counts as no: set **Yes** for the models you know see images or reason. What you set is kept when you add the endpoint again.

To change a model's levels, click **Effort levels** beside it:

- Tick the ones it takes among `none`, `minimal`, `low`, `medium`, `high`, `xhigh` and `max`, or type another one the endpoint takes in **Another level** and click **Add** (one word; at least one level stays ticked).
- **Use low, medium and high** puts the usual three back.
- Which levels a model takes is for its server to say: if it refuses one, Custom sends the request again without it, and the model runs at its own default.

A [confidential session](/guide/sessions#keep-a-session-confidential) may use an endpoint whose address is this computer or your private network: `localhost`, `127.0.0.1`, `::1`, `10.…`, `192.168.…`, `172.16.…` to `172.31.…`, or a name ending in `.local`. Any other address counts as online, even one that leads to your own server: use its private address instead. The same goes for Ollama's address, and Ollama's cloud models (their names end in "cloud") always count as online.

### Hugging Face token

A [Hugging Face token](/settings?s=models&find=Hugging%20Face%20token) lets the app download gated or private models (the row says "Only for gated or private models"). Create one in your Hugging Face account settings, click **Add token**, paste it into the dialog (it starts with `hf_`) and click **Save**. The row then shows its start and end, with **Remove token** in its **⋯** menu.

## Ask an agent

- "Which agent programs are installed here? Install Gemini CLI."
- "Are Claude Code and Codex up to date? Update them now."
- "Add OpenCode to my agents."
- "Where do I link my Grok subscription to Hydor?"
- "Show me how to link my Google AI Pro plan through Antigravity CLI."
- "Is Antigravity CLI installed here, and am I signed in to it?"
- "Why can't a scheduled task use Antigravity CLI?"
- "Let Antigravity CLI review this change."
- "Which models do Quick, Standard, Best and Max mean for Antigravity CLI and Grok Build?"
- "Add a second Grok account for work, and start my next session on it."
- "Codex only reaches the network through my proxy at http://localhost:7890: set that up for my Codex account."
- "Which environment variables does my work Claude Code account have?"
- "Send my gateway endpoint's requests through the proxy at http://localhost:7890."
- "Which of my Claude accounts has the most usage left?"
- "Let Hydor pick the account for my new Claude Code sessions again."
- "Start my next Grok session on xhigh effort."
- "Offer the effort levels low, high and xhigh for the gpt model of my gateway endpoint."
- "How much of my Grok plan is left this week?"
- "Use all my Grok accounts: when one hits its limit, carry on with another."
- "Add Gemini CLI and Goose to my agents, and tell me what I still have to install."
- "Find a model on Hugging Face that runs well on this computer and sees images, check it, and install the best size."
- "Add the newest DeepSeek model from OpenRouter to my models." (once your OpenRouter key is set)
- "Make the helper model one that sees images."
- "Use my Claude plan's Sonnet in a Custom session, and show me what it costs."
- "Which of my plans lend their models to Custom? Make my Grok plan's newest model the helper."
- "Stop the vLLM model that's running, to free the graphics card."
- "Use all my Claude accounts: when one hits its limit, carry on with another."
- "When all my Claude accounts run out, carry on with my API credit."
- "Which model does each tier use for Claude Code and Codex? Make Max mean Opus for Claude Code."
- "Which models do Custom's tiers use, and why is Best empty?"
- "Why does Hydor ask me to sign in to Claude Code again?"
- "My Claude Code account is signed out: which of my sessions are waiting for it, and can they carry on with another account?"
- "Claude Code stopped with a billing error. Can this session continue on another of my Claude subscriptions?"
- "Put my Antigravity CLI session in Bypass."
- "Check that every agent I have installed still works the way Hydor expects, and tell me what it costs first."
- "Which of my agent programs differs from what Hydor expects, according to the last check?"
- "Run the agent checks every Monday at 3 in the morning, only when something updated."
- "Leave Goose out of the agent checks."
