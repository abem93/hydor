# Research: papers, writing and the lab

Hydor helps with the work around research: keeping up with your field, reading and organising papers, checking a paper before it goes out, answering reviews and presenting your work, and your lab's experiments and reports.

Most of it comes as ready-made apps under **Research**, **Writing**, **Lab** and **Work** on the [Apps](/apps) page, which agents also run for you when you ask. The checks for a paper are in the [LaTeX editor](/guide/library), and your training runs in [Experiments](/guide/experiments). Reviewing someone else's submission? Use a [confidential session](/guide/sessions#keep-a-session-confidential).

![The apps for research on the Apps page](images/researchers.webp)

| You want to | Go to |
| --- | --- |
| Follow new papers, citations, models and deadlines | [Keep up with your field](#keep-up-with-your-field) |
| Keep the papers you read, compare them, check their numbers | [Read and organise papers](#read-and-organise-papers) |
| Check your paper before it goes out | [Check a paper before you submit](#check-a-paper-before-you-submit) |
| Check a proof, or a conjecture | [Proofs: checking them with Lean](#proofs-checking-them-with-lean) |
| Rehearse the reviews, answer them, present the paper | [Review, answer and present your paper](#review-answer-and-present-your-paper) |
| Label data, test an idea, tune a model | [Run your lab's work](#run-your-labs-work) |
| Write up your week | [Reports: your week and your lab notebook](#reports-your-week-and-your-lab-notebook) |

## Keep up with your field

Six ready-made apps keep you up with your field: they are on the Apps page under **Research** (open [Apps](/apps) and pick the **Research** chip).

| App | What it brings you | How it runs |
| --- | --- | --- |
| [Paper radar](#paper-radar) | The new papers of your field, ranked for you | Its own page, can update every day |
| [Citation alerts](#citation-alerts) | Who cited your papers | Its own page, can update every day |
| [New-model watch](#new-model-watch) | New Hugging Face models that beat your best | Its own page, can update every day |
| [Deadline radar](#deadline-radar) | Your venues' deadlines on one timeline | Its own page, can update every day |
| [Living related work](#living-related-work) | A page for each topic that grows as papers appear | Its own page, can update every day |
| [Gap finder](#gap-finder) | Project ideas, checked for prior work | Runs when you ask, with a form; agents can run it for you in any session |

### Where they read, and the keys that help

They read open services, gently: arXiv, OpenAlex, Semantic Scholar, Hugging Face, and the deadline lists ccfddl and ai-deadlines on GitHub.

- Hydor keeps the calls to each service apart (arXiv's three seconds, Semantic Scholar's a second) and asks again, a few times, when one is busy for a moment.
- What still cannot be had shows under the run as a line you can open (see [When the web lets a step down](/guide/apps#when-the-web-lets-a-step-down)).

None needs a key, but two help:

- **OpenAlex API key**: free. Without it OpenAlex is asked at most twice an update, from a small budget everyone on your network shares.
- **Semantic Scholar API key**: free on request. Without it Semantic Scholar is often busy, and OpenAlex answers instead, without the sentences that cite you.

Give them in the app's settings, the sliders at the top of its page, under **Keys it needs**: they go to your vault, and only to those services.

### What About you fills in

What you keep in [About you](/settings?s=apps&find=About%20you) fills in these apps' questions for you, so you say it once:

- **Your fields**, **Topics you follow**, **Conferences and journals you read**, **You as an author** and **What you can run on**.
- On a form it shows as one quiet line with **Change**, and an app that opens on its own page starts its settings from it (see [What apps know about you](/guide/apps#what-apps-know-about-you)).

What you set in an app's own page stays there. On the other apps, what About you has no place for starts from your last answer: a review form's venue, a rebuttal's limit and tone, the columns of a literature matrix, a repository or a folder.

Where the words are only for you, the app writes them in your language:

- **Paper radar**'s line on each paper, **Citation alerts**' gist of each citing sentence, **New-model watch**'s summaries and **Deadline radar**'s notes on each call.
- **Gap finder**'s ideas, [Explore](/guide/apps#explore)'s magazine and the **Lab notebook**'s entries.
- The kinds of citation, the verdicts, the sizes, the searches and the names of papers and venues stay as they are written, so that nothing that reads them breaks.

Everything that goes to others or into a paper stays in the paper's language: reviews, rebuttals, related-work sections, literature matrices, slides, posters, threads, figures and the weekly report.

### An app's own page

On an app's own page, **Update** at the top makes a new one now, and the sliders hold its settings: **Update automatically** (off until you turn it on), the time, and its questions.

- Under the page, **Earlier** lists the ones before, each opening as it was.
- Before the first one, the page asks only what the app cannot do without (your name as an author, your venues). **Make the first one** keeps your answers as its settings.
- Once it updates every day, Settings → Scheduled tasks lists it too (see [Scheduled tasks](/guide/tasks)).

### Paper radar

[Paper radar](/apps/t/paper-radar) brings you each morning the new papers of your field, ranked against what you work on, each with a line on what it does and why it matters to you.

![Paper radar's Today page: the day's papers under the project or topic each fits, with Save, Cite, PDF, Dig deeper and Try it on my code](images/researchers-radar.webp)

- **What it reads**: arXiv's new papers in the categories you follow (a few hundred at most, sent in the last three days, more after a gap), those on your topics from any field, and those of the people you follow; OpenAlex's on your topics too (journals and proceedings).
  - A paper an earlier update showed never comes again; one it found but ranked below the cut may come back on another day.
- **How it ranks**: against your projects (their names, descriptions and latest sessions), your topics and your profile.
  - By meaning with the embedding model on your computer when [Search by meaning](/settings?s=memory&find=Search%20by%20meaning) is on, else by their words.
  - The papers you save pull the ranking toward them; those you put aside push it away. Papers by people you follow always come first.
- **The page**: **Today**, the day's papers under the project or topic each fits best (pick one at the top, or **All**).
  - Each card has where and when it came out, its title (a link to it), its authors, what it does in a sentence and why it is for you.
  - Its buttons are **☆ Save**, **Cite** (copies its BibTeX), **PDF**, **Dig deeper** (a [Deep research report](/apps/t/deep-research) on it, of a few minutes), **Try it on my code** and **Not for me** (it folds away, with **Undo**).
  - **Saved papers** lists what you saved, newest first, with **Copy all as BibTeX**, and for each **Cite**, **Add to Reading list**, **Dig deeper**, **Try it on my code** and **Take it out**.
- **Try it on my code** hands an agent the job of trying the paper's idea on your own code and measuring whether it helps.
  - The start page opens with the request written, not sent, in the folder the Research sprint or the Sweep planner was last given: you check the folder and the agent, read it and send it.
  - The agent reads the paper (and its code) and looks at what your project already tried.
  - It shows you its plan and rough GPU hours (or that it runs on the CPU) and asks which way to go before any run.
  - It compares with your code as it is on the branch it starts from (and your project's best so far).
  - It tries to explain a gain away before calling it one, and checks that a change without a gain really took effect.
  - It records what came of it, also when it did not help.
- **Its settings**: **Fields to follow**, **Topics**, **People to follow** and **How many papers**. Left empty, it works out fields and topics from your profile and projects.
  - **Fields to follow**: arXiv's categories, by name or code (Information Retrieval or cs.IR, Computation and Language or cs.CL). A field that is no category is taken as a topic. They start from **Your fields** in About you.
  - **Topics**: one a line; from **Topics you follow**.
  - **People to follow**: one a line, as their papers print their names.
  - **How many papers**: 15 unless you change it, between 5 and 40.

An update asks the helper model one or two quick questions (what each paper means for you) and takes a minute or two.

### Citation alerts

[Citation alerts](/apps/t/citation-alerts) tells you who cited your papers since it last looked, with the sentence that cites you and whether it builds on, compares with or disputes your work.

- **The page**: **New**, the new citations by your paper. Each shows:
  - how it cites you: **builds on**, **compares with**, **disputes** or **mentions**, picked from the sentence by the helper model (show one kind at the top);
  - the sentence with your paper's mention marked, and a word on what it says of your work;
  - the citing paper (a link), its authors, where and when, with **Copy the sentence**.
- **Your papers** lists your papers with their citations and how many are new.
- **How it finds them**: it finds you on Semantic Scholar (or OpenAlex when it is down).
  - It uses the id in About you when you gave one (an OpenAlex id or an ORCID), which finds you exactly, where a name may find a namesake.
  - It takes your papers that have citations (the most cited and the latest, thirty an update) and asks who cited each lately.
  - The citations it has seen are kept, so each update shows only what is new; the first time, only last month's count as new.
  - A citing paper with no sentence is one the service has not read in full.
- **When Semantic Scholar is too busy** to give the sentences, OpenAlex says who cited you.
  - The page says plainly above the list that the sentences could not be read this time and are tried again at the next update.
  - Those citations stay to be read: the next update shows each again with its sentence once Semantic Scholar answers.
- **Its settings**: **You, as an author** and **Only these papers**.
  - **You, as an author**: your name as your papers print it, or your Semantic Scholar id (digits), OpenAlex id (A and digits) or ORCID. It starts from **You as an author** in About you, and its id is used while the name is still yours.
  - **Only these papers**: titles, DOIs or arXiv ids, one a line; empty means all of yours.

Once a week is often enough for most people: turn on **Update automatically**, or ask an agent to make it weekly.

### New-model watch

[New-model watch](/apps/t/new-model-watch) watches Hugging Face for new models of a kind (rerankers, embedders and others), checks them against your limits, and runs your own evaluation on each, so you hear only of those that beat your best.

- **What it looks at**: the newest models of the kind (with the words you give in their names), once they are as old as you said (7 days unless you change it) and have enough downloads by then; the eight most downloaded an update (the rest wait for the next).
  - Copies of a model in another format (GGUF, ONNX, quantized) are left out unless your words ask for them.
  - It reads each one's page and model card for its licence, its size and what it is, and leaves out those your licences or size rule out.
- **Your evaluation**: give a command with `{model}` where the model's name goes (`python eval.py --model {model}`), its folder, the score it prints (`ndcg@10`), whether higher or lower is better, and your best so far.
  - Each new model worth trying then runs in [Experiments](/experiments) (group "New-model watch", a GPU each, in its queue), which tells you when one does better than your best; the next update reads each run's score.
  - Without a command it only lists the new models.
- **The page**: **Models**, each with where it stands, what its card says, its size, licence, downloads and likes, and its score; those that beat your best come first. **Your evaluation** says what runs, with **Open Experiments**.

Where a model stands is one of **new**, **evaluating**, **evaluated**, **beats** your best, **not run**, **skipped** or **too new**.

### Deadline radar

[Deadline radar](/apps/t/deadline-radar) puts your venues' deadlines on one timeline in your time zone, reminds you before each, and links the call for papers, its page limit and its template.

- **Where the dates come from**: two open lists on GitHub, ccfddl's and ai-deadlines', joined.
  - A venue neither list has is looked up on the web: it searches for the venue's next deadline, reads the best page and has the helper model note the date, its time zone and the conference's name and year.
  - That deadline says it was taken from its website, with a link to the page, so you can check it there.
  - Only a venue the web does not give either is listed under **Conferences** as not found.
  - Each deadline is turned from the time zone its call gives (most say AoE, Anywhere on Earth, which is UTC−12) into yours, which the app takes from your browser.
- **The page**: **Timeline**, each deadline ahead with:
  - its day and time where you are, what is due (as the call gives it) and where the conference is;
  - the **Call for papers** page (the one found, kept from update to update, else the conference's site), the **Template** links and its page limit;
  - how long is left (as you look).
  - The next abstract or paper deadline of each venue stands out.
  - Show one venue at the top; **Copy the deadlines** copies them as lines; **Show the past ones** unfolds those of the last few months.
  - **Conferences** shows each venue in full, its rank, its next deadline and its site, and the names neither list knows.
- **Reminders**: each update sends you a notification for the deadlines at the days you gave (14, 3 and 1 unless you change them), each reminder once, all of them in one notification. Turn on **Update automatically** so they come in time.
- **Its settings**: **Your venues** and **Remind me**.
  - **Your venues**: as you say them, between commas (SIGIR, ACL, EMNLP, NeurIPS, The Web Conference, KDD…). They start from **Conferences and journals you read** in About you.
  - **Remind me**: days before, between commas; empty means no reminders.
  - To find each call's page limit and template, it searches for the call once per conference and reads it (the helper model notes them).

### Living related work

[Living related work](/apps/t/living-related-work) keeps a page for each of your topics that grows as papers appear: each paper summed up, said how it relates, grouped into themes, the new ones marked.

- **How it grows**: the first time, it takes arXiv's best papers on each topic and its latest of the past year, and OpenAlex's most cited; after that, what came out since.
  - The papers citing your seed papers come in for every topic.
  - The helper model keeps those a related-work section should cite, sums each up in a sentence, says how it relates (to the topic and your seeds) and puts it in a theme.
- **The page**: **Related work**, each topic with its papers theme by theme, newest first, those the latest update added marked **New** (pick one topic at the top).
  - Each paper has its cite key, **BibTeX** (copies its entry), **Try it on my code** (as in Paper radar) and **Not related** (it leaves the topic for good).
  - **Export BibTeX** gathers all the topic's entries to copy. **New this time** lists what the latest update added.
- **Draft the related work** has the helper model write the topic's section in LaTeX, a paragraph a theme.
  - It uses up to about 60,000 characters of your papers (the newest; it says how many it left out), with `\cite` keys from your papers (a key that is none of them is taken out, and the page says so).
  - It shows with **Copy the LaTeX** and **Copy the .bib** when it is done (a few minutes; it goes on if you leave).
- **Its settings**: **Topics** (one a line), **Seed papers** (titles, arXiv ids or DOIs, one a line) and **Most papers a topic** (80 unless you change it).

### Gap finder

[Gap finder](/apps/t/gap-finder) crosses your papers with this month's in an area for project ideas, checks each for prior work and sizes it to the compute you have. It runs from its form, or an agent runs it for you in a session.

![Gap finder's form: your papers, the area, the compute you have and how many ideas](images/researchers-gap.webp)

- **What you give**:
  - **Your papers**: your name as an author, which brings your latest and most cited papers, or their titles or arXiv ids, one a line. Your name starts from **You as an author** in About you, and the ORCID or OpenAlex id kept with it finds you exactly while the name is that one.
  - **The area**: in words, or an arXiv category (conversational search, cs.IR); several between commas are searched together. It starts from **Your fields**.
  - **The compute you have**: one 24 GB GPU unless you say; it starts from **What you can run on**.
  - **How many ideas**: 5.
- **What it does**: it reads your papers and the past month's in the area, ranks the month's against yours, and has the helper model propose ideas that cross them.
  - Each idea, three at a time, is then checked for prior work: several searches that would find it under other names run on arXiv, OpenAlex and Semantic Scholar, and the work citing or related to the nearest papers is added.
  - The helper model (its stronger one) compares the nearest of them with the idea: **new**, **partly done** or **already done**, with the closest paper. An idea the check could not judge says **not checked**, never new.
  - Then come the first experiment to run, what it takes on your compute, and whether it **fits**, is **tight** or is **too big**.
- **The view**: **Research ideas**, new ones first (show one verdict at the top), each with what it crosses, why its verdict, the closest work (a link), the first experiment and its cost.
  - **Plan it** opens the Research sprint app with the idea as its question; **Dig deeper** is a deep research report on the work near it; **Copy** copies it.
  - **What it crossed** lists your papers and the month's it used.
- **The same check in any session**: agents use it on any idea or result before they pursue it or call it new.
  - It takes up to two minutes and shows as a card, **Is this new?**, saying **Looks new**, **Partly known**, **Already known** or **Not judged**, with the closest papers (each a link to its source) and what is the same and what differs.
  - The collapsed card shows the idea being checked alongside its verdict. Open it to see the full idea, summary and papers.
  - Finding nothing is not proof that it is new.
  - The searches go to those three services, so confidential sessions don't have it.

## Read and organise papers

Three ready-made apps, under **Research** on [the Apps page](/apps), help with the papers you read:

- The **Reading list** keeps them.
- The **Literature matrix** compares several in a spreadsheet.
- **Reproduce a paper** checks that a paper's numbers hold by running its code.

Open them there, or ask for what they do in any session ("Add 1706.03762 to my reading list"), and the agent runs them for you ([Have an agent run an app for you](/guide/apps#have-an-agent-run-an-app-for-you)).

They find a paper however you give it: a DOI, an arXiv id, a link (arXiv, a DOI's, the ACL Anthology, OpenReview, a publisher's page or a PDF), its title, or a PDF on this computer. They read papers from open copies only (arXiv, the open copies OpenAlex knows of, the paper's own page), never past a paywall: a paper without one is read from its abstract, and the app says so.

### Reading list

[The Reading list](/apps/t/reading-list) opens on your papers rather than on a form: it is a place to work in.

![The Reading list: how many papers are to read, being read and done, the search box, and the papers with their status](images/researchers-reading-list.webp)

- **Add a paper**: **+ Add**, then **The paper** (a DOI, an arXiv id, a link or its title), and if you like its **Project**, **Tags** (between commas) and **Status**. **Add it** looks it up and keeps it with its authors, year, venue, abstract, links to it and to an open PDF, and its BibTeX entry.
  - On a paper’s page in your own browser, the **Paper** chip adds it too, with its PDF (see [Paper mode](/guide/web#paper-mode)).
  - A paper you have already is not added again (the same DOI, arXiv id or title): what it lacked is filled in, and your notes, tags and status stay as they were.
  - One that nothing finds is kept with the title you gave and an entry made from it: check that one.
- **Find your papers**: the top says how many you have to read, are reading and have read (click one to show only those), and in how many projects.
  - **Search your papers** finds them by any of their words, and **All**, **To read**, **Reading now** and **Done reading** show one status.
  - Each paper shows its authors, venue and year, its project and tags (click one to show only its papers; its **✕** shows them all again), and **To read**, **Reading now** and **Done reading**, to change where it stands: **Done reading** notes the day.
- **A paper's own page**: click its title.
  - It has **Its page** and **The PDF** (or **Open the PDF**, for one on this computer), where it stands, its abstract, its project and tags (each with **Save**), your **Notes** (**Save the notes**), its BibTeX (**Copy the BibTeX**) and **Remove it from the list**.
  - **Reproduce it** opens [Reproduce a paper](#reproduce-a-paper) with the paper filled in.
- **By project**: each project with how many papers it has and how many you have read; click one to show its papers. Name one of your [projects](/guide/projects) and its papers go with that project (they follow it when you rename it), or use any name you like.
- **More** has three things:
  - **Import a .bib**: paste it, or give the path of a .bib file on this computer, with a project and tags for the papers it adds. Those you have already are completed, yours kept.
  - **Export a .bib**: **Those shown**, as your search and filters show them, or **All of them**; a file to download, or **Copy it**.
  - **Sync with Zotero** (below).
- **Make a literature matrix**: tick papers (the box at their left), and a bar says how many you picked, with **Make a literature matrix**, which starts the [Literature matrix](#literature-matrix) with them, and **Clear**.

When an agent adds a paper for you, its card shows **The paper**: the paper as the list has it now, whether it was new, **Open your reading list**, and its BibTeX to copy.

### Keep it in step with Zotero

**More** → **Sync with Zotero** → **Sync now** keeps the list and your Zotero library in step.

1. The first time, the page asks for your **Zotero API key**: **Get one** opens Zotero's page of keys, where you make one that may read your library (and write to it, for papers to go there too).
   - Paste it and press **Save**: it goes to your vault, for Zotero alone ([Keep keys in the vault](/guide/connections#keep-keys-in-the-vault)).
   - **Zotero user ID** can stay empty: it is found from the key (for a group's library, give `groups/` and the group's number).
   - Then press **Sync now** again.
2. What is in Zotero comes in: new papers are added, and the ones you have are completed, matched by DOI, arXiv id or title. Zotero's details win where they differ, and your status, notes and project stay yours.
3. Papers only here go to Zotero, as new items.

Each sync after the first moves only what changed since the last one. A paper you delete in Zotero stays here, no longer linked, and is never sent back. A line at the top of your papers says when it last synced and what it did ("12 new from Zotero, 3 sent to it"), with **Sync again**.

### Literature matrix

[The Literature matrix](/apps/t/literature-matrix) reads several papers side by side and fills in a spreadsheet: a row for each paper, a column for each thing you compare, and in each cell what the paper says, with where it says it (its page or section).

- **The papers**: one a line (thirty at most), each a DOI, an arXiv id, a link, a title or a PDF on this computer.
  - Or from your reading list: a line such as "my reading list, tag: dense" (or a project, or a status: "my reading list, to read").
  - **Make a literature matrix** on the Reading list fills it in with the papers you picked.
- **The columns**: one a line; **Task**, **Data**, **Method**, **Metrics**, **Results** and **Limits** until you change them, and then the ones you last used.
- **Project**: the project of yours its spreadsheet goes in. A line "my reading list" with nothing after it then takes that project's papers.

It reads three papers at a time (the whole paper from an open copy, or its abstract when there is none), has a quick model fill in each row, writes what the papers say together, and keeps the matrix as a [spreadsheet](/guide/library#spreadsheets) in the project's files, with a second sheet that lists the papers.

Its view has three pages:

- **The matrix**: how many it read, **Open the spreadsheet**, **Copy as a table**, the matrix itself, and the papers it could not read and why.
  - **Another column**: name one, and **Make it again with it** runs it again with that column too.
- **Papers**: each with what it does in a sentence, and what it was read from.
- **Across the papers**: where they agree and disagree and what is still open, with **Copy it**.

### Papers that back a claim

Writing in the [LaTeX editor](/guide/library#latex-documents), pick a sentence that needs a citation and choose **Insert → Find a citation for this**. The helper model turns the claim into searches of OpenAlex and arXiv and reads the abstracts of what they find.

- The dialog lists the papers that back the claim, strongly or partly, each with why in a line, its authors, year and venue, and its abstract.
- **Cite** adds the paper's BibTeX to your bibliography (doi.org's or arXiv's own entry, under a key it has not got) and puts the `\cite` after the claim, a second one joining the first.
- **Add** only adds it.
- Only the claim and the words around it are sent, never the rest of the paper.

The same editor does more for your paper (see [LaTeX documents](/guide/library#latex-documents)):

- It proofreads your paper (**Tools → Proofread with AI**).
- It rewrites the words you pick while it keeps every command, formula, `\cite` and `\ref` (**Edit → Rewrite with AI**).
- It writes an equation, a table or an algorithm you describe (Ctrl+K), and reads one from a picture.
- It explains and fixes TeX's errors, and tidies the bibliography.

### Reproduce a paper

[Reproduce a paper](/apps/t/reproduce-paper) runs a paper's own code to see whether its numbers hold: it finds the code, builds its environment, gets its data and checkpoints, runs its evaluation, compares the numbers with the paper's table, and says what it took.

**Limits** starts from the ones you last gave, and what you keep in About you as **What you can run on** goes to the agent too, so that it chooses runs that fit your machine.

- **The paper** (or **Or upload it**).
- **Its code**: a link or a folder on this computer; left empty, it is looked for.
- **What to reproduce**: as the paper names it ("Table 2, the BM25 + monoT5 row on MS MARCO dev").
- **Limits**: the time, disk and GPUs it may use ("At most 4 hours, 100 GB of disk and 1 GPU" until you change it).
- **Where to work**: a folder; a new one for each run when empty.

It reads the paper and looks in it for its code; when the paper names none, it searches GitHub and the web side by side and picks the likeliest repository.

```mermaid
flowchart TD
  A[Paper and its code] --> B[Exact setting and the numbers to match]
  B --> C[Clean environment, data and checkpoints]
  C --> D[Run on a small slice]
  D --> E[The real run]
  E --> F{Needs a GPU or hours?}
  F -- yes --> G[Experiments runs it and waits]
  F -- no --> H[Compare with the paper's table]
  G --> H
  H --> I[Report: REPRODUCTION.md]
```

1. A quick model works out the exact setting (the data and split, the model and checkpoint, the settings) and the numbers to match, as printed.
2. An agent then does the work the way the **reproduce-paper** skill says: a clean environment as the repository says (venv, conda or Docker), the data and checkpoints, a run on a small slice first, then the real run.
   - Every change it makes is written down, and why, in a report, `REPRODUCTION.md`, in the work folder.
3. A real run that needs a GPU or hours goes to [Experiments](/guide/experiments), which waits for free GPUs and keeps the run's record and log. The app waits for its runs to end without keeping a session busy, then an agent reads their numbers and finishes the report.
4. Last, each number goes beside the paper's: within half a point on a 0–100 scale (0.005 on a 0–1 scale) counts as reproduced.

Its view has three pages:

- **Did it reproduce?**: the verdict, how many numbers came close, the hours it took and the fixes it made, its repository, **Open the folder**, its runs in Experiments, and **Try again** when it did not reproduce.
  - Then the paper's numbers beside ours with the difference, the close ones in green, and the setting as the paper gives it.
- **What it took**: each step with its minutes, and every change and fix.
- **Report**: with **Copy the report**.

It runs code on this computer and can take hours: it keeps within your limits, and when one would be passed it stops and reports what it has. Code it cannot get, or data that is not public, it says plainly.

### Highlight papers as you read them

Open a paper's PDF in Files and press **Highlight**: select a passage, or drag a box around an equation or a figure, to highlight it in one of four colours and write a note on it.

- **Ask** asks an agent about just that part ("What does this equation say?").
- **Notes** lists everything you marked, page by page.
- **Keep in a project** puts your highlights and notes into a project's knowledge as one document named after the paper, kept up to date, so the project's sessions find them.
- **Save into the PDF** writes them into the file for other apps.

See [Read and highlight a PDF](/guide/files-git#read-and-highlight-a-pdf).

## Check a paper before you submit

Before a paper goes out, the LaTeX editor checks it as a venue's desk and its reviewers would: its references, whether it gives you away, its pages and fonts, the parts the venue asks for, and the numbers in its tables. Open your paper (a LaTeX document, among its project's files: the project's details → **Files**) and pick **Tools → Check before submitting**.

![The Check before submitting window: the venue picked, and the findings in groups, each marked Must fix, Check it or For your information](images/researchers-check.webp)

1. Pick where it goes: **ACL Rolling Review** (a long or a short paper; **EMNLP** and **NAACL** take papers through it), **SIGIR** (full or short), **CIKM**, **WSDM**, **TheWebConf**, **KDD**, **NeurIPS**, **ICLR**, **ICML**, **AAAI**, **An IEEE journal**, **An ACM journal**, or **Other**, with a page limit and **Reviewed anonymously** of your own.
   - A line under it says what the venue asks: its page limit, what does not count toward it, whether it reviews anonymously and the parts it requires.
   - Venues change their rules every year, so the line links to the call for papers too.
   - The check remembers the venue for each paper, and the first time picks the one the paper's own style points to.
2. **Check** typesets the paper, reads its PDF, looks its references up online and shows what it finds as it comes.
   - Only the references' titles, DOIs and arXiv ids are sent, to Crossref, arXiv, OpenAlex, Semantic Scholar and DBLP. What the services said is kept a few days, and one that did not answer is named under the findings.
   - OpenAlex and Semantic Scholar answer programs more readily with a free key of your own: add it in [Keys](/apps/connected?tab=keys) as OPENALEX_API_KEY (for api.openalex.org) or SEMANTIC_SCHOLAR_API_KEY (for api.semanticscholar.org), and the check uses it.

What it finds comes in five groups, each finding marked **Must fix**, **Check it** or **For your information**:

- **References**: keys cited but in no entry of the bibliography (or cited with other capitals than their entry's), entries never cited, the same paper under two keys, and entries without what their kind needs (an article's journal, a paper's proceedings, a year).
  - Every cited entry is looked up by its DOI, its arXiv id or else its title, and compared with what the services list: its title, its authors, its year and where it appeared.
  - A preprint is looked for in a published version, which reviewers expect you to cite.
  - A paper found nowhere is said to perhaps not exist: check it yourself, as the services can miss things too.
- **Anonymity**, where reviewing is anonymous:
  - your names, when the template is in its final version (ACL's, NeurIPS's, ICML's, ICLR's and acmart's have an anonymous one);
  - **\thanks** notes, and an acknowledgements section;
  - links that may name you or your lab (your own repository, a personal page), and "our previous work" next to a citation;
  - the PDF's own Author and Title fields.
- **Format**: the pages that count against the limit (up to where the references begin, or the parts the venue does not count, such as ACL's Limitations), the references' pages and the pages in all where the venue caps them.
  - Type 3 fonts and fonts not embedded.
  - Changes to the template's margins, fonts and spacing, and negative **\vspace**s (as hints: some are allowed).
  - References and citations that show as ??; **TODO**, **XXX** and **\todo** marks; lines far into the margin; and the errors, when it does not typeset.
- **Required parts**: an abstract, and what the venue asks for: ACL's Limitations section, the NeurIPS Paper Checklist (and its answers still **\answerTODO**), ICML's Impact Statement, ICLR's AI use statement, CIKM's GenAI disclosure, IEEE's Index Terms, ACM's CCS concepts and keywords.
- **Numbers**: see [Numbers that match your runs](#numbers-that-match-your-runs).

The button with a finding's file and line shows it in the source. Where a change is safe, **Fix** makes it:

- the entry as the services list it, under the same key, so your citations stay as they are (**The entry** shows it first);
- the published version of a preprint, and the template switched to its anonymous version;
- the acknowledgements commented out, the PDF's Author field cleared, and a **\todo** note taken out;
- the bold moved, and a table updated.

A fix is a change in the editor like any other: **Undo** takes it back, and **Save** keeps it as a new version. Where no change is safe, **Ask the agent** asks the agent beside the editor, with the finding in the request; **Ask the agent to fix them** asks for all of them at once.

**Add as comments** puts the open findings on their words as the document's comments (see [LaTeX documents](/guide/library#latex-documents)), so you, the people you share the paper with and agents see each where it is; an agent asked to answer the comments fixes them and resolves them. Check again, and it says how many are fixed since the last check, how many are left and how many are new; **Add as comments** then resolves the comments of those fixed.

Agents run the same check on a paper you kept or a LaTeX project of yours: "check my paper for ACL before I submit it".

### Numbers that match your runs

The check reads every table of the paper, number by number:

- **Bold on the best value.** In each column, bold should mark the best value.
  - Which way is better comes from the column's header: loss, error, latency or perplexity lower; accuracy, F1, nDCG or BLEU higher; an arrow (↓ or ↑) says it outright.
  - Where the header does not say, higher is taken as better, and the finding says so.
  - Bold on the best of each block of rows (between two rules), ties, and tables with their metrics in rows are fine. **Move the bold** puts it on the best value.
- **Tables made by Experiments.** A table you put in the paper from [Experiments](/experiments) (**Make a table**, then **Put it in a LaTeX document**) has a line `% hydor:table …` above it.
  - The check works it out again from its runs as they are now, and flags every number that changed since, and significance marks that came or went.
  - **Update the table** puts in the new one.
- **The other tables.** Their numbers are looked for in the finished runs of the paper's project (or its folder), rounded as the table rounds them, and as percentages. How many were found is said for your information, never as a problem: a number may come from another paper, or a run made elsewhere.
- **In an agent's replies.** The numbers an agent reports about your runs are checked the same way as you read them: each one it read from a run's or a score's record is underlined and links to that run, and a decimal no record has, beside a metric they do, is marked with a muted **?**. The Experiments topic says how.

### The arXiv package

**Export → arXiv package (.zip)**, at the top of an open LaTeX document (on a phone, **More** (⋯) → **Download as**), makes a .zip of the saved paper to upload to arXiv, which publishes the source as you send it. What it will do is ticked:

- **Take out the comments**, safely: `\%` stays, and so does what TeX takes as it is (verbatim text, listings, **\verb**, the addresses of **\url** and **\href**). `\begin{comment}` blocks go, and with **Take out \iffalse … \fi blocks too**, those as well.
- **Only the files the paper uses**: the pictures **\includegraphics** shows, the files it reads, its own styles and classes.
- **Add the .bbl and leave the .bib out**: the bibliography as it was typeset here, which arXiv uses. Untick it to send the .bib and let arXiv run BibTeX.
- **Put \input and \include files into main.tex** and **Put \pdfoutput=1 first** (arXiv's old way of asking for pdfLaTeX), when you tick them.

Names with spaces get dashes, and the source follows. **Make the package** typesets the package as it is, in the same sandbox as any document, to see it builds, and downloads it.

The dialog says what is in it, what was left out or renamed, how it typeset, its size against arXiv's limit of 50 MB, and which processor to pick on arXiv. It remembers your choices.

### Camera-ready, another template, and your paper in the apps

**Tools → Your paper** has the rest:

- **Make it camera-ready** asks the agent beside the editor for the final version, written from the venue's rules: the template's final version, the authors and their affiliations back, the acknowledgements back, the copyright or rights block, what the final version adds, and its page limit.
  - Give it the authors, their affiliations and the acknowledgements if they are not in the source.
- **Move to another template** asks the agent to move the paper to another venue's template (or Springer's LNCS, Elsevier's, a plain article), as its version for review or its final version, keeping its words, figures, tables and references.
- **arXiv package (.zip)**, as above.
- **Review it as reviewers would**, **Answer reviews** and **Make a talk, poster and thread** open those apps with your paper filled in (its PDF, or for the talk the folder of its sources): see [Review, answer and present your paper](#review-answer-and-present-your-paper).

What is not saved yet is saved first, so each gets the paper as you see it.

## Proofs: checking them with Lean

[Lean](https://lean-lang.org) is a proof checker: a program that reads a proof written in its own language and accepts it only if every step follows, so a proof it accepts is correct. Agents write proofs in words that read well and are wrong; with Lean they can check them.

![Settings → General → Lean (proof checker): what it does, its size and the Set up button](images/researchers-lean.webp)

### Set it up

**Set it up** once, in [Settings → General → Lean (proof checker)](/settings?s=general&find=Lean%20%28proof%20checker%29):

| Step | Download | On your computer | Notes |
| --- | --- | --- | --- |
| **Set up** | about 620 MB | about 3 GB | If you have Lean of your own, yours is used and never changed. |
| **Add Mathlib** | about 600 MB | about 8 GB once unpacked (about 11 GB with Lean itself) | 10 GB must be free; it takes a few minutes and needs git. |

Most real mathematics needs **Mathlib**, Lean's large library.

- Checking a file that imports all of Mathlib takes a few seconds (about half a minute the first time after your computer starts), a verdict about three times as long.
  - While it runs it uses 6 to 8 GB of memory, most of it Mathlib's own files.
  - A file that imports only the parts it needs is much lighter.
- **Remove** in the row's menu takes away what the app added.
- A Lean project of your own that uses Mathlib keeps its own copy, as usual: the one the app adds is for single files and snippets.
  - Fetch a project's copy once, with `lake exe cache get` in its folder (about 8 GB more per project).
  - Until then the app runs nothing in it and says so, rather than download it unasked or build Mathlib from source for hours.
- An agent that finds Lean missing asks you on a card, with the size, before anything is downloaded.
- A project that asks for another version of Lean downloads that version the first time.

### What agents do with it

Agents check a proof as they write it, search Lean's libraries for what is already proved, and give a verdict.

- **The search** goes through [Loogle](https://loogle.lean-lang.org), for names and patterns, and [LeanSearch](https://leansearch.net), for ordinary words. They are two public services, so what agents search for leaves your computer; a [confidential session](/guide/sessions#keep-a-session-confidential) checks proofs but does not search.
- **Each result** links to the lemma's page in Mathlib's documentation.
- **Before building on a lemma**, an agent can check that its name is there in the Lean and Mathlib on your computer (this takes a few seconds and needs Mathlib), since the services know a recent Mathlib.
- **Checking a Lean file runs the code written in it**, so it is never done in Plan mode.
  - Where the agent would ask you before running a command, the check runs in a sandbox that keeps it to the session's folder with no network.
  - On a computer without one, you are asked first.

### The statement is agreed first

Lean can only say that a proof fits the statement as it is written, and a statement written in Lean can differ from what you meant (a whole number where you meant a real one, "less than" for "at most", an assumption that can never hold).

```mermaid
flowchart TD
  A[You ask for a proof] --> B[The agent writes the statement in Lean]
  B --> C[It says it back in plain mathematics and lists the differences]
  C --> D{Your answer}
  D -- Not quite --> B
  D -- It says what I mean --> E[The agent notes the pin of the statement]
  E --> F[It writes the proof and Lean checks it]
  F --> G{Verdict}
  G -- Proved --> H[Done: nothing left out]
  G -- Gaps named --> F
```

So before proving, an agent does four things:

1. It writes the statement in Lean.
2. It says it back to you in plain mathematics from the Lean text alone.
3. It lists how it differs from what you asked.
4. It waits for you to answer **It says what I mean** or **Not quite**.

It does not change an agreed statement without asking again.

### The verdict, and its pin

**The verdict** is one of two:

- **Proved**: the file builds with no error, nothing is left out, each theorem rests only on Lean's three standard assumptions, and Lean's core checker accepts every step.
- **Proved except for named gaps.** A **sorry** is Lean's word for "proof left out": a file with one in it can still compile, but nothing there is proved yet.

**What was proved, and its pin.** The verdict also shows what each theorem states, as Lean reads it (every number with its type, so that a whole number cannot pass for a real one), and the definitions of your own that the statement rests on.

With it comes a **pin**: twelve letters and digits worked out from the statement.

- The pin stays the same however the proof is written, however the file is laid out and whatever the variables are called.
- It changes when the statement does (an assumption added, a bound loosened, a conclusion made weaker) or when one of those definitions says something else.
- Once you have agreed a statement, the agent notes its pin and checks the proof against it, so a statement changed afterwards fails, even when the new one is proved.
- The verdict still cannot say whether the statement is the one you meant: that is what you agree.
- A newer Lean or Mathlib may read the same text a little differently and give another pin.

### As a goal's check

Every session has a command for the same verdict, **leancheck**. Set a [goal](/guide/goals) whose command check is `leancheck Proofs/Main.lean --theorem main_theorem@3fa2c1d9ab12` (the theorem's name, then **@** and the pin of the statement you agreed) and the agent keeps working until that statement is proved.

- With a name alone (`--theorem main_theorem`) the theorem of that name is checked whatever it states, and with no `--theorem`, every theorem of the file.
- With `--allow-sorry`, which lets an unfinished proof through, a theorem that still has a gap is shown as **gap**, never **ok**.

The command ends with a code:

| Code | Meaning |
| --- | --- |
| 0 | Verified |
| 1 | Not verified |
| 2 | The question is wrong: no such file or theorem, a pin written wrongly |
| 3 | A statement is no longer the pinned one |

### In the LaTeX editor

Three entries under **Tools** ask the agent beside the editor for a job. All three only put the request in the box: you read it and send it.

- **Tools → Check a proof…** asks it to go through the proof at the cursor (or the lines you picked) and report it gap by gap with line numbers: whether it holds as written, holds once gaps are filled, or fails.
- **Tools → Formalise in Lean…** asks it to state that theorem in Lean and agree the statement with you before proving it.
- **Tools → Explore a conjecture…** asks it to look into the claim there (below).

Checking a proof in words needs no Lean.

### Explore a conjecture

When you have a guess, a pattern or a claim in mathematics and want to know whether it is worth your time, use **Tools → Explore a conjecture…** or ask in any session. The agent:

1. Says the statement exactly.
2. Looks for a counterexample: the edge cases, then a computer search over a stated range, in exact arithmetic.
3. Computes the small cases, looks the numbers up and checks whether it has been done.

It ends with one of three answers: false, with a counterexample; known, with where; or open as far as it can tell, with the range it holds for. Small cases never prove anything, and it says so.

Sequences of whole numbers it looks up in the [OEIS](https://oeis.org), the online encyclopedia of integer sequences, with the oeis_lookup tool. What is looked up is sent to oeis.org (a confidential session has no such tool), and a match on a few terms is only a lead. This needs no Lean.

### A board of lemmas

For a chain of results, such as the lemmas of a paper's section, the agent agrees every statement with you first and pins each, writes them all in Lean with the proofs left out, and keeps a board in the project: each result, its pin, what it rests on and where it stands.

It then proves them starting with those that rest on no other, or, when you want them done side by side, hands them out as a [Campaign](/guide/engineering#campaigns-a-big-change-in-many-parts), one result a part. The whole counts as proved only when every one is, with no gap left.

## Review, answer and present your paper

Four ready-made apps, under **Writing** on [the Apps page](/apps), help with your own paper:

- The **Reviewer simulator** reviews your draft as a venue's reviewers would.
- The **Rebuttal workbench** drafts your answer to the reviews you got.
- **Paper to talk, poster and thread** makes what you present it with.
- The **Figure doctor** makes its plots fit for print.

The first three read your paper from a PDF, a .tex file or a LaTeX project's folder on this computer, a link, or a LaTeX document you kept (paste its address); **Or upload it** takes a PDF instead.

### Reviewer simulator

[The Reviewer simulator](/apps/t/reviewer-simulator) reviews your draft before the real reviewers do, on the venue's own review form and scores, and lists what they are likely to ask for, the most dangerous first.

![The Reviewer simulator's form: your paper, the venue, how many reviewers and what to focus on](images/researchers-reviewer.webp)

- **Your paper**.
- **The venue**: **ACL Rolling Review**, **SIGIR**, **NeurIPS**, **ICLR**, **ICML**, **KDD**, **CIKM**, **WSDM**, **TheWebConf**, **A journal** or **Other**, each with its form as of 2025.
- **How many reviewers**: 1 to 5; 3 unless you change it.
- **Anything to focus on**.

Your venue, as you last picked it, is there again next time. A paper that cannot be read (no open copy, a PDF with no text) stops the run at once and says so, with how to give it another way: its PDF with **Or upload it**, the path of its .tex file or LaTeX folder, or its arXiv id or a link.

It seats the reviewers, each with an angle of their own, and each fills in the venue's form, side by side:

1. The method's expert.
2. The area's expert.
3. A sceptical empiricist.
4. A careful reader from a neighbouring field.
5. A reproducibility reviewer.

Then an area chair writes the meta-review with the likely outcome, and the weaknesses are ranked by how likely each is to sink the paper. The reviews come from a model: they find weak spots before real reviewers do, and are no forecast of the decision.

Its view has four pages:

- **The reviews**: the venue, the likely outcome, the average overall score, then each review with its reviewer and angle, scores, summary, strengths, weaknesses and questions.
- **Meta-review**: with **Copy it** and **Copy every review**; then **What could sink it, the most dangerous first**, each weakness with why, how likely and what fixes it.
- **Baselines and ablations**: what reviewers will ask for, why, and the work it takes.
  - **Run these…** under the list opens the start page with a request for an agent to run them, for you to pick the folder of your paper's code and the agent, read it and send it.
- **Before you submit**: a list to tick off, and **Answer these reviews**, which starts the Rebuttal workbench with them, to rehearse your rebuttal.

### Rebuttal workbench

[The Rebuttal workbench](/apps/t/rebuttal-workbench) drafts your answer to the reviews you got, point by point, within the venue's limit.

- **The reviews**: paste them all, each under its reviewer ("Reviewer 1", "R2", OpenReview's "Reviewer xYz1"…).
- **Your paper** (or **Or upload it**): optional, for the replies to point at its sections.
- **The limit**: as the venue sets it, characters or words, per reviewer, per point or in all ("2,500 characters per reviewer" until you change it).
- **Tone**: **Courteous and firm**, **Warm and grateful** or **Brief and to the point**.
- The limit and the tone start from the ones you last gave.

It works in steps:

1. It splits the reviews by reviewer, pulls out each one's points side by side, and merges the same point raised by several reviewers.
2. It sorts the points: misread (your paper answers it already), needs an experiment, needs words (a clarification, a justification, a citation), or minor.
3. It finds what your paper says on each, drafts each reply within its share of the limit, and puts the rebuttal together, counted against the limit.

A reply that needs a new result leaves [placeholders] for you to fill in: it never makes results up.

Its view has three pages:

- **Points raised**: the rebuttal in a line; **All points**, **Misread**, **Need an experiment**, **Need words** and **Minor** show one kind. Each point has who raised it, in their words, its draft reply, its length against its share, and **Copy**.
- **To do**: the experiments to run and the changes to make in the paper, to tick off. **Run these…** under the experiments opens the start page with a request for an agent to run them, which you send once you have picked the folder of your paper's code.
- **Whole rebuttal**: each reviewer's reply against the limit, and **Copy the whole rebuttal**.

### Paper to talk, poster and thread

[Paper to talk, poster and thread](/apps/t/paper-to-talk) makes what you present your paper with: slides with its real figures and equations, timed, with what to say; an A0 poster; posts for X, Bluesky and LinkedIn; and a project page.

- **Your paper**: its LaTeX project's folder is best, for its figures; from arXiv, its source is fetched for them.
- **The talk's length, in minutes**: 15 unless you change it.
- **Audience**: **Researchers in the field**, **Researchers in other fields** or **A general audience**.
- What to make: **Slides**, **An A0 poster**, **A thread (X, Bluesky, LinkedIn)** and **A project page**.
- **Project**: the project of yours what it makes goes in.

A paper that cannot be read stops the run the same way, saying how to give it another way. It plans the talk (about a slide a minute, one idea each, from the problem to the take-away), and a program shares out the minutes so they add up to the length.

Then it makes what you asked for side by side:

- The slides, which you edit and present from the project's files ([Slides](/guide/library#slides)).
- The poster as a LaTeX document ([LaTeX documents](/guide/library#latex-documents)).
- The posts.
- The project page, ready for you to publish ([Publish a page](/guide/library#publish-a-page)).

Its view has three pages:

- **What was made**: the talk's message and an opening line, then each thing made, with **Open it**.
- **The talk**: the talk as one strip, each slide as wide as its minutes, then each slide with its minutes, title, points, figure, equation and what to say.
- **Thread**: **X**, **Bluesky** and **LinkedIn** show each one's posts, numbered, each with **Copy**, and **Copy the thread**; LinkedIn's one post has **Copy the post**.

### Figure doctor

[The Figure doctor](/apps/t/figure-doctor) makes your paper's plots fit for print: as wide as the column, in the paper's font, in colours colour-blind readers can tell apart, saved as vector PDFs with their fonts embedded, all with one style file.

- **Your plotting code**: a script, a notebook or a folder of them on this computer, made with matplotlib or seaborn.
- **The venue's template**: **ACL, EMNLP, NAACL**, **ACM (SIGIR, KDD, CIKM, WSDM, TheWebConf)**, **IEEE**, **ICML**, **NeurIPS, ICLR**, **Springer LNCS** or **Other (give the width)**. It, **Or the width in inches** and **The paper's font** start from your last answers.
- **Width**: **One column** or **Both columns**.
- **Or the width in inches**: for another template.
- **The paper's font**: **As the template**, **Times New Roman**, **Computer Modern**, **Linux Libertine** or **Helvetica**.

A program works out the style (the width in inches, the font and its sizes, a palette for colour-blind readers), and an agent changes your scripts where they are, after copying each one beside itself (name.orig.py) and keeping a picture of each figure as it was.

Every script then uses one style file, `paper.mplstyle`, beside them; each figure is saved as a vector PDF, and its fonts are checked: all embedded, none of Type 3, which many venues refuse. It runs your scripts, so it needs what they need on this computer (Python, matplotlib and their data).

Its view has three pages:

- **Before and after**: the size, font and colours it used, then each figure as it was and as it is now, with **Open the PDF** and what changed.
- **Style file**: `paper.mplstyle`, with **Copy it** and how to use it.
- **What changed**: every change, and what the fonts check found.

Agents in your sessions know these crafts too, from skills that come with Hydor (**peer-review**, **reproduce-paper** and **figures-for-papers**: see [Skills](/guide/skills)): ask one to review a paper with you, answer one reviewer, or fix a single figure, and it works the same way.

## Run your lab's work

Three ready-made apps, under **Lab** on the [Apps](/apps) page, help with a lab's daily work:

- **Annotation workbench**: labelling data and checking a model against your labels.
- **Research sprint**: testing an idea on your own code, from hypotheses to a report.
- **Sweep planner**: tuning a model's settings.

The sprint and the sweep run their jobs in [Experiments](/guide/experiments), so they need it to have a computer (or a cluster) with GPUs. A project's **Research** tab is where you see what they and your other agents did overnight, what needs you and how the score moved (see [Research](/guide/projects#research)).

### Annotation workbench

**Annotation workbench** has you and a model label the same sample of texts, so you see where you disagree and how far the model can be trusted with the rest. Open it from **Apps** and fill in:

- **The labels**, between commas: up to nine, one for each key from 1 to 9.
- **How to label**: your guidelines, in your own words; the model labels with them too.
- The texts, in one of three ways:
  - **a CSV or JSON lines file**;
  - **a Hugging Face dataset** by its name (as stanfordnlp/imdb) or its address, with **Its split** when it has several (and its configuration before a slash, as plain_text/test);
  - texts pasted, one a line.
- **The column with the text** is found by itself (one called text, review or sentence, else the one with the longest texts): name it when the guess is wrong.
- **How many to label**: taken at random, 100 unless you change it, at most 1,000.

It reads the texts (a dataset through Hugging Face's datasets server, a few pages of rows from random places), takes the sample in a random order, and has the helper model label them twenty at a time, each with a short reason. The run's page is then where you work:

- **Labelling**: a text at a time, with a big button for each label.
  - Press one, or its key (**1** to **9**): only then does the model's label show, in a line above the next text (with its reason when you disagree), so it never sways you.
  - **Skip for now** (**S**) sends a text to the end, **Change** (**Z**) takes back the last one, and a note (**N** to start one) stays with its text.
  - The bar shows how far you are.
- **Disagreements**: each text you and the model labelled differently, your label and notes beside the model's label and reason. **Label it again** sends it back to **Labelling**.
- **Agreement**: how often you gave the same label, Cohen's κ and what chance alone would give, and the confusion matrix: your labels down the side, the model's across the top.
  - κ is the agreement beyond what chance alone would give: 1 is perfect, 0 no better than chance, above 0.6 substantial.
- **Export**: **CSV** or **JSON lines** downloads the texts you labelled, each with your label, the model's and its reason, and your notes. **Remove its texts** deletes a set's texts and labels.
  - **Publish on Hugging Face** makes a dataset of its own there (private unless you choose **Everyone**), with the data and a card that says how it was labelled, with your guidelines and how well you and the model agreed.
  - It needs a Hugging Face token that can write: the app does without it otherwise, so the first time you publish it says so. Add it under the app's form (**Hugging Face token**, marked optional) or in **Apps → Connected apps → Keys** as HF_TOKEN.

Each set is a run of its own, and keeps its texts and your labels as the app's records: the app's page lists your sets among its latest runs, and each opens where you left off.

### Research sprint

**Research sprint** takes a research question through a short sprint on your own code, with you approving each step.

![The Research sprint form: the question, the repository, what it should know, the GPU hours and how many hypotheses](images/researchers-sprint.webp)

Fill in:

- **Your research question**.
- **The repository**: a Git repository on this computer; it starts from the last one you gave.
- **What it should know**: the metric that matters, the baseline and its numbers, how to train and evaluate, what not to change.
- **GPU hours it may use**: 8 unless you change it, for all its runs together.
- **How many hypotheses**: one to five.

What you keep in About you as **What you can run on** goes to the model that proposes the hypotheses and to the agent that plans the runs, so that they fit your machine. Then:

1. The helper model proposes hypotheses from your question and the repository's README, each with what would support it and what would count against it, and the experiment that tests it. Each is then checked for prior work, as the Gap finder checks its ideas, and the closest earlier work goes with it; one that is already known says so.
2. With **Let me approve each step** ticked (it is unless you untick it), the run waits for you: keep them, or write the ones to test instead, one a line. Under each hypothesis is the closest earlier work found. The question shows on the run's page, in your inbox and as a notice.
3. An agent makes a worktree of the repository on a new branch (sprint/…), beside your checkout, which it never changes. There it writes the plan (SPRINT.md) and the code the runs need, commits them, and lists the runs: a baseline and each hypothesis's, with seeds. Those that would go past your GPU hours are left out, and named.
4. It waits for you again, before any GPU time is spent: start the runs, or say no, and the sprint stops there (the plan and the code stay on the branch).
5. Experiments runs them, tagged with the sprint, and the sprint waits for them all to end.
6. A results table compares each condition with the baseline, with significance. An agent analyses the runs in a Jupyter notebook, kept in the project's files, decides each hypothesis (supported, not supported or unclear, with its evidence) and writes a short report.
7. Each hypothesis is kept as one of the project's [findings](/guide/memory#findings-what-was-tried-and-what-came-of-it) (supported, refuted, unclear, or open when it was not tested), with its runs and the sprint's branch as evidence, so later sessions know what was tried.

Its view has three pages:

- **The sprint**: the question, how it went, its branch, and each hypothesis with its verdict, evidence and closest work.
- **Runs**: the results table, and each run with its metric.
- **Report**: to read and copy, with **Open the notebook** and what to try next.

Run from the API or a schedule, nobody is there to approve, so it goes straight through.

### Sweep planner

**Sweep planner** plans a hyperparameter sweep of a training script within a budget, starts it, stops bad trials early, and writes up what mattered. Fill in:

- **The script or command**.
- **Its folder**: it starts from the last one you gave; what you keep in About you as **What you can run on** goes to the agent that plans the sweep.
- **The metric**: as the script prints or writes it (metric=value lines, or JSON), and **Which way is better**.
- **Settings to tune**: one a line, with the values to try, as lr: 1e-4, 3e-4, 1e-3. Leave it empty to have them found from the script.
- **Budget**: runs or GPU hours ("20 runs", "10 GPU hours").
- **Stop bad trials early**.

What happens:

- An agent reads the script, without running or changing it: its arguments, how long a run takes and when a bad run shows. It proposes the settings and values to try (yours, when you gave them), and a program fits them to the budget: every combination when they fit, else as many random draws as it allows.
- With **Let me check the plan first**, the run waits for you: start it as it is, or write changes, one setting a line (lr: 3e-4, 1e-3 for other values, drop dropout to leave one out).
- Experiments runs the sweep as one experiment; with **Stop bad trials early**, a run clearly worse than the best so far is stopped, to save its GPU time.
- When the runs have ended, a program finds the best run and how much each setting mattered (the share of the metric's spread across runs that its values account for), and the helper model says what that means and what to try next.

Its view has three pages:

- **Results**: the best run's settings and metric, what it found, what to try next, and a bar for each setting's weight.
- **By setting**: the metric for each of a setting's values, as boxes.
- **All runs**.

## Reports: your week and your lab notebook

Two ready-made apps, under **Work** on the [Apps](/apps) page, write up what you did from what Hydor knows of your work:

- Your sessions: those here, and the Claude Code and Codex sessions in VS Code or a terminal that Hydor reads.
- Your commits in the Git repositories they worked in, and your Experiments runs.
- What you made or kept, and the papers you marked read in your Reading list.

Sessions with memory off and Confidential sessions are left out, and so is the work of sessions agents start for parts of a task (it counts as their parent's). Both apps open on a page of their own, and can update by themselves.

Reports treat a linked folder and its real folder as the same project, including that repository’s worktrees. The original working-folder paths remain visible.

### Weekly progress report

**Weekly progress report** turns your week into an update for your advisor, your team or a manager: what got done, results with their numbers, problems and what blocks you, next week's plan, and questions to ask.

![The Weekly progress report's page: the week's summary and numbers, with what got done, the results, problems and next week](images/researchers-weekly.webp)

It opens on its own page with this week's report (the seven days up to the day it is written): its title and summary, the week in numbers, then **Done this week**, **Results**, **Problems and blockers**, **Next week** and **Questions**.

- **Copy as Markdown**, and **Copy as an email** (a subject line, then a short note that opens and closes as yours would), put it on your clipboard; **Save as a document** keeps it as a document, to change and export as Word or PDF.
- **Update** writes this week's report now. **Earlier**, under it, lists the earlier weeks, each a click away.
- **Numbers are checked**: every number in the report must be in what the app read of your week (a result of 0.4312 can be written 0.431 or 43.1%, a gain as the difference of two numbers it read).
  - When a number is not, the model is asked once more, and what still is not found shows under the status card in the folded line, such as **1 thing could not be had**, with **2 numbers not found in what it read: 0.83, 12%**.
  - Check those against your runs before you send it. Years, dates and counts up to twelve are not checked.
- **Settings**, the sliders at the top:
  - **Update automatically** (off until you turn it on) writes a new one each Friday at 16:00; under the switch, pick other days (**Every day**, **On weekdays**, **Once a week on** a day) and the time. It is a [scheduled task](/guide/tasks), so [Settings → Scheduled tasks](/settings?s=tasks) lists it too.
  - **Who it is for**: your advisor, your team or a manager; it writes for them.
  - **Projects**: all of them, or some, by name.
  - **What to include**: "research only, no costs".

### Lab notebook

**Lab notebook** keeps a dated entry for each day you worked: what was tried, what was found and decided, and what is still open, with links to that day's sessions, commits, runs, files and kept items. Its entries are the app's own records, kept apart from [memory](/guide/memory). It opens on its own page with them, newest first:

- **Search the notebook** finds entries by their words and by what they mean (when [Search by meaning](/settings?s=memory&find=Search%20by%20meaning) is on), best first; **All entries** brings them all back.
- **Copy its link**, under each entry, copies the address of its own page, which shows the entry as it was written: to cite it in a paper, a report or a note.
- **Update** writes today's entry now, and **Write an earlier day** a day you missed. A day written again takes the place of its entry; a day you did nothing gets none.
- **Settings**: **Update automatically** (off until you turn it on) writes the day's entry each evening at 21:00, on the days and at the time you pick; **Projects** keeps it to some projects.
- **Numbers are checked**, as in the weekly report: a number that is not in that day's log is asked about once more, and one still not found is noted in the folded line under the status card of the run that wrote the entry.
- **Your language**: the entries are your own notes, so they are written in the language you use Hydor in. The weekly report is not: it goes to your advisor or your team, and stays in the language of your work.

## Ask an agent

- "Set up Paper radar to follow cs.IR and cs.CL, with dense retrieval and query performance prediction as topics, and have it update every day at 7:30."
- "What did Paper radar find for me today? Which papers touch my Hydor project?"
- "Try the idea of this paper on my retriever and tell me if it helps: 2004.12832."
- "Turn on Citation alerts for my papers (I publish as Gerard Salton) and tell me who cited "A vector space model for automatic indexing" lately."
- "Add SIGIR, ACL and EMNLP to Deadline radar and remind me 21, 7 and 2 days before each deadline."
- "Watch Hugging Face for new rerankers under 1B parameters with an Apache or MIT licence, and run my evaluation on each: python eval.py --model {model} in ~/rerank-eval, ndcg@10, my best is 0.512."
- "Start a living related work on learned sparse retrieval, seeded with SPLADE and ColBERT, and draft its related-work section."
- "Find gaps between my papers and this month's work on conversational search; I have one 24 GB GPU."
- "Is this idea new: training a dense retriever with a curriculum that goes from short queries to long ones?"
- "Add 2104.08663 and the ColBERT paper to my reading list, in the project Dense retrieval."
- "Import ~/papers/refs.bib into my reading list, tagged survey."
- "Sync my reading list with Zotero."
- "Which papers in my reading list are still to read for the Dense retrieval project?"
- "Make a literature matrix of the papers tagged dense in my reading list, with a column for whether their code is released."
- "Reproduce Table 2 of the BEIR paper, BM25 on SciFact, in at most an hour and without a GPU."
- "Open Reproduce a paper filled in for 2104.08663, but don't run it yet."
- "Review my draft in ~/papers/draft as three SIGIR reviewers would, and tell me what could sink it."
- "Here are my ARR reviews: draft a rebuttal of at most 2,500 characters per reviewer."
- "Run the ablations the reviewers asked for and put the numbers in a table."
- "Make a 12-minute talk, an A0 poster and a thread from my paper in ~/papers/colbert, in the project ColBERT."
- "Fix the plots in ~/papers/colbert/plots for an ACL paper, one column wide, in Times."
- "Check my paper for ACL before I submit it, and fix what you safely can."
- "Check the proof of Lemma 2 in my paper."
- "State this theorem in Lean and prove it."
- "Is this true: every number of the form n² + n + 41 is prime? Look for a counterexample first."
- "Formalise the three lemmas of section 4 as a board, and prove them in order."
- "Set a goal: Proofs/Main.lean passes leancheck for main_theorem, pinned to the statement we agreed."
- "Are all the references in my LaTeX paper real, with the right authors and years? Correct the ones that are not."
- "Merge the duplicate entries in my paper's bibliography and fill in what their DOIs know."
- "Has any preprint my paper cites been published since? Cite the published versions."
- "Make my NeurIPS paper anonymous for review: names, links, acknowledgements, the PDF's own fields."
- "Is my paper within EMNLP's page limit? If it is over, tighten it to fit."
- "Do the numbers in my results tables still match my runs?"
- "My SIGIR paper was accepted: make it camera-ready."
- "Move my paper to the ICLR template, as the version for review."
- "Load 200 texts from the sentiment part of tweet_eval on Hugging Face into the Annotation workbench, with the labels positive, negative and neutral and these guidelines: …"
- "How well do I agree with the model on my latest annotation set? Which labels do we confuse most?"
- "Run a research sprint on whether a curriculum from short to long queries helps the retriever in ~/code/retriever, with 6 GPU hours."
- "Plan a sweep of the learning rate and batch size of ~/code/model/train.py within 10 GPU hours; lower val_loss is better."
- "Turn on my weekly progress report: for my advisor, Fridays at 15:00, only the Retriever project."
- "What did I decide about hard negatives last week? Look in my lab notebook."
- "Write my lab notebook's entry for last Tuesday."
- "Include the work from my project’s linked folder and its worktrees in my weekly report."

- "Where can I see the papers behind this verdict?"
