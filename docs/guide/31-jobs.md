# Jobs

Jobs shows the long work that your sessions run in the background, all in one searchable list: training runs, indexing, downloads and subagents. For each one you see how long it has run, how far it has got and roughly how long it has left, what is waiting to start and what it waits for, and how the finished ones ended.

You can read a job's output and stop it from there, and you can ask an agent to run one thing after another.

![Jobs with status filters and counts beside separate groups for running jobs, queued jobs and servers](images/jobs.webp)

## What Jobs shows

Click **Jobs** on the rail, or go to [Jobs](/jobs). On a phone it is among the tools at the bottom of the drawer. The number on its icon counts running jobs, excluding servers.

A job is any of these:

- a background task of one of your sessions: a command, a monitor (a watch on a log or a program) or a subagent of the agent's own program, such as Claude Code's. Sessions you run outside Hydor, in VS Code or a terminal, show theirs too;
- work an agent started as a job, or left running on its own (see [How agents put work here](#how-agents-put-work-here));
- a [SLURM job](#slurm-jobs) an agent submitted, on this computer or on a cluster it reaches over ssh;
- a run of [Experiments](/guide/experiments) that is running or waiting in its queue;
- a Hydor subagent, a session that another session started for part of its job, while it works (see [Subagents](/guide/sessions#subagents)).

Type in **Search jobs** to find work by name, session, project, tag, command, job ID or cluster. You can also search for a status, a queue reason, progress or the latest line of output.

Each word can come from a different part of the job. For example, `unity evaluation` can find an evaluation by the cluster it runs on.

The status filters and their job counts stay visible on the left. On smaller screens, scroll sideways through the filters above the list.

- **Active** is the default filter. It shows running jobs, queued jobs and servers.
- Pick **Running**, **Queued** or **Servers** to see one of those on its own.
- Pick **Finished** for recent history, **Failed** for failures only or **All jobs** for both active and past jobs.
- If you start a search before picking a status, it searches **All jobs**.

Use **All projects** and **All tags** to narrow any view. The page updates by itself.

## At work

**By status** is the default view. It separates **Running**, **Queued** and **Servers** and groups finished jobs by day.

Choose **By project** to group the same jobs by project. Each heading shows how many jobs are running or queued. Click it to collapse or expand the group. Jobs without a project appear under **No project**.

A job row shows its name and state and, when available, its session. For a job without a session title, a command preview can tell you what it runs. Click the row to open [the job's panel](#a-jobs-panel-and-stop), where you can read the full session title, command and output.

The **⋯** menu on a row has:

- **Details and output**;
- **Open session** (**Open run** for a run of Experiments);
- **Edit tags…**;
- **Move to Servers** or **Move to Running** (see [Servers](#servers));
- **Stop**, when you can stop the job.

## Running

A running job says how long it has run ("running for 12 min 05 s"). When the job says how far it is, there is a progress bar with a percentage. Point at the bar to see the job's own count, such as "step 120/500". When there is no time left to show, that count stands under the bar.

![Running jobs with elapsed time, progress bars, percentages and estimated time left](images/jobs-running.webp)

### Time left

When there is something to go by, the row says "about 1 h 12 min left". The app takes the first of these that it has:

1. the time left that the job itself printed, as many progress bars do;
2. how fast its progress has moved so far;
3. the estimate the agent gave when it started the job;
4. how long the same command took in the same folder before, when it finished well in the last week.

Point at the time to see which one it is; the job's panel says it too.

- **(a guess)** beside the time means it is a rough one: a single progress reading, the agent's estimate or an earlier run.
- **over its estimate** replaces the time when a job has run longer than expected.
- With nothing to go by, no time is shown.

## Queued

A queued job has not started yet. Its row says why:

![Queued jobs with the jobs they depend on, their place in the queue and estimated start times](images/jobs-queued.webp)

- **Waits for** and the names of other jobs: it starts once they have all finished well. Click a name to open that job. The panel of a job that others wait for says **Then** and who comes next.
- **Next in queue** and the queue's name, or its place, such as "3rd in queue gpu": a queue runs one job at a time, in the order they came, across all your sessions. The first in line may still be waiting for another job, and the ones behind it wait too.
- **Waiting for a free GPU** or **Waiting for a free slot**: an Experiments run waits for room (see [How the queue chooses](/guide/experiments#how-the-queue-chooses)).
- A [SLURM job](#slurm-jobs) says why its cluster holds it back, such as "In the cluster’s queue: other jobs come first (Priority)".

When the jobs ahead of it have estimates, the row also says when it should start, such as "starts in about 40 min".

**Stop** on a queued job means it never starts, and neither do the jobs that wait for it. If a job that another waits for fails or is stopped, the waiting one never starts either.

A job's life, from the moment it is added to the way it ends:

```mermaid
flowchart TD
  A[Job added] --> B{Does it wait for other jobs or a queue?}
  B -- no --> D[Running]
  B -- yes --> C[Queued]
  C -- the jobs it waits for finished well and its turn came --> D
  C -- a job it waits for failed or was stopped --> F[Never started]
  C -- you stop it --> F
  D -- exit code 0 --> G[Done]
  D -- any other exit code --> H[Failed]
  D -- you or an agent stop it --> I[Stopped]
  D -- nobody saw how it went --> J[Ended]
```

## Servers

Some commands never finish by themselves: a development server, a web or API server, a notebook or a model server that a session left running in the background. Jobs tells them apart by their command and shows them with their project.

- Select **Servers** to see only servers.
- They run until you stop them, with **Stop** as on any other command.
- Servers are excluded from the running count and from the chart in **Timeline**.
- Once one ends it goes to **Finished**.

Work an agent [left running on its own](#how-agents-put-work-here) goes here too when its command looks like a server or a worker: a development server, `http.server`, a command with `--port`, or one with the word serve, server, worker or daemon in it. Such a job does not keep its session working: the session can finish while the server runs on.

On Linux, Hydor also detects servers by what they listen on. A process that outlives its parent and accepts TCP connections only on this computer (loopback), such as a preview proxy, appears under **Servers**.

### Move a job to Servers or back

You can move a job between running jobs and servers yourself. It works for a job that runs: one Hydor found, one an agent added with `job adopt`, one started with `job`, or a SLURM job.

- **Move to Servers**, in its **⋯** menu or in its panel: it stays listed here but no longer keeps its session working.
- **Move to Running** puts one back among the jobs that run, and it counts again.

Nothing asks first, since you can undo it with one click.

## Finished

**Finished** shows up to 500 jobs that ended in the last 7 days, newest first, under **Today**, **Yesterday** or the date. In **By project**, each project has its own history. Choose **Show more jobs** to see older entries. Each row shows when and how the job ended. Open it to see how long it took.

![Finished jobs grouped by day, with the exit code and reason for a failure and an explanation for a job that never started](images/jobs-finished.webp)

| Label | What happened |
| --- | --- |
| **Done** | It finished well. |
| **Failed** | It failed, with its exit code when there is one (the number a program ends with; anything but 0 means something went wrong). |
| **Stopped** | You or an agent stopped it. |
| **Never started** | It never ran, and the reason says why, such as a job it waited for having failed. |
| **Ended** | Work that was already running when it was added to Jobs, or that Hydor found running on its own, has ended, and nobody saw whether it went well. |

Pick **Failed** to see only failures. **Remove from this list**, in a row's **⋯** menu, takes one job out. **Clear history** asks before removing all finished jobs, including those your filters hide. Your sessions and runs of Experiments stay.

## Tags

A tag says what kind of work a piece of work is, such as `experiments` or `data-collection`, so you can see at a glance what is running and look at one kind of work at a time. Tags never name a project or a topic; your sessions and projects are shown beside each job already.

A job has up to 3 tags, in small letters with hyphens between words: "Data collection" is kept as `data-collection`. The **All tags** menu filters by the first one.

There are nine broad kinds of work, and nearly everything fits one of them:

| Tag | The work |
| --- | --- |
| `experiments` | training, evaluation, sweeps and benchmarks |
| `data-collection` | crawling, scraping, downloading, querying services, labelling or generating data |
| `data-processing` | cleaning, converting, indexing and embedding data |
| `development` | writing or changing code, documents or translations, and reviewing them |
| `builds` | building, compiling and packaging |
| `tests` | test suites, type checks and linting |
| `deployment` | shipping, releasing and running servers |
| `analysis` | research, reports, plots and statistics |
| `maintenance` | backups, clean-up and updates |

Each piece of work is tagged on its own: it never takes the tag of its session, so one session's build, its tests and its download each sit under their own kind. The broad tags have colours of their own, the same wherever they show.

You don't have to tag anything yourself:

- **The agent that starts a job** tags it, and uses a tag that is already in use whenever the work fits it, so the same kind of work stays under one name. Say which tag you want and the agent uses it.
- **A run of [Experiments](/guide/experiments)** is always tagged `experiments`.
- **Any other work with no tag** (a session's background commands, its subagents and servers, a job started without a tag) is tagged by the [helper model](/settings?s=models&find=Helper%20model).
  - It looks at that piece of work's own name, kind and command and picks from the same tags.
  - It does this in the background, so such a tag can appear a moment after the work does.
  - It is never asked about a [confidential session](/guide/sessions#keep-a-session-confidential), and the environment variable `HYDOR_JOBS_TAGGER=0` turns it off.

### Change tags

You can change the tags of any job, whoever tagged it. Choose **Edit tags…** in the job's **⋯** menu, or click the pencil beside the tags in its panel.

![The Edit tags dialog: the job's name, the box with its tags, the tags to pick from, and who tagged it](images/jobs-tags.webp)

Type the tags with commas between them, or click ones under **Tags to pick from** (the tags in use, then the broad ones), then **Save**. The dialog says who tagged the job so far:

- "The agent that started it tagged it."
- "You tagged it."
- "The helper model tagged it. Change it if it is wrong."
- For a run of Experiments, "Runs of Experiments are tagged experiments."

Save an empty box to remove what you set. The job then has no tag of its own, and the helper model may tag it again, as above.

### See one tag

Open **All tags** and choose a tag to filter the list and the timeline. **No tag** shows [the work with no tag](/jobs?untagged=1). Choose **All tags** to remove the tag filter.

The tag you pick is part of the page's address, so you can bookmark it or send it to your phone. To find a job by any of its tags, type the tag in **Search jobs**.

## See one project's jobs

On wide screens, choose a project under **Projects** on the left. On smaller screens, open **All projects** to choose one. Pick **No project** to see jobs outside any project. Picking a project resets the tag filter. You can then pick a tag that project uses.

The project you pick is part of the page's address too (`?project=` and its id, or `?project=none`), so you can bookmark it. A [group](/guide/projects#bring-projects-together-in-a-group)'s jobs include those of the projects it brings together. While a project has jobs running or waiting, or servers left running, its own page shows them under [Overview](/guide/projects#overview).

A job belongs to its session's project. When there is none, it belongs to the project whose folder it runs in. That happens when its session is in no project, or it has no session, such as a job you started from your own terminal or a run you started on the Experiments page.

- When one project's folder is inside another's, the inner project gets it.
- A group, and a project whose folder is your home folder or a whole disk, never get jobs this way.
- A job's panel names its **Project**.

## The Timeline view

Choose **Timeline** to see when jobs run and when queued jobs should start. Each job has a bar, with a dot in its tag's colour next to its name. Use **Search jobs**, **All projects** and **All tags** as you would in the list. Choose **By status** or **By project** to return to the list. This browser remembers your view.

![Timeline with solid bars for elapsed time, stripes for estimates, dashed outlines for queued jobs and a line marking the current time](images/jobs-timeline.webp)

- **Run so far** is solid, and **Estimated** is the striped part beyond it.
- **Queued** jobs are dashed, where they should start.
- A bar with **No estimate** fades out.
- The line marked **Now** is the present, and thin lines join a job to the ones that wait for it.

A job over its estimate turns amber. Point at a bar to read its state and times, and click it to open the job's panel. On a narrow screen the chart scrolls sideways and the names stay put. Servers and finished jobs that match your filters are listed below the chart.

## A job's panel and Stop

Click a job or follow a link to its details. The panel opens beside the list on wide screens and as a sheet over the list on narrower screens. Choose **Close** or press **Esc** to dismiss it.

The panel shows the job's name, status, tags and any progress it reports. Use **Open session** or **Open run** to see the session or experiment run. Click the project name to open the project. **Stop** appears when you can stop the job.

![Job details with progress, estimated time left, links to the session and project, controls, command and latest output](images/jobs-panel.webp)

Below is what is known of it, such as its session, project and folder, when it started, how long it has left and why that estimate, what it waits for and how it ended. Under **Command**, you can copy the command it runs.

**Output** shows the end of what the job has printed, refreshed every few seconds while it runs; the newest lines stay in view unless you scroll up.

- For a subagent it lists its steps.
- For a [SLURM job](#slurm-jobs) it is the end of its output file, read from its cluster.
- Some jobs, such as Hydor subagents, Codex's background tasks and SLURM array jobs, have no output here: use **Open session**.

A job that runs also has **Move to Servers** there (**Move to Running** when it is under **Servers**; see [Servers](#servers)). For work Hydor found running on its own, the panel says "Found running on its own: its session’s agent left it running".

**Stop** asks first, then ends the job:

- a job or a command stops;
- a SLURM job is cancelled on its cluster;
- an Experiments run is stopped as on its own page;
- a Hydor subagent's session is stopped;
- work that was found running on its own ends its whole group of processes when it leads one (as work started with `setsid` does), and otherwise that one process. If it has not ended after 10 seconds it is ended by force.

What the job has done so far stays. Work that runs in a session outside Hydor, and Codex's background tasks, can't be stopped from here, so they have no **Stop**.

## How agents put work here

You do not need to set anything up. A background task that a session starts shows here by itself.

Every session the app starts also has a command called `job`, and agents are told to use it for long work (anything over about ten minutes), so that it shows here with a name, a tag for its kind of work, its progress and its time left (see [Four commands every agent has](/guide/agents#four-commands-every-agent-has)).

Say what you want in plain words, and the agent does the rest:

- **One after another**: "run the evaluation after the index build finishes". The second job waits for the first, and never starts if the first fails.
- **One at a time**: "put these sweeps in a queue". Jobs with the same queue name take turns.
- **How long it should take**: an agent can give its own estimate, which is used until the job's progress says more.
- **What kind of work it is**: "tag the crawl as data-collection". Agents can also list the tags in use and the broad ones not used yet, and change any job's tags afterwards.
- **Work already running**: "show the training you started earlier in Jobs". The agent adds it without restarting it (`job adopt`); this is not available on Windows. When it ends, it says **Ended**, as nobody can tell how it went.

On macOS and Linux, adopting a Claude Code background task shows one job instead of a separate duplicate task. Its output still supplies progress, and the job remains available after the task ends.

### Work an agent leaves running on its own

Work an agent leaves running on its own needs nothing from you or the agent, because Hydor finds it. Agents are told this, so they know such work shows here by itself.

- Every process an agent starts is marked as its session's.
- When one outlives the agent's command and leaves its tree of processes (started with `setsid`, `nohup` or a trailing `&`, also in commands that use your saved keys), Hydor adds the top-most one to Jobs as a job of that session.
- It is named by its command, with its folder and, when it writes to an ordinary file, its output.
- When it ends, it says **Ended**, as nobody can tell how it went, and one that ends within a minute of being found leaves no row in **Finished**.
- A server or a worker found this way goes under [Servers](#servers).

This works on Linux and macOS. It does not find:

- work started on another computer over ssh (SLURM jobs are found another way, below);
- work in a container or as a systemd service;
- work started before this was added;
- helper programs that stay behind by design, such as gpg-agent, ssh-agent, git's own background upkeep and ssh's shared connections.

### Sessions that wait for their jobs

While a job that a session started still waits or runs, that session is not finished. That holds for one it ran with `job`, work it left running on its own, a SLURM job it submitted, or a run of Experiments it started.

- Its dot keeps breathing blue and its status reads "Working · 1 in background", also after its agent has stopped.
- Its **Finished** notice comes only once the job ends.
- Servers under **Servers** do not keep it working.
- A Hydor subagent whose job runs counts as a running subagent for its lead.
- The Stop button by its message box leaves these jobs running: stop them here.

If the app can't be reached when an agent starts a job, the command runs anyway; it just does not show here.

### SLURM jobs

SLURM is the program many computer clusters use to line up work, and `sbatch` is the command that sends a job to it. When an agent submits a job with `sbatch`, on this computer or on a cluster it reaches over ssh, Hydor finds it in what the agent ran and follows it as a job of that session. You and the agent need to do nothing.

- It takes the job's number from what the command printed, and checks it on the cluster.
  - When the command printed no number, it takes your jobs that reached that cluster's queue while the command ran, so a job you sent there yourself in those same minutes would be listed too.
  - A script the agent writes in the same command and then runs, here or after copying it to the cluster, is read too: the jobs it submits are found.
  - A dry run (`sbatch --test-only`), or a command that only reads a file whose name ends in `.sbatch`, is no job.
- It is listed under the name SLURM has for it. Its row, and **Where** in its panel, say its number and cluster, such as "SLURM 4815162 on hpc".
  - While it waits it says why, and when SLURM expects to start it, if SLURM says.
  - A job has a time left only when the agent gave an estimate.
- Hydor asks the cluster about once a minute, over ssh with this computer's own keys and `~/.ssh/config`, and never asks for a password.
  - So the cluster must be one that ssh reaches from this computer without typing anything.
  - Of the options in the agent's ssh command, only the port and the user name are kept.
- It ends as **Done**, **Failed** or **Stopped**, with why, such as the cluster's time limit or too little memory. When the cluster no longer says how it went, it ends as **Ended**.
- When the cluster can't be reached, the job stays as it was last seen, and its row and panel say so and why ("Cannot reach hpc to check it:").
  - Hydor tries again, up to five minutes apart, and gives up after 3 days: the job then says **Ended**.
- An array job (`--array`) is one job: it runs while any of its tasks does, and fails when any of them does, saying how many.
- **Stop** cancels it on the cluster, as `scancel` does.
- The runs that [Experiments](/guide/experiments) sends to a cluster are followed there, and are not listed twice.

Some jobs are sent out of Hydor's sight, for example by a script that prints no numbers after it has returned, or from your own terminal. An agent adds those with `job slurm` and their numbers, once it has checked they are on the cluster: say "add cluster job 4815162 on hpc to Jobs".

## Ask an agent

- "Run the evaluation as a job after the index build finishes."
- "Tag the crawl as data-collection."
- "Show me only the experiments that are running."
- "Group my active jobs by project and tell me which ones are waiting."
- "Find the evaluation on unity and tell me what it is waiting for."
- "Submit the training to the cluster and tell me when it is done."
- "Add cluster jobs 4815162 and 4815163 on hpc to Jobs."
- "Run these three sweeps one at a time in a queue."
- "What is still running, and when will it be done?"
- "Stop the download and run the tests as a job instead."
- "Why did the last build fail? Check its job's output."
- "Which of my sessions left something running?"
- "Why does this session still say Working after the agent replied?"
- "Show this running Claude Code task once as a job and follow its output."
