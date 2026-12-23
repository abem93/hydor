# Inbox and notifications

Agents work on their own, but now and then they need you: an approval, an answer, a form, a key, or your OK before something goes out. This topic covers:

- the inbox, which gathers everything waiting on you from every session and machine so you can answer it in one place;
- its Outbox of calls held for your OK;
- the notifications that tell you when a session finishes, fails or needs you, in the app, on your computer or on a phone with the app closed.

The inbox can also show a few optional **Suggestions** a day on what to do next, worked out from your own work.

![The inbox: what waits on you, from every session](images/inbox.webp)

In the Tauri candidate, notifications use macOS Notification Center through the app’s own backend. Checking status does not request permission. Use **Settings → App → Notifications → Send a test** to ask macOS and confirm delivery. A session’s new notice replaces its older one; clicking a kept notice opens that session, including after an app restart. A session already in front is quiet, and a notice the system refuses appears inside the app instead. Headless servers use the web client’s notifications. Native delivery and settings are simulated in automated tests; permission prompts, Focus behavior and actual system delivery still need physical acceptance before installation.

## Open the inbox

On a computer, look for the tray icon on the **Inbox** tile. It stays just below the sections on the rail, even when you reorder them. A number on its corner says how many things wait on you. [Open the inbox](/inbox).

- **On a phone**, open the sidebar with **Menu** (≡) first: the button is at the top of the drawer.
- **From the search box**: type "inbox" (Ctrl+K, ⌘K on a Mac).

**Needs you** shows how many items are waiting and refreshes every few seconds. Choose a project under **Projects**, then a type such as **Questions**. Select a request to read it beside the list and answer it there when a card offers that choice. On a phone, open **Filters** to pick a project and use **Back** to return to the list. **History** shows only calls you sent or dropped from the **Outbox**.

The start page also lists what waits on you in **While you were away**, in the **Recent sessions** header. It includes what finished and what ran by itself since your last visit (see [While you were away](/guide/start#while-you-were-away)).

## What shows in the inbox

Everything an agent is waiting on you for, from every session on this machine, including the sessions that scheduled tasks and apps start, and from your other machines. Each item shows which session it waits in (with the agent's icon) and how long it has waited.

### Asking you to decide

- **Approvals**: a command the agent wants to run, a file it wants to change, a tool it wants to use.
- **Spending checkpoints**: "Spent $3.00 of $5.00 on …", from a session that paused at one of its cap's checkpoints, and a card for your daily or monthly budget ("Spent $10.00 of the $20.00 daily budget", "The daily budget of $20.00 is used up"). See [Usage, limits and costs](/guide/usage#ask-me-at-checkpoints).
- **Questions** the agent asks you, and **plans** waiting for your approval.
- **Forms** a service asks you to fill in partway through ("Notion asks you to fill in a form"), or a page it asks you to open.
- **Calls held in the Outbox**: an agent called a connected account's tool you set to Ask first, such as one that sends an email. They come first, under **Outbox**.

### Needing you somewhere else

- **A browser that needs you**: "Needs you in the browser: …" (to log in or get past a check), "Stopped before paying or ordering: …", or "Wants to open …, on this machine or its network".
- **A key an agent asked for**: "Asks for a key: OPENWEATHER_KEY", with why it needs it.
- **A skill an agent suggests**: "Suggests a new skill: …" or "Suggests a change to the … skill", with its reason.
- **A session waiting for you elsewhere**: "Waiting for you in VS Code" (or in a terminal), for sessions running outside the app.
- **An app's question**: a run of one of your apps waiting at an **Ask a person** step.

### News

- **The weekly agent check**: "Agent checks: a new difference", listing what differs from the run before and the programs that updated. It stays until you **Dismiss** it. See [Check that your agents work as Hydor expects](/guide/agents-models#check-that-your-agents-work-as-hydor-expects).
- **A comment from someone you shared a project or a thing with**: "Maria commented on “Thesis, chapter 3”", with what they wrote, until you or an agent reply or it is resolved. **Open** opens the document, the picture, the video or the sound.
- **A watch of your own browsing that fired**: a page you asked to [hear about](/guide/web#tell-me-when) changed the way you said ("Price went from €329 to €289"). **Open** shows the watch; **Dismiss** puts the line away. Agents who read your inbox are not shown these.

## Answer approvals, questions and forms right in the inbox

Approvals, questions and forms show as the same card you see in the session, so you can answer them without opening it. Above each card is the session's name; click it to open the session. The card's top line says what is asked and how long it has been waiting.

![An approval to run npm test and a question about where to stay, each as the card the session shows, with its buttons](images/inbox-answer.webp)

| Card | What it shows | How you answer |
| --- | --- | --- |
| **An approval** | What the agent wants to do: the command, the change to a file (as a diff), or the tool's input. | Click **Allow**, an "always" choice when the agent offers one (such as **Allow all edits this session** or **Allow for this session**), or **Deny**. |
| **A spending checkpoint** | What was spent, and four buttons. | **Keep going**, **Raise the cap to …**, **Switch to … (the next cheaper model)** or **Stop**. |
| **A plan** (from Claude Code) | The plan. | **Approve, auto-accept edits**, **Approve, ask before edits** or **Keep planning**. |
| **A question** | Its choices. | Pick one (or several, where allowed), or type your own under **Other — type your own answer**; you can attach a file to an answer. Then click **Send answers**, or **Skip**. |
| **A form from a service** | The service's message and its fields. | Fill them in and click **Send**, or **Decline**, or **Not now**. |

- **Deny…** first opens a box, "Optional: tell the agent what to do instead"; write a word to the agent if you like, then click **Deny**.
- **A daily or monthly budget's card** has the same four buttons as a checkpoint, worded for the budget (**Raise today's budget to …**, **Move sessions to Quick models**, **Stop new turns**).
- **A form with nothing to fill in** asks **Allow** instead of **Send**. When the service asks you to open a page, **Open it** opens it in a new tab.

Once answered, the item leaves the inbox and the agent goes on. What each choice means is explained in [Approve or deny what the agent wants to do](/guide/sessions#approve-or-deny-what-the-agent-wants-to-do) and [Answer questions and approve plans](/guide/sessions#answer-questions-and-approve-plans).

## The Outbox: calls held for your OK

When an agent calls a connected account's tool you set to **Ask first** ([Connected apps, keys and tools](/guide/connections#ask-first-calls-that-wait-for-your-ok)), the call isn't made. It waits at the top of the inbox, under **Outbox**, one card per call, until you send it or drop it. The agent didn't wait for you: it was told at once that the call waits for your OK.

![A held call in the Outbox: an email from Gmail with To, Cc, Subject and Body as fields you can change, and Send and Drop](images/inbox-outbox.webp)

Each card shows:

- the account and the tool ("Gmail · send_email"), and how long it has waited;
- **Held for your OK**, the agent's icon and the session it came from (click the session's name to open it), and the scheduled task, when a task's run made the call;
- what the tool does, in the service's words;
- the call as a form you can change:
  - an email shows **To**, **Cc**, **Subject** and **Body**;
  - a chat message shows where it goes and its **Text**; a post shows its **Text**;
  - other tools show their own fields, with a red * on the ones the tool needs;
  - several addresses go in one field, separated by commas.

Then:

- **Send** makes the call with what the form holds now. Hydor makes it itself, even when the agent has long finished. The card leaves the inbox and a notice says it was sent.
- **Drop** throws the call away: it is never made.
- **Send all**, above a session's cards when it holds more than one, sends them all as they are, in the order they were held.

If the service answers with an error, the card stays, with **It did not go:** and the reason, and **Send again**. Held calls wait over restarts, and are kept for 30 days.

### In the session

In the session, a line marks where the call was held: **Waits for your OK in the Outbox**, with **Open the Outbox**. Once you decide, it says **Sent with your OK**, with the start of the service's answer, or **Dropped: not sent**. When you write to the session again, its agent hears what became of its calls.

A held call notifies you like an approval does, in the app, on your computer and on your phone: "Waits for your OK in the Outbox: …". Tap it to open the inbox, where you can read the draft, change it and send it from the phone.

## Open the rest where it waits

The other items are answered where they wait. Each has an icon, what is asked, a line of detail, the session and the time, and **Open**, which takes you there.

![Two rows that open where they wait: a browser that needs you to sign in, and a skill to review, each with Open](images/inbox-rest.webp)

- **A browser that needs you** opens the session, where its browser shows above the message box for you to take over ([Search and the browser](/guide/web)).
- **A key** or **a sign-in** opens the session with the card where you enter it ([Connected apps, keys and tools](/guide/connections)).
- **A skill suggestion** opens the session with its card to approve or decline, or **Settings → Skill library** when that session is gone ([Skills](/guide/skills)).
- **A session waiting in VS Code or a terminal** opens it here so you can see what it waits for; answer it in the program it runs in.
- **An app's question** opens its run, where a card asks it: **Yes** or **No**, or its form and **Send the answer** ([Apps](/guide/apps#apps-with-steps)).

## Things waiting on your other machines

If you added other machines running Hydor ([Use other machines from one app](/guide/devices#use-other-machines-from-one-app)), the inbox asks each one that is online and lists what waits there too.

- The list is then grouped by machine, under each machine's name; **shown now** marks the machine the app is showing at the moment.
- You answer approvals, questions and forms from another machine right here, as you would for this one.
- A machine that can't send its list (one running an older version, for example) shows as one line instead, "2 sessions wait on you there", with **Open** to go to that machine.

## Suggestions: what to do next

Besides what waits on you, the inbox can show a few **Suggestions** a day: cards on what you may want to do next, worked out from your own work. They wait on nobody, so they never count in the number on the inbox button, in notifications or in what agents read of the inbox.

They are off until you turn them on: the inbox offers them once, with **Turn on** and **Not now**, and [Settings → Capabilities → Inbox](/settings?s=inbox) has the switch.

![Inbox tasks with a source, a question and the option to review the message before delegation](images/inbox-suggestions.webp)

### The cards

Each card is one of four kinds:

| Kind | What it is about |
| --- | --- |
| **Pick up** | Unfinished work, such as a session that ended on a question or failed, a to-do left undone, or a branch with changes and no pull request. |
| **Heads-up** | Something changed for work in progress: a run in Experiments or a job failed or finished, a scheduled task failed twice, a pull request's checks fail, a usage limit resets. |
| **Related** | Something new that bears on a project, found with the app's own search, with the link and a line on why it matters. |
| **Reminder** | What you said you would do ("remind me on Friday", "I'll check this after the deadline"), and plans with a date in your memory notes. |

Open a suggestion under **To do** to see why it came up, the source and when it happened. **Open** takes you to the original. **Snooze** hides it until tomorrow morning or next Monday. **Not useful** dismisses it, with an optional reason. An untouched card fades after a week.

1. Answer any of the questions on the card (up to three) and choose **Review & delegate**. Your answers go into a message you can edit. Opening it leaves the card in **To do**.
2. Under **Mark done**, choose how to finish. By default you review the result yourself. You can instead choose the first email sent through the Outbox, merged pull request, successful experiment or successful background job in the session you start. Pick automatic completion only when that event is enough to finish the task. Confidential and cloud sessions stay separate.
3. Send the message. The task moves to **Working**. Open it to read recent messages. **Needs attention** means the agent needs you, stopped or has no confirmation yet. An agent saying it finished leaves the task open.
4. **Mark done** confirms completion yourself. **Done** shows the latest 50 completions with the evidence. **Reopen** returns one to **To do** for a fresh start.

### How a pass works

A pass runs on weekday mornings at the time you set (08:00 at first), and again when you come back after more than a day away.

1. Most of it is plain program code that reads what the app already keeps: your recent sessions, runs, jobs, scheduled tasks, pull requests and memory notes.
2. Then one question goes to the helper model, or another model you pick, which makes at most five cards from it. For **Related** it may run up to three searches.
3. A day with nothing to say asks no model.

What it leaves out and what it learns:

- [Confidential sessions](/guide/sessions#keep-a-session-confidential) are never read, the browser is not read at all, and what was suggested already is not suggested again.
- What you finish and what you mark **Not useful** (with your reason) is shown to the model in the next pass, so the cards fit you better over time.

A pass has a cost cap, $0.25 at first. It cuts what it sends to stay under it, and skips the question when even a short one would not fit. Beside the switch, the section says what a pass costs with your model: nothing for a model on this computer, and your plan's usage for a model that runs on a plan.

### Settings for suggestions

[Settings → Capabilities → Inbox](/settings?s=inbox) has:

![Settings → Capabilities → Inbox: the Suggestions switch, the morning pass, the model and cost cap, Run now, a switch for each kind, and how often you acted on each](images/inbox-settings.webp)

- [**Suggestions**](/settings?s=inbox&find=Suggestions): on or off.
- [**Morning pass**](/settings?s=inbox&find=Morning%20pass): the time of day.
- [**Check for new activity**](/settings?s=inbox&find=Check%20for%20new%20activity) adds a pass for new work every three hours, including weekends. Each pass has its own cost cap.
- [**Mail, calendar and meeting notes**](/settings?s=inbox&find=Mail%2C%20calendar%20and%20meeting%20notes) lets **Reminder** suggestions use excerpts from those sources. The model you choose may receive them. Both switches start off.
- [**Suggestion model**](/settings?s=inbox&find=Suggestion%20model): the helper model, or one of Custom's models ([Choose the helper model](/guide/agents-models#choose-the-helper-model)).
- [**Most a pass may cost**](/settings?s=inbox&find=Most%20a%20pass%20may%20cost): the cap.
- [**Run now**](/settings?s=inbox&find=Run%20now): makes the cards now, and says what the last pass found and cost.
- **Kinds**: a switch for each of the four kinds.
- [**Acted on**](/settings?s=inbox&find=Acted%20on): how often you completed a task of each kind out of all shown, and how many you marked not useful.

## The number on the inbox button

A small number on the corner of the inbox button counts the sessions waiting for your approval or answer: on this machine, and on your other machines that are online. Past 99 it shows **99+**. Point at the button to read "Inbox: 3 waiting on you".

The number counts sessions, not items, so a session with two approvals counts once. Calls held in the Outbox add one each. Some things in the inbox don't add to it: a key asked for, a browser that needs you, a skill to review.

## The count in the browser tab

While sessions on the machine the app shows wait for your approval or answer, the browser tab's title starts with their number: "(2) Hydor". You see it from other tabs, without switching back. A session whose notifications are on **None** is not counted (see [Mute a session or a project](#mute-a-session-or-a-project)).

## Mute a session or a project

A session that is busy for hours need not tell you every time. A session's menu (⋯, or its row's menu in the sidebar) and a project's menu (⋯ in its header, or on its heading in the sidebar) have **Notifications**, with three choices:

![A session's menu on Notifications: All, Only when it needs me and None, with All ticked](images/inbox-mute.webp)

- **All**: every notification, as before.
- **Only when it needs me**: approvals, questions and failures come through; "Finished" does not.
- **None**: nothing is sent. What needs you still waits in the inbox.

**Only when it needs me** and **None** ask for how long: **For an hour**, **Until tomorrow** (the next 9 in the morning, at least an hour ahead) or **Until I change it**. When the time is over, the session or project goes back to **All** by itself.

A project's choice covers every session in it, and a session's own choice wins over its project's: **All** on a session keeps it on All beside a muted project. A project's choice is also in its **Settings** tab.

```mermaid
flowchart TD
  A[A session has something to tell you] --> B{Has the session a choice of its own?}
  B -- yes --> D[The session's choice is used]
  B -- no --> C{Has its project a choice?}
  C -- yes --> E[The project's choice is used]
  C -- no --> F[All]
  D --> G{Which choice?}
  E --> G
  F --> G
  G -- All --> H[Every notification]
  G -- Only when it needs me --> I[Approvals, questions and failures]
  G -- None --> J[Nothing is sent, and the inbox still lists what waits]
```

A session that is not on All shows a small bell with a line through it beside its title in the sidebar (and one beside a project's name), and its menu ticks the choice.

### What a muted session still shows

- **The inbox**: what waits on you (approvals, questions, forms) stays listed, and the number on the inbox button still counts it. That is what **None** leaves you: nothing tells you, and the inbox does not forget.
- **The session's row**: its status dot and its waiting mark, and the session itself, as before.
- **Its failures, on Only when it needs me**, and its questions and approvals.

### What it stops showing or sending

- **The unread dot** beside the title, on the project's heading and on the Projects page.
- **The count in the browser tab** ("(2) Hydor") and on the desktop app's icon: a session on **None** is not counted (one on **Only when it needs me** is, while it waits for you).
- **The machine switcher's counts** for sessions that finished, and for waiting ones on **None**.
- **Every way of telling you**: the card in the app, the sound, your system's notification, a push to your phone, the desktop app's notification, and the messages in [Telegram, Discord and Slack](/guide/devices#talk-to-your-agents-from-telegram-discord-slack-and-matrix). The chat that runs a session, when you talk to it there, still gets what the session asks (an approval), because that is the conversation itself.
- **A notification an agent sends with its notify_user tool** from a session on **None**; on **Only when it needs me** it too is left out, since it is not a failure or a question.

A scheduled task can start its sessions on **Only when it needs me**: the task's form has **Notifications of its sessions** (see [Notifications from a task](/guide/tasks#notifications-from-a-task)). Notices from another machine follow that machine's own choices.

## How the app tells you

When a session finishes, fails or needs you, the app tells you in the way that fits where you are:

```mermaid
flowchart TD
  A[A session finishes, fails or needs you] --> B{Are you looking at that session?}
  B -- yes --> C[No notice]
  B -- no --> D{Where is the app?}
  D -- in view --> E[A small card slides in]
  D -- open in a tab you are not looking at --> F[A notification from your system]
  D -- closed or the phone in your pocket --> G[A push notification]
  D -- a desktop app --> H[Your computer's own notification]
```

- **The app is in view**: a small card slides in at the bottom of the screen (bottom right on a computer).
  - It shows the agent's icon with a coloured dot (green when finished, amber when it needs you, red when it failed), the session's name, and the status with the start of the reply.
  - Click it to open the session, or ✕ to close it.
  - It leaves after a few seconds, but stays while the pointer rests on it. A newer notice about the same session takes the place of the older card.
- **The app is open in a tab you are not looking at**: a notification from your system, once you turned on **Notify this device**.
- **The app is closed**, or the phone is in your pocket: a push notification, once you turned on **Notify this device** on that device.
- **A desktop app (Mac, Windows, Linux)**: your computer's own notification (on a Mac, in Notification Center), whether the app's window is in front, behind other windows or closed (the app stays in the menu bar, the notification area or the system tray), and also when the app started at login without opening its window.
  - Click it to open that session in the app's window. A newer one about the same session takes the place of the older one.
  - The small cards inside the window show only when your system is not showing the app's notifications.

### The icon's count in a desktop app

While the window is away (closed, hidden, minimised or behind another app), the app's icon also counts the sessions with new notices, each once:

- a number on the Dock icon on a Mac;
- a number on the taskbar button on Windows (while the window is open: closed to the notification area, there is no taskbar button);
- a number on the launcher on Linux desktops that show counts (such as Ubuntu's dock and KDE).

It shows even with Do Not Disturb or a Focus on, and goes as soon as you bring the window to the front. On a Mac it shows while Hydor may badge its icon: **System Settings → Notifications → Hydor → Badge application icon** (on by default once you allow Hydor's notifications).

### When you get no notice

You get no notice about the session you are looking at right now. A session has finished only when nothing it started still runs: while its background tasks (a command such as a dev server, a monitor), its subagents or the jobs it started (with the `job` command, or a run of Experiments) are still at work, the notice waits, and it comes once they end.

- A session you snoozed that needs you comes back from its snooze at once.
- In hands-free mode, the app also says out loud when the session it follows finishes or needs you ([Documents, images, videos and voice](/guide/documents-voice)).

## What each notification says

A notification's title is the session's name (cut short when it is long). Its text says what happened:

- **Finished**, then the start of the agent's last reply. It comes after a turn that took at least ten seconds, so a quick back-and-forth stays quiet.
- When the session needs you, what it needs:
  - for a plain yes-or-no approval, what the agent wants to do, with its first line ("Run a command: npm test");
  - otherwise "Needs your approval" or "Has a question for you";
  - for its browser, what the browser needs: "Needs you in the browser: …", "Stopped before paying: …", "Asks to open …" or "The page asks: …";
  - for a session in VS Code or a terminal, "Waiting for you in VS Code", sent only if it still waits a minute later (you are likely right there);
  - for a call held in the Outbox, "Waits for your OK in the Outbox:", the account and tool, and who it goes to. Tapping it opens the inbox.
- **Failed**, then the error.

### A goal's notices

A session working on a goal sends one notice for each thing that needs you or ends it, in place of a "Finished" after every round ([Goals](/guide/goals)). "Finished" notices are held back only while the goal is at work, not while it waits for you.

- "The goal's checks are ready for you", when the agent has proposed the checks and waits for your **Start**, and "A check could not run: …", with which one and why, when pressing **Start** found a check that cannot run.
- The agent's question, when it asks which way to go next; "The goal needs you: …", when it is blocked on something only you can give; and "The goal needs you: does "…" hold?", for a check only you can confirm.
- "The goal waits: The session's queue is paused: press Resume there", when messages wait in a queue that is on hold.
- "Goal stopped at its limit: …", with the limit ("It ran its 12 rounds", "It spent $10.00 of its $10.00").
- "Goal reached: …", with the goal.
- "The goal was not set: …", when a session you started with **Goal** could not have it (a Hydor subagent, Plan mode, no message to take as the goal).
- "Goal paused: …" with why. These pause with a notice:
  - its message could not be sent;
  - the files could not be saved (before measuring, before a round's checks, or before putting them back: "…so round 4 was not undone. Resume to check it again.");
  - putting a round's files back did not finish ("Putting round 4's files back did not finish, so the files may be partly put back. Everything that was in the folder is saved: Keep anyway… on round 4 brings it back. Resume goes on from the files as they are.");
  - a round could not be checked because the session kept working in the folder while its checks ran, three times in a row ("Round 4 could not be checked: … Resume to check it again.");
  - a check that held cannot run any more ("“Tests pass” could not run: …");
  - the final check could not run ("The reviewer could not be reached, so the final check did not run. Resume to try again.");
  - the agent stopped at its plan's usage limit and the app will not carry it on by itself;
  - a restart of the app cut the agent's turn short a second time;
  - the app restarted as a message of the loop was going out and sending it again did not help ("The loop's message did not reach the agent…").
- A pause you press yourself, one after you stop the agent ("You stopped the agent.") and one after a failed turn show in the bar without a notice.

### Other notices

A [watch of your own browsing](/guide/web#tell-me-when) says in one sentence what changed on the page, under the page's title; pressing it opens your watches.

A scheduled task's run says how it went, in a line the agent wrote. A run with nothing new to report stays quiet, a failed run always tells you, a blocked run reads "Blocked: …", and a task paused after failures in a row says so ([Scheduled tasks](/guide/tasks)).

Notices from your other machines come through this one, so one device hears from all of them: the notification's text starts with the machine's name, and the card in the app says "on" that machine.

## Turn on notifications for this device

[Settings → App → Notifications](/settings?s=notifications) has, in its **This device** group, two switches, set on each device (each browser) for itself, and a test.

![Settings → App → Notifications: Notify this device and Sound, in the This device group](images/inbox-notifications.webp)

### The two switches and the test

- [**Notify this device**](/settings?s=notifications&find=Notify%20this%20device): a notification when a session finishes, fails or needs your answer, even with the app closed.
  - Turning it on asks the browser for permission to show notifications. Each device turns it on for itself: your phone and your computer separately.
  - In a desktop app (Mac, Windows, Linux) it is always on: they come as Mac, Windows or your desktop's notifications while the app runs, even with its window closed.
  - On a Mac, macOS asks once whether Hydor may send notifications: allow it, and use **System Settings → Notifications → Hydor** to choose how they show.
  - When the system is not showing them, the row says so, and meanwhile they show inside the app. Its **(i)** says where to allow them (on Windows, **Settings → System → Notifications**).
  - Turn the switch on to allow them: System Settings opens at Hydor's notifications (on Windows, Settings → System → Notifications), and when you come back to the app, a test notification shows that they work.
- [**Sound**](/settings?s=notifications&find=Sound): a short chime with each notice while the app is open, rising when a session finishes and falling when it needs you or failed. Off at first; turning it on plays the chime once. In a desktop app the chime plays only with notices the app shows inside its window; the system's notifications make their own sound.
- [**Send a test**](/settings?s=notifications&find=Send%20a%20test) (the **Try it** row, shown once **Notify this device** is on): sends a notification to every device that turned notifications on.
  - It says "Notifications work on this device." and shows when the app is not in view, so switch away from it to see it.
  - A message tells you how many devices it was sent to, or "No device got it."
  - In a desktop app, **Try it** shows from the start: **Send a test** shows a notification on this computer right away, even with the app in front. If the system does not show it, a message says "It didn’t show. Allow notifications for Hydor in the system’s settings."

### On a phone

To set it up on a phone:

1. Open the app on the phone. It has to be served over HTTPS for this: [Settings → App → Use on your phone](/settings?s=phone) does it privately with Tailscale, and its QR code opens the app on the phone at the steps below ([Use it on your phone with Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale)).
2. On an iPhone or iPad, first add the app to your Home Screen (**Share** → **Add to Home Screen**) and open it from there. Until then the setting says so, and can't be turned on.
3. Open **Settings → App → Notifications** and turn on **Notify this device**. Allow notifications when the phone asks.
4. Tap **Send a test**, then leave the app to see it arrive.

If the setting says notifications are "Blocked for this site in the browser settings", allow them for the app's address in the browser's settings first, then turn it on. If it says "This browser cannot receive notifications here", the browser can't take them at this address, often because the app is opened over plain HTTP rather than HTTPS.

If the switch is off again one day, the browser's push service dropped this device: turn it on again. When a phone is off or offline, a notification waits for it for up to a day. A newer notification about the same session takes the place of an older one on the device.

To stop them, turn **Notify this device** off on that device.

## Approve or deny from the notification

When a session waits on a plain yes-or-no approval (a command, a file change or a tool; not a question, a form or a plan), its notification carries two buttons with the card's own words, such as **Allow** and **Deny**, where the browser shows buttons on notifications.

- A spending checkpoint's notification carries **Keep going** and **Stop**; in a chat app you have linked, it shows all four buttons.
- Tap one to answer without opening the app. A quiet notification confirms it, such as "Allow: Run a command".
- If the answer can't go through (the browser was signed out, or you already answered elsewhere), the session opens so you can answer there.
- Tap the notification itself to open the session, in a window of the app that is already open when there is one.
- A desktop app's notifications have no buttons: click one to open the session, and answer there.
- A call held in the Outbox has no buttons either, so you read what would go out first: tap the notification and send it from the inbox.

Approvals from your other machines can be answered the same way: the answer goes to that machine through this one.

## Ask an agent

Agents can read what waits on you and send a test notification. They can't answer other sessions' approvals for you. A few things to try:

- "Which questions and approvals are waiting in my Thesis project?"
- "Which sessions are asking me for a key, and what for?"
- "What's waiting in my Outbox? Read me the emails before I send them."
- "Sum up what each waiting session needs from me, in a line each."
- "Send a test notification so I can check my phone gets them."
- "Mute this session for an hour but tell me when it needs me." or "Turn off notifications for my Thesis project until tomorrow."
- "Which of my sessions and projects have their notifications turned down?"
- "Turn on suggestions in my inbox and run a pass now."
- "Which suggested tasks did I finish this week, and what still needs me?"
- "Is any session paused at a spending checkpoint?"

- "Check Tauri’s notification status without requesting permission; explain how I can send a test myself."

An iPad using desktop website mode receives the same Home Screen installation guidance. An installed app is recognized from either standalone display mode or Safari’s Home Screen indicator.

- Why does my iPad need the Home Screen app for notifications?
