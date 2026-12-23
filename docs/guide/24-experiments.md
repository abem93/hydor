# Experiments

Experiments runs your training and evaluation jobs for you. A job waits for a GPU with enough free memory on one of your machines (or takes its turn in a cluster's queue), runs on its own, and is kept as a record. The record holds its code, hyperparameters, environment, log and metrics, and what the agent on call did when something went wrong.

Each experiment (the runs you compare together) has a title, a description and a category. Its page shows the runs as a table, their metrics as charts and which hyperparameters matter. You can compare runs, or make a results table with significance tests for your paper.

Agents use it too: ask any agent to train something on a free GPU, and it starts a run here.

![The Experiments page: experiments by category at the left, and a sweep's Charts tab: its six runs' curves on shared charts, each run in its own colour](images/experiments.webp)

## Open Experiments

Click **Experiments** on the rail, or go to [Experiments](/experiments).

![The Experiments overview with runs grouped by status, the project filter on the left and the queue and GPUs under Compute](images/experiments-overview.webp)

### The tour

The first time you open the page, a short tour written for people new to experiments shows you around. It comes while tips are on, after the welcome tour.

- A card in plain words says what an experiment and a run are.
- Then each part of the page lights up in turn with a card of its own: **New run**, the queue and GPUs, your experiments by category, following a run live, comparing runs and results tables, keeping score with evaluations, and letting an agent do the work.
- Move with **Next** and **Back**. **Done** ends it, and **Skip** or Esc closes it sooner.
- **Show me around** (the compass button at the top right of the page) starts it again any time.

### The column

On a computer, the left column stays in view as you open experiments, evaluations and runs.

- Under **Projects**, choose a project to see just its runs in the **Overview**. Choose **All projects** to clear the project filter. Switching projects clears the run search and resets the status filter to **All runs**.
- **Compute** stays at the bottom of the sidebar. It shows how many runs are active and how many are waiting. Click **Compute** to collapse or expand the GPU memory meters.
  - A meter is in the accent colour when one of your runs holds it.
  - Point at one to see how busy it is and which run holds it; click it to open that run.
  - When you [limit agents' GPU hours](#what-agents-may-use-gpu-hours) and more than four fifths of the limit is used, a line under the GPUs says so: "Agents: 92 of 100 GPU hours in seven days".
- Near the top of the sidebar, **Find an experiment** searches experiment names, titles, descriptions, categories, what changed and what was learned, and the names and commands of their runs. When only the runs match, you see how many ("3 runs match").
- When you open an experiment, run or evaluation, the **Overview** link appears in the left column. Click it to return to the list of runs.
- Click **Evaluations** to collapse or expand the list of your evaluations and their latest scores (see [Evaluations](#evaluations-keeping-score-the-same-way)).
- Click an experiment in the list grouped by category to open it. You can open the archive here too.

The experiments in the column work like this:

- Click a category heading to collapse or expand its experiments. The category with the newest run comes first. Uncategorized experiments appear under **Other experiments**, or under **Experiments** if none has a category.
- Each experiment shows its title and, under it, how many runs it has and how many are going ("6 runs · 1 running"), or when its last run was ("23 runs · 2 h ago").
- In a category, the experiment with the newest run is first.
- Experiments built on others appear below the experiment they build on (see [Experiments built on others](#experiments-built-on-others)). The list keeps every experiment in the tree, with at most two levels of indentation.
- **Runs without an experiment** is the last entry, when there are such runs.

### The Overview

In the **Overview**, **By status** is the default view. The counts for each status and **All runs** reflect your project filter and search. Choose a status to see just those runs, or **All runs** to clear the status filter.

- **Running now** shows active runs with their progress, estimated time left, main metric and GPUs when available.
- **Needs you** lists runs that failed, went missing or have the status **Waits for you**.
- **Queued** includes runs waiting for a GPU or their turn in the queue.
- **Finished** includes runs that completed and those that were stopped.

Choose **By project** to see each project's experiments. Click an experiment heading to expand or collapse its runs.

**Find a run** searches by project, experiment, run name, command, metric, tag, status or place. Click a row to open the run. To compare runs, tick their boxes and choose **Compare**.

At the bottom of the page, expand **Experiments** to see a card for each experiment. Click a card to open it.

Expand **Latest runs** at the bottom to see the filtered runs in a table. The table and the grouped runs share the project and status filters and the **Find a run** field in the toolbar. Click a column heading to sort the table. You can page through the results and expand a run to see earlier attempts.

With no runs yet, the page says what Experiments is, with **New run**, or "ask any agent: “train this on a free GPU and tell me when it’s done”".

When an agent starts several individual runs in one reply, one compact **Experiment runs** summary shows how many are running, waiting, finished, failed or stopped. Expand it to see each run's name, elapsed time for active runs, any reported metrics and reasons for waits or failures. If several runs are waiting for the same reason, it appears only once. Select a row to open that run. A single run opens directly. Sweeps and approvals work as usual.

![The expanded Experiment runs summary in an agent's reply, with counts by status and a row for each run](images/experiments-session.webp)

## An experiment's page

Open an experiment from the list by category in the left column or from a card under **Experiments** in the **Overview**.

- The header shows the category, the experiment name you entered under **Experiment**, the title and the description. On a computer it also shows when the last run was. Click **More** to read past the first two lines of a longer description.
- For named experiments, the **Findings** tab shows how they relate to others (see [Experiments built on others](#experiments-built-on-others)). **Built on** links to the parent experiment, **Changes:** and **Learned:** show what was recorded, and **Built on this:** links to the experiments that build on this one. Each appears when there is something to show.
- The same tab shows findings backed by one of the experiment’s runs or by a results table made from them.
  - Each shows the statement and what was learned in full, alongside the verdict (**Supported**, **Refuted**, **Unclear** or **Open**), as in the project’s [Memory](/guide/memory).
  - The three most recent findings appear first. Use **N more** to see the rest. The list skips findings that have been superseded. Click a finding to open it in Memory.
  - If there are no findings, you see "No finding says what this experiment showed yet". With Memory on and at least one successful, unarchived run, **Ask an agent to write it** opens a draft request for you to send.
- In **Runs**, click a count such as **+ 6 earlier attempts** above the table to show the [earlier attempts](#the-runs-table) as separate rows. Click it again to fold them back.
- The ⋯ button on the right opens **This experiment**.

The ⋯ menu offers:

- **Edit the title and description** and **Write them again** (see [Titles, descriptions and categories](#titles-descriptions-and-categories)).
- **New run in this experiment** and **New sweep in this experiment**.
- **Make a table** (of its finished runs: see [Results tables for your paper](#results-tables-for-your-paper)).
- **Compare the latest 6**, and **Pick them all** (ticks every run).
- **Archive this experiment** (not while runs of it go).

Archiving an experiment hides it from the list and the **Overview** without deleting anything. Open **Archived · N** in the column (on a phone, under **Experiments**) and choose **Bring back** to restore one. Starting a run in it also brings it back. On a phone, the arrow beside the title takes you back.

Below the header are **Runs** (with the run count), **Findings** (for named experiments), **Charts** and **Hyperparameters** (when two or more runs differ in a hyperparameter). The last tab you chose opens the next time on this device.

### The runs table

In **Runs**, click a count to filter by status. **Running** includes runs that are starting, and **Waiting** includes queued runs. The other counts are **Failed or lost**, **Done** and **Stopped**. Click **All runs** to clear the status filter.

![The Runs tab: a row for each run with its status, metric columns, hyperparameters, runtime and start, and a starred run first](images/experiments-runs.webp)

Use **List** for a compact view of the key metrics, or **Table** to show metric and hyperparameter columns.

- The run’s star and name appear alongside its status. When available, the status shows progress, estimated time left and the reason a run is waiting or failed.
- In **Table**, each metric column shows the last value, with the best in bold. Each hyperparameter has a column too.
- **Runtime** and **Started** show how long the run took and when it started.
- The **Where** column appears when the experiment’s runs are in more than one place.

Starred runs come first. Within the starred and unstarred groups, active runs come before queued runs, followed by ended runs, newest first. Click a column’s heading to sort by it. For a metric, the first click puts the best first. Click again to reverse the sort and a third time to restore the default order. On a wide screen, the table scrolls sideways and the run names and checkboxes stay in view.

- **Attempts.** A run that failed, went missing or was stopped and was started again shares one row with the later run: the latest, with a chip such as **4th attempt**.
  - It counts as started again when you used **Run again**, when an agent said which run it replaces, or when the very same command, folder, seed and settings were queued after it ended. Where the runs write and which checkpoint they go on from do not count.
  - Tap the chip to unfold the earlier attempts under it, each with its status and why it ended in a few words; tap it again to fold them.
  - Running a finished run again is a repeat, not an attempt: both keep their rows.
- **Stars.** Tap the star at the left of a run to mark the ones that count. Starred runs come first, and are the first on the charts. A run's page has the same star.
- **Notes.** Expand the note under a run’s name to read it in full. If an agent wrote it, it starts with **Agent:**. Write or edit the note on [the run's page](#a-runs-page).

The counts follow the search and the **Where**, **Starred**, **Earlier attempts too** and **Archived** filters. Each count shows how many main rows match that status. Earlier attempts count separately when they have rows of their own.

- **Find a run** looks in the runs' names, notes, commands and tags (a match in an earlier attempt unfolds its row).
- In **Filter**, choose a **Status**, including **Every run** or **Running and waiting**. Use **Where** when runs are in more than one place, or use the options under **Show**.
  - **Starred**;
  - **Earlier attempts too** (every run on a row of its own, in the charts and Hyperparameters too);
  - **Archived** (the runs put aside, each with **Bring back**).

  While a search or a filter is on, **× N shown** clears it.
- In **Table**, use **Columns** to choose which metrics and hyperparameters to show. Search to find one or look for **Differs** to see which hyperparameters vary between runs. **Reset** restores the default columns. Each experiment keeps its own choice on this device.

Click a row to open the run. Tick the boxes to compare runs or to act on several at once (see [Compare runs](#compare-runs)). The table shows 50 rows; **Show N more** shows the rest.

Archiving a run takes it out of the usual table and counts, as well as the charts and column statistics. Use **Filter** → **Archived** to see archived runs. Archive a run from its ⋯ menu or the bar at the bottom.

- A row archived takes its earlier attempts with it.
- A run that has not ended is not archived: stop it first.
- Results tables you already made keep counting the runs they counted, and a new one of the experiment leaves archived runs out.

### Charts

The **Charts** tab draws every metric the runs print over steps, a chart each, with a line for each run.

At the left (above the charts, on a phone) are the runs on the charts: **On the charts** with how many ("6 of 23"), then every run of the experiment. A coloured dot means it is shown and an empty ring that it is not. Click a run to show or hide it.

- Up to 8 runs show at once ("Up to 8 runs show at once: hide one first").
- A run keeps its colour while it is shown, whatever else you hide or show, so you can follow one run through your changes. The same colour marks it in the runs table.
- The ⋯ menu (**Which runs show**) has **Show the latest 8**, **Show the best 8** (by the experiment's main metric), **Show the picked runs** (the ones you ticked in the table) and **Hide them all**.
- At first, the starred runs show, then the first runs that have curves, 8 in all.
- Archived runs are left out, here and on **Hyperparameters**, and so are earlier attempts unless **Filter** → **Earlier attempts too** is on.
- Each experiment keeps its choice on this device.

The charts come in sections by the start of a metric's name:

- **dev** (or val, validation, eval, test…) and **train**;
- any other prefix that two or more metrics share before a slash (`eval/…`);
- **Metrics**, for the ones that say how well a run does;
- **Other**, for the rest (folded until you open it).

Click a section's name to fold it or open it. Above the charts:

- **Find a metric** shows only the charts whose name has what you type, in every section.
- **Smoothing**: a slider from 0 (the curves as they are) to 0.99, a moving average as TensorBoard and Weights & Biases draw it; the raw curve stays faintly behind.
- **Chart options** (the sliders button): **X axis** (**Step**, or another metric that only grows, such as tokens or time), **Log scale** and **Ignore outliers** (a chart's range follows most of the values instead of one spike). They are kept on this device, for every chart.

Point at a chart to read each run's value at that step. With a mouse, drag across a chart to zoom in; double-click it (or **Reset zoom**) to go back. On a touch screen, a tap or a drag across shows the values. **Bigger**, at a chart's top right, opens it large, with a table of each run's **Last**, **Best**, **Min** and **Max**.

### Hyperparameters

The **Hyperparameters** tab shows how the runs' hyperparameters go with one metric, which is how you read a sweep.

![The Hyperparameters tab of a sweep: the best run, parallel coordinates across the hyperparameters, and a bar for each hyperparameter that matters](images/experiments-hyperparameters.webp)

Choose the metric (the main one at first) and whether each run counts by its **Last** or its **Best** value; the page says whether lower or higher is better for it. When the runs are a sweep, a line says so: "A sweep of 12 runs · every combination · 9 done · 2 going · 1 stopped early · stopped early on dev_loss". Below it:

- **Best** run: "Best dev_bpb", its value, the run and the values of the hyperparameters that differ. Click it to open the run.
- **Parallel coordinates**: a line for each run across the hyperparameters (the ones that matter most first, up to 8) and, last, the metric. The stronger the line, the better the run did. Point at a line to see which run it is; click it to open the run.
- **Which hyperparameters matter**: a bar for each hyperparameter that differs, the strongest first (more below).
- **Each hyperparameter against** the metric: a chart for each, a dot per run, the best one ringed (on a log scale when the values span a lot, as learning rates do).

At the end, **Make a table** and **Compare the best 6**.

The bars of **Which hyperparameters matter** read like this:

| Kind of value | The number | What it says |
| --- | --- | --- |
| A number | ρ, from −1 to 1 | How its order goes with the metric's. A bar to the left of the middle means a higher value goes with a lower metric; the words say "higher is better" or "lower is better". |
| Anything else (a name, true or false) | η, from 0 to 1 | How much the groups differ, with "best:" and the value whose runs did best on average. |

- Under the bars, the page says how many runs they were worked out from.
- It is a correlation, not proof of a cause: other hyperparameters change at the same time, and with few runs a bar can come by chance.
- A hyperparameter that is the same in every run, or that fewer than 3 runs have, is left out.

## Start a run

1. Click [**New run**](/experiments?new=1) at the top right.
2. Type the **Command**, as you would in its folder: `python train.py --lr 3e-4`.
3. Pick the **Folder** it runs in, and **Where it runs**: **This computer**, one of your other machines, a cluster, or Hugging Face Jobs (see [Where runs go](#where-runs-go)).
4. Set the **GPUs** it needs (0 runs it without one) and **Free memory each (GB)**.
   - Left empty, it waits for a GPU nobody uses.
   - Filled in, it may share a GPU with other runs of yours when its memory fits (see [How the queue chooses](#how-the-queue-chooses)).
   - On Hugging Face Jobs you pick its **Flavor** and **Time limit (hours)** instead, and it says what the run may cost (see [Hugging Face Jobs](#hugging-face-jobs)).
5. Give it a **Name** if you like (the name of its script otherwise) and an **Experiment**: the runs of one experiment are listed, charted and compared together (the box suggests the ones you have).
6. **Start** says when it goes: **When a GPU is free**, or **Tonight** (see [Runs that wait for the night](#runs-that-wait-for-the-night)). Then click **Start** (or [try it first](#try-it-first)).

![The New run window: the command, the folder, where it runs, the GPUs, when it starts, a name and an experiment, with More options folded at the bottom](images/experiments-new-run.webp)

**More options** holds the rest:

- **Hyperparameters**: name=value lines (`lr=3e-4`), kept with the run, shown as columns in its experiment's runs table and compared in tables.
  - Hyperparameters in the command itself are read by themselves: `--name value`, `--name=value`, and `name=value` words after the program (as Hydra takes them).
  - A flag that only says where the command writes or which checkpoint it goes on from (`--out outputs/a`, `--resume last.pt`) is not read as one.
  - `{name}` in the command takes a hyperparameter's value.
- **Seed** (`{seed}` in the command takes it; `--seed` in the command is read too), **Priority** (higher goes first) and **Time limit (hours)** (it is stopped after this long).
- **To carry on after a stop**: the command that goes on from the run's last checkpoint, such as `python train.py --resume outputs/a/last.pt`, and under it **Warn it this many seconds before a stop** (30 unless you change it, 5 to 600). See [Stopping and carrying on](#stopping-and-carrying-on).
- **A GPU to itself** (for a run that needs GPUs): no other run of yours goes on its GPUs while it runs, however much memory it asks for. Useful when you are measuring speed.
- **Metrics file**: a file the run writes metrics to as JSON lines, besides what it prints.
- **Per-example scores**: a file of scores per example (see [Results tables for your paper](#results-tables-for-your-paper)).
- **Tell me**: **When it is done** and **When it fails** (both on unless you untick them), and **When a metric crosses a value** ("val_acc > 0.9").
- **Agent on call**: see [The agent on call](#the-agent-on-call).
- On a SLURM cluster: **Processors**, **Memory (GB)** and **Partition**.

The new run opens, so you can watch it start. To add a run to an experiment you are looking at, use **New run in this experiment** in its ⋯ menu: **Experiment** is filled in. Soon after the first run of an experiment, the helper model gives it a title, a description and a category (see [Titles, descriptions and categories](#titles-descriptions-and-categories)).

## Try it first

Before a long run, **Try it first** (beside **Start** in New run, for a command on this computer) runs the same command, in the same folder and with the same environment, for 90 seconds and then stops it. For a sweep it tries the first combination. It waits in line for a GPU as the real run would; **Stop** ends it early, and closing the window does too.

The window then says in a few lines:

- whether it runs (a trial that fails shows where it first went wrong);
- how much GPU memory it used at most, and what that means for **Free memory each (GB)** (a tenth more, rounded up to a whole GB);
- how long the whole run should take, when the output says how far it has to go (a progress bar, or "step 40/5000"); a trial that ran to its end took about as long as the whole run does.

**Use these** puts that memory and a time limit (the estimate and a quarter more) into the boxes.

While it is tried, the command finds `HYDOR_TRY=1` and `HYDOR_TRY_SECONDS` in its environment. A script that reads them can skip what takes long or stop early (then the whole run takes longer than a trial that ran to its end).

- A trial runs the real command in the real folder, so it writes the command's real output and checkpoint files.
- A trial is not a result: it stays out of experiments' lists, tables and the morning notice, and tells no one. Its page is still there, with its log.

What was learned is remembered: the next time you start the same command in the same folder (the numbers in it may differ), **Free memory each (GB)** shows what it used at most last time, and an agent that starts it is told.

## How the queue chooses

A run goes through these states, from the line to its end:

```mermaid
flowchart TD
  A[You or an agent queue a run] --> B{What does it wait for?}
  B -- a free GPU --> C[Waiting for a GPU]
  B -- the night --> D[Waits for the night]
  B -- agents hit their limit --> E[Waits for you]
  C --> F[Running]
  D --> F
  E -- Let it run or room again --> F
  F --> G{How does it end?}
  G -- exit code 0 --> H[Done]
  G -- an error --> I[Failed]
  G -- you or a rule stop it --> J[Stopped]
  G -- its process is gone --> K[Went missing]
  K -- it has a way to carry on --> A
  J -- Run again --> A
  I -- Run again --> A
```

Each state is described below, with what decides when a run leaves the line.

### What decides who goes first

- **Priority and age.** Jobs go by priority, then by age. A job that needs GPUs takes those with enough free memory: an empty one first, then the one with the most room.
- **Waiting.** Until enough GPUs are free, a job waits, and says why: "Waiting for 1 GPU with 20 GB free: the most free now is 12 GB, on GPU 2; your other runs hold GPU 0".
  - When another program holds memory on a GPU, the reason names it: "another program (ollama) holds 9 GB on GPU 2".
  - A smaller job behind it may start first, when what it needs is free.
- **Jobs without a GPU** start at once, a few at a time. How many is set in [Where runs go](#where-runs-go) (at first half the computer's threads, from 1 to 16).
- **Too many GPUs.** A job that asks for more GPUs than the computer has, or for one on a computer without NVIDIA GPUs, fails at once and says so.

### Sharing a GPU

A job that says how much memory it needs (**Free memory each (GB)**) may go on a GPU your other runs are on, when the memory fits. What counts is:

- the card's memory,
- less what is in use or what those runs asked for (whichever is more, as a run just started has not taken its memory yet),
- less a margin of 1 GB or 5% of the card (whichever is more).

Three runs that need 7 GB each go on one 24 GB card, and a fourth waits.

- A job that does not say how much it needs gets a GPU to itself, and nothing joins it. So does one with **A GPU to itself** on.
- Turn sharing off in [Where runs go](#where-runs-go) to give each GPU one run at a time.
- Runs on a cluster or over plain SSH are not shared. A run sent to another of your machines follows that machine's setting.

### A long wait

A job that has waited 20 minutes for GPUs is next. Until it starts, no job behind it takes a GPU it could use, unless that job has a **Time limit (hours)** that ends before the earliest moment the GPUs it waits for could all be free.

- The others say "Waiting behind “big training”, which needs 4 GPUs and has waited 2 h".
- A job with a higher priority still goes first, and jobs without a GPU are not held back.
- Nothing is kept for a job that other programs leave too few GPUs for.
- After 6 hours of waiting, you get one notice, such as "“big training” has waited 6 hours for 4 GPUs", which opens the run (one for a whole sweep).

### About when it starts

A waiting job's reason ends with a time on your own clock, "About 14:20, when “trainer” should end". It is worked out from how far the runs that hold what it needs have got (as they print it) or their time limits.

- When it is a time limit that gives the time, it says so, "About 14:20 at the latest, when “trainer” reaches its time limit", as the run may well end sooner.
- When they say neither, it says "No telling when: those runs do not say how far they have to go".
- It is worked out again about once a minute, and it is an estimate: a run may take longer.

### What a run sees

- It sees only its own GPUs (CUDA_VISIBLE_DEVICES); one without a GPU sees none.
- It gets HYDOR_RUN (its id), HYDOR_RUN_DIR (its folder), HYDOR_SEED and HYDOR_GRACE_SECONDS (the seconds it has between the warning and a hard stop).
- On this computer and your other machines it also gets HYDOR_NOTIFY_FILE: a file it may write lines to, to tell the session that started it (see [Notifications](#notifications)).
- Python prints at once (PYTHONUNBUFFERED), so its log follows as it goes.

### When the app restarts

Runs go on in tmux (or in the background, where there is no tmux) when the app restarts or updates. When the app is back, it finds them again, reads what they printed meanwhile and sees which ended. One whose process went missing is marked **Went missing** (and, when it says how to carry on, is started again: see [Stopping and carrying on](#stopping-and-carrying-on)).

Stopping a local run during startup waits briefly for its own shell to become ready. If startup is still pending, you can try stopping it again.

Local runs in separate Hydor data folders stay independent, even when the folder paths are long, and remain tracked after restarting the backend.

## Runs that wait for the night

When your GPUs are also for your own work by day, or for services that must stay fast, send what can wait (controls, wider sweeps, ideas worth a try) to the night.

A night run starts only in the night hours of the computer it runs on, and only when none of your other runs waits there for the same thing (a GPU, or a place among the runs without one): those always go first, whatever the priorities. Until then it says **Waits for the night (from 23:00)**, and the queue line counts these runs apart.

### The hours

In [Where runs go](#where-runs-go), **Night from** one time **to** another, 23:00 to 07:00 unless you change them (a night may cross midnight).

- They are in your own time zone, as your browser reported it (this computer's clock when it has not).
- A run sent to another of your machines waits for that machine's night.
- With the same time in both there is no night, and night runs wait until you set one.
- A cluster has its own queue, so a night run cannot be sent to one.

### When the night ends

**When the night ends** is **Let running ones finish** (what it is to start with), or **Stop them and start them again the next night**. A stopped run is warned first (see [Stopping and carrying on](#stopping-and-carrying-on)).

- Unless it says how to carry on, it starts again from the beginning (the log it had is kept in its folder) and says "The night ended: it starts again tonight" until then.
- When it says how to carry on, it goes on from its checkpoint the next night, with the same code and keeping its curves, and says "Stopped at the end of the night: it carries on from its checkpoint tonight".
- Changing the hours so that it is no longer night ends the night too.

### Starting one

In New run, for a run or a sweep, set **Start** to **Tonight**; the night's hours are written beside it. The dialog opens on **When a GPU is free** every time, **Run again** too.

With **Tonight** picked for a folder in Git on this computer, a line under it says "It runs the code as it is now, even if the folder changes before tonight." (see [What a run records](#what-a-run-records)), so you, or an agent, may go on editing the folder.

### In the morning

- One notice, such as "Last night: 5 runs done, 1 failed, 2 still wait for tonight", opens Experiments with that night's runs first.
- A night run that ends in the night sends no "done" notice of its own (a failure is told as ever, and a session that asked still hears how it went). One that ends after the morning notice is told on its own.
- A night run held at your [limit on agents' GPU hours](#what-agents-may-use-gpu-hours) is counted apart ("3 wait for you").
- There is no notice when no night run ended or waits.

### A search at night, and agents

- [Evolve](#evolve-searching-for-a-better-version) started **Tonight** works only in these hours. Its scores are not counted among the night's runs: the notice says in a sentence of its own how many more versions it tried and its best (and when only searches worked, opens the first of them).
- **Agents** send exploratory runs there too; their approval card says when a run will start.

## Stopping and carrying on

A run is warned first when the app itself stops it. That happens when it reached its **Time limit (hours)**, when the night ended, or when a sweep's early stop found it losing.

1. It gets Ctrl-C (the SIGINT signal, which Python turns into `KeyboardInterrupt`).
2. It then has 30 seconds, or the number under **Warn it this many seconds before a stop**, to save a checkpoint and leave.
3. A run that leaves in that time is **Stopped** with the same reason, whatever its exit code.
4. One that does not is stopped hard (TERM, and KILL 10 seconds later), and **What happened** says so.

A script reads the number as `HYDOR_GRACE_SECONDS`. When you stop a run yourself (or an agent does), it gets Ctrl-C and 10 seconds as always, unless the run asked for a number of seconds: then it has those. On Windows there is no warning: it is stopped at once.

### To carry on after a stop

**To carry on after a stop** is the command that goes on from the run's last checkpoint, often the same command with a flag. `{name}` placeholders are filled as in the command. With it:

- A night run stopped at the night's end goes on from its checkpoint the next night, instead of starting over.
- A run that **Went missing** (its process gone with no exit code: the computer restarted, or tmux died) is started again with that command, as a new run in line like any other, shown as the next attempt of the same thing.
  - At most twice in a row; after that it stays missing and you are told.
  - This works on this computer, on your other machines and on plain SSH machines.
- A run a SLURM cluster takes back (preempted) is sent again the same way, at most twice.
- **Run again** on a run that was stopped or failed offers **Carry on from where it stopped** beside **Start over** (the first is picked for a stopped run, the second for a failed one).

A run that reached its time limit is not started again by itself: **Run again** offers to carry on.

### The same code

A run that carries on, in any of these ways, runs **the same code** as the run it continues, kept as [What a run records](#what-a-run-records) says, even if you have changed the folder since: a training never changes its code between checkpoints.

- **Run again** asks no **Code** while **Carry on from where it stopped** is picked.
- When that code cannot be put back (it was too large to keep), it does not carry on, and says so.
- A cluster's run, and one outside Git, runs what its folder holds.
- To carry on with changed code on purpose, start a new run whose command is the one that resumes.

One the app starts again by itself is shown as the next attempt, counts as the same agent's or your own for the [limit on agents' GPU hours](#what-agents-may-use-gpu-hours) (held when the limit is reached, as any of that agent's runs would be), and one you had let run beyond the limit stays let.

A new run has a folder of its own, so keep checkpoints somewhere that stays the same between runs (the project's folder, not `$HYDOR_RUN_DIR`), and let the command cope with there being no checkpoint yet. A run's page says which command it ran ("It carried on from a checkpoint").

## Rules that stop a run or tell you

An agent (or a call to the API) can give a run **rules** when it queues it, so that a run that is clearly losing stops by itself and frees its GPUs. Hydor checks them as the run prints its numbers, with no model: nothing is asked of an agent and nothing is guessed.

A run's page lists them under **Overview** → **Details**, in plain words ("Stops when val_loss > 2.5 from step 2,000"), and **Run again** keeps them. New run has no editor for them: ask an agent, or use the API.

A rule is one of these:

| Rule | It fires when |
| --- | --- |
| **A value** | A metric is over or under a value, from a step on if you like ("val_loss > 2.5 from step 2,000"). The latest reading counts. |
| **No new best** | A metric has had no new best in so many steps. Lower is better for a loss, an error or a perplexity by its name, higher for the rest, unless the run says which way. |
| **Behind another run** | A metric is worse than in a run you name at the same step, by more than a margin you give (a fraction of that run's value, 0 unless you say). It must hold for 3 readings in a row or the number you give, from a step on if you like. It compares with that run's reading at or before the step, once that run has got that far. |
| **A stall** | No new output for so many minutes. |
| **Too late** | At its pace so far the run will not end within its **Time limit (hours)**. It is judged once 5% of it is done or 10 minutes have passed, from the progress its output shows ("step 120/1000", a progress bar); a run that shows none is not judged. |
| **NaN** | A metric (any metric, when none is named) becomes NaN or infinite. |

Each rule either **stops** the run or only **tells**:

- A stop is the app's own: the run gets Ctrl-C and its seconds to save a checkpoint and leave, as in [Stopping and carrying on](#stopping-and-carrying-on), and ends as **Stopped** with the rule as its reason ("Stopped by its rule: val_loss was 3.12 at step 2,000, over 2.5").
- A rule that tells adds an event to **What happened**, sends a notice, and tells the session that started the run, as **Experiments · A run needs a look**; the run goes on.
- Each rule acts once each time the run starts, a run has at most 8, and steps are as its output gives them (a metric printed without steps counts its readings).

They work wherever Hydor follows a run's output: on this computer, on a cluster and on Hugging Face Jobs (where a stop cancels the job). A run sent to another of your machines is judged by that machine, which needs a Hydor that knows rules (otherwise the run is stopped there and you are told), and a rule that compares with another run can only name one on that machine.

## What agents may use: GPU hours

A run's **GPU hours** are its GPUs times the hours it runs: 4 GPUs for 6 hours are 24. A run without a GPU counts none.

### Before a run starts

The card an agent asks you with says what the run may use:

- "At most 24 GPU hours (4 GPUs × 6 h)" when the run has a time limit (a sweep: "At most 24 GPU hours (12 runs × 1 GPU × 2 h)");
- else "About 3 GPU hours, going by its last run", from how long the last finished run of the same command in the same folder took;
- else "No time limit: it runs until it ends".

A time limit counts wherever the run goes, a computer reached over plain SSH included.

### A budget for a plan

Instead of a card for every run, an agent can ask once for the GPU hours its plan needs: "Allow 36 GPU hours of runs?", with why and "This session's runs that stay within it start without asking you again.", and **Allow** or **Don't**. Nothing starts by it.

- Once you allow it, that session's runs start without a card as long as the following stay within it: what its runs have used since, plus the time limits of those waiting or running, plus the new one's.
- Under a budget every run on a GPU needs a time limit.
- A run that would go over asks on the ordinary card, which also says "This session's budget of 36 GPU hours has 4 left".
- A new budget takes the old one's place, and it ends when the session is deleted.
- A search ([Evolve](#evolve-searching-for-a-better-version)) is always asked about by itself.

### A limit for all agents

In [Where runs go](/experiments?places=1), **Agents' runs: at most N GPU hours in seven days** sets what agents' runs on this computer's GPUs may use in any seven days (empty: no limit, as at first). It holds in sessions with full access too.

- **Counted** are the agents' runs: those started by a session (a scheduled task's agent and the [agent on call](#the-agent-on-call) included), by an app's step, by a goal's score or by an evolution an agent started.
- **Never counted or held back** are runs you start yourself. Runs on a cluster or on another machine are not counted here either (another machine has its own limit), nor runs on Hugging Face Jobs, which cost money instead (see [Hugging Face Jobs](#hugging-face-jobs)).

Once the limit is reached, an agent's new run on a GPU is taken but **held**: it says **Waits for you**, with "Waits for you: agents have used 100 of 100 GPU hours in the last seven days", does not start, and holds no other run back. You get one notice a day, and the agent is told, so it can tell you instead of starting more. On the run's page:

- **Let it run** starts that run when its turn comes, beyond the limit.
- **Change the limit…** opens Where runs go.

Held runs start by themselves, the oldest first, when the seven days leave room again, or when you raise or empty the limit. Whether a run is held is decided as it is about to start, by what agents' runs have used by then: with 99 of 100 used, runs that find a GPU free may start, and those still in line once 100 is passed are held.

An agent's new score or search is refused while the limit is reached. One already going stops at the limit too:

- The runs that score it (for a search an agent started, or for a goal) are held like any other, and the search waits for its score.
- Its page says why, in the same words, with how many it has tried, and **Let it run** there lets the whole search go on beyond the limit.
- Your own scores and searches are never held.
- A goal does not count the time its score is held against the time it gives a score.

## What a run records

Every run keeps a record of what it was and what it did:

![A run's Details and Code: its experiment, status, start and end, where it ran, its seed, the commit and branch of its code, and whether anything changed since](images/experiments-run-record.webp)

- **Its code**: the commit and branch of its folder's Git repository and whether there were changes not committed. If there were, a patch of them (binary files left out, at most 2 MB), and how many files Git does not track. See [Its code](#its-code), below.
- **Its environment**: the computer; the Python the command runs with and the versions of PyTorch, Transformers, JAX, TensorFlow and NumPy in it (read from the packages, nothing is imported); with GPUs, the CUDA and driver versions and the GPUs' names.
- **Its hyperparameters and seed**, its **log**, its **exit code**, and its own folder in the app's data (its log, patch, exit code and metrics).
- **What it used** (runs on this computer): while it runs, every 10 seconds (every 30 after ten minutes), the GPU memory its own programs hold on each of its GPUs and how busy those GPUs are, and the processor and memory of its programs (on Linux).
  - Its record keeps the most it used, and what other programs held on its GPUs when it started and at the end.
- **Its metrics**, read from its output as it grows (see below).
- **How far it has got**, when its output says so: a progress bar (tqdm's, as Hugging Face's Trainer draws it, or one named for training or steps), "step 120/1000", or a total of steps it prints (`total_steps`, `max_steps`, `num_training_steps`…) beside its steps.

### Its metrics

A run's metrics are read from its output as it grows, in these shapes:

- `key=value` pairs (`loss=0.42`, as Lightning's progress bars print them);
- a JSON object on a line (`{"step": 100, "loss": 0.42}`);
- Python's printed dicts (as Hugging Face's Trainer prints them);
- Keras' "loss: 0.41 - accuracy: 0.87";
- the metrics file.

The step comes from `step`, `global_step`, `iter` or `epoch`. For each metric it keeps the last value, the best (lower is better for losses, errors, perplexity and the like by their names, higher for the others) and a series for the charts.

A metric it prints again and again is a curve. A number it prints once is a value (its hyperparameters at the start, its results at the end). It keeps up to 100 metrics: when a run prints more, its curves are kept before numbers it printed once.

**Numbers in an agent's replies.** An agent is told to report only numbers it read from a run's or a score's record. In a session's replies you can see which ones it did:

- A number the agent read from the record (with `experiment_get`, `experiment_list`, `experiment_table`, `evaluation_score`, `evaluation_get` or `experiment_try`) gets a **dotted underline**, in a sentence or a table cell. Point at it (or tap it) for "nDCG@10 of run bm25-base · exp-1": whose it is, linked to that run's page, an evaluation's score or the results table.
  - It counts when it is the same value at the precision the reply gives: the record's 0.41234 is the reply's 0.41, 0.412 and 0.4123, and 41.2% is 0.412. A single decimal (0.4) matches only a record that is exactly that.
  - Whole numbers count only when the record has the same whole number under a metric's name, so not a count of runs, a step, a seed or a year.
  - A run's last and best values, a score's mean, spread and seeds, a table's means and spreads, a gain over the parent and the baseline all count. Only what the session had read before that reply counts.
- In a turn that read records, a decimal or percentage that **no record has**, in the same sentence or table row as a metric the records do have, gets a small muted **?**. Its card says "Not found in the runs this session read": it may be a number worked out from others, or one the agent did not read. Versions, dates, money, sizes, times, changes ("+0.031", "improved by 12%"), settings (a learning rate, p = 0.03), section numbers and whole numbers are never marked.
- Numbers in code, links, maths and answer cards are left as they are.

### Its code

On this computer (and on your other machines) the code is read **when the run is queued**, and that is the code it runs, even if the folder changes while it waits (see [The code it runs](#the-code-it-runs), below). A cluster's run, a trial and a run that scores an evaluation read it when they start.

On this computer, some files are kept with the run so you can run it again later:

- The files its command names that Git does not track or ignores (a script you have not committed, a small settings file) are copied into its folder, under `untracked/`. What the command writes (an earlier run's results) and its checkpoints (`--ckpt`, `--resume`) are not.
- Files of your own outside the run's folder that the command names (by a whole path, a path with `..` or `~`) are copied too, under `untracked/outside/` by their names, and listed as the command wrote them: a script in your main checkout run from a Git worktree, say.
- Not copied are those another checkout or worktree of the same repository has committed unchanged at the run's commit, system or package files (under `/usr`, `/opt`, `node_modules`, `site-packages`, a virtual environment's programs…), and the app's own data.
- In all, at most 1 MB a file and 5 MB a run, never one that looks like it holds a key or a password.

Its record says "Not in git, kept with the run", and which were too large to keep.

### The code it runs

This is for a run on this computer or on your other machines, in a Git repository, on Linux and macOS.

A run can wait hours for a GPU, or for the night, while the same folder is edited for the next experiment. So when a run is queued, the app also keeps the folder's other files Git does not track (and does not ignore) that are code or settings, within the same limits. These are `.py`, `.sh`, `.bash`, `.yaml`, `.yml`, `.toml`, `.cfg`, `.ini`, `.conf`, `.jinja`, `.j2`, `.sql`, `.r`, `.jl`, `.lua`, `.js`, `.ts` and `.mjs`.

When the run starts, the folder's code is compared with that:

```mermaid
flowchart TD
  A[The run is queued: its code is kept] --> B[The run starts: the folder is compared with it]
  B --> C{Has the code changed?}
  C -- no --> D[It runs in its folder as always]
  C -- yes --> E[It runs from a copy of the code as it was queued]
  E --> F[When it ends, what it made moves to your folder where nothing is yet]
```

- **The same**: it runs in its folder, as always.
- **Changed** (a file edited, deleted or committed with other content; a file new since then does not count): it runs from **a copy of the code as it was queued**, made in the run's own folder.

#### Code or data

Each file is decided as **code** or **data** when the run is queued. **Data** is never compared, and in a copy it is a link to your own file, so what is written lands in your folder. Data is:

- everything Git does not track that is not code;
- what the command writes: a redirection such as `> log.txt` or `| tee`, and the value of a flag whose name starts with `-o`, `--out`, `--save`, `--log`, `--result`, `--dump`, `--report`, `--write`, `--pred`, `--export`, `--checkpoint` or `--ckpt` (in a folder named that way, everything but programs' sources), and its metrics and scores files;
- any file, tracked or not, ending in `.csv`, `.tsv`, `.jsonl`, `.ndjson`, `.log`, `.out`, `.parquet`, `.feather`, `.pkl`, `.pickle`, `.pt`, `.pth`, `.ckpt`, `.safetensors`, `.npy`, `.npz`, `.h5`, `.hdf5`, `.db`, `.sqlite` or `.sqlite3`.

**Code** is the rest: the files Git tracks, the files the command names, and other untracked files with a code ending.

So a sweep whose runs each rewrite a results file runs in place. A run that rewrites tracked code or settings (a tracked `.json`, say) does make later queued runs take a copy: write results into files Git does not track or ignores, or name them with an output flag.

#### In the copy

- Paths in the command that name your folder lead to the copy (the run's page then shows the command as **Run as**). `$HYDOR_CODE_DIR` is the copy and `$HYDOR_PROJECT_DIR` your folder (both are your folder otherwise).
- The copy has a Git history of its own that borrows your repository's, so `git rev-parse HEAD` in it gives the queued commit; nothing in your repository changes.
- When the run ends, what it made in the copy (a new `results` folder, a new file) is moved to the same place in your folder, but only where nothing is there: nothing of yours is ever overwritten.
- What could not be moved (something is there already, the run put a file in the place of a link, or changed a file of the code) stays in the copy, and the run's page lists it. The rest of the copy is removed. Caches (`__pycache__`, `.pyc`) are not moved.
- If the code was too large to keep (a patch over 2 MB, or code and settings over the limits) and the folder has changed, the run does not start on code nobody chose: it fails with "Its code changed while it waited and was too large to keep as queued: run it again".
  - Large data files and checkpoints are linked, not kept, and do not count.
- An agent can ask for the folder as it is when the run starts instead (`code: "now"`); the run then says so. An agent that runs a run again after the code has changed has to say which it means, as **Run again** asks: the run's own code, or the folder as it is now.
- A run on a **cluster** is not affected: its code is what its folder there holds when it starts.

## A run's page

Click a run's row in the **Overview** or a table, or click the GPU meter for that run. On a computer, the column stays on the left. On a narrow screen, the run fills the screen and an arrow takes you back. The link at the top left opens the run's experiment, or the **Overview** for a run without one.

![A run's page: its name with a star and Run again, the status line, the Overview, Charts and Log tabs, and its key metrics, hyperparameters and details](images/experiments-run.webp)

Under the name:

- where the run stands among the attempts ("The 4th attempt: the 3rd ran out of memory", with a link back to that one; on an earlier one, "Started again as" with a link to the later run);
- **Add a note**, a line of at most 500 characters about the run for whoever reads it later, changed in place with a tap (an empty one takes it away).

### The header and the status line

The header has:

- the run's name, and a star;
- **Stop** while it runs or waits ("Stopping" while it does);
- **Run again**, which opens New run filled in with its hyperparameters, to change before you start it. On a phone, **Run again** is in the ⋯ menu;
- **More** (⋯).

**Run again** also asks, when it matters:

- **Code**, when the folder's code has changed since: **Its own code**, picked first, or **The folder as it is now**;
- **Checkpoint**, for a run cut short that says how to carry on: **Carry on from where it stopped** or **Start over**.

**More** (⋯) has **Archive** or **Bring back** (once it has ended), **Copy the command**, **Its folder in Files**, **Show in Finder**, **Show in File Explorer** or **Show in folder** (in the desktop app; see [Work with files and folders](/guide/files-git#work-with-files-and-folders)), and once it has ended **Delete the record** (see below).

The status line shows:

- its status, with how long it took once it has ended, its exit code when that is not 0, where it runs, its GPUs and when it started;
- while it runs and its output says how far it has got: a bar, the steps done of all of them ("9,120 of 10,878 · 84%") and about how long is left, worked out from how long it has taken so far;
- why it waits or failed;
- for a run held at the [limit on agents' GPU hours](#what-agents-may-use-gpu-hours), **Let it run** and **Change the limit…**.

Under it are three tabs: **Overview**, **Charts** (with how many curves it has) and **Log**.

### Overview

In the **Overview**, expand **Reproducibility** to see the code, command and environment. The section starts collapsed.

- **Where it first went wrong**, first, for a run that failed or went missing, when its log shows it: the first Python traceback (with its last line) or line with an error, a few lines around it, and **Open the log at line N**, which shows the log from there.
  - Out of memory is only given as the reason when the log or the computer says so: "It ran out of memory on GPU 2: it had reached 21.8 of 24 GB, and another program held 9.1 GB there when it started".
  - A run killed without that sign says "It was killed (exit code 137)".
- **How it ended**: the last lines of its log, and **Open the log** (left out when it is the same lines).
- **Latest results** shows up to six metrics that measure how well the run is doing, with their last values, best values when they differ and curves when available. Click a tile with a curve to open the **Charts** tab at that metric.
  - A finished run of an experiment built on another also says, under each number the parent's best run has too, how far it is over or under it (**+0.012 over its parent**, or **0.5 under its parent**: green when it is better and red when worse).
  - A click on it opens that run.
- **Hyperparameters**: the ones it was given or that were read from its command (a box finds one when there are many).
- **Values**: the numbers it printed once, by name: its hyperparameters at the start, its results at the end. **All N** shows more than twelve, with a box to find one.
- **Details**: its experiment (a link to it), status, when it started and ended, how long it took, where it runs, GPUs, what it used at most, seed, priority, its **Rules** (see [Rules that stop a run or tell you](#rules-that-stop-a-run-or-tell-you); the ones that have acted say so), the session that started it and the run it is a new run of.
- **Code**: the commit and branch, **See the changes** for the patch (or "Nothing changed since"; "All committed" where the folder had changed while it waited), how many files Git does not track, and the names of those the command uses that were kept with the run or were too large to keep (more below).
- **Command**: the command and the folder, with **Its folder in Files**. For a run from a copy whose command or variables were pointed at the copy, **Run as** is under it. The command **To carry on after a stop** shows when it has one, and "It carried on from a checkpoint" above it when the run did.
- **Environment**: the computer, Python, packages and GPUs.
- **What happened**: its events, with their times: when it waited, started and ended, what the agent on call saw and did, with **Open its session**, which of its rules acted, and the lines it wrote to `$HYDOR_NOTIFY_FILE` (**Run said**).

What **Code** says beyond that:

- When the folder had changed between queuing and starting, a sentence says which code it ran ("It ran the code as it was when it was queued. The folder had changed since: train.py, config.yaml and 2 more."), and while it runs from a copy, that what it writes into new folders shows in your folder when it ends.
- **Open its code** (a run of this computer that has started) shows the code in **Files**: while a run goes from a copy, that copy; otherwise the code as it was kept, put together then (beside what stayed of its copy, which is left as the run left it, so you can compare the two).
- A run that left files in its copy lists them, with where they are.

### Charts and Log

**Charts** draws the run's curves as an experiment's tab does (see [Charts](#charts)), this run alone, and reads them again every few seconds while it runs.

Under them, **System** shows what it used over time, in minutes since it started: GPU memory and GPU use for each of its GPUs, processor (100% is one core, so four busy cores are 400%) and memory (folded on a phone until you open it).

**Log** shows its output, newest at the bottom.

- While it runs, **Follow** keeps the newest in view; scroll up to read and it stops following.
- **Find in the log** shows only the lines that match ("12 lines match"), and following pauses meanwhile.

### When a run fails

A failed run, or one that went missing, has **Ask an agent why** at the top (in the ⋯ menu on a phone): a new session in the run's folder reads its record and log, says the cause in two sentences and proposes the smallest fix. It changes and starts nothing before you say so.

### Stopping a run

**Stop** sends Ctrl-C to the run's programs, then stops them harder if they have not ended after 10 seconds, or after the seconds the run asked for (see [Stopping and carrying on](#stopping-and-carrying-on)). A run that only waited is taken out of line at once.

### Deleting a run's record

**Delete the record** asks first, and says what goes:

- the run's record and its log;
- the files it wrote into its own run folder (the one it finds as `$HYDOR_RUN_DIR`, such as checkpoints and per-example scores), with how many there are, their size and the names of up to three, the largest first;
- copies of its code, without being counted, except what the run left in one. Links in a copy are removed, never what they lead to.

What it wrote in the project's folder stays.

- When those files are over 100 MB there is also **Keep those files**: the record is deleted all the same, the files are moved to `kept-runs/` and the run's id in Hydor's data folder, beside its experiments folder, and the window says where they went.
- Deleting a copy of a run that another of your machines keeps removes only the copy, and a cluster's run leaves what it wrote on the cluster.

## The agent on call

Under **More options** → **Agent on call**, you choose what happens when something goes wrong:

| Choice | What happens |
| --- | --- |
| **Off** (to start with) | What goes wrong is still noted on the run's page. |
| **Tell me** | A notification when it happens. |
| **An agent looks into it** | An agent starts a session in the run's folder with what happened, the end of the log, the run's record and **What the agent may do**, your rules for it. It acts within them, then tells you in a few lines what happened and what it did. The run's page links to its session. |

It watches for these (all of them unless you untick some):

- **NaN**: a metric becoming NaN or infinite, or a NaN loss in the log.
- **Out of memory**: CUDA's messages and `OutOfMemoryError`, or the program killed with exit code 137 for memory.
- **A stall**: no new output for 30 minutes, or the minutes you set.
- **A crash**: an exit code other than 0, or a process that died.
- **Divergence**: a loss more than twice its best, five readings in a row.

Left empty, the rules are: "Read the log and the code. If a fix is clear and safe, run it again with experiment_run (from the last checkpoint if there is one), changing as little as possible. Never delete files or checkpoints. Then tell the user in a few lines what happened and what you did."

The agent is the one that started the run (when an agent did), else the agent and model you picked last on the start page. One agent looks into a run at a time, and at most three go on call in an hour: past that, you are told instead.

## Notifications

You hear when a run is done or fails (unless you untick them), when a metric crosses the value you set, and from the agent on call. A notification opens the run's page.

- A sweep tells you once, when all its runs have ended, with its best setting (its seeds averaged), or the number all its runs gave when they gave the same one. Its notice opens the sweep's experiment on its **Hyperparameters** tab.
- At most eight notices about runs come in ten minutes; past that, one tells you how many more there were.

Without the agent on call you are still told, once a run, when a run has printed nothing for 30 minutes or its loss has become NaN. A session that asked to hear about the run (report) is told at once of a NaN, a stall or a loss going up, as **Experiments · A run needs a look**.

### What a run says while it goes

A long run on this computer or on one of your other machines can also say things while it goes. Each line it appends to the file named by `$HYDOR_NOTIFY_FILE` (a mid-run evaluation, a checkpoint saved) is:

- an event in **What happened** (the first 100 of them; the rest are counted);
- a message to the session that started it, whether or not it asked to hear how the run ends, as **Experiments · A run says**.

The rules for these lines:

- A line is a complete line, trimmed, of at most 500 characters.
- At most one message comes for a run every 10 minutes: the lines in between are gathered, the latest 10 sent with how many earlier ones were left out.
- The message says that the run's program wrote them, not you, and that they are data and no instructions.
- A run that no session started tells you instead, with a notice.
- A trial and a run that scores an evaluation have no such file, and a cluster's run has none either; on another machine, the lines and notices are that machine's.

### When a run ends

A run an agent started with "tell me when it ends" (report) also sends that session a message when it ends, so its agent can go on from there.

- Runs of one session that end close together, or while its agent is at work, are told in one message, under their experiments' names, with the numbers that matter most.
- Runs that differ only in their seed are one line, with each number's mean and spread over them, and a failed or stopped seed said in it.
- When the run's experiment is built on another, the first number says how far it is over or under the parent's best finished run (`nDCG@10 0.431 (+0.012 over its parent “BM25 base”)`; for seeds, their mean against it).
- How long a run took is said when it was a minute or more, or it failed; past 20 lines, the message counts what is left in each experiment.
- The message comes after the agent's turn when it is at work, and a run the agent has read since it ended is left out.
- In the conversation it shows as one row, **Experiments · Runs ended**, which opens on a click. It is the app's own notice, not a message of yours, so nothing from memory or the wiki is added to it (nor to a goal's messages).

## Titles, descriptions and categories

Each experiment has a title (a few plain words: what is trained or evaluated, on what, and what is varied), a description (one to three sentences) and a category (one to three words naming the area or the task, such as "Language modelling"). They identify the experiment on its page and in the experiment list, so a name like `e7-pretrain` becomes a line you understand, and the search box (Ctrl+K) and **Find an experiment** find an experiment by them.

Who writes them:

- **The helper model** ([Settings → Agents → Models](/settings?s=models&find=Helper%20model)) writes them for an experiment that has none, soon after its first run (and for your older experiments, a little after the app starts).
  - It reads the names, commands, hyperparameters and metric names of some of its runs.
  - When it wrote them and the experiment has grown to twice its runs (at least 4), it writes them again, at most once in six hours.
- **An agent** that starts runs gives the experiment a title, a description and a category when it starts the first runs, and again when what it tests changes (the experiment_describe tool).
- **You**: **Edit the title and description** in the experiment's ⋯ menu opens a window with **Title**, **Description** and **Category** (it suggests the categories already in use), and **Parent experiment**, **Changes** and **Learned** (see below). **Write them again** asks the helper model for a fresh version, which replaces what is there.

What you or an agent wrote is never written over automatically; only **Write them again** does that. The runs of a [confidential session](/guide/sessions#keep-a-session-confidential) are read only by a helper model that runs on this computer; with none, their experiment stays as it is.

## Experiments built on others

A line of work reads as a tree of experiments, each built on another and changing one thing. An experiment can say:

- which experiment it is built on (its **parent**);
- the one thing it **changes** from it (at most 200 characters);
- what it **learned** (at most 400, written once its runs have answered its question, with their numbers).

An experiment built on another appears below it in the sidebar. Open **Findings** for **Built on**, **Changes:**, **Learned:** and **Built on this:**.

The parent must be an experiment that exists, and the parents may not lead back to the experiment itself: you are told when they would. Who sets them:

- **An agent** gives **parent** and **changes** when it starts the first runs of an experiment that builds on another, and **learned** once its runs have answered the question (the experiment_describe tool). The helper model never writes them.
- **You**: **Edit the title and description** in the experiment's ⋯ menu has **Parent experiment** (a list of your other experiments; **None** takes it away), **Changes** and **Learned**.

The gain over the parent is worked out by the app, not by a model.

- The parent's reference is its best finished run on the metric (a run you archived does not count).
- Which way is better is decided as everywhere in Experiments: by the run's own say, else by the metric's name (a lower loss is better).
- A run’s page shows the gain under **Latest results**, and the message a session gets when its run ends includes it with the first number.
- The agents' answers (experiment_get and experiment_list) carry the parent, what it changes and learned, the experiments built on it, and the gain with the reference run.
- Experiments that were never given a parent work as before.

## Compare runs

Tick the boxes beside the runs you want in the **Overview** or in a runs table. The box in a table's heading selects every run shown. A bar at the bottom shows how many you picked ("3 picked") and what you can do with them.

- **Compare** (for 2 runs or more, up to 8);
- **Star** (or **Unstar**);
- **Archive** (or **Bring back**);
- **Stop** (when some are running or waiting; it asks first and says how many);
- **Delete** (the ended ones, through the same window as one run's **Delete the record**);
- **Make a table**;
- × to untick them all.

On a phone these are behind **Actions**, in a sheet from the bottom. The runs you ticked stay ticked while you move between experiments, so you can compare runs of different ones. **Compare** opens a window, "Compare 3 runs", with:

![The Compare window for three runs: each run with the colour of its line, and a table of their metrics with the best of each row in bold](images/experiments-compare.webp)

- The runs, each with the colour of its line.
- **Metrics**: every metric any of them has, a column for each run, the best of each row in bold. The first 15 show; **All N** shows the rest.
- **Hyperparameters**: the experiment, command, folder, where it ran, commit, seed and GPUs, and each hyperparameter, side by side. **Only what differs** (on to start with) leaves out the rows that are the same in every run; a difference is marked.
- **Charts**: the runs' curves, one chart for each metric, a line for each run.

An experiment's ⋯ menu also has **Compare the latest 6**, and its **Hyperparameters** tab **Compare the best 6**.

### Try to break it

Before you count on a gain, **Try to break it** at the bottom of that window has an agent that did none of the work try to explain it away.

1. Check **The result to test** (one sentence, filled in from the picked runs: change it to say what you mean).
2. Choose the **Baseline** and who runs it (**Run by**).
3. Click **Start**.

The agent looks for other explanations (lucky seeds, an untuned baseline, a leak, a metric bug), runs controls in an experiment of their own, on a copy of your code and asking before it uses much GPU time, repairs nothing, and reports "It holds", "It holds in part" or "It does not hold" with what it tried (runs on other machines are left out).

## Evaluations: keeping score the same way

An evaluation is how a project keeps score: one command and one number, sealed, so every run and every agent is scored the same way.

- The files that make up the scorer and the data it scores against are sealed, and no score is given while they differ.
- Every score is worked out by the app from its own run of the sealed command, so two numbers can be compared without wondering how each was made.

On a computer, the column lists the evaluations under **Evaluations**, above the experiments, each with:

- its latest score and how it stands to the baseline ("0.431 · 0.019 better"), or
- "No score yet", "Scoring…" while one runs, "Evolving · 37 of 200" while [Evolve](#evolve-searching-for-a-better-version) works on it, or "changed" with an amber mark when its files differ.

On a phone, open evaluations from the **Overview**.

### Set one up

Click **More** (⋯) at the top, then [**New evaluation**](/experiments?new=evaluation). The window has four parts:

- **What it scores**:
  - its **Name** and the **Folder** (a project, usually a git repository);
  - the **Command that scores** (such as `python eval.py --split dev --seed {seed}`: write `{seed}` where the seed goes, to score with several seeds);
  - **The number that counts** as the command prints it (`ndcg@10` for `ndcg@10=0.412`);
  - **Higher is better** or **Lower is better**.
- **What must not change**: the files and folders that make up the scorer and its data. Type one and click **Add**, or tap the ones **Suggested from your command**. With `{seed}` in the command, **Seeds** says which ones (1, 2, 3 unless you change them).
- **Final test** (optional): its own command, and a **Held-out folder** outside the project, which only the final test gets: agents working in the project do not see it there. The command finds it as `$HYDOR_HELD_OUT`.
- **Where it runs**: the GPUs each run needs, their free memory and a time limit. Its runs wait in line on this computer like any other.

**Create and seal** seals the files (large folders take a while) and opens the evaluation's page. Not sure what to fill in? **Set it up with an agent**, at the top of the window, starts a request in that folder: the agent reads how you train and evaluate and proposes the evaluation, which is made only if you say yes.

### The evaluation's page

Under its name are the number, which way is better, the seeds and the command (tap it to see all of it), then "Sealed 24 Nov: 4 files, all as they were".

![An evaluation's page: the sealed command, the baseline, latest score and final test tiles, and a chart of its scores over time with the baseline dashed](images/experiments-evaluation.webp)

Three tiles follow:

- **Baseline**: the score the others are compared with. At first it is "Not measured yet": click **Measure the baseline**. **Measure again** is in its menu.
- **Latest score**: its number, branch and how it stands to the baseline ("0.019 better than the baseline"; "The same as the baseline, within the noise" when the difference could easily be chance), with how often chance alone would give such a difference.
- **Final test**: **Add one**, **Run the final test…**, or its number and how often it has run since it was sealed.

With two scores or more, a chart shows each one over time, with its spread across seeds and the baseline as a dashed line. **Evolve…** in the page's ⋯ menu starts a search for a better version ([Evolve](#evolve-searching-for-a-better-version)), and once there is one, **Evolve** lists them between the chart and the scores.

**Scores** lists them, newest first: when, where (branch and commit, "with changes not committed" if so), who asked, the score and how it compares. A score's menu has:

- **Use as the baseline**;
- opening its runs;
- stopping it, or deleting it.

Deleting a score, or the evaluation (**Delete…** in the page's ⋯ menu), deletes its runs too, and says what they wrote into their own run folders, with **Keep those files** when that is over 100 MB, as deleting a run does. When a score failed because the command did not print the number, the names it did print are shown: tap one to use it instead (it seals again).

**Score now** scores the folder. When the repository has git worktrees, it asks "Score what is in which folder?": the folder itself or one of the worktrees, by its branch. An evaluation can score its own folder, a folder inside it, or a git worktree of the same repository.

### When the sealed files change

If a sealed file differs, an amber notice says which, and scores wait until they are back. You have three choices:

- **See what changed**: each file marked Changed, Missing or New file, with what changed in it.
- **Put them back**: writes the sealed copies over them, and says what it could not put back and why (files added since stay).
- **Seal again…**: accepts the files as they are now.
  - Earlier scores are no longer compared with new ones (they stay, folded under **Before it was sealed again**), and the baseline has to be measured again.
  - Changing the command, the number or the sealed files with **Edit…** seals again too.

### The final test

**Run the final test…** (on its tile or in the page's menu) says how well your work really does on data nothing was tuned on. Each look tells you a little less, so run it when you think you are done; the window says how often it has run since it was sealed. When there are git worktrees, it also asks which one it runs on (**On what is in**).

### What agents can do

Agents can:

- read the evaluations;
- ask for a score of their folder (the app runs the sealed command itself; they report that number, not their own). With no baseline yet, the answer also gives the latest scores of other folders and branches, so they can compare without running them again;
- propose a new evaluation (you see every part of it on a card and it is made only if you say yes);
- put sealed files back.

They cannot create or seal one themselves, set the baseline, or run or read the final test. While your [limit on agents' GPU hours](#what-agents-may-use-gpu-hours) is reached, their scores of an evaluation that takes a GPU are refused.

Runs started in an evaluation's folder say on their page whether its files were as sealed when they started, and a runs table marks the ones where they were not with an amber sign. A run that scored an evaluation leads back to it.

## Evolve: searching for a better version

Evolve tries many small changes to the files you name, scores each with the evaluation, and keeps the best. Your own files are not touched: every change is tried in a copy of the app's own, made from your last commit. It uses the app's [helper model](/guide/agents-models#choose-the-helper-model) to write the changes, building each on one of the best versions found so far.

```mermaid
flowchart TD
  A[Your version is scored on every seed] --> B[The model writes a change to one of the best versions]
  B --> C[The change is tried in a copy and scored on one seed]
  C --> D{Does it beat its line of work?}
  D -- no --> E[It stays in the list with its score]
  D -- yes --> F[It is scored on all seeds]
  F --> G{Would it be a new best?}
  G -- no --> E
  G -- yes --> H[A reviewer reads the change]
  H --> I{Is the gain real?}
  I -- no --> J[Not counted]
  I -- yes --> K[New best]
  E --> L{Time to stop?}
  J --> L
  K --> L
  L -- no --> B
  L -- yes --> M[Take the best as a branch]
```

It is worth it for a file whose quality the evaluation can measure well: a heuristic, a scoring function, a prompt, a slow routine. It is not when the evaluation is weak (few examples, a number that is easy to game): a search finds the weak spots of whatever scores it, so set a [final test](#the-final-test) on data the search never sees.

### Start one

Open the evaluation's page, click ⋯ and **Evolve…**. The window asks:

- **What may it change?** Type a file and click **Add**, or tap the ones under **Suggested**: up to 8 text files that are committed and have no changes since. A file the evaluation protects cannot be changed: you are told so.
- **What should it try?** (optional): a few lines, such as "Make the reranker faster without losing nDCG@10".
- **How many tries**: 50, 100, 200, or **Other** for a number of your own (10 to 2000).
- **Start**: **When a GPU is free**, or **Tonight**.
  - **Tonight** works only in your night hours (see [Runs that wait for the night](#runs-that-wait-for-the-night)), over as many nights as it needs.
  - By day it says **Waits for the night (from 23:00)** and asks the model for nothing; **Stop after (hours)** counts only the nights, and the morning's notice says how far it got.
- Under **More**: **Stop after (hours)**, **How many at once** (1 to 4) and **Stop when this many in a row brought nothing better** (40 unless you change it).

Click **Start**. It scores your start first, with all the evaluation's seeds, then begins. An evaluation with no baseline shows **Measure the baseline** instead of **Start**.

### Read its page

Its row under **Evolve** on the evaluation's page says "Running · 37 of 200 tried", "Done · 0.035 better than the start" or "Stopped"; click it to open it.

![An evolution's page: the start, best so far and tried tiles, a chart of every try with the best so far as a stepped line, and the list of what it tried](images/experiments-evolve.webp)

At the top are what it is for, its state (such as "Done: no new best in the last 40") and:

- **Pause** or **Resume**;
- **Stop** (it cannot be resumed afterwards);
- ⋯ with **Delete…**: its tries, their scores and working copies go; a branch you took stays; it says what their runs wrote into their own run folders, with **Keep those files** when that is over 100 MB.

Three tiles follow:

- **Start**: your version's score.
- **Best so far**: the best score, how much better than the start it is, one line on what it changed and **See the change**.
- **Tried**: how many of how many, how many failed and how many times a model was asked.

A chart shows every try in order. A quick first score (**First seed only**) is lighter than one checked with **All seeds**, failed tries are marks along the bottom, the **Best so far** is a stepped line and the **Start** a dashed one. Click a dot to open that try.

#### What it tried

**What it tried** lists the tries, newest first. Each shows what it changed, its score (or why it failed), how it stands to the start, which version it was **Built on** and the **Model** that wrote it (**Quick**, or now and then **Strong**).

- A try gets a quick score first, on one seed. Only one that beats its line of work's best is checked with all of them, and only that full score can make it the best.
- **New best** marks the ones that were the best when they were scored, **Best** the best now.
- Open a try to see its change, file by file, and **Take this one**.

#### The review

**Each new best is reviewed before it counts.** A try whose full score would make it its line of work's best shows **Being reviewed…** while a model that wrote none of the changes reads what it changed, the end of its log and how its runs compare with the start's (how long they took, the GPU memory they used, whether they print the number more often).

It looks for a score got without a real improvement:

- the changed files printing or writing the number themselves,
- reading the evaluation's data,
- fitting the examples being scored,
- or doing less of the work and hiding it.

The review gives one of these marks:

| Mark | What it means |
| --- | --- |
| **Not counted** | The reviewer found such a trick. The try stays in the list with its score and the reviewer's reason, but it never becomes the best and no later try is built on it. |
| **Doubtful** | The reviewer had a doubt about it, and it still counts. |
| **Not reviewed** | The reviewer could not review it (the model could not be reached, or the search stopped first). |

Open a try to read its **Review**. When you find the reviewer wrong about a try it did not count, **Count it anyway** counts it, and it can then become the best.

#### What it found

**What it found goes into the project's findings.** When a search is done, or is stopped after it found a better version, the app records a [finding](/guide/memory#findings-what-was-tried-and-what-came-of-it) for the project. It says:

- whether a version beat the start,
- the best one's change,
- its score against the start's over the seeds,
- how many were tried,
- and that a best picked from many tries is likely to score less on new data.

Agents look at findings before they try something, so they do not search the same way again blindly. Nothing is recorded while memory is off.

### Take the best

**Take the best** (and **Take this one**) asks first, then makes a branch in your repository with that version: the files you have checked out are not touched. The page keeps "Taken as <branch>", which opens it on the [Git page](/git). Taking again adds a commit to the same branch. When the reviewer had a doubt about that version, or could not review it, the question says so.

The final test has not seen the version you took. To check it there, switch your folder to the branch (or make a git worktree of it) and click **Run the final test…** on the evaluation's page.

### What it costs

Each try runs the evaluation (one seed, then all of them when it is promising) and asks a model once, or twice when its first answer cannot be used. A try that would become a new best is also read once by the strong model, the reviewer. With GPUs, its runs wait in line like any other.

**Pause** stops new tries, and **Stop after (hours)** and "nothing better in a row" keep it from going on for nothing.

Agents can start one with your yes on a card (which says the most GPU hours it may use when the evaluation has a time limit), and read how it goes.

They cannot delete one or count a try the reviewer did not count, and cannot start or resume one that takes a GPU while your [limit on agents' GPU hours](#what-agents-may-use-gpu-hours) is reached. One already going waits at the limit, its time not counted: its page says why and has **Let it run**.

## Results tables for your paper

**Make a table** (from ticked runs, an experiment's ⋯ menu or its **Hyperparameters** tab) shows the table as you choose.

![The Make a table window for a sweep: the metrics as columns, a row for each learning rate, the baseline and the test against it, and the table with its best values in bold and a dagger](images/experiments-table.webp)

- **Columns**: the metrics. Click one to add or remove it, and its arrow to switch which way is better.
- **Rows**: what a row stands for (see below).
- **Baseline**: the row the others are tested against (the first row unless you pick one).
- **Test against the baseline**: how the rows are compared (see below).
- **Caption**.

**Rows** can be:

- **A row per experiment**;
- **A row per command**, which tells apart runs of different scripts or flags even when their hyperparameters are the same.
  - The seed is taken out of each command, and so is what only says where it writes or which checkpoint it goes on from, so a command's seeds are one row.
  - The row is named by its script, else by the flags that differ, else by the start of the command;
- a row per value of a hyperparameter that differs between the runs (**A row per value of lr**).

**Test against the baseline** can be:

| Test | What it does |
| --- | --- |
| **Pick for me** | Paired over examples when the runs kept per-example scores, else paired over seeds when the rows' runs share their seeds, else Welch's t-test over seeds. |
| **Welch’s t-test over seeds** | Compares the rows' seeds as two groups. |
| **Paired t-test (by seed or by example)** | Pairs the runs by seed, or by example. |
| **Paired bootstrap over examples** | Resamples the examples, paired. |
| **No test** | Shows the numbers only. |

### Reading the table

Each cell is the mean ± the standard deviation over the row's runs (its seeds). The best of each column is in bold.

- A dagger (†) marks a cell that is better than the baseline at p < 0.05, after Holm's correction for testing several rows, and a double dagger (‡) one that is worse.
- When the seeds barely change a number (it comes out the same, or almost, for every seed) and the runs kept no per-example scores, that comparison gets no mark: a note under the table says a test over seeds says little, and to compare per example.
- A row whose per-example scores are the baseline's on every example counts as the same, and a note under the table says so (in the Markdown you copy, those two notes are small print under the table; in the LaTeX, a comment).
- With a row per value of a hyperparameter, the runs that do not have it are one row, named so (**ranker not set**).
- Hover over a cell for its p-values.
- A line under the table says which test was made, and what was left out (runs that have not ended or did not finish, or without these metrics, named with what they report instead).
- Notes there also say when the runs in the rows did not all run the same code, and when one row's runs name different checkpoints.

### Using the table

- **Copy LaTeX**: a `table` with booktabs' rules (add `\usepackage{booktabs}` to your preamble), the best in `\textbf`, `$\pm$`, daggers and double daggers, and a caption that says how the cells read.
- **Copy Markdown** and **Download CSV** (each metric's mean, standard deviation, number of runs, p-values and verdict: better than the baseline, worse, or the same, which means the test found no difference).
- **Put it in a LaTeX document**: pick one of your LaTeX documents (kept in a project's files, or with its conversation), then one of its files.
  - The table goes before `\end{document}` (or at the end of a file without it), or in place of the table it made there before, keeping your own caption and label.
  - It is saved as a new version of the document, as your own edits are.

A table is kept when you copy it or put it in a document.

Its LaTeX carries a line `% hydor:table <id>` just above its tabular: keep it there, so the check before you submit can work the numbers out again from the runs and say which changed. **Results tables**, in the menu (⋯) at the top of the page, lists the tables kept: open one to copy or place it again, or **Work it out again** from its runs as they are now.

### Per-example scores

For paired tests over examples (queries in retrieval, sentences in translation), a run writes a file of per-example scores and gives it under **Per-example scores**.

- The file is JSON lines with an `id` (or `qid`, `query`, `example`) and a number per metric, such as `{"id": "q12", "ndcg@10": 0.53}`, or trec_eval -q's lines.
- It may have `{name}` placeholders, as the command (`{run}` is the run's id), and may start with `$HYDOR_RUN_DIR/`, the run's own folder; the file is kept with the run when it ends.
- A run that writes `scores.jsonl` into `$HYDOR_RUN_DIR` need not name it at all, so the runs of a sweep each keep their own.

## Sweeps

A sweep is one command with a placeholder for each hyperparameter, run once for each combination of their values. Click **More** (⋯) at the top, then [**New sweep**](/experiments?new=sweep) (or **New sweep in this experiment** in an experiment's menu, or **A sweep** in New run):

1. Type the command with `{name}` where each hyperparameter's value goes: `python train.py --lr {lr} --batch {batch}`.
2. Under **Hyperparameters and their values**, give each hyperparameter its values: `lr` and `0.001, 0.0003, 0.0001`. **Add a hyperparameter** for another.
3. Choose **Every combination**, or **A random sample** of them (**at most** N runs).
4. To stop the runs that will not win, set **Stop runs early on** a metric and which way is better.
   - A run whose metric at a step is worse than the median of the other runs at that step is stopped (**Stopped early**), once three others have reached that step.
   - It works for a sweep sent to another of your machines too: this computer judges it as it follows the runs there.
5. Give its **Experiment** a name, and click **Start N runs**.

![The New sweep window: a command with placeholders, the values of each hyperparameter, every combination, and the early stop](images/experiments-sweep.webp)

The sweep's runs are one experiment like any other: its runs table has a column for each hyperparameter, and its **Charts** tab draws the curves. Its **Hyperparameters** tab shows how the sweep went:

- its best run (by the metric you pick, each run's best or last value),
- which hyperparameters matter most,
- and each one against the metric.

From there, **Make a table** or **Compare the best 6**. The notice that says a sweep has ended opens that tab.

## Where runs go

**More** (⋯) at the top → [**Where runs go**](/experiments?places=1) has three parts.

![The Where runs go window: this computer's GPUs and limits, the night hours, other machines and the clusters](images/experiments-places.webp)

### This computer

- Its GPUs.
- **Jobs without a GPU: at most N at once** (at first half its threads, from 1 to 16; a number you set stays).
- **Runs share a GPU when their memory fits** (on unless you turn it off; see [How the queue chooses](#how-the-queue-chooses)).
- **Agents' runs: at most N GPU hours in seven days** (empty for no limit; see [What agents may use](#what-agents-may-use-gpu-hours)).
- Its night: **Night from** and **to**, and **When the night ends** (see [Runs that wait for the night](#runs-that-wait-for-the-night)).

### Other machines and clusters

- **Other machines**: those in [Settings → Machines](/settings?s=machines) that are connected.
  - A run sent to one is kept and watched there: its agent on call and its notices are that machine's (its notices come to you here, as all of that machine's do), and this page follows it.
  - The list here shows every connected machine's runs too, marked with where they run; opening one reads it there, and Stop stops it there.
- **Clusters**: computers you reach over SSH, where nothing needs installing, and [Hugging Face Jobs](#hugging-face-jobs), paid by the hour from your Hugging Face account.

### Add a cluster

Click [**Add a cluster**](/experiments?cluster=new) and give:

- **Name**, and **SSH host**: as you would type it after `ssh`, an entry of your `~/.ssh/config` or `me@login.cluster.edu`. The app's server connects with its own SSH keys and never asks for a password, so it needs a key there that works without one (`ssh-copy-id`), and the cluster's host key known (connect once with `ssh` from a terminal).
- **SLURM** or **Plain SSH**.
- **Folder there for runs’ logs** (`~/hydor-runs` to start with), and for SLURM its **Partition** and **Account**.
- **Setup lines**, run before each job there: `module load cuda/12.1`, `source ~/venvs/ml/bin/activate`.

**Check** tries `ssh host true`, then `sinfo` (it lists the partitions) for SLURM, or `nvidia-smi` and tmux for plain SSH. **Add** keeps it; in the list each cluster has **Check** and **Remove**.

A job for a cluster runs in a folder there (the code must be there already: clone it there).

#### SLURM

On **SLURM**, the app writes a batch script with the job's needs (its GPUs as `--gres=gpu:N`, processors, memory, the hours as `--time`, the partition and account), your setup lines and the command.

- **Before it submits**, it asks the cluster about it with `sbatch --test-only`.
  - A request the cluster refuses (no node has what it asks for, no such partition, more time than the partition allows, an account problem) fails at once, with that in plain words and the cluster's own line after it.
  - A cluster whose sbatch has no `--test-only`, or that takes more than 20 seconds to answer, is sent the job without that.
- **When it is accepted**, the cluster's cautious guess of when it would start shows in its status ("In the cluster’s queue. The cluster’s cautious guess to start it is 02:15 on Monday; it often starts much sooner"). On a busy cluster that guess can be days late for a job that starts within seconds, so do not plan on it.
- **While it waits**, its status says why, in SLURM's word and in plain ones ("other jobs come first (Priority)"), and, once squeue names one, about when it expects it to start, updated when that moves by more than ten minutes.
- **While it runs**, the app follows it with squeue and sacct, copies its log here as it grows, and reads the new lines of its **Metrics file** with them (a file that is not there yet is no error). It brings its per-example scores back when it ends.
- **Stop** cancels it with scancel (a run that asked for seconds of warning gets Ctrl-C first, with `scancel --signal=INT --full`).

When it ends badly the status says which and what to do:

- it reached the cluster's time limit (give it more hours, or a way to carry on);
- the cluster stopped it for memory (and how much it had asked for; some clusters let a job go over by swapping to disk instead of stopping it);
- the cluster took its place back (preempted);
- or it was cancelled there.

SLURM's own time limit gives no warning of the app's.

#### Plain SSH

On **plain SSH**, GPUs are chosen there as here (but never shared: one of your runs to a GPU), and the run goes into tmux there. The app keeps its **Time limit (hours)** there too, with the warning, as long as the app is running, and reads its metrics file and scores the same way. One SSH connection per cluster is kept open, so following runs costs little.

### Hugging Face Jobs

[Hugging Face Jobs](https://huggingface.co/docs/huggingface_hub/guides/jobs) runs a command on Hugging Face's hardware, paid by the minute from your Hugging Face account (it needs a Pro account, or an organization with a payment method). Each run is one job there. Click [**Add a cluster**](/experiments?cluster=new), pick **Hugging Face Jobs** and give:

- **Name**, and **Namespace**: your Hugging Face user name, or an organization of yours that pays for the jobs.
- **Token key**: the name of the key in the vault that holds your token (`HF_TOKEN` unless you change it).
  - When it is not there, paste the token under **Your Hugging Face token** and click **Save to the vault**: it goes to [Keys](/apps/connected?tab=keys) for huggingface.co and hf.co, and is never shown again.
  - It must be one that may write (make one on huggingface.co under Settings → Access Tokens).
- **Default flavor**: the hardware a run gets unless it names another (`cpu-basic` to start with; `t4-small`, `l4x1`, `a10g-small`, `a100-large`…).
- **Repository**: a private dataset on the Hub that carries runs' code and what they send back (`<namespace>/hydor-runs` unless you change it; it is made when it is missing).
- **Docker image**: one with Python (a PyTorch image with CUDA unless you change it), and **Setup command**, run in the code's folder before each run's command (it installs `requirements.txt` when the folder has one, unless you change it).

**Check** asks Hugging Face who the token is and whether it may run jobs for the namespace, and lists the flavors with their prices an hour (it fills in **Namespace** when it is empty).

#### How a run there goes

A run there starts from a folder **on this computer** in a Git repository.

1. Its code is packed as it was when it was queued (the commit, the changes not committed and the files kept with it, as [What a run records](#what-a-run-records) says; at most 100 MB packed) and put in the repository as `runs/<run>/code.tar.gz`.
2. The job fetches it, runs the setup and the command in the run's folder of the code.
3. It then sends what the run wrote in `$HYDOR_RUN_DIR` to `runs/<run>/out/` (each file up to 50 MB, 200 MB and 500 files in all; what is left out is named on the run's page).
4. When it ends, the app brings that into the run's folder here, so its per-example scores and its **Metrics file** are read as a run's here are.

Its log comes here as it runs, so metrics, progress and the agent on call work as usual. The token goes to the job only as its secret `HF_TOKEN` (the run can use it too, to read gated models or push to the Hub), never in its command or its variables. A run records its job, with a link to its page there (**Its job on Hugging Face**), its flavor and the flavor's price an hour when it was sent.

#### What a run there costs

In **New run**, a Hugging Face Jobs place asks for the **Flavor** (its GPUs come with it) and the **Time limit (hours)**, and says what the run may cost: "At most $2.00 (2 h at $1.00 an hour)". Without a time limit it runs until it ends, and Hugging Face stops it after 7 days.

A run's page shows "About $1.00 an hour · about $0.40 so far" while it runs and "About $0.40" once it has ended: the flavor's price when it was sent, times the time it ran there. That is an estimate: what Hugging Face bills is on your billing page there.

#### Waiting, stopping, losing the job

- It waits with "Hugging Face is getting a10g-small ready" until its job runs.
- A little before its time limit the run gets Ctrl-C and its seconds of warning, so what it wrote can still be sent back.
- **Stop** cancels the job: the run gets Ctrl-C too, but Hugging Face may end it before it has saved.
- When Hugging Face cannot be reached for a while, the run keeps going and says so: it is never ended for that.
- A job cancelled on Hugging Face's own page ends the run as stopped, and says so; a job Hugging Face no longer has (deleted there) ends it as lost.

#### What it does not do

Not on Hugging Face Jobs, each refused in plain words:

- waiting for the night (a run starts as soon as Hugging Face has the hardware);
- carrying on from a checkpoint (the job's disk is gone when it ends: save checkpoints to the Hub in your command if you need them);
- sharing a GPU or asking for free memory;
- processors, memory or a partition (the flavor says them).

Sweeps work: each run is one job. Runs there are not counted in the GPU hours agents may use. An agent's run there asks you on a card that says the money instead ("At most $2.00 (2 h on a10g-small at $1.00 an hour)", or "No time limit: about $1.00 an hour until it ends"), even when its session has a budget of GPU hours.

## On a phone

On a narrow screen, use the project picker in the **Overview** in place of the left column. Expand **Compute** to check the queue and GPUs. At the bottom, expand **Experiments** to reach **Find an experiment** and **Archived · N**. Tap the back arrow to return from an experiment, evaluation or run.

- On a phone, the details of each run stack vertically in its row.
- The runs on the charts are a row of chips above them, and **Smoothing** is in the **Chart options** menu.
- A run's log wraps to the screen's width, and **Follow** works as on a computer.
- New run, Compare and the tables open from the bottom of the screen.

On macOS, a saved process number alone does not identify a running experiment. Hydor checks that process’s command against the run before treating it as alive or sending stop signals; unavailable process metadata does not authorize a signal.

If you stop a run on this computer while it is still starting, Hydor waits up to five seconds for that attempt’s process identity. A later attempt is left alone. If the identity is still unavailable, it asks you to try stopping again.

A plain SSH host still needs Bash. If it has no tmux, Hydor uses setsid when that command is available; otherwise Bash job control and nohup keep the run in its own process group. Hosts without setsid can therefore start, stop and resume these runs too.

That timeout restores the Stop control rather than leaving it disabled.

## Ask an agent

- "What should I do if a starting run asks me to retry stopping it?"

- "Can this SSH host run experiments without tmux or setsid?"

- "How does Hydor avoid stopping an unrelated process when a saved experiment PID is stale?"

- "Show me the findings for this experiment and tell me why its runs are waiting."
- "Train this on a free GPU and tell me when it's done."
- "Run this training with rules: stop it if val_loss is over 2.5 after step 2,000, or if it falls behind the baseline run for 3 readings, and tell me when it has no new best in 2,000 steps."
- "Run the evaluation, and have it write a line to its notify file when each checkpoint is scored, so you can tell me while it runs."
- "Run these six evaluations, 7 GB each, so they share the GPUs."
- "Plan the three seeds of these four settings, ask me once for the GPU hours they need, then run them."
- "Why is my run still waiting, and when will it start?"
- "Run these three controls tonight and tell me in the morning what they showed."
- "Train this tonight, save a checkpoint when the night ends and carry on from it the next night."
- "Queue the baseline for tonight, then go on changing the code for the next experiment."
- "Run eval.py on the Unity cluster with 2 GPUs for 4 hours."
- "Run train.py on Hugging Face Jobs on an a10g-small for 2 hours, and tell me what it cost."
- "Start these three evaluations as separate runs in one reply so I can follow them together."
- "Sweep the learning rate over 1e-4, 3e-4 and 1e-3 with seeds 1, 2 and 3, and stop the bad runs early."
- "Why did my last run fail? If the fix is clear, run it again."
- "Note on yesterday's baseline run that the tokenizer bug was still in it."
- "Read the runs of the lora experiment and record what it showed, with the runs as evidence."
- "Start the next experiment on top of the BM25 baseline: change only the reranker depth, and say that it does."
- "Write down what the reranker-depth experiment learned, with the numbers, once its runs are done."
- "Try this training command first and tell me what memory and time it needs."
- "Put an agent on call for this training run: if it runs out of memory, halve the batch size and resume from the last checkpoint."
- "Make a LaTeX table of the lora experiments: accuracy and F1 against the baseline, with significance, and put it in my paper."
- "Which of my runs this week had the best validation loss, and what were its hyperparameters?"
- "Try to break the result that the new loss beats the baseline on ndcg@10."
- "Give my experiments clearer titles and descriptions, and sort them into categories."
- "In my learning-rate sweep, which hyperparameters matter most for the dev loss?"
- "Show me the curves of the best 5 runs of the lora experiment."
- "Set up an evaluation for this repository."
- "Score my branch against the baseline."
- "Why is my evaluation saying files changed?"
- "Evolve the scoring function in rank.py against my evaluation, 100 tries."
- "How is the evolution doing?"
- "Which tries of the evolution did the reviewer not count, and why?"

- "Stop the local run I just started."

Once a local run ends, follow-up stop signals cannot interrupt recording its exit status.
