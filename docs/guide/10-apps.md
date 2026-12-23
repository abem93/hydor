# Apps

An app is a task you run again and again: you fill in a short form, press Run, and an agent does the job and hands back the result, in a view made for it (pages to click through and act on, with maps, charts, pictures and videos) or as a card and tables.

This topic covers:

- the ready-made apps and running one, with the keys an app needs;
- having an agent run an app for you in any session;
- making your own (steps, a view, its own files, data, memory, a screen);
- sharing one (an API key, other agents, a public page, rows of a CSV) and passing one on as a file;
- web apps, which have pages of their own.

The services agents connect to are beside the apps: see [Connected apps, keys and tools](/guide/connections).

![Apps: your own and the ready-made ones, which come installed](images/apps.webp)

The full macOS Tauri app also runs your web apps and development previews on this Mac.

## What an app is

An app is a small tool for one job that helps you see and find information: you answer a few questions, its steps look things up and work them out, and the answer shows in a view made for it (maps, charts, tables, cards). Apps are small on purpose: each answers one kind of question well, rather than being a big program.

You use an app in one of two ways:

- Open it on the Apps page and fill in its form.
- Ask for what it does in any session, and the agent runs it for you there.

An app holds everything a task needs except the details that change each time:

- **The form**: the questions someone answers before each run ("Where to?", "How many days").
- **The task**: what the agent is asked to do, with the answers put in.
- **The answer**: the fields of the result (a summary, a list, a table) that the agent fills in when it is done. An app without answer fields gives the agent's reply instead.
- **Who does it**: the agent, its model or tier, its mode, and the tools it may use.

Each time you submit the form, Hydor starts a **run**. It can do one task or work through several steps. Some runs pause for an answer or approval. When the result is ready, you can ask for changes in the same run.

Open the Apps page from the **Apps** tile on the rail, or go to [/apps](/apps). On a phone the sidebar is a drawer: open it first. You can also find any app, yours or ready-made, by typing its name in the search box (Ctrl+K, ⌘K on a Mac).

## Find your way around the Apps page

On a computer the **Library** column sits beside the rail. It shows the current section and app counts. At the top, **New app** opens the creation menu. **Hide sidebar** and **Show sidebar** (Ctrl+B) give you more space or bring the column back.

![The Apps page: the column of places on the left, the find box and your own apps on the right](images/apps-places.webp)

**New app** has a menu:

- **Choose what to make**
- **Describe it to an agent**
- **Start from scratch**
- **Install from a file**

The places in the column:

- **All apps**: the whole page, as described below.
- **Favorites** shows your pinned apps, **Recent** shows the ones you ran lately, and **Your own apps** shows the ones you made or added. All three are available even when empty.
- **Categories** shows how many apps are in each category. Choose **Research**, **Planning** or another category to see your apps alongside the ready-made ones.
- **Web apps**: the web apps you made or added ([A web app in plain words](#a-web-app-in-plain-words)).
- **Connected apps**, after a line: the services every agent can use, connected once, with the keys they use ([Open Connected apps](/guide/connections#open-connected-apps)). Its row counts them.

The place is in the address, so a link opens it:

- `/apps`, `/apps?place=pinned`, `/apps?place=recent`, `/apps?place=own`
- `/apps?kind=Research`
- `/apps?place=web`
- `/apps/connected`

On a phone or in a narrow window, use the menu below **Apps** to switch between the same sections, including **Web apps** and **Connected apps**. **New app** stays at the top.

**All apps**, from the top down (the other places show their part alone, under the same row):

- Search the current section by task, name, category, question, result field or page title. Switching sections clears the search. In **All apps**, search covers the entire library.
  - Every word you type must fit somewhere, and a plural finds its singular: "recipes" finds a recipe app.
  - It looks among yours, the ready-made ones, those you uninstalled and the building blocks, the best fit first.
  - Enter opens the first; Esc clears the box.
- **Favorites** appears first. Select **Use** to open an app’s form or page. Select the pin in the top right of a tile to add or remove that app from your favorites.
  - **Pin to the top**, in an app's card's **More** (⋯) or in the **More** menu of its own page, puts it here, and **Unpin** there takes it off.
  - Drag a tile to move it (on a phone, press and hold it first), or use the tile's **More** (⋯): **Unpin**, **Move left** and **Move right**.
  - Up to 12 apps; the app keeps them, so every device shows the same ones.
- **Recent**: the apps you ran lately, each once, the latest first (up to 8).
  - It counts runs from their form, from their own page or screen, or run for you by an agent in a chat.
  - Each card says what it was last asked, how that run stands and when.
  - Its buttons: **Open the result** (an app with a view of its own opens on its page), **Answer it** while it waits for you, **Follow it** while it works, or **Open the run** when it failed or stopped; and **Run again**, which opens its form filled in with the same answers.
  - **Latest runs**, beside the title, unfolds your latest runs (up to six) as a list. Before you have used an app, they are the part, under that name.
  - Runs from rows of a CSV and from public pages stay out of that list, under their own app. So do those of an app that opens on its own page (Explore), which shows its latest there.
- **Start with** offers up to four installed apps before your first run, including **Weather outlook** and **Trip planner**. Apps already in **Favorites** stay there. **Learn more** opens [What an app is](#what-an-app-is).
- **Your own apps** shows what you made or installed from a file. You can also [choose what to make](#choose-what-to-make). From four apps of yours, the button beside the title sorts them **Most used**, **A to Z** or **Newest**. This device remembers your choice.
- Ready-made apps are grouped by what you want to do, such as **Plan a trip or a day out**. Use the categories in the library to narrow the list. Each card previews the pages you can open in its result.

Every card, yours too, is the same size. It shows:

- its icon, name and what it does;
- small marks (point at one for its words): its answer opens in a view of its own, with maps, charts and tables; it works in chats, so you can ask for what it does in any session and the agent runs it there; it needs a key the app does not have yet; **Public** when its public page is open;
- **Not installed** or **Building block** where that is so, and when it last ran.

Open **More** (⋯) at the bottom right to see the form questions and the actions **Open**, **Pin to the top** or **Unpin**, and **Download as a file**. If a search in **All apps** finds nothing, **Describe it to an agent** starts the App builder with your words.

Below them:

- **Ready-made apps to install**: there once you uninstall a ready-made app. Each card shows its kind, what it does and what you get from it (the pages of its view, such as the Trip planner's **Your trip**, **Day by day**, **Book ahead** and **Budget**), and **Install** (see [Install or uninstall a ready-made app](#install-or-uninstall-a-ready-made-app)).
- **Building blocks** (folded, with how many): small apps made to be steps of your own (sum up a page, translate, answer from the web, sort into kinds, pull out the facts), with the blocks you made yourself; **Add a step** offers them in every app's steps.

A run's state shows as a badge: **Waiting** (in line), **Starting**, **Working**, **Needs you** (it waits for an approval or an answer), **Done**, **Failed** or **Stopped**.

Drop an app's file (`.hydor-app` or `.json`) anywhere on the page to install it: the card that says what it is opens first (see [Share an app as a file](#share-an-app-as-a-file)).

On a phone the page is one column, without the places (its two tabs and the kind chips stand for them). The pinned and the recently used apps are rows that scroll sideways, as the kind chips do, and the cards keep to their name and what they do.

## Use a ready-made app

These come with Hydor, installed: they are among **Your apps** from the start, and agents can run them for you in your sessions (see [Have an agent run an app for you](#have-an-agent-run-an-app-for-you)).

- Each works in steps: its page shows **How it works**, and **As a graph** (or **Make it mine**) opens them in the builder.
- Each hands back its answer in a view of its own, with pages for its parts and buttons that do things (see [Its view](#its-view)).
- Their agent steps run with the first of Claude Code, Codex and Custom signed in here, unless you [choose another](#pick-the-agent-model-effort-and-mode). Their quick steps ask the helper model (Settings → Models).
- The ones with a "Let me…" question wait for you partway only when you tick it and someone is there to answer: run from their form, or by an agent in one of your sessions.

**The research and work apps**

- **Deep research report**: a sourced report on any question, with the web searched, facts cross-checked and every claim cited.
  - You give the topic, what to focus on, the depth and who it is for. **Depth**, **Written for** and **Let me check the questions first** start from your last answer.
  - It plans the questions, searches them three at a time, ranks the sources, reads the best pages side by side, searches again where a question is short of sources, and writes the report with numbered citations. **Let me check the questions first** has it wait for you to keep or change them.
  - Its view has **Summary** (the question, how sure it is, and the key findings, each with **Dig deeper**, which starts a report of its own on it), **Full report** (with **Copy the report**) and **Sources**, which you can show by publisher.
  - The report is written in your language, its headings and its list of sources too. It searches in the language that finds the best sources, and counts the governments, universities, public broadcasters and news agencies of other countries as established sources, not only English-language ones.
- **Trip planner**: a day-by-day plan checked against your dates (opening hours, events, travel times), with a budget and what to book ahead.
  - It works out the dates, then looks up events and holidays, the weather (the forecast when the trip is ten days away or less), what to see and where to stay, and getting around, side by side.
  - Then it plans the days and adds up the budget. **Let me choose before it plans** has it ask you where to stay and what must be in.
  - What it finds about the weather, what is on and getting around goes into the answer as it finds it. Each day's area is looked up (Open-Meteo, then OpenStreetMap) for the map instead of guessed, so a road trip keeps its stops.
  - A budget in another currency than the trip's is converted at Frankfurter's rate, and the budget says which day's rate it is.
  - It writes in your language: the weekdays, the numbers and the budget's total are written as your language writes them, the temperatures are in your units, and a budget in another currency is converted to the one in [About you](/settings?s=apps&find=About%20you).
  - **Who’s going**, **What you enjoy**, **Pace** and **Let me choose before it plans** start from your last answer.
  - Its view has these pages:
    - **Your trip**: the trip in numbers, the plan, the days at a glance and tips. **Relaxed**, **Balanced** or **Packed**, and **+ One more day**, plan it again that way.
    - **Day by day**: a timeline where you tick off each morning, afternoon and evening, each day headed by a picture of its main sight, with a map of each day's area.
    - A page for each day: its picture, with **Copy the day** and **Research** its area.
    - **Map**: each day's area on a map, numbered and joined in order.
    - **Book ahead**: a list to tick off as you book.
    - **Good to know**: the weather for your dates and what to pack, what is on with its dates, public holidays and closures, getting in and getting around.
    - **Budget**: a chart and each estimate.
- **Compare products**: current prices, independent reviews and known problems, weighed against what matters to you, with a clear pick.
  - When you describe a need instead of naming products, it finds the options first (**Let me pick which ones to compare**). Then it looks into each, three at a time, scores them and ranks them by what matters to you.
  - Its view has **The pick** (the product with its picture, its price and why, and the others it weighed), **Side by side** (each one's score out of 100 on a chart, then each with its picture, strengths and weaknesses, the pick marked), a page for each product (with **Research how it holds up**) and **Watch out**.
  - Its answer names **The pick** too, as the comparison lists it, for programs.
  - **Where you’ll buy** starts from your country in [About you](/settings?s=apps&find=About%20you), and prices come first from shops of that country.
  - It tells the shops and the independent testers of many countries (Greece, Japan, Spain, Italy, the Netherlands, Poland, Brazil, Germany, France and more) apart, so a local shop is never taken for a review. It writes in your language, down to the scores' table.
- **Document Q&A**: answers from a document you attach, each with the exact passage and where it is.
  - It reads the document, finds the passages for each question, answers three at a time with a summary beside them, and has an agent read all of it when a question is still unanswered.
  - Its view has **Answers** (each with its passage and where it is; **Find a question** narrows them, and **Ask more about this document** runs it again with new questions and the same file) and **The document**.
  - It finds passages in a document in any script, Japanese and Chinese included, and answers in the language of your question; a quote stays as the document writes it.
- **Meeting notes to actions**: decisions, action items with owners and dates, open questions and a follow-up email, from raw notes or a transcript.
  - It splits the notes, pulls out what was decided, works out the due dates from today, and asks you who takes the actions nobody took (**Ask me who takes what nobody took**). **Who was there** and that question start from last time.
  - Its view has **Overview** (who came, the meeting in numbers, the summary and what was decided), **Actions** (tick each one off as it is done, or show one person's), **Follow-up email** (with **Copy the email**) and **Still open**.
  - It writes the summary, the actions and the follow-up email in the language of the notes, and reads each due date in them in any language (the model works it out from the meeting's day, and the program reads English words for what is left).
- **Cover letter**: a letter for one job, built on real evidence from your background, with the gaps named honestly.
  - It reads the posting, works out what the job asks for, looks the company up while it matches your evidence, writes the letter, then checks and revises it up to twice.
  - Its view has **The letter** (on a page of its own, with **Copy the letter**; **Warm**, **Confident** or **Formal**, and **Short** or **Standard**, write it again that way), **Why you fit** (each requirement beside your evidence) and **Gaps to prepare for**, to tick off.
  - **Your background**, **Tone** and **Length** start from your last answer, so you paste your CV once.
  - The letter is written in the language of the posting, since the company reads it; how you match and the gaps are in yours. A letter in Japanese, Chinese or Thai has its words counted properly, and its company may be named in either form of its name.
- **Lesson plan**: a timed lesson planned back from its goals, with activities, checks for understanding, support and stretch.
  - It checks the facts it teaches and shares out the minutes so they add up.
  - Its view has **Overview** (the objectives, and the materials to tick off as you get them ready), **Timeline** (the lesson as one strip, each activity as wide as its minutes, then each activity), **Support and checks** and **Whole plan** (with **Copy the plan**).
  - **Taught in** sets the language of the lesson, its handouts and the headings of the plan (left empty, it is your own language). **Learners**, **Length in minutes**, **Setting**, **What you have to work with** and **Taught in** start from your last answer.
- **Podcast Studio**: a podcast-style conversation of two speakers about what a project's sources say, from 2 to 15 minutes, to listen to in Hydor or download as an MP3.
  - With the included **Podcast Studio** plugin, Hydor reads `.txt`, `.md`, `.html`, PDF, Office and OpenDocument files in the selected project's `podcast/` folder. Before you choose **Run**, you can see the readable file count and text size. This check makes no model calls. The writer gets the full text when it fits. For longer material, the helper model reads it in parts and makes notes for your topic, which takes extra model calls. There is no total character limit. File count and size limits still apply. **Sources used** and the script review list any files Hydor could not read or condense and explain why. The episode continues with the rest unless none are usable. Indexed knowledge still uses selected excerpts and excludes shared and member projects.
  - You choose the **Length** (2, 3, 5, 10 or 15 minutes), **Who it is for** (from children aged 6 to 9 to researchers), **Liveliness (0 to 10)** (0 is a calm, plain talk, 3 friendly and natural, 6 lively with friendly disagreement, 10 very animated), the **name** and the **voice** of each speaker (the 30 voices of Gemini TTS, each with its gender; a name left empty is picked by chance to suit the voice) and whether to **Make the audio too**.
  - You review the complete script before approving audio. With your approval, or when **Approve the script automatically** is on, its exact lines, voices and delivery instructions are sent to Gemini TTS through OpenRouter, which may cost money. Source documents are never sent to TTS.
  - A long episode is made in parts of about 25 lines and joined into one MP3, always in the same two voices.
  - Its view has **Listen** (the audio), **Conversation script** (each line with its speaker, how it is said and the source it comes from; **Copy the script**) and **Sources used**.
- **Weekly news digest**: the past week on the topics you follow, from original reporting, with duplicates merged and why each story matters.
  - It searches each topic's week, three at a time, merges the same stories, reads the best and chooses which to keep, with room for at least one story of every topic that has one (twelve at most). A topic says "No real news this week" only when it had none.
  - Its view has **Stories** (each with the picture from its own page; show one topic's, mark each one read, or **Research** one) and **The digest** (with **Copy the digest**).
  - It writes in your language and, when that is not English, searches the news in it and in English.
  - **Region or language** starts from your country in [About you](/settings?s=apps&find=About%20you); **Topics**, **Leave out** and **Length** start from your last answer. Sites of other countries are not taken for aggregators, or for not original, because a list of English-language sites does not include them.
- **Explain a contract**: what an agreement says in plain words: key terms, dates, what is unusual, and what to ask before signing. Attach the file or paste the text.
  - It splits it into its clauses, reads the parts side by side, and has an agent take a second look at anything serious. **Your side** starts from your last answer.
  - Its view has **In short** (what it says, the red flags in numbers, and the questions to ask, with **Copy the questions**), **Red flags** (by how serious, to show one kind), **Key terms** and **Dates**.
  - It explains in your language whatever language the contract is written in, quoting its exact words.
  - It recognises clauses written as "Article 5", "Artikel 5", "Artículo 5", "Άρθρο 5", "§ 5" or "第5条" as well as numbered ones. When the contract was too long to read whole, the first page of its view says how much was read.
- **Build a small web app**: a working app from a description, in plain HTML, CSS and JavaScript that opens from a file, tested before it is handed over.
  - It plans the app (**Let me check the plan before it is built**), builds it, tests it and fixes it until the tests pass, twice at most. **Who it’s for**, **Look and feel** and the plan question start from your last answer.
  - Its view has **What was built** (how to open it, its files, and **Build it again with a change**) and **Next steps**, to tick off. The app's own words are in your language.

**The apps for everyday things**

These are smaller and quicker. They get real data from free services where there is some (Open-Meteo for the weather, TheSportsDB, TheMealDB for recipes, TVmaze, CheapShark, Open Library, Wikipedia, Wikidata, OpenStreetMap), a program works out what must come out exact, and a quick model reads, picks and says it in plain words. None needs a key.

They know you, and read and write in your language. A question about something [About you](#what-apps-know-about-you) keeps starts from it:

| A question about | Starts from About you in |
| --- | --- |
| Your units (**Metric** or **Imperial**) | **Weather outlook**, **Best time to go** |
| Where you live | the place in **Weather outlook** and **What's on**; **Where you'll buy** in **Gift ideas** |
| Your currency | **Savings plan** |
| What you eat | **Cook with what you have**, **Meal plan and shopping list** |
| The people at home | the meal plan |
| Your streaming services and country | **What to watch** |
| The teams you follow | **Team tracker** and **Match preview** (with several, the first is looked up, and you can name another) |

Those you do not need to look at fold into one line under the form, with **Change**; the place stays in the form, filled in.

What About you has no field for starts from your last answer:

- how far ahead for the weather, the time to cook, the likes and dislikes of the meal plan;
- film or show, the platform, budget and likes of **Game finder**;
- the difficulty and number of questions of the quiz, fiction or length for **Book finder**;
- what you like in **What's on**, the interest of the savings plan, how much of a timeline, and how far around a place.

They write in the language you use:

- the sky in words, the days and months, years before the common era;
- money: **Savings plan** writes it as your language does, "€20,000" or "20.000 €";
- Wikipedia is asked in your language first, and in English when it has no page.

**Cook with what you have** understands a fridge list in Greek, Japanese or any other language and shows what each recipe uses in your own words.

- **Weather outlook**: the days ahead anywhere: highs and lows and the chance of rain on charts, the next 48 hours, the best days for what you plan, what to wear and what to watch out for.
  - Give a place (a town, or one with its region, like "Paris, Texas").
  - Its view has **Forecast** (the weather now, each day as a tile that opens its hours, and the charts; **In °F** or **In °C**, and **Look 14 days ahead**, run it again that way), **Next 48 hours** and **What to wear** (with **Copy the forecast**, **Best months to go**, and a map of the place).
- **Best time to go**: the weather month by month anywhere, averaged over the last five years: temperatures, rainy days and hours of sun on charts, each month scored for what you want to do there (city sightseeing, the beach, hiking, snow, escaping the heat).
  - Its view has **Month by month** (a photo of the place across the top, the best months, the twelve months coloured by how well each suits, the charts; **Best for** picks another kind of trip), **When to go** (the best months and why, the months to avoid, tips) and **The numbers**.
- **Team tracker**: any team's next matches, latest results and form, where it stands, and the week's news.
  - Its view has **The team** (its badge, its form as coloured letters, the next match with **Preview it**), **Results** (scored and conceded on a chart), **Fixtures** (each with **Preview**, which starts a Match preview) and **News**.
- **Match preview**: two teams before they meet: their form, their last meetings, team news and what the experts expect, with the chances of each result.
  - Its view has **Preview** (both badges, the likely result, the chances as one bar), **Form and meetings** (who won their last meetings, on a chart) and **Team news** (with **Copy the preview** and **Follow** the team).
- **Cook with what you have**: recipes for what is in your fridge: what each uses of yours and what you would need, with photos, the steps timed out and a video when there is one.
  - Say your diet and how long you have; salt, oil and spices count as there unless you say (and **Pescatarian** is among the diets).
  - Its view has **Recipes** (**Something quicker** runs it again), a page for each recipe (its steps as one strip of minutes, ticked off as you cook, its ingredients marked when you have them, **Copy the steps**) and **What to buy**.
- **Meal plan and shopping list**: dinners for a week (up to two) picked for your household, diet and likes, each with its recipe and photo, and one shopping list for all of them.
  - The list adds up the amounts and scales them to the people (the recipes serve four, and the list says so), by aisle.
  - What you do not want ("no mushrooms") is understood in your language too. A dinner that does not suit the diet is swapped for one from the choices that does; only one nothing could replace is named under the week.
  - Its view has **The week** (**Plan another week**), a page for each dinner (its ingredients, method and video), **Shopping list** (show one aisle, tick things off as you shop, **Copy the list**) and **Tips**.
- **Gift ideas**: thoughtful gifts for someone within your budget, things and experiences, each with why it suits them, its usual price and one to buy now, with its price and shop.
  - Its view has **Ideas** (each with a picture of the one to buy, by kind; **☆ Keep** the ones you like, **More like this** runs it again) and **By price** (the price ranges on a chart).
- **What to watch**: films and shows picked for your mood tonight, with where each streams in your country (on your services first), its length, its trailer and why it fits.
  - Its view has **Tonight** (the pick for tonight, then the others; a ▶ on a picture means it has a trailer), a page for each (its trailer playing there, with **Seen it: pick again**) and **Side by side**.
- **Game finder**: games picked for what you like and where you play (Nintendo Switch 2 among the choices), out now, coming soon (with when each comes out) or both, each with its picture and trailer, why it fits and how long it takes.
  - For PC, it shows today's best price and its lowest ever, only when the store's title is the game's own (or the same with an edition word: Deluxe, GOTY, Definitive…), never another game's.
  - The stores price in US dollars, which it says as "US$". When your currency is another it adds what the price comes to in it, at the day's rate.
  - Its view has **Games** (a ▶ on a picture means it has a trailer, and a game still to come says when it comes), a page for each (its trailer playing there, with its deal and **More like this**), **Prices** (now and at their lowest, on a chart) and **Time to finish**.
- **Quiz on any topic**: a quiz to play on its page, its facts read from Wikipedia: pick an answer and it shows whether you were right and why, with your score at the top; the answers are shuffled each time.
  - Its view has **Play the quiz** (**Start over**, **A harder one**, **New questions**), **Answers** and **About the topic** (with **Copy the quiz**).
- **Book finder**: books you are likely to love, from the ones you did, each checked against Open Library for its cover, pages and rating.
  - Its view has **Your shelf** (a page for each book, with **More like this**) and **Reading list** (**Mark read**).
- **What's on**: things to do in a city on the days you pick (the coming weekend unless you say): concerts, markets, exhibitions and family outings found on the web, with the weather for each day.
  - Its view has **By day** (each event with the picture from its own page), **Map** (each venue numbered) and **By kind**; mark what you are going to (**Going?**), or **Copy the list**.
- **Savings plan**: how to reach a savings goal by a date: what to put aside each month with the interest added, the balance growing on a chart, and when you would get there saving 20% more or less.
  - Give the currency as a symbol or a code (EUR).
  - Its view has **The plan** (**Save 50 more a month** or **Save 50 less**, when you gave an amount), **Month by month** (the milestones and every month) and **Tips**.
- **Chart my data**: a spreadsheet, a CSV or numbers you paste, turned into up to three charts, with what they show in a few sentences. It flags when analysis uses only the first 2,000 rows or a chart displays only the first 300 points.
  - Numbers are read the way their column writes them ("12,5", "1.234,56", "1,234.56") and dates in your language.
  - Its view has **Charts**, **What the data shows** (each finding, to copy) and **The data** (its columns summed up, and **Ask another question of this data**).
- **A topic as a timeline**: any topic as a timeline, read from Wikipedia: its key moments with dates (up to thirty **In depth**), its eras and the story in short.
  - Its view has **The timeline** (show one strand; **Quiz me on it** starts a quiz on the topic) and **On a chart** (the moments by year, the turning points bigger, and the eras).
- **Explore a place**: what is around any place (a city, a district or a landmark), on a map.
  - The kinds of place you name under **What you like** (dog parks, cafés, playgrounds…) come first, from OpenStreetMap, then the best-known sights from Wikipedia and Wikidata, then museums, parks and landmarks, with a picture and a line each, your picks ordered by straight-line distance from one stop to the next. Name nothing and it works from the sights alone.
  - Its view has **Stops** (the stops numbered and joined on the map, each to mark seen; **The weather there**) and **Everything around** (show one kind).

**The apps for research and the lab**

These keep up with your field, read and check papers, and look after your experiments and reports. Several open on their own page and can update by themselves, as Explore does; the [Research](/guide/researchers) topic tells how they fit together.

- **Paper radar**: each morning, the new papers of your field, ranked against your projects, topics and profile, each with what it does in a sentence and why it matters to you, written in your language.
  - The papers come from arXiv's (in the categories, on the topics and by the people you follow) and OpenAlex's on your topics. Its fields and topics start from About you.
  - It opens on its own page and can update every day.
  - Its view has **Today** (the papers under the project or topic each fits, with **☆ Save**, **Cite**, **PDF**, **Dig deeper**, **Try it on my code** and **Not for me**) and **Saved papers** (with **Copy all as BibTeX**, **Add to Reading list** and **Try it on my code**).
  - Saving a paper and **Not for me** steer the next days' picks. **Try it on my code** writes an agent a request to try the paper's idea on your own code, on the start page, not sent.
  - See [Keep up with your field](/guide/researchers#keep-up-with-your-field).
- **Citation alerts**: who cited your papers since it last looked, with the sentence that cites you (your paper's mention marked) and whether it builds on, compares with, disputes or mentions your work.
  - It finds you by the name, ORCID or OpenAlex id you keep in About you; a name you gave it before keeps working.
  - When the citing sentences cannot be read (Semantic Scholar limits requests, even after Hydor asked again), it says so above the list and tries them again at the next update.
  - It opens on its own page. Its view has **New** (the new citations by your paper; show one kind) and **Your papers** (each with its citations and how many are new).
- **New-model watch**: new models of a kind on Hugging Face (rerankers, embedders and more), checked against your licences, size and downloads, each one's card summed up in your language.
  - With your evaluation command, each model is run in Experiments, which tells you only when one beats your best.
  - It opens on its own page. Its view has **Models** (where each stands, what its card says, its score) and **Your evaluation**.
- **Deadline radar**: your venues' deadlines from the open lists ccfddl and ai-deadlines, turned from AoE (or the zone their call gives) into yours.
  - It sends reminders at the days you give (14, 3 and 1) in one notification, and links each call's page limit and template.
  - Your venues start from About you, and its notes on each call are in your language. A venue neither list has is looked up on its own website, and its deadline is marked as taken from there.
  - It opens on its own page. Its view has **Timeline** (each deadline with how long is left, **Copy the deadlines**, **Show the past ones**) and **Conferences**.
- **Living related work**: a page per topic that grows as papers appear (arXiv's and OpenAlex's, and the papers citing your seed papers), each paper summed up and said how it relates, grouped into themes, the new ones marked.
  - It opens on its own page. Its view has **Related work** and **New this time**.
  - **Related work** shows each topic theme by theme. It has **Draft the related work** (a LaTeX section with `\cite` keys written by the helper model, any key that is none of the topic's papers taken out), **Export BibTeX**, and on a paper **Try it on my code** and **Not related**.
- **Gap finder**: project ideas from your papers crossed with this month's in an area, each checked for prior work and sized to the compute you have, with its first experiment, three ideas checked at a time.
  - Each idea is marked **new**, **partly done**, **already done** or **not checked**, with the closest paper.
  - Your papers (by your name, or exactly by the ORCID or OpenAlex id About you keeps with it), the area (your fields; several, between commas, are searched together) and the compute start from About you, and the ideas are written in your language.
  - Its view has **Research ideas** (each with **Plan it**, which opens the Research sprint app with it, and **Dig deeper**) and **What it crossed**.
- **Reading list**: your papers by project, each with its PDF, BibTeX, tags, status and notes, kept in step with Zotero.
  - It opens on your papers: **+ Add** looks one up by its DOI, arXiv id, link or title and fills it in (one you have already is completed, not added again). Search them, show one status, tag or project, and mark each **To read**, **Reading now** or **Done reading**.
  - A paper's own page has its links, notes and BibTeX, and **Reproduce it**; **By project** counts each project's papers.
  - **More** has **Import a .bib**, **Export a .bib** and **Sync with Zotero** (its key asked for the first time), and ticked papers make a **Literature matrix**.
  - See [Read and organise papers](/guide/researchers#read-and-organise-papers).
- **Literature matrix**: papers read side by side into a spreadsheet: a row for each, a column for each thing you compare, each cell with the page it comes from.
  - The columns are task, data, method, metrics, results and limits until you change them, then the ones you last used.
  - Give the papers one a line, or "my reading list" with a tag, a project or a status. It reads three at a time and keeps the matrix as a spreadsheet in the files of the project you name.
  - Its view has **The matrix** (**Open the spreadsheet**, **Copy as a table**, the papers it could not read and why, and **Another column**), **Papers** and **Across the papers**.
- **Reproduce a paper**: a paper's code run to check its numbers.
  - It finds the code (in the paper, or on GitHub and the web), builds a clean environment, gets the data and checkpoints, runs a small slice first and then the real run (a long one in [Experiments](/guide/experiments), waited for).
  - It keeps within the limits you give (the last ones until you change them) and what About you says you can run on, and compares each number with the paper's.
  - Its view has **Did it reproduce?** (the paper's numbers beside ours, **Open the folder**, **Try again**), **What it took** and **Report**.
- **Reviewer simulator**: your draft reviewed on the venue's own form and scores (ACL Rolling Review, SIGIR, NeurIPS, ICLR, ICML, KDD, CIKM, WSDM, TheWebConf or a journal), by up to five reviewers, each from an angle of their own, with an area chair's meta-review.
  - The venue is the one you last picked. A paper that cannot be read (no open copy, a PDF with no text) stops the run at once, saying how to give it another way.
  - Its view has **The reviews**, **Meta-review** (with what could sink it, the most dangerous first), **Baselines and ablations** reviewers will ask for, and **Before you submit** (a list to tick off, and **Answer these reviews**, which starts the Rebuttal workbench).
  - See [Review, answer and present your paper](/guide/researchers#review-answer-and-present-your-paper).
- **Rebuttal workbench**: the reviews' points grouped across reviewers and sorted (misread, needs an experiment, needs words, minor), a reply drafted to each within the venue's limit, in the tone you pick (both as you last gave them), with placeholders where a new result is needed.
  - Its view has **Points raised** (each with its draft, its length against its share, and **Copy**), **To do** (the experiments and changes to tick off) and **Whole rebuttal** (with **Copy the whole rebuttal**).
- **Paper to talk, poster and thread**: from your paper, the ones you pick of: timed slides with its real figures and equations and what to say, an A0 poster (a LaTeX document), a thread for X and Bluesky and a post for LinkedIn, and a project page, kept in the files of the project you name.
  - A paper that cannot be read stops the run at once, saying how to give it another way.
  - Its view has **What was made** (each with **Open it**), **The talk** (its slides as one strip of minutes) and **Thread** (each platform's posts to copy).
- **Figure doctor**: your plotting scripts made fit for the paper: the column's width for the venue's template, the paper's font, colours colour-blind readers tell apart, vector PDFs with their fonts embedded (none of Type 3), and one style file for all, the originals kept beside them.
  - The template, width in inches and font start from your last answers.
  - Its view has **Before and after**, **Style file** (with **Copy it**) and **What changed**.
- **Annotation workbench**: you and a model label the same sample of texts.
  - Give it the labels (up to nine), your guidelines, and the texts: a CSV or JSON lines file, a Hugging Face dataset by its name, or texts pasted. It takes a sample at random and has the helper model label it with your guidelines.
  - Its run is where you label: **Labelling** (a text at a time, a big button and a key from 1 to 9 for each label, the model's label shown only once you have given yours), **Disagreements** side by side, **Agreement** (how often you agree, Cohen's κ and the confusion matrix) and **Export**.
  - **Export** is a download as CSV or JSON lines, or **Publish on Hugging Face** with the dataset's card.
  - See [Run your lab's work](/guide/researchers#run-your-labs-work).
- **Research sprint**: a research question taken through a sprint on your own code, waiting for you to keep the hypotheses and to start the runs.
  - It makes hypotheses (each checked for prior work, with the closest paper), a plan and code on a branch of its own (in a worktree it makes), runs in [Experiments](/guide/experiments) within your GPU hours, an analysis notebook and a short report.
  - The repository starts from the last one you gave, and what About you says you can run on goes to its planning.
  - Its view has **The sprint** (each hypothesis with its verdict and evidence), **Runs** (with a results table against the baseline) and **Report**.
- **Sweep planner**: a hyperparameter sweep of a training script within a budget of runs or GPU hours.
  - An agent reads the script's arguments and proposes the settings and values only when you leave the settings empty or give the budget in GPU hours (otherwise a program builds the plan from what you wrote). Experiments runs them and stops bad trials early, and a program works out how much each setting mattered.
  - Its folder starts from the last one you gave, and what About you says you can run on goes to the agent that plans it.
  - Its view has **Results** (the best run, what it found, what to try next), **By setting** (a chart for each) and **All runs**.
- **Weekly progress report**: your week as an update for your advisor, your team or a manager (what got done, results with their numbers, problems and blockers, next week's plan, questions to ask).
  - It is made from your sessions (VS Code and terminal ones too), commits, runs and reading, in the language of your work, since it goes to others.
  - It opens on its own page with this week's, with **Copy as Markdown**, **Copy as an email** and **Save as a document**, and the earlier weeks under it. With **Update automatically** on, a new one comes each Friday at 16:00.
  - See [Reports: your week and your lab notebook](/guide/researchers#reports-your-week-and-your-lab-notebook).
- **Lab notebook**: a dated entry for each day you worked: what was tried, found and decided, and what is open, with links to the day's sessions, commits, runs and files, written in your language.
  - It opens on its own page with the entries, newest first, a search by words and meaning, and each entry's link to cite. With **Update automatically** on, it writes the day's entry each evening at 21:00.

You can't change a ready-made app itself. To adjust one, open it and press **Make it mine** (on a phone, **Edit**): the builder opens with a copy that becomes your own app when you create it.

### Explore

**Explore** is a magazine made for you: articles and recent news on what you work on and care about. Open it from **Explore** at the top right of the start page, or from the Apps page. It has no form to fill in each time: it opens on its own page, on its latest edition, and agents don't run it in your sessions.

- **How it picks**: it reads your profile, the notes memory keeps about you and the titles of your latest sessions, and has the helper model choose about six topics you would enjoy now.
  - It leaves out sessions with memory off, the sessions agents start for parts of their work, and app runs nobody watched.
  - About half the topics come from your work and half from the rest of your life, never anything private.
  - For each topic, it searches news sites for stories of the past two weeks and looks for long reads (explainers, analyses, essays), reads the best pages side by side, sums each one up and finds its picture. A site that keeps programs out is summed up from what the search showed of it.
  - A story an edition showed is left out of the next ones for three weeks, so daily editions do not repeat.
  - The magazine is written in your language (the stories keep their own). An edition takes a minute or two.
- **An edition**: its date and cover line, a note from the editor, the topics (click one to show only its stories, **Everything** for all), the cover story, then a section for each topic.
  - Each story has its picture, **News** or **Long read**, its source and date, what it says, and why it is in your edition.
  - Click its picture or headline to read it on its site: it is then marked **✓ Read**, in later editions too. **Dig deeper** starts a deep research report on it.
  - Under the edition, **Earlier** lists the ones before it, each opening as it was.
- **Update**, at the top, makes a new edition now. While it works, a line says what it is doing, with **Follow it**, and the edition you have stays until the new one is ready. Before the first one, **Make the first one** does the same.
- **Settings**, the sliders beside **Update**:
  - **Update automatically** (off until you turn it on) has a new edition ready each morning. Under it, pick the days (**Every day**, **On weekdays**, or **Once a week on** a day of your choice) and the time (07:00 unless you change it).
  - It is a [scheduled task](/guide/tasks), so Settings → Scheduled tasks lists it too; turning it off removes it.
  - Below it, **Recent sessions to read** (how many of your latest sessions' titles it reads: 1,000 unless you change it, at most 1,000), **Also cover** (topics always in it, one a line) and **Leave out** (topics or sites to skip, between commas). **Save** keeps them for every update, the daily ones included.
- **Make it mine** and **Uninstall** are in its **More** (⋯) menu.

Each edition asks the helper model about twenty quick questions and searches the web a dozen times; with Claude Code signed in, the questions come out of your plan.

### Install or uninstall a ready-made app

A ready-made app you don't use can go: open it, then **More** (⋯) → **Uninstall**, and confirm.

- It leaves **Your apps**, agents stop running it in your sessions, and it waits under **Ready-made apps to install** on the Apps page.
- Its runs stay, and so does what it kept (the Reading list’s papers, say): its page shows **Still kept** with how many records, their list and **Download CSV**.

To have it back, click its card there. A card shows what it is before anything changes:

- what it does, **What it asks you** (the optional questions marked), **What you get**, **How it works** in plain words, and **Agents can use it**, with a switch;
- **Install**, which puts it back among your apps and opens it.

Its own page says "You uninstalled it", with **Install** too.

## Run an app

1. Open an app. Start with the main questions. **More options** shows the other settings and summarizes your choices.
2. Fill in the questions marked with a red **\***. Where available, pick an example to fill blank answers, then edit them. The form points out missing sources, reversed dates or numbers outside the allowed range.
3. Check the line under the form: it says who runs it, such as "Claude Code · Sonnet · high effort · Auto". On a ready-made app, **Change** shows the pickers (see below); on your own, change it with **Edit**.
4. Press **Run**. The run's page opens and follows the work live.

![A ready-made app with a preview of its result pages, the main questions and More options](images/apps-form.webp)

The app page also shows the following details above or below the form.

- **What you get**: the pages its answer opens in, or its answer fields.
- **In your sessions**: whether agents may run it for you (see [Have an agent run an app for you](#have-an-agent-run-an-app-for-you)).
- **Latest runs**: each opens its run.
- **How it works**, for an app with steps: its steps in order, each with how it runs (**for each** item, several **at once**, **side by side**), and **As a graph**, which opens them in the builder.

Questions about you (your units, your currency, where you live) start filled in from [About you](#what-apps-know-about-you). Those that are not needed fold into one line under the form, such as "For Thessaloniki · metric · EUR". A free text shows by its question and its start ("The compute you have: A laptop and one 24 GB…"; two lines at most). **Change** shows them, filled in, to change for this run.

If something is missing, the page says "Fill in the questions marked first" and names the problem under each question ("Needed", "A number, please", "Choose a file").

An app can need a [plugin](/guide/plugins). When one it needs is not added or not on, its page says **Needs the … plugin** above the form, and its card on the Apps page says so too.

- The page has a button that adds it, turns it on or sets it up (**Add the plugin**, **Turn the plugin on**, **Set the plugin up**) and **Open Plugins**.
- Until then a run does not start: from the form, the API, a schedule or an agent, it is refused with the plugin's name and what to do.

A question about you that About you has nothing for yet shows **Remember for all apps** under it once you answer it, ticked. When the run starts, your answer goes to About you, and every app that asks it starts from it. Untick it to keep the answer to this run. Some questions start from your own last answer to them in that app instead (an app's maker chooses which), on every device.

The run writes in the language the page is in: an app made to answer in your language does so (see [What apps know about you](#what-apps-know-about-you)).

A link can fill in the form for you: an app's address with `?in.`, a question's name, `=` and the answer opens its page with that answer in its form, ready to change. Nothing runs until you press **Run**.

- [This one](/apps/t/reproduce-paper?in.paper=2104.08663) opens Reproduce a paper with a paper filled in; more answers follow with `&in.` (files never).
- Agents give you such links, and so do buttons in views (a paper's **Reproduce it** in the Reading list).
- An app that opens on a page of its own opens on its form then.

### The kinds of questions

- **Short text** and **Long text**: a line, or a box that grows as you type.
- **Number**: plain numbers; "$1,250.50" is read as 1250.5.
- **Date**: a date picker.
- **Choice**: a few short choices show as chips; more show as a list.
  - Click a picked chip again to clear an optional one.
  - A choice that allows several shows chips you tick, each ticked one with a check mark; what you tick is kept one choice a line.
- **Yes / no**: a switch.
- **File**: a file to attach.
- **Project**: one of your [projects](/guide/projects), picked by name. The run works in that project: in its folder, with its agents' sessions in the project, and its look-ups through your documents search the project's knowledge too.
  - Only you choose it: on the app's pages, in your sessions, in your schedules and with your own tokens.
  - A run someone else starts (with an app's key, so a web app and its people too, or by a webhook or a watcher that leaves it out or fills it in) uses the project the app sets under **Filled in at first**, or none. Naming another is refused.
  - A public page does not ask it, and its runs work in no project.

A question may have a line of help under it, an example answer in the box, and a value filled in at first.

### Pick the agent, model, effort and mode

On a ready-made app, **Change** beside the line under the form shows the pickers (and **Done** folds them away):

![The pickers under the form: the program, the model, the effort and the mode](images/apps-pickers.webp)

- The program: Claude Code, Codex, Custom (Hydor's own agent for any model) or another agent you added.
- **Model**: **Quick**, **Standard**, **Best** and **Max** come first, each with the model it means now for that program (see [Tiers: a model for each kind of job](/guide/agents-models#tiers-a-model-for-each-kind-of-job)); then the agent's models by name.
  - A tier follows [Settings → Models → Tiers](/settings?s=models&find=Tiers) as models change.
  - A model picked by name wins over a tier. Changing the program keeps a tier, but not a model by name.
- **Effort**: how hard the model thinks, for models that offer levels (for Custom, only an endpoint's model that reasons; not for the other added agents).
- **Mode**: what the agent may do without asking you. It starts at **Auto**, because nobody watches a run. A mode that asks before each step leaves the run waiting for you.

What you pick is for this run only, as the line under the pickers says (**For this run only**, with **Undo**), until you press **Keep for this app**.

- The program, model, effort and mode then belong to that ready-made app, on every device and for every run of it: from its page, a [scheduled task](#run-an-app-by-itself), an agent in a session or the API.
- It shows as **Kept for this app**, and **Back to default** forgets it.

An app with no kept choice runs with [Settings → Apps → Ready-made apps run with](/settings?s=apps&find=Ready-made%20apps%20run%20with): **Automatic** (the first of Claude Code, Codex and Custom signed in here), **Claude Code**, **Codex** or **Custom**; one not signed in cannot be picked there.

```mermaid
flowchart TD
  A[A run starts] --> B{Did you pick a program or model for this run?}
  B -- Yes --> C[It runs with your pick]
  B -- No --> D{Did you keep a choice for this app?}
  D -- Yes --> E[It runs with the kept choice]
  D -- No --> F[It runs with Settings - Ready-made apps run with]
  C & E & F --> G[It thinks with the app's own tier]
```

The app's own tier is the one [Settings → Models → Tiers](/settings?s=models&find=Tiers) names for that program.

- A run that needs a Claude Code or Codex not signed in here does not start: it names the program and says where to sign in or change it, and no other takes its place.
- Ready-made apps whose steps use an agent come with a tier of their own, shown here until you pick another:
  - **Best** for Deep research report, Reproduce a paper and Research sprint;
  - **Standard** for the Trip planner, Explain a contract, Small web app, Paper to talk, poster and thread, Figure doctor and Sweep planner;
  - **Quick** for Document Q&A's look through the whole document.
- No step sets a tier of its own, so what you pick here is what all of an app's agents think with.

### Attach files

A file question shows **Choose a file**, or you can drop a file on it (on a computer). Each file may be up to 25 MB. The file is saved in the run's folder and the agent gets its path, so it can read PDFs, Word documents, spreadsheets and other files the way it reads any file. The **×** next to a chosen file removes it.

### Give it the keys it needs

Some apps work with a service that wants a key: an API key or a token (a weather service, a maps provider, an account of yours somewhere). An app names the keys it needs, never their values: you give each one once, and it is kept in your vault ([Keep keys in the vault](/guide/connections#keep-keys-in-the-vault)), where agents use it by name without seeing it.

- On the app's page, **A key it needs** (or **Keys it needs**) under the form lists each one: what it is, its name in the vault, a line on how to get it, a box to paste it into, and **Get one**, which opens the page where you get it.
  - Press **Run**: the key goes to the vault first, then the run starts.
  - A key the vault has already shows as **Saved**, with its last characters and **Change**; one the app can do without is marked **optional**.
- When you install an app from a file, its card asks for its keys too: give them then, or at its first run.
- When an agent runs it for you in a session, its card there asks for a key it lacks; the key goes straight to the vault, never into the conversation.
- A key that only one part of an app needs (the Reading list's Zotero key, for **Sync with Zotero**) is not asked for on its form: its page asks for it the first time you use that part.

A run without a key it needs doesn't start. On its form you are asked for it ("Needed to run it"). From the API, a schedule or rows of a CSV, the run is refused and says which key to add (on its page, or in **Apps → Connected apps → Keys** under that name). When a key you saved already may not go to a site the app sends it to, its row says so, with **Allow it**.

Some apps use a model through OpenRouter (one that draws pictures, say). Those ask for your **OpenRouter API key** the same way, with **Get one**.

- It is kept in [Settings → Models](/settings?s=models) rather than the vault, for your other apps and Custom too, and the model is added to your models by itself when the app first runs.
- A model that runs on Ollama, vLLM or an endpoint is set up by hand in Settings → Models: until it is, a run is refused and says which model and how.

### Where a run works

Each run gets a new folder of its own, inside a `hydor-apps` folder in your home folder, named after the app and the time.

- An app can name a folder instead (see [Who does it](#who-does-it)); then every run works there.
- When the form asks for a **Project** and you pick one, the run works in the project's folder; the files you attach are kept apart, not mixed into it.

The session of a run you start from the form shows in the sidebar's session list like any other, titled with the app's name and your first answers. Runs from the API, other agents, a public page or rows of a CSV are archived, so they stay out of the list and show under their app.

## Have an agent run an app for you

You don't have to open an app to use it: ask for what it does in any session ("Plan a 4-day trip to Lisbon in May for the two of us"), and the agent runs it there.

![A session where the agent ran the Trip planner: its card under the reply, with the run's status and its view](images/apps-agent-card.webp)

```mermaid
flowchart TD
  A[You ask for what an app does] --> B[The agent finds the app and puts in what you said]
  B --> C{Is the app on your list of apps that run without asking?}
  C -- Yes --> E[The app runs]
  C -- No --> D[Its card asks first: Run it, Always run it or Don't run]
  D -- Run it or Always run it --> E
  D -- Don't run --> G[The agent does the job another way, or asks you]
  E --> F[The card follows the run and shows its answer]
  F --> H[The agent says in a line what came of it]
  H --> I[You ask for a change and the app's run updates its card]
```

1. **The agent finds the app.** It picks the app that does what you asked, and puts in what you said: the place, the days, who's going.
   - When your message clearly asks for what one of your apps does, the agent is told which app with your message, so it runs it rather than doing the work itself.
   - With many apps, it searches them by what they do (by words, and by meaning when search by meaning is on) and picks from the twenty that fit best.
2. **Its card asks first**, unless the app is on your list of apps that run without asking (see below). The card says "An agent wants to run this app for you." and shows:
   - the app's icon and name, what it does, and **What it does** (its steps in order, up to six, then "and 3 more");
   - **From your message:** and what it took from your words;
   - **Last run:** (how long its latest run took and what it cost), and **About this app**, which opens the app's page.
3. **Fill in what is missing.** When the app needs something you didn't say, the questions left are on the card too.
   - A key it needs that you haven't given yet is asked for there, and it goes to your vault, not into the conversation.
   - Fill in the ones marked with a red **\***, and leave the optional ones empty if you don't mind.
   - Questions about you that your message left out show filled in from About you (or your last answer); an app on your list takes them as they are.
   - A question it could not take as you said it ("in May" for a date) shows your words under it.
4. **Press a button.** **Run it** runs the app once; **Always run it** puts the app on your list and runs it, so its card no longer asks; **Don’t run** closes the card and runs nothing: the agent does the job another way, or asks you.
   - While the card waits, the session shows **Needs you**, and the inbox lists it.
   - An app on your list still shows its card when it needs details your message left out; there the buttons are **Run it** and **Not now**.
   - A scheduled task's own session runs apps without asking: you set the task up, and nobody is there to answer.
5. **The card follows the run.** It stays in the conversation, under the agent's reply: where it stands and the steps going by, then its answer as the app shows it (its view, with its pages and buttons; **Plain answer** shows the card and tables).
   - A question one of its steps asks (a "Let me…" one) waits there too.
   - **Open** goes to the run's page, and the app's name to the app.
6. **The agent tells you what came of it**, in a line or two; the run's own reply stays on the run's page.
   - When the app's answer turns out not to fit what you asked and the agent answers itself instead, it takes the app's card out of the conversation, so you get one answer, not two; the run stays in the app's runs.
   - A long run goes on after the agent stops waiting: its card keeps following it, and when it ends the agent hears its answer (no message of yours shows for that) and replies, with the card moving under that reply.
   - An answer taller than the screen shows from its top, with the agent's words about it above it; the rest is a scroll away, and **Latest** goes to the end.
7. **Ask for a change** to what the app gave ("Swap days 2 and 3", "Shorter, and warmer", "Add a column for the price"), and the agent asks the app for it instead of answering beside the card.
   - The run's own agent makes the change (see [Ask for changes to the result](#ask-for-changes-to-the-result)), the card moves under the agent's reply with the new answer, and the agent says in a line what changed.
   - A new question (another city, other dates) is a new run of the app.

Its runs show **From a session** in the app's runs.

Each app's page has **In your sessions** beside its form, with the switch **Agents can use it** (your own apps have it under **API & sharing** too).

- Turn it off, and agents no longer run that app; turn it on again whenever you like. Every app starts with it on.
- Building blocks, and apps made to be used on their own page (with a screen, or a view of what they keep), say so there instead, and agents don't run them.
- When an app of yours does the same as a ready-made one, agents prefer yours.

**Run without asking** in [Settings → Apps](/settings?s=apps&find=Run%20without%20asking) lists the apps agents run without asking first: the **×** beside one makes agents ask again, and **Add an app** adds one before you have been asked.

Each session is told of your apps: the few you run most with what they do, and the others by name, up to 40 in all. With more than that, agents find the others when a request calls for one.

The agent tells the app the language you write to it in, and the app answers in it.

## What apps know about you

Many apps ask the same things every time: your units, your currency, where you live, what you eat, the streaming services you pay for, your research fields. You keep those once in **About you**, in [Settings → Apps](/settings?s=apps&find=About%20you), and apps fill those questions in from it.

![Settings → Apps: About you, which program runs the ready-made apps, and the apps that run without asking](images/apps-about-you.webp)

An app that opens on a page of its own (Paper radar, Citation alerts, Deadline radar…) fills in its **Settings** and its first page from it too: a needed question shows there filled in, the others fold into one line with **Change**. An answer you save there that is the same as About you's keeps following About you when you change it; one you change is the app's own.

- **You**: **Where you live** (as you would type it, "Thessaloniki, Greece"), **Country**, **Language**, **Units** (metric or imperial) and **Currency**.
- **Home life**: **What you eat**, **People at home**, **Streaming services** and **Teams you follow**.
- **Research**: **Your fields**, **Topics you follow**, **Conferences and journals you read**, **You as an author** (your name as on your papers, with your ORCID or OpenAlex id if you like) and **What you can run on** ("a laptop and one 24 GB GPU").

**Home life** and **Research** stay folded to a line until you open them. Each change is saved as you make it; separate the items of a list with commas.

What you leave empty is worked out where it can be, and shows greyed with where it came from: the country from your time zone, units and currency from the country, the language from the one you use Hydor in. Set one yourself and it wins.

About you is one short record that never grows by itself: only you change it, here or with **Remember for all apps** on a form. An agent that wants to change it asks you first, every time. Public pages never see it: their visitors' runs start from nothing of yours.

A run writes in a language too. It is the first of these that applies:

1. the one its page is in, when you run it from a form or a test;
2. the one you write to an agent in, when it runs an app for you;
3. a visitor's own, on a public page;
4. About you's **Language**, else English.

**Run again from here** and the buttons of its view keep to the same one. Apps made to answer in your language (see [Apps with steps](#apps-with-steps)) do so; the others answer as they were written.

## Follow a run and read its result

The run's page shows the app's name, the answers it was given in a line ("Lisbon · 2026-11-20 · 3"), where it came from ("From the form", "Test run", "From the API", "From another agent", "Public page", "Row 3") and when it started. Once it has ended, **Run again** at the top opens the form filled in the same way.

![A finished run: where it came from, the status card, and the result in the app's view](images/apps-run.webp)

The status line shows how the run is going. If an update fails, the last result stays visible with a warning. Retry to check for changes. A run that must return specific fields needs a valid answer to finish successfully.

- **Waiting its turn**, **Starting…**, or **Working** with the time so far. While it works, you see its latest steps ("Searched the web", "Read a page", "Updated the plan") and the start of what the agent said last.
- **It needs your approval in the session** or **It has a question for you in the session**: the agent is waiting for you. Open the session to answer; approvals also show in [the inbox](/inbox).
- **Done in** the time it took, with what it cost.
- **Stopped**, or **It did not finish** with the reason.

```mermaid
flowchart LR
  A[Waiting its turn] --> B[Starting]
  B --> C[Working]
  C <--> D[Needs you]
  C --> E[Done]
  C --> F[Failed]
  C --> G[Stopped]
```

When an app with steps could not have something it looked for (a site that keeps programs out, a service limiting requests), a quiet line under it says so, such as **3 things could not be had**, folded: a click opens the list (see [When the web lets a step down](#when-the-web-lets-a-step-down)).

A finished run opens on its result. For an app with [its own view](#its-view), choose **Plain answer** to read the fields and tables, then **App view** to switch back. Without a view, the result uses these formats.

- Short answer fields (text, numbers, dates, links, yes or no) sit together in one card.
- Long text, lists and tables each get a card under their heading. Long text has a **Copy** button; tables have **Copy** and **CSV** (a download), and a column of pictures shows them small (a click opens one large).
- Pictures, videos, sounds and files: pictures in a grid (a click opens one large, and the arrows go through the others), videos and sounds to play, other files to download. One on another site (a video on YouTube, a page) opens there.
- Cards (a comparison, an itinerary, a recipe, a chart…) show as wide as the rest, drawn as in a conversation, under their heading unless the card has a title of its own.
  - Point at one for what a card has in a conversation: **Show the data**, **Copy as text**, **Full screen**, and under **…** **Pin to a board** (the board's card then says it came from this run) and the card as a picture.
- On a phone, a table too wide for the screen shows as a card for each row.

In an app with steps, the result fills in while the run works: as each step ends, what it found shows under the status card as it will when the run is done (a trip's weather, events and map, say, while its agent still plans the days), and the status card stays on top with the steps going by.

- In a view, a part whose answer is not there yet stays out until it is, and a page with parts still to come says **Still working on this part…**.
- The view opens on the first page that has something to show, and the tabs of pages with nothing yet are dimmed (you can still open them).
- What you tick or pick meanwhile is kept, but buttons that would run it again, start another app, ask for a change or change what it keeps wait, dimmed, until the run is done. When it is done, the view goes to its first page, unless you picked one yourself.
- Pictures from the web show at once; files the steps made on this computer show when the run is done.
- The same goes for the app's card in a conversation and its public page.

The agent's own reply follows. It is open, under **Answer**, when the app has no answer fields; otherwise it is folded under **The agent's reply**. **What was asked** (folded) lists the answers the run was given.

The agent is reminded once if it finishes without handing in the answer fields. A run that ends with neither a reply nor a result counts as failed ("The agent ended without an answer").

At the bottom, **Run again with these answers** opens the form filled in the same way, ready to change and run. Files are not carried over: choose them again.

**Open the session** (on a phone, **Session**) at the top opens the run's full conversation.

### Its view

An app's view is made for its answer: pages that show it in elements of their own (cards, timelines, charts, lists to tick off), and buttons that do things with it.

![The Trip planner's Day by day page: a timeline where each morning, afternoon and evening can be ticked off](images/apps-view.webp)

- **Pages** open from the tabs at the top. Use the arrow keys to switch tabs, Home for the first and End for the last. A detail page, such as a day of a trip, has a way back at the top.
- **Ticks and choices**: what you tick off (a booking made, an action done) stays with the run, on every device; filters and picks (a topic, an owner) last while the page is open.
- **Buttons that run it again**: **Relaxed** or **+ One more day** on a trip, **Formal** on a letter, a box of new questions about the same document. Each asks first, then starts a new run with your other answers as they were (its files too) and opens it.
- **Buttons that start another app**: **Research** on a news story or a trip's area, **Dig deeper** on a finding: each asks first, then starts that app's run and opens it.
- **Copy**: a part to paste elsewhere (an email, a letter, the questions to ask).
- **Maps, plots, pictures and videos**:
  - a map of the places in its answer (drag and zoom it; a place shows its name, and a click on it can open its page);
  - a chart or a 3D plot (point at a bar or a point to read it, zoom in, turn a 3D one);
  - pictures that open large (an entry with no picture, or whose picture cannot load, shows without one, its text taking the space);
  - videos and sounds to play, from a file or from YouTube or Vimeo.
- On an app of your own, a view can also ask for a change to the result (see [Ask for changes to the result](#ask-for-changes-to-the-result)), run one of its other flows, or keep a record in what it keeps.

Maps, plots and a view's own drawings load their libraries (and maps the map itself, from OpenFreeMap, light or dark with the app) from the web, so they need this device online.

A view shows on the run's page, in its session's **Result**, and on the app's public page, where its pages and ticks work but nothing reaches the app (no run again, no new runs, nothing kept).

A view cannot place a card field among its own blocks yet: **Plain answer** shows the cards. For an answer a card draws well, a card field is the simpler way, and a view is for what no card draws.

## Ask for changes to the result

A run is not final. At the foot of the run's page, a box says **Ask for a change to the result…** (or **Ask for a change…** when the app has no answer fields).

![The box at the foot of a run's page, with a change typed in it](images/apps-followup.webp)

1. Type what to change, such as "Make day 2 less packed". On a ready-made app you can also select a suggested change and edit it before sending.
2. Press Enter, or the arrow button. Shift+Enter starts a new line. On a phone Enter starts a new line: tap the arrow to send.

The follow-up goes to the run's session. The agent does the work and hands in what changed: the parts it leaves out stay as they were, and the result on the page updates.

- Each follow-up shows under **Follow-ups** with the agent's answer, and **Updated the result** when the result changed.
- The status card then reads **Updated in …**, or **Answered in …** when the follow-up only needed an answer (a question, a thanks).
- If you send a follow-up while the agent is still working, it waits with the note "waiting its turn" and goes to the agent when the current turn ends.
- A follow-up can be up to 20,000 characters.

An app with steps takes follow-ups too, once its run is done. The first starts a session for the run with the app's own agent (its tier, or **Standard** when it has none), its tools and the run's folder, within what is left of the most one run may spend.

- The agent is told what the app does and its steps in order, and finds in the run's folder the answers the form was given, the result as it is and what each step gave.
- Most changes need only those (another order, shorter, something dropped or added, a detail corrected); some need a look-up with its tools.
- When what you ask is really another question (another city, other dates), the agent says so and points you to **Run again** with those answers.
- Later follow-ups go to the same session, and what they cost adds to the run's cost.

Some runs take no follow-ups:

- Runs from a public page, a run whose session was deleted, and one whose session is open in another program (continue it there).
- A run with steps takes none while it works, when it did not finish (run it again), or when it ran another of the app's flows (a screen's form or button). If its session for changes was deleted, the next follow-up starts a new one.

## Work with a run's session

A run with steps has a session once you ask for its first change. Opened from the sidebar, a run's session shows **Result** first, the same view as the run's page, with a switch to **Conversation** at the top. (**Open the session** on the run's page goes straight to the conversation.)

The session's message box then says **Ask for a change to the result…**: whatever you send there is a follow-up, just as on the run's page, and a draft you start in one place carries over to the other.

- On the **Result** view, the agent's approval cards show under the result, so you can approve or deny there. When it has a question instead, a card says **It has a question for you.** with **Answer it**, which switches to the conversation.
- In the conversation, the moment the agent hands in its result shows as **Result handed in**, with **Open the result**.
- If what it handed in did not fit the answer fields, it shows **The result did not fit the answer fields yet** and what was wrong; the agent fixes it and hands it in again.

## Stop a run, or remove it

- **Stop** (at the top while a run is going): a run waiting in line ends at once; a working one is interrupted and shows **Stopped**.
- Once a run has ended, the bin button (**Remove from the list**) asks "Remove this run?" and takes it off the app's list of runs. The session stays: delete it from the session's menu if you want it gone too.

## See all runs of an app

Your own app's page has four tabs: **Run**, **Runs**, **For each row** and **API & sharing**. **Runs** shows how many ran today, and lists every run, newest first: the answers it was given, where it came from, how long ago, its cost and its state. **Show older runs** loads more, 50 at a time.

Ready-made apps have no Runs tab: find their runs under **Latest runs** on the Apps page, or as sessions in the sidebar.

## Choose what to make

**New app** → **Choose what to make**, the **Make an app** tile, or [/apps/make](/apps/make) opens **What do you want to make?**: one front door for a new app.

![What do you want to make?: one large box, three sentences to start from, and the kinds of app as cards with a drawing of each](images/apps-make.webp)

- **One large box.** Say in your own words who uses it and what they do there, or tap one of the three sentences under it, then press **Start**.
  - Start makes the app (a folder of its own, a project and its card on the Apps page) and opens a conversation with the App builder.
  - Nothing else is asked first: the agent suggests a name, and you can change it later.
- **Or start from an idea**: small cards with a drawing of each kind's first screen (a landing page and waitlist, an internal tool, a SaaS, an app with agents at work, a content site, an AI app, a portfolio, a directory, a store, booking, courses, a marketplace, a community and a real-time app).
  - Tapping one adds it to the box. They are ideas to start from, not templates.
  - A portfolio or personal site that keeps nothing is made as pages published at a link of their own, with no server to rent and no keys to get; only a contact form that keeps messages would make it a web app.
- With **Technical details** on, you can also give the name, and each idea says who it is for and what such an app **Usually needs**.
- **Or a small tool, with no pages of its own**, under them: an agent app (one job, a form in and an answer out, nobody signs in to it). **Describe it to an agent**, **Start from scratch** and **Install from a file** are there; see [Make your own app](#make-your-own-app).

**The stages.** The agent takes you through them. With **Technical details** on, the app's page shows where it is:

1. **Brief**: a sketch of what it is for, who uses it, what it keeps and who may see what, before anything is made.
2. **Design**: two or three looks, each a small page of the app's first screen, side by side on a card as pictures (computer and phone, dark and light). Pick one, and say what to take from another.
3. **Build**: it writes the app, with a step for each thing that works; **Back to before this** returns to an earlier one.
4. **Check**: Hydor tries what the app says it does and looks at its pages in a browser, and the agent tries it on a phone-sized screen.
5. **Launch** and **Run**: [Launch a web app and keep it running](#launch-a-web-app-and-keep-it-running).

**Why from scratch.** An agent writes each app in whatever suits it ([A web app built from scratch](#a-web-app-built-from-scratch)), with no framework of Hydor's own: Hydor tried one, and building with it cost two to three times as much in model use, with the same checks passed.

**In a conversation.** When you ask an agent for an app and do not say which kind, it can put **What kind of app is it?** on a card with the same ideas. Pick one and press **Use this kind**, or **You decide**; a kind the agent thinks fits is marked **Looks like a fit**.

## Make your own app

There are four ways to start:

- **From scratch**: **New app** → **Start from scratch** on the Apps page, or go to [/apps/new](/apps/new).
- **By describing it**: on the New app page, choose **Describe it**. Say what you will give the app and what you want back, or edit an example. Press **Start a session**.
  - Enter starts the session. Shift+Enter starts a new line. Switching to **Build by hand** keeps your description and your manual draft separate.
  - A session starts at once as the **App builder** ([Agents](/guide/agents)) and opens, with your words as its first message, on the program and permissions you picked last. The App builder thinks with **Best** (see [Tiers](/settings?s=models&find=Tiers)).
  - **No app does that yet**, when a search on the Apps page finds nothing, starts one the same way with what you searched for.
  - **New app** → **Describe it to an agent** opens **Describe it** directly.
  - Before it makes anything, the App builder reads the ready-made apps closest to yours and shows a sketch of the app (see [The sketch](#the-sketch)). Once you say to build it, it makes the app, tries it and hands it over.
- **From a ready-made app**: open it and press **Make it mine** (on a phone, **Edit**).
- **From a session that went well**: under the agent's last reply of a turn in which it used a tool or showed a card, press **Do this again…** (the circling arrows, beside **Read aloud**) → **Make it an app**. Or, in the session's menu (⋯), **More** → **Save as an app**, which starts from the latest turn.
  - The page says "Drafting an app from the session…" while the helper model reads your messages up to that reply, the reply itself with its cards, and the tools the agent called.
  - It finds the message the work began with. The parts of it that would change from one use to the next become questions, and what you said after it ("in euros", "shorter", "not that one") goes into the task, as what you want every time.
  - The reply's cards become card fields of the answer, and its words beside them, when they are more than a line or two, a **Summary**. A reply without cards becomes answer fields of the other kinds.
  - Your answers in the session become its first example, **From the session**, with checks from the reply (each needed field filled in, a card holding as many as the reply's did).
  - The draft keeps the session's program, model, effort, mode and agent.
  - When the agent called tools a step can call by itself (it read a page, searched the web), the draft has steps too: those calls as tool steps, with the form's answers where they go, then a model or agent step for the rest.
  - Steps that do not check out are left out, and the task for one agent stays; check the steps and try it before you save it.
  - If the helper model can't draft it, you get the request as it was, in one **Request** question, with a note saying why; the helper model is set in [Settings → Agents → Models](/settings?s=models&find=Helper%20model).

  On top of the page, **What changes each time?** shows your request with the words each question takes the place of in colour.

  - Click one to keep those words as they are: its question leaves the form, and the words go back into the task.
  - Select other words, and **Ask this each time** makes them a question of their own, put in the task where they were.
  - The tabs under it work as for any app.

  **Do this again…** → **Run it every…** instead opens the form of a new [scheduled task](/guide/tasks) with what you asked in that turn, to run on a schedule as it is. Neither is offered in a confidential session.

You can also ask an agent in any session to make an app for you (see [Ask an agent](#ask-an-agent)). Agents that build apps have them think with a tier, the lowest that does the job well:

| Tier | For |
| --- | --- |
| **Quick** | short, clear jobs (a summary, formatting, a look-up) |
| **Standard** | most apps |
| **Best** | research and hard reasoning |
| **Max** | rarely |

You can change it under **Who does it** (see [Who does it](#who-does-it)).

In **Build by hand**, click the name or description to change it. Choose any section to edit. On a wide screen each section shows a summary, such as the number of questions or the selected agent.

![The builder on a saved app: the tabs What it does, Form, Answer, Design, Examples and Settings, and the form with its preview](images/apps-builder.webp)

- The tabs are **What it does** first, then **Form**, **Answer**, **Design**, **Examples** and **Settings**.
- **Settings** holds who does it, its tools, its limits, what it keeps, whether it answers in the person's language, whether it is a block, and, once saved, its folder and versions, each folded to a line that says how it is set until you open it.
- The sections sit on the left on wide screens and above the editor in narrow windows. Use the buttons below each section to move back or forward.
- On a wide screen, **Form** and **Answer** have a **Preview** beside them that changes as you type: the form as the app's page asks it, and a made-up answer as a run shows it.

Fill them in, try it with **Test run**, then press **Create**. The app's page opens, ready to run.

### The sketch

A new app's first answer from the App builder is a card in the conversation, a sketch of the app before anything is made:

![The App builder's sketch of a new app: what it asks, what it does, what you get, what it assumed and its questions, with Build it](images/apps-sketch.webp)

- its icon, name and description, marked "A sketch: nothing is made yet";
- **What it asks**: its form, as the app's page will ask it;
- **What it does**: its steps in order, in words, each with its kind's icon (**Use a tool**, **Ask a model**, **Ask an agent**…), and a line such as "A run takes about 1–3 min and costs about $0.10–0.40", a rough guess from those steps (see [What a run costs](#what-a-run-costs));
- **What you get**: a made-up answer in the view it will have, or as the plain card;
- **Keys it needs**, when it calls a service that needs one: you give them before its first run;
- **What it assumed**, a line each, and at most three questions whose answers change the design, each with its likely answers to click.

**Build it** sends "Build it." and the answers you clicked as your message, and the App builder builds it; what you leave unclicked stays as it assumed. **Change it…** puts the cursor in the message box, to say what to change: it sketches it again. Once you answered, the card stays in the conversation without its buttons. When you ask it to change an app you have, or to just build it, it builds without a sketch.

### Name, description and icon

- Click the icon to pick its colour (11 colours) and picture (32 icons).
- **Name** (needed, up to 60 characters), for example "Trip planner".
- A description: what it does, in a sentence (up to 300 characters).

The app's address comes from its name when you create it ("Trip planner" becomes `trip-planner`). Renaming it later keeps the address, so links, keys and the tool other agents call keep working.

### The form

The questions someone answers before each run. **Add a question** adds a row with:

- The question, as the person reads it ("Where to?").
- Its kind: **Short text**, **Long text**, **Number**, **Date**, **Choice**, **Yes / no**, **File** or **Project**.
  - For a **Project** question, **Filled in at first** picks one of your projects: your form starts with it, and it is the only project a run someone else starts can use. **Remember the last answer** starts your form from the project you picked last.
- **Needed**: the run can't start without it.
- For **Choice**: the choices, one per line (left empty, it offers Yes and No), and **Several can be picked**, which lets people tick more than one (the answer then has one choice a line).
- **Help text, example, default…** opens three more boxes: **Help under the question**, **An example answer** (shown greyed in the empty box) and **Filled in at first**. It also offers two more ways the question can start filled in, instead of asking every time:
  - **Filled in from**: a field of [About you](#what-apps-know-about-you) (**About you: Units**, **About you: Currency**…). The question starts from what the person keeps there. A choice takes the option that matches (Metric for metric).
  - **Remember the last answer**: the question starts from the person's last answer to it in this app, for what About you has no field for (a tone, a favourite source). One or the other; neither for a file.

Where **Filled in from** applies:

- On the app's page the question folds into one line under the form, unless it is **Needed**.
- Runs from the API, rows of a CSV, schedules and agents take it when they leave it out.
- Folded, the line under the question says which ("From About you: Units").

A question's **⋯** menu has **Move up**, **Move down** and **Remove**. Under each question you see its placeholder, such as `{{destination}}`: that is how the task refers to its answer, and the name programs use for it. A new question's placeholder follows its wording until the task uses it. An app can have up to 30 questions.

### The task

What the agent is asked to do, with the answers put in (up to 30,000 characters; needed). Write it as you would ask the agent yourself, and say how to work, not only what to make.

- **What it does** shows the app's work as **One task** (this box), a **List** of steps or a **Graph** of them; see [Apps with steps](#apps-with-steps). A quiet line says what a run takes and costs, roughly (see [What a run costs](#what-a-run-costs)).
- The **Insert** chips put a question's placeholder where the cursor is. Questions the task doesn't use yet are highlighted.
  - **today**, **now** and **weekday** put in the date, the date and time, and the day of the week where you are.
  - **About you…** puts in **The language to write in** (`{{language}}`) or a field of [About you](#what-apps-know-about-you), such as `{{me.units}}` (a list goes in as one line; nothing, in a run from a public page).
- `{{question}}` is replaced by its answer.
- Text between `{{#question}}` and `{{/question}}` stays only when the question was answered (and not with No). Text between `{{^question}}` and `{{/question}}` stays only when it was left empty.
- **Preview**, at the end of the row of **Insert** chips, shows the task with each question's default, or its name in brackets, filled in, **today**, **now** and **weekday** as they are now, and About you's values as you keep them. **Edit** goes back.

Warnings under the box tell you when a placeholder names no question (it stays as written; the built-in values `{{today}}`, `{{now}}`, `{{weekday}}` and `{{timezone}}` fill themselves in) and when a needed question is never used in the task.

### The answer

The fields the agent fills in when it is done. They show as a card or a table, and programs get them back as JSON. With no answer fields, the agent's reply is the answer.

**Add an answer field** adds a row with:

- A heading ("Recommendation").
- Its kind: **Text**, **Long text** (formatted text), **Number**, **Yes / no**, **Date**, **Link**, **List**, **Table**, **Pictures, videos or files** or **A card…**.
- **Needed**: the agent must fill it in.
- **What goes here, for the agent (optional)**: a hint for the agent.
- For a **Table**: its **Columns**, each with a name and a kind (**Text**, **Number**, **Yes / no**, **Date**, **Link** or **Picture**). **Add a column** adds one; a table keeps at least one.

An answer field's **⋯** menu has **Move up**, **Move down** and **Remove**.

**A card…** opens **Pick a card**: the cards agents show answers in during a conversation (the [Answer UIs](/answers)), with a box to find one ("compare", "recipe", "map") and their groups, each drawn small with an example.

- Pick one, and the field shows **Card:** and its name, with **Change** to pick another.
- Its agent then fills the card in when it is done, told what the card takes and shown a short example, and with pictures only from real addresses (a search, a page it read, a file on this computer).
- The card shows wherever the answer does: the run's page, the session's **Result**, the app's card in a conversation, the public page and a test run (see [Follow a run and read its result](#follow-a-run-and-read-its-result)). The **Preview** beside the tab draws it with its example.
- An app made only of short fields and cards looks as good as an answer in a conversation, without a view of its own.
- Cards that read their numbers from a spreadsheet or a file are not offered in apps yet.

A **Pictures, videos or files** field (and a **Picture** column) takes what the agent found or made: an address on the web, or a file on this computer (a photo in your Pictures folder, a chart it drew, a recording), each with a caption.

Hydor keeps a copy of a file on this computer, and of a picture on the web (up to 15 MB), so it shows wherever the answer does; videos on the web stay links. A public page's runs may only point at the web.

Hydor checks what the agent hands in: numbers must be numbers, dates real dates, links full web addresses, a card's data what its card takes. When something doesn't fit, the agent is told what to fix. An app can have up to 30 answer fields, and a table up to 16 columns. A new answer field takes its name for programs from its heading when you save; after that the name stays, so programs that read it keep working.

### Examples

Examples are answers to try the app with, and checks on what a run gives back, so you can try a change and notice when the app gets worse. **Add an example** adds one: give it a name if you like, fill in its answers, and **Add a check** for each thing a good run gives.

A check is a rule on the run's values, as a step's rule is: `{{answer.unread}} > 0`, `{{find.count}} = 3`, `{{reply}} contains Lisbon`. The **{ }** button puts in a value: the form's answers, what the steps gave, **Its answer** (`{{answer.field}}`) and **Its reply**.

An app drafted from a session starts with one, **From the session**: the answers of the request it came from, with checks from the reply.

**Try them** runs every example as a test run, with the app as it is on screen, saved or not; the flask button beside one tries only that one. Each shows how its last try went, **Passed**, how many checks failed or **Did not finish**, with how long it took and what it cost; an open example says what each failed check saw ("answer.unread is 2").

### Who does it

The section reads: "Runs go ahead without anyone watching, so pick a mode that does not stop to ask (Auto, or one that allows edits)."

- The program, **Model**, **Effort** and **Mode** pickers, as on a ready-made app. The mode starts at **Auto**.
  - The **Model** menu lists the tiers first (**Quick**, **Standard**, **Best** and **Max**, each with the model it means now for that program), then the models by name.
  - An app that thinks with a tier follows [Settings → Models → Tiers](/settings?s=models&find=Tiers) as models change, and works whichever program runs it.
  - Pick the lowest tier that does the job well: **Quick** for short, clear jobs (a summary, formatting, a look-up), **Standard** for most, **Best** for research and hard reasoning, **Max** rarely.
  - A model picked by name wins over a tier, and changing the program keeps the tier but clears a model by name.
  - A new app starts with the first of Claude Code, Codex and Custom signed in here, and the program list leaves out one that is not. An app whose program is not signed in does not run: it says so, and you pick another here.
- **Agent**: **None**, or an agent each run works as (Researcher, Writer… or one of your own), with its instructions, tier and budget. See [Agents](/guide/agents).
- **Folder**: **A new folder for each run** by default. **Pick one** makes every run work in a folder you choose (it must exist when a run starts); **Use a new one each time** goes back. With a picked folder, attached files are kept in a separate folder of uploads rather than mixed into yours.

### Tools

What the runs may use from Hydor's own tools: web search, the browser, pages, memory and the rest. **All** is on at first. Turn it off to see a list with each tool's name and what it does, and tick the ones runs may use. The agent's own file and command tools follow its mode, not this list.

### Keys it needs

**Keys it needs** (in **Settings**) lists the keys its runs use, by their names in your vault. Each shows:

- what it is, **Where it may go (hosts)**, **Where to get one**, and a line on how;
- switches for **It can run without it** and **Commands on this computer use it**.

**Add a key it needs** adds one. Its runs are told each key's name and how to use it; whoever installs the app gives the values (see [Give it the keys it needs](#give-it-the-keys-it-needs)), which are never part of the app or its file.

### Limits

Code steps currently need a Linux backend with bubblewrap. If strict isolation is unavailable, the step stops. Python code steps have a 2 GiB address-space limit, enforced for both the soft and hard process limits.

- **Runs a day (from anywhere)**: the most runs this app may do in a day, counting runs from the form, the API, other agents, rows of a CSV and the public page, and conversations on its screen, from midnight. Past it, a run is refused with "This app has run … times today, its limit". Empty: no limit.
- **Most one run may spend (US$)**: each run's spending cap. The run stops when it reaches it. Empty: no cap. See [Usage, limits and costs](/guide/usage).

### Test before you save

**Test run** (on a phone, the flask button) opens a dialog with the form as it is on screen, saved or not. Fill it in and press **Run the test**: the run plays out in the dialog.

- **Open the session** shows its conversation, and **Test again** returns to the form.
- Test runs of a saved app show in its **Runs** tab as "Test run".
- **Keep as an example** keeps a finished test run's answers as a new example, to give checks under **Examples**.

## Change, copy or delete an app

On your app's page:

- **Edit** opens the builder, titled **Edit** followed by the app's name. Press **Save** when done; until then, **Not saved yet** shows beside it. Changes apply to the next runs; runs already going keep the version they started with.
- **More** (⋯) → **Duplicate** makes a copy named with " copy" at the end, at an address of its own. Its screen comes along as a page of its own; its public page starts closed, and its keys and the records it keeps are not copied.
- **More** (⋯) → **Delete** asks "Delete …?": its runs, keys and public page go with it, and runs still going are stopped. The sessions it started stay. An app you installed from a file says **Uninstall** instead: it is deleted completely, the same way, and to have it again you install its file again.

A ready-made app's **More** (⋯) has **Uninstall**, which keeps it under **Ready-made apps to install** (see [Install or uninstall a ready-made app](#install-or-uninstall-a-ready-made-app)).

### Versions

Each save that changes what an app does is a version: **Versions**, near the end of its **Edit**, lists them newest first. Each shows:

- what changed (or what the agent said it did);
- who saved it (**You**, **An agent**, **Its folder** or **Installed**) and when;
- for the versions its examples were tried with as saved, how many passed and what a run took and cost, so you can see whether a change made it better.

**Bring it back** puts an earlier version on screen, and **Save** makes it the newest version again. Moving its steps about in the graph, and its screens (which have versions of their own), make no new version. Each run keeps the version it ran.

### Work on it as files

**Its folder**, near the end of a saved app's **Edit**, puts the app in a folder of files (**Make its folder**; by default in Hydor/Apps in your home folder), to change it in any editor or with a coding agent opened on that folder.

- app.json is the app (what it asks, does and gives back).
- instructions/ holds each step's instructions in Markdown, steps/ each code step as the function it runs, screens/ its screens, and graph.json where its steps sit.
- .naget/ has a schema of app.json and the types of a code step, so your editor completes and checks them.

Each change you save there comes here as a version by **Its folder**, and the app open in its **Edit** changes with it (or says **It changed in its folder while you changed it here.**); a mistake there is said here and changes nothing.

A save here writes the folder again, and **Stop keeping it in step** leaves the files where they are. Its data stays here, not in the folder. In the desktop app, a button beside the folder's path shows it in the system's file manager (**Show in Finder**, **Show in File Explorer** or **Show in folder**).

On the computer Hydor runs on, the command line does the same, in its folder: `node dist/server/cli.js app new "Reading list"` makes an app and its folder.

- `app folder <app>` makes an app's folder.
- `app dev <app>` tries its examples each time you save a change there, and `app try <app>` tries it once (and fails when a check does).
- `app export` and `app import` carry it to another computer as one file, saying what it will do there before it is installed.
- `app help` lists them; they use a key of their own, which **Settings → Machines** lists as “This computer’s command line”.

## Call an app from your own programs

Scripts, shortcuts and other programs can run your app with a key and get its answer back. Open your app → **API & sharing** → **API**.

![An app's API & sharing tab: the API with its example call, In your sessions, Other agents and the Public page](images/apps-sharing.webp)

1. Press **New key**, say what will use it (to tell keys apart), and press **Make the key**.
2. Copy the key right away: "Your new key. Copy it now: it is not shown again."

A key opens this app only, nothing else in Hydor. The list shows each key's name, its first and last characters, and when it was last used. **Revoke** ends a key: programs using it stop working at once.

The tab shows an example call with your app's address and sample answers. For an app of yours named Trip planner, it looks something like this:

```bash
curl -X POST https://your-address/api/apps/trip-planner/run \
  -H "Authorization: Bearer napp_…" \
  -H "Content-Type: application/json" \
  -d '{"inputs": {"destination": "Lisbon", "start": "2026-11-20", "days": 4}, "wait": 300}'
```

- Send the form's answers under `inputs`, by their placeholder names. For a file question, give the path of a file on this computer, or send the file under `files` with its `name` and its contents in base64 as `data`.
- `wait` is how many seconds to wait for the answer, at most 900. Without it (or with 0) the call answers at once with the run as it is, and you ask again for the rest. A run still going when the wait is over comes back as it is.
- Send `flow` to start another of the app's flows by name (an app with steps can have several; its form is that flow's). Left out, the app's main flow runs.

The reply has:

- the run's `id`, its `flow`, and its `status` in Hydor's own words (`queued`, `starting`, `running`, `waiting`, `done`, `failed` or `stopped`);
- its `state`, the same moment in simpler words that a new program should read: `waiting` (not started yet), `working`, `needs-you` (it has stopped on a question for a person), `done`, `failed` or `stopped`;
- `result` (the answer fields; a card field as the card's data, the JSON a ```ui block holds), `reply` (the agent's last words), `session` (a link to it), `costUsd`;
- the time it `createdAt`, `startedAt` and `endedAt` (milliseconds since 1970);
- for an app with steps, `steps`: each step with its `title` and where it stands;
- `error`, in a sentence, for a run that failed;
- `question` for a run whose `state` is `needs-you`: what it asks, with the form to fill in or a yes or no.

More ways to use the API:

- A run still going can be asked about at `GET …/run/<run>?wait=60`, and followed without asking again and again at `GET …/run/<run>/events`: a stream of server-sent events that gives each step as it changes and the end, then closes.
- `GET …/run` lists the runs started with a key, newest first (`limit`, `before`, and `person`).
- `POST …/run/<run>/answer` answers the question of a run whose `state` is `needs-you` (`values` for a form, `yes` for a yes or no, checked just as on the run's own page), and `POST …/run/<run>/stop` stops a run that has not ended. Both are for runs a key started.
- `GET …/flows` describes the app's flows for the pages of a web app that start them: each flow's name and `id` (what `flow` is, "run" for the main one), its form (the questions with their kinds, choices, which are required) and the fields of its answer, so those pages need not repeat them.
- A run can be started with a `ref`, a short reference of your own (one line of at most 120 characters, such as the id of the row of your app the run belongs to): it comes back with the run, and `GET …/run?ref=` lists the runs that have it.
- Behind a proxy that cuts long requests (Cloudflare's stops at 100 seconds), wait less and ask again, or follow the run's events: a stream keeps itself alive.

**Running for a person.** An app linked to a web app (a web app Hydor keeps running, whose pages start and follow the work of Hydor’s agents) can be asked to run **for a person**, but the person has to be proven, not said.

- The web app sends `personToken`, the signed header Hydor put on the request of the person at its screen, exactly as it got it.
- Hydor checks it was made for that web app and has not run out, and takes the person from it; the run shows them on its page.
- Only that web app's own key may do this, and a person written out in the call is refused. A job of the web app with nobody at the screen starts without a token, and the run acts for nobody.

**A web app's functions as tools.** A web app's functions can be tools for its agents.

- A web app says which of its own functions its agents may call in `functions.json` at its root.
- The agent app's tools allow them one by one (`fn:<name>`, or `fn:*` for those that only read). A new link allows none.
  - `PUT /api/webapps/<id>/flows/functions` sets them, or you write them in the `tools` list of the agent app's `app.json`.
  - The **Tools** list in the app's settings does not show them yet, and keeps them as they are when you pick other tools.
- Then each agent step, and the run's own agent, has them as tools (`appfn_<name>`), and a tool step can call one (`fn:<name>`).
- A call is made as the person the run acts for (the one proven by `personToken`, or the person signed in on Hydor's own pages), so the app's own rules decide what it may touch: another person's rows stay out of reach.
- A run that acts for nobody gets none, and says so. Each call shows as a step of the run.

A key may make up to 30 calls a minute (listing, answering, stopping and following count too), and the app's daily limit applies to each run it starts, with the most a run may spend. More on Hydor's own API in [The app's API](/guide/api).

## Let other agents run an app as a tool

Claude Code, Cursor or another agent connected to Hydor's own MCP server (a standard way for agents to reach tools) can run your app as a tool. Under **API & sharing** → **Other agents**, the switch **Offer to other agents** offers it as a tool named after its address, like `app_trip_planner`. It is on for new apps.

- The agent fills in the form as the tool's input and waits for the answer (a card field comes to it as text, a table as a table).
- A long run comes back with its id, which the agent checks with a second tool, `app_run_status`.
- The address and the tokens such agents need are in [Settings → App → Connect other agents](/settings?s=connect).

## Open a public page anyone can use

A public page lets anyone with the link fill in the form and see the answer, without signing in and without access to anything else here. It is under **API & sharing** → **Public page**.

Public runs always use Custom, so first add a model for Custom in [Settings → Agents → Models](/settings?s=models). Then:

1. Turn on the switch. The state changes from **Closed** to **Open to anyone with the link**, and Custom's first model is picked for it (change it below).
2. Copy the link (Hydor's address followed by `/a/` and the app's address), or **Open** it.
3. Set the rest:
   - **Model (one of Custom's)**: the model public runs use.
   - **Search and read the web**: on at first. Off, the agent answers from what it knows.
   - **Runs per visitor, per hour** (5 at first), **Public runs a day** (50) and **Most they may spend a day** ($2). A line shows today's public runs and spend.

What visitors get:

- the app's name, icon, description and form, their run as it goes, and their own earlier runs (the last 10, told apart by a cookie in their browser);
- they never see the task, the settings, other people's runs, the session or the cost, and errors reach them in general words;
- files they attach may be up to 3 MB, and their answers are kept shorter than yours;
- the page's footer reminds them that answers can be wrong.

What public runs can do:

- They use Custom with the chosen model, with no commands and no files, memory, plugins and connections off, in a throwaway folder that is deleted when the run ends. An app that needs a plugin cannot run from a public page.
- They can only hand in the answer fields and, when you allow it, search the web and read public pages. An attached file reaches the agent as its text.
- Each run's spending is capped by what is left of the day's budget.

To keep it calm:

- At most 3 public runs of one app go at once (8 across all apps), a visitor waits for their last run to finish before starting another, and one address gets at most 60 runs an hour across all pages.
- Public runs count toward the app's daily limit, and they take no follow-ups.
- Turn the switch off to close the page; visitors then see "This page is not open".

## Run an app once for each row of a CSV

Run your app on a whole list at once: one run per row of a spreadsheet saved as CSV. Open your app → **For each row**. (A ready-made app needs **Make it mine** first.)

1. **Choose a CSV file**, or drop it on the box. The first line names the columns. Commas, semicolons and tabs all work, up to 500 rows.
2. Under **Which column answers each question**, each question gets a column (the app guesses by name) or **The same for every row…** with one value. Needed questions need a column or a value.
3. Check **The first rows, as the form will get them**.
4. Read the cost estimate (see [What a run costs](#what-a-run-costs)) and choose how many run **At once**: 1, 2, 3, 4 or 6 (2 at first).
5. Press **Run** and the number of rows.

A file question takes its cell as text: a path on this computer, or a web address. A row whose values don't fit the form fails at once, with the reason in the table, so you know what to fix. If the rows would take the app past its daily limit, Hydor refuses before starting.

While the rows run, a table fills in: the row number, the first two questions, the state, up to four answer fields (or the reply), and a link to each run. Above it: how many are done, how many did not finish, the cost so far and how many run at once, with a progress bar.

- **Stop** ends the rows still waiting and interrupts the ones running.
- **CSV** downloads the results: each row's answers, every answer field (a card as its text, as **Copy as text** gives it), its state, any error, its cost and a link to its session. Cells a spreadsheet would treat as a formula start with an apostrophe.
- The **×** closes the table.

Rows keep going if Hydor restarts. **Earlier tables** lists your past runs of rows (the last 30) with their progress and whether they are **Running**, **Stopped** or **Finished**; click one to open its table again.

## Run an app by itself

An app can run by itself: at a time of day, every so often, once, when another service calls a webhook, or when a watcher sees a change (a feed, a page, a value, a folder). Each time, it runs with the answers you set, as if from its form, and the run joins its others under **Runs**.

- **To set one up**: open the app, then **Runs** → **When it runs by itself** → **Add a schedule**. Give it a name, fill in the answers each run gets, and pick when it runs, as for any [scheduled task](/guide/tasks#when-it-runs). **Test run** tries it once without saving.
- **Answers from outside**: a webhook's answers can take parts of the call (`{{body.title}}`, `{{headers.name}}`, `{{query.name}}`), and a watcher's `{{change}}`, what it saw change. The run takes them as data, never as instructions.
- Each run notifies you with what it gave back, or why it did not finish, and the notice opens the run. Its row under **When it runs by itself** pauses it, runs it now, shows its history or removes it; the task is in [Settings → Scheduled tasks](/settings?s=tasks) too.
- **An app that opens on its own page** ([Explore](#explore), the Weekly progress report, the Lab notebook) has it closer to hand: in its **Settings**, the sliders at the top of its page, **Update automatically** runs it with the answers kept there.
  - For a question you left as About you or your last answer has it, the run takes what they hold on the day.
  - Pick **Every day**, **On weekdays** or **Once a week on** a day you pick, at a time you pick.
  - A ready-made one may start on days of its own: the Weekly progress report on Fridays at 16:00, the Lab notebook each evening at 21:00.

## What a run costs

Each run's cost shows on its page once it ends, and in the **Runs** list. It is the figure the agent reports, or its use priced at API rates (for Custom, estimated from what it read and wrote); models running on this computer cost $0.

Before an app has run, its **What it does** (and the App builder's sketch) says what a run should take and cost, roughly, from its steps:

| A step that is | Takes | Costs |
| --- | --- | --- |
| a tool, code, a worked-out value or what it keeps | a second or three | nothing |
| a quick question to a model | a few seconds | next to nothing |
| an agent on **Quick** | about 30 seconds to a minute | cents |
| an agent on **Standard** | about 1–3 minutes | $0.10–0.40 |
| an agent on **Best** | about 3–6 minutes | $0.50–2 |

- A **Repeat** goes round its most rounds (5 unless set), a few at a time.
- Steps side by side take as long as the longest and cost all together.
- A step that asks you waits for your answer as well.
- Once the app has finished runs, the line gives the middle of those (up to its last 30) instead; point at it to see which it is.

Before you run a CSV, Hydor estimates the whole batch: "About $… for … rows", from the middle cost of the app's last finished runs (up to 30). With a cap per run, it adds the most the rows could spend. When the app has never finished a run, it says "Run the app once to see what a run costs."

To keep costs in hand, set **Most one run may spend (US$)** and **Runs a day (from anywhere)** under the app's **Limits**, and, for a public page, its daily budget. See [Usage, limits and costs](/guide/usage) for what all sessions spend.

## Apps with steps

An app can also do its work in **steps**: an agent does one part, a quick question to a model sorts something out, a tool fetches a page, a rule decides which way to go, the same steps go through each item of a list. Each step hands what it found to the next, and the run gives back the answer fields at the end.

Steps make an app cheaper, faster and surer than one agent doing everything, and let it do more: keep data between runs, call your other apps, run parts side by side.

![An app's steps as a graph: the form and built-in values at the top, the steps below them joined by wires](images/apps-graph.webp)

You make an app with steps in its **Edit**, or by asking an agent. In **Edit**, **What it does** shows its work as **One task**, a **List** of steps or a **Graph** of them (on a computer, where it opens on the graph until you pick the list).

- For an app that is one task, **List** or **Graph** turns the task into a first step, an agent that does it, and **One task** turns a lone agent step back.
- **Add a step** picks a kind; a step opens to its settings when you click it, and its **⋯** menu moves it, copies it or removes it.
- The steps inside a **Decide**, a **Repeat** or **At the same time** show under it, each list with its own **Add a step**.
- What needs fixing shows under its step as you go, and **Test run** tries what is on screen.
- **Where its answer comes from** says which value fills each answer field (left empty: the last step that gave one of its name).

A text box's **{ }** button (**Put in a value**) puts in a value: an answer from the form, what a step before it gave (`{{find.records}}`), or a built-in one:

| Built-in value | Gives |
| --- | --- |
| **Today** (`{{today}}`) | the date, where you are |
| **Now** (`{{now}}`) | the date and time |
| **The day of the week** (`{{weekday}}`) | the weekday |
| **The time zone** (`{{timezone}}`) | the time zone |
| **What started the run** (`{{run.source}}`) | web for its form, api, task, screen, batch for a row… |
| **The run** (`{{run.id}}`) | the run's id |
| **The run’s folder** (`{{run.folder}}`) | where its files go |
| **The project’s name** and **The project’s folder** (`{{project_name}}`, `{{project_folder}}`) | empty without a **Project** question answered |
| **The language to write in** (`{{language}}`) | as Greek |
| **Its language code** (`{{lang}}`) | as el |

Under **About you** it offers what the person keeps there (`{{me.home}}`, `{{me.units}}`, `{{me.currency}}`, `{{me.services}}`, `{{me.fields}}`, `{{me.author}}`…; lists stay lists, and all are empty in a run from a public page). None of them is translated: `{{weekday}}` is Monday in every language, so rules can compare it.

**Graph** shows the steps as nodes and wires:

- the grey wires are the order (a Decide's paths and the branches side by side, a Repeat's steps in a frame, what runs when a step fails in red);
- the coloured ones are which step uses which values.

You can build in the graph too (on a computer; a phone keeps the list). It shows the whole run: **The form** at the top, with **Built in** beside it when steps use the built-in values, the steps below them, and **The answer** at the end.

- Dashed wires go from the form and the built-in values to the steps that use them, and from the steps that give the answer to it. A click on **The form** or **The answer** opens its tab.
- A click on a step's node opens its settings beside the graph, with **More** (⋯) to move, copy or remove it.
- The **+** on a wire puts a new step there, and **Add a step** starts an empty path.
- Drag the dot on a node's right onto another step to put one of its values in that step (its instructions, a tool's input, a rule…), or let it go in empty space for a new step that uses it.
- Drag nodes to place them (the steps inside a Decide or a Repeat move along), and double-click a value's wire to bend it there (drag the bend, or double-click it to take it away).
- **Tidy: lay it all out again** lays them out by themselves; Shift-click several to **Group them, with a note**.
- Drag the background to move about, Ctrl and the wheel to zoom, and **Full screen** gives it the whole window.

**Try it**, among the graph's buttons, runs the app as it is on screen as a test run, there in the graph.

- Each step lights up as it runs and as it ends, and the wires into the steps that ran light up with them. Point at a value's wire to see what it carried, and a step's settings start with how it went **In the last try**.
- In a step's settings, **Pause a try before it** stops a try there until you press **Go on** (or **One step**, which pauses again before the next one).
- The snowflake (**Freeze**) has a try give what the step gave in the last one, so the steps after an expensive one can be tried again and again at no cost.

**Collapse to a block**, among the graph's buttons when steps are picked (Shift-click several that follow one another), makes them an app of their own, a block, which a **Call an app** step runs in their place.

- What they used from outside (the form's answers, the values of the steps before them) becomes its form, which the call gives, and what the steps after them used of theirs becomes its answer.
- Other apps can call the block too, and a change to it is a change for all of them.
- Steps that keep data stay in the app, since a block keeps data of its own, and lists and tables reach a block as text.

Or ask an agent: "Make an app that reads each link I give it, sums it up with a quick model, and keeps it in a reading list." The agent writes the steps, checks them and tries them, and you can change them in **Edit** after.

Agents have tools of their own for this, in any session. They:

- read your apps and the ready-made ones (the closest to what they build, to build the way they do);
- show you a sketch before they make a new one (see [The sketch](#the-sketch));
- save one (checked first, its mistakes said in words; a whole app, a few parts of it, or one step);
- try its examples and wait for how they went, and look at pictures of its view (see [Design how it looks](#design-how-it-looks));
- give it a screen, read the records it keeps or add some (changing or removing them is up to you, on its screen, or asked of you first);
- look up the free data services the ready-made apps use (forecasts, places, encyclopedia pages, exchange rates) rather than call an address from memory;
- before handing an app over, say what a run costs.

In the conversation, each app the agent saves shows as a card, and on a wide screen the app opens beside the conversation as it is built (**Open beside** on the card opens it again, **Open its page** its own page).

- What you change and save there reaches the agent with your next message, so it builds on your version: an agent that saves after you changed it reads your version first.
- When the agent saves while you have changes of your own on screen, a note offers **Load it** or **Keep mine**.
- In the steps' **⋯** menu there, **Ask the agent about it** starts a message about that step in the conversation's message box.

The kinds of steps:

- **Ask an agent**: a session works on its part with its tools (and the tools and skills of the plugins the app needs) and hands in what it found.
  - Each has a session of its own, which you can open from the run's page.
  - Its **What it thinks with** menus (model and effort) offer the tiers first, as the app's do: a tier or a model picked there replaces the app's for this step alone, and a step that runs another program keeps the app's tier but not its model by name.
- **Ask a model**: one quick answer from a model, with no tools: sort, pull out, sum up. It costs little, and nothing with a model on this computer.
  - A step that writes up data it was handed (a report from a log, advice from a table) can check its numbers, so that none is made up: its `grounded` setting, which agents that make the app set, and which the ready-made apps that write up your numbers use. Every number in its answer must then be in what the step was given: the same value at the precision it is written at (0.4312 supports 0.431 and 43.1%), or for a number with a sign, such as +0.012, or a multiple, such as 2x, the difference or the ratio of two numbers it was given. Years, dates and times, counts up to 12 and names such as GPT-4 or nDCG@10 are not checked. When some numbers are not found, the model is asked once more, naming them; the run keeps the better answer and notes what it still could not find (see [When the web lets a step down](#when-the-web-lets-a-step-down)).
- **Use a tool**: one of Hydor's own tools with set inputs.
  - It can search the web, read a page, find a picture (and a video) of each thing in a list, call an address with a saved key, read a document, make a picture, send you a notification, read what Hydor knows of you, or put things in order of what you care about.
  - It can also keep what it made (slides, a document, a spreadsheet, a LaTeX document or a page, in the files of the project it names, else of the run's project).
  - It can also call a tool of a plugin the app needs, written `plugin:`, the plugin's name, `/` and the tool's (`plugin:sqlite/sqlite_query`).
  - The plugin's tool server starts at the first such step, stops while the run waits for you, after ten minutes without a call and when the run ends, and starts again at the next step that needs it, so it keeps nothing in memory between them.
  - For papers: find and read one (from an open copy, with its record and BibTeX), keep a reading list, and sync it with Zotero.
  - Pictures found that way go in an answer's picture column, and videos (YouTube or Vimeo links) play in a view's video element.
- **Decide**: one way or the other, by a rule ("the price is under 100") or by a question in words that the helper model answers.
- **Repeat**: its steps once for each item of a list (a few at a time, if you like), or again until something holds.
- **At the same time**: branches that run side by side; the flow goes on when they have all ended.
- **Call an app**: another of your apps, as one step.
  - Under the kinds, **Add a step** offers blocks: apps made to be steps of others, yours (those marked **A block**, under an app's answer fields, and those Collapse to a block makes) and the ready-made ones (**Sum up a page**, **Translate**, **Answer from the web**, **Sort into kinds** and **Pull out the facts**, each made yours as it goes in).
  - A block goes in as a call with its form to fill in, its questions the app's own form has by the same name given already; a change to a block is a change for every app that calls it.
- **Keep data**: add, find, change or remove the records the app keeps (see below).
- **Ask a person**: the run waits for your answer, yes or no or a short form: a notice opens the run, where a card asks it, and the Inbox lists it. It waits a week unless you set another limit, then it fails.
  - Its form's **Choice** questions can offer what the run found: write a value of an earlier step alone as a choice, such as `{{find.items}}`, and when the step asks, the card offers each item of that list (or each line of a text) as a choice, so a run can ask which of the things it found to look into.
  - With **Several can be picked** you tick as many as you like, and `{{step.field}}` is the ticked ones, one a line.
  - Other words in the question, its help text and its choices are filled in with values too, and a choice that comes out with nothing to offer becomes a plain text box.
- **Run code**: a program of yours, in JavaScript, TypeScript or Python, gets the values you give it and gives back the step's values (**What it gives** names them, for the steps after it). `ctx.locale` tells it the run's language and where the person is (their country, time zone, currency and units), to write dates, numbers and prices their way.
  - It runs in a sandbox: no network, and none of this computer's files but the packages the app installs.
  - It reaches out only through `ctx`, each call a step of the run: `ctx.model` asks a model, `ctx.agent` an agent, `ctx.tool` uses one of the app's tools, `ctx.ask` waits for your answer, `ctx.data` keeps records and `ctx.app` runs another app.
  - So a whole flow can be one program, with ifs and loops of its own; its calls show on the run's page like steps.
  - When the run starts again after a restart, the program runs again and the calls it made before give what they gave then, without running again. An app file with code steps says so on its install card.
- **Work out a value**: a value from another, at once and at no cost. It gives `{{id.value}}`, and shows in the graph as a small pill.
  - From a list: the first or last item, how many, a sum, average, smallest or largest (of a field of each), a field of each, the items joined into text, without repeats, or sorted by a field.
  - Otherwise: a value as a number, or a date some days later.

In **Settings**, **Answers in the person’s language** (on for every new app) has its **Ask a model** and **Ask an agent** steps, and the agent of an app that is one task, write what people read in the run's language (see [What apps know about you](#what-apps-know-about-you)), keeping the names of fields, the choices they were given, codes and numbers as written. In English nothing changes; turned off, the app writes as its instructions say.

A step can run only when a rule holds, and say what happens when it fails: other steps instead, carry on without it, or (for a tool, model, code, data or app step) **An agent does its work**.

With **An agent does its work**, an agent gets what the step was given and why it failed, hands in the values the steps after it use, and the run goes on. The run's page then says **An agent did its work** beside the step, with why it failed.

While a run works, its page lists the steps as they go. Once it ends, **Steps** shows each one with how it went, how long it took and what it cost; the session button opens an agent step's conversation.

- A step that failed while the run went on (it was skipped, or other steps ran in its place) reads **The run went on without it**, with why in plain words.
- Once it is done, you can ask for changes to its result (see [Ask for changes to the result](#ask-for-changes-to-the-result)), or change the answers and run it again.

Once a run with steps has ended, each of its steps has **Run again from here** (↺): a new run with the same answers, in which the steps before that one give what they gave this time (marked **From the last run**, at no cost) and the rest run as the app is now. A **Test run** in **Edit** has it too, with what is on screen: change a later step and try it again without running the first ones.

### When the web lets a step down

Sites and services do not always answer: some limit how often they may be asked, some are down or slow for a moment, and some pages keep programs out. An app's steps (a **Use a tool** step, and `ctx.tool` in a program) meet that as well as they can; agents in their sessions decide for themselves.

- **Tried again**: a read that fails in a way that may pass (a service limiting requests, one down or slow for a moment, a connection that dropped) is tried again, three tries in all, after the wait the service asks for, else about a second and then three.
  - One call never waits more than 20 seconds. If a restart interrupts a tool that might change something, check whether it took effect before running it again. Hydor stops the run when the outcome is unknown.
  - One that cannot work (a page that is not there, a key that is missing, a request the service refused) is not tried again.
- **Not too often**: calls to a service that asks for it are spaced out, for all your apps and runs at once: Semantic Scholar and OpenStreetMap's Nominatim once a second, arXiv once every three seconds. When a service says to wait, every run waits for it.
- **Not twice**: a page read, a web search or a request that only fetches is kept for five minutes (a day for places and encyclopedia articles), so the buttons of a view that run the app again don't ask the same thing again. A **Use a tool** step can keep its answer longer, or not at all.
- **In the browser**: a page that keeps programs out (a check that asks whether you are human, or a refusal) is opened once in Hydor's own browser, out of sight, when this computer has one (not for a public page's visitors). Nothing is sent to other services to read it for you.

What still could not be had shows on the run's page as one folded line in the status card, such as **3 things could not be had**: a click opens the list, each with its step, what it wanted and why ("it limits requests", "it keeps programs out", "no answer in time", "it needs the key SEMANTIC_SCHOLAR_API_KEY").

- A key the app can do without reads "it would do more with the key … (optional)": give it on the app's page (see [Give it the keys it needs](#give-it-the-keys-it-needs)).
- An agent that ran the app for you hears the same in a line, to tell you, and an app's view can show it too.
- A model step that checks its numbers adds to the same line when some of its numbers were still not in what it was given, such as **2 numbers not found in what it read: 0.83, 12%**.

### Firm it up

Over the steps in **Edit**, an app's latest runs tell you two things.

- A step that failed and had an agent do its work says in how many runs that happened, and why it failed the last time. **Ask an agent to fix it** asks the agent beside it (when the app is open beside a conversation) or starts a session with the **App builder** at once.
- An agent step that did the same in each of its last runs (it read the page it was given, then answered, say) offers **Firm it up**: fixed steps that could do it for less.
  - It makes a tool step for each call the agent made, with the values it made them with, then a model step with its instructions and what the tools gave.

**Try them on its examples** (or **Try them**, with the answers of those runs, when it has no examples) runs them first and shows what a run takes and costs with its agent and with the steps. **Use these steps** puts them in its place on screen, and **Save** keeps them. The tool steps it makes have an agent do their work if they fail, so a run that worked before still works.

Agents that build an app see the same, with the steps to try.

### What an app keeps

An app can keep data between its runs: lists of records, like the links of a reading list or the clients of a small CRM. Its steps add, find and change them, and so do its agents, with a tool of their own.

A list can say what each record holds (a title, a score, a date…), and the app then checks what goes in. In **Edit**, **What it keeps** lists them: **Add a list**, then give it a name and, if you like, the fields its records hold (without fields, any record goes in).

Ready-made apps keep records too: the [Reading list](/guide/researchers#reading-list) keeps your papers, which its page shows and changes, and which other apps read (the Literature matrix takes "my reading list").

Steps and agents can also search the records for a question, the way your knowledge bases are searched: by their words, and by what they mean when [Search by meaning](/settings?s=memory&find=Search%20by%20meaning) is on, best first. A step can search your knowledge bases and memory notes too, with the knowledge_search and recall tools.

What an app keeps stays with it until you delete the app. Runs from its public page never reach it. Ready-made apps keep records too: the Annotation workbench its sets of texts with your labels, the Lab notebook its entries; theirs stay while you uninstall the app and come back with it.

### An app that remembers

An app can remember across its runs: its agents keep what later runs should know (a preference you showed, a source that works, a mistake to avoid) in a memory of the app's own, and each run starts with it. [Settings → Memory](/settings?s=memory) lists it as a project, under the app's name. Turn it on with **Remembers across runs**, under **What it keeps** in its **Edit**.

### What an app needs on this computer

An app can need [plugins](/guide/plugins): they must be added and on (and work with the agent the app runs on) before a run starts, and its agents get their tools and skills (see [Run an app](#run-an-app)). Installing an app does not add them; its install card lists them.

An app can need things on this computer: Node or Python packages its agents use, and commands such as ffmpeg.

- The packages install in the app's own folder, never for the whole computer, as soon as you install or change the app, and its first run waits for them.
- On the app's page, a line says while they install or when they could not, with **Show the output** and **Install again**.
- A command it uses that this computer lacks is named there too: install that one yourself.

## Design how it looks

An app's view is how its answer looks: pages (tabs, and pages a click opens), elements made for its answer (a day card, a product with its strengths and weaknesses), and events, which say what a click does. Without one, its answer shows as a plain card and tables.

In an app's **Edit**, the **Design** tab shows its view with its latest run's answer; **Made-up answer** shows one in its shape instead, and what to fix in it is listed under it. In the preview, a click goes to pages and ticks things off; what reaches the app (asking its agent, running it again) works on a run's page.

![The Design tab: the Trip planner's view with its latest run's answer, and a switch to a made-up answer](images/apps-design.webp)

- **Ask an agent to design it** (once the app is saved): a session starts at once as the **App builder** with a message about it, or, with the app open beside a conversation, the message goes to that agent.
  - It writes the view, tries it with a run, looks at pictures of that run's answer in it, and fixes what does not fit or reads badly.
  - The pictures are on a computer in the dark and in the light, and on a phone in the dark, drawn by the Chromium Hydor takes pictures with: [Settings → Capabilities → Browser](/settings?s=browser) can download one.
- **Start from its answer**: a page with a block for each answer field, to change from there.
- **Ask an agent to change it**: as above, for a view it has.
- **Change it as code**: the view as JSON, its pages, elements (HTML with values such as `{{result.days}}`, and CSS) and events, as the guide's API topic describes them ([Apps: views](/guide/api#apps-views)); the preview follows what you type.
- **Remove its view**: its answer shows as a plain card again once you save.

A view's events can:

- go to a page (with the item clicked), tick something off or set a filter (kept with the run when it says so), copy, or open an address;
- ask for a change to the result, run one of its other flows, run it again with some answers changed, or start another app;
- put a list of experiments, or a paper's idea to try on your code, into a request on the start page for you to read and send;
- add, change or remove a record it keeps.

Pages marked for the app's own page show there in place of its form, with what it keeps and its latest run.

- Such a page has **Update** at its top, which runs the app now, and **Settings** beside it: the answers of its form, kept for those runs, and **Update automatically** (every day, on weekdays or once a week, at a time you pick), as [Explore](#explore) has.
- An app whose page is a place to work with what it keeps (the Reading list) has neither: its page shows its records at once, and its buttons run its form.

A view is part of the app: it has versions with it, travels in its file, and its elements are files of its own in its folder (ui/).

Besides its own elements, a view has built-in ones: text, lists to tick off, tables and bar charts, and these for media:

- **Pictures**: one, or several side by side, each with its caption.
- **Videos**: a file, played in the view, or a link to YouTube or Vimeo, which shows its still and plays over the page when you click it.
- **Sounds**: a recording or a song to play.
- **Maps**: the places in its answer, from their latitude and longitude, numbered and joined in order when the view says so.
- **Plots**: line, bar (stacked too), area, scatter, pie, histogram, box and heatmap, and in 3D points, lines and surfaces, drawn with Plotly.

A view can also have **widgets**: elements drawn by a script of their own (a 3D scene, a game, a chart from a library of your choice), which load the libraries they name, each at an exact version, from the web (jsDelivr). Everything in a view draws in the same sandbox as pages: it cannot reach this computer, your sign-in or your other apps, only do what its events allow.

**Its own files**, under the **Design** tab, holds pictures, videos, sounds and data that come with the app.

- **Add files** adds them (up to 100 MB each, 150 MB in all), a picture opens large, and the copy button gives the name a view shows it by (`asset:tram.jpg`, in a picture, video or sound block, or a template's `src`).
- They travel in its file. The preview fills the view with its latest run, or with a made-up answer whose pictures and videos are its own files.

## Give an app a screen

An app can have a screen of its own: a page in place of its form, that runs it and shows what it keeps. A reading list can show its links in a table you search and tidy, a small CRM its clients with a button that drafts a follow-up, a tracker a count of what it logged.

The screen works live: what you send in its form runs the app, its answer shows when it is ready, and its tables change as its steps and agents change the records.

- **To give it one**: open your app, then **More** (⋯) → **Give it a screen**. The screen is made from its parts: its form, its answer, a table for each list it keeps (with a conversation with its agent under them), and its earlier runs. Its page then opens on the screen.
- **To change it**: **More** (⋯) → **Edit the screen** opens it in the page editor, where you change it as any page ([Change a page yourself](/guide/library#change-a-page-yourself)): move and restyle its parts, or ask the agent.
  - **Add** has an **App** tab with the app's own parts: **Its form**, **Its answer**, **Its runs**, **A conversation with its agent**, a form and a button for each of its other flows, and a table and a count for each list it keeps.
- **Or ask an agent**: "Give my Reading list a screen with the unread links on top and a button that makes this week's digest." Agents write screens with the same parts, and can give an app more flows for a screen's buttons to start.

**Talk with its agent.** A screen's conversation (**Ask its agent**, on a screen made from its parts) is a chat with the app's own agent, with its model and tools: write a message and press **Send** (or Enter), and it answers there.

- It can find and change what the app keeps, and run the app's flows for you and wait for what they give, so "add Piranesi, I've read it" or "which of these haven't I read?" just work.
- When you come back, the latest conversation is there; **New conversation** starts another, and **Earlier conversations** opens one you had before. Conversations are kept with the app, apart from its runs.

A screen is a page of the app's own: it is not among the files of any project, it goes when you delete the app, and it travels in the app's file. To run the app from its form with earlier answers, use **Run again with these answers** on a run's page.

## Give an app an app of its own

An app, yours or a ready-made one, can also have **an app of its own**: a web app whose pages start its work, follow it and show what it finds. It is still the same app: its steps, its address, its keys and its schedules stay as they are, agents in your sessions still run it, and its card in a conversation gains **Open the app**.

1. Open the app and choose **More** (⋯) → **Give it an app of its own**. A ready-made app becomes yours first.
2. Give it a name, say who uses it, and press **Start**. A conversation with the App builder opens, already told which app it is, its questions and the fields of its answer.
3. The agent makes the web app, links the two (a card asks you first) and writes pages that start the work, follow it and show the answer.

A web app linked to an agent app has a **Flows** tab:

- the app's flows with their questions and answers in plain words;
- the recent runs (who they acted for, how they went, when) with a way to open each on its run page;
- the web app's own functions its agents may use (all off until you switch one on; one that changes things asks you on a card the first time an agent uses it in a run, unless you chose **Without asking** for it);
- what its runs spent today against its cap for a day;
- **Unlink**, which puts the agent app back among your apps with its definition kept as files.

**Add agents' work**, on a web app's **Overview**, does the same from the other side, with a small starting recipe or one of your agent apps.

**Functions in your sessions.** Each function has a second switch, **In sessions**, next to the one for the app's own agents.

- Switched on, agents in your sessions can list the functions you offered, by app (`webapp_list_functions`), and call one (`webapp_call_function`). Nothing is offered until you switch it on.
- They act as you: the app is told who you are the way it is for a click on its pages, so its own rules decide what you may touch, and nothing of other people's.
- A function that changes things asks you on a card the first time a session calls it (once for each function in that session), unless you chose **Without asking you** for it, and Plan mode refuses it. The call shows in the conversation as a step.
- An app that is launched inside Hydor is called at its launched version; one that is only being made, at the version being made.
- The card shows what the agent would give the function as labels and values, read from the function's own description of its inputs (each input's name made readable, long text folded to a few lines with **Show all**).
  - **Show it as it was sent** gives the input as the agent wrote it.
  - A function of the app's own agents asks in a run on the same kind of card.

**Search by meaning in a web app.** A web app whose hydor.json lists `embed` finds things by what they mean as well as by their words.

- Inside Hydor it asks Hydor for the vectors, with a key that opens only that, and Hydor makes them with the model that memory and the search box use, on this computer's processor: [search by meaning](/guide/memory#search-by-meaning) has to be on and its model set up (**Settings → Memory**).
- Otherwise the app searches by words and says so; an app never makes Hydor download the model.
- Your own search comes first: an app's texts go to the model a few at a time, and wait while Hydor is answering you.
- An app may send 64 texts in a call, 30 calls a minute and 20,000 texts a day; today's count is on its **Flows** tab and under **Details** on its Overview.

**The models of a web app.** A web app whose hydor.json lists `ai` carries no key of its own inside Hydor: it asks Hydor, which answers with your own models.

- The app asks for a tier (**Quick**, **Standard** or **Best**), and Hydor uses the model [Settings → Agents → Models → Tiers](/settings?s=models&find=Tiers) names for **Custom** (else your [helper model](/settings?s=models&find=Helper%20model) when that is one of Custom's, else Automatic: plain answers, no tools). An app can only ask for the tiers its file lists.
- **Nothing is used until you allow it.** Its **Overview** has a card, **What it may use**, that says "It would use your models (Standard), up to $1 a day" and has **Allow it**. Until then the app is told you have not allowed it, and the card says how many times it tried.
- Allowed, the card has a switch for each tier, **Turn it off**, and **The most it may spend a day, in dollars** (a dollar to start).
  - It also shows what the app spent today against that, the answers and the people they were for.
  - When the day's cap is reached, it shows **Stopped until** the time it lifts (midnight on this computer).
- The cap is one for the app: what its agents' work spends (the **Flows** tab) counts in it too.
- Hydor counts for each person, proven by the header it signed, and keeps only that: who, which tier, how many tokens, what it cost, never a word anyone asked or was answered.
- The app gets a model's answer and nothing else of Hydor: no tools of yours, no memory, no files. A function the model asks for is the app's own: the app runs it as the person, and Hydor never calls the app for it.
- A model that costs nothing in money here (one on this computer, or your plan's) counts as nothing against the cap, so a day's limit of five million tokens stops it as well.
- An app may make 60 calls a minute, 20 for one person, and four at once.

**Mail from a web app.** Inside Hydor the only person signed in to an app is you, so mail there is for what an app sends beyond accounts: a form’s notice to you and its reply to the sender, a welcome or a reminder to a person the app has an address for, a newsletter.

- A web app whose hydor.json lists `mail` carries no mail account: it asks Hydor, which sends from a mail account you connected in [Apps → Connected apps → Email](/apps/connected?tab=market). The mail goes out in your name, to whoever the app says, so **nothing is sent until you allow it**.
- The app’s **Overview** has a card, **Mail it may send**: it says what would happen ("It would send mail from you@example.com, up to 100 a day"), lets you pick the account (**Send from**) and **The most mails a day** (100 to start), and has **Allow it**.
- Allowed, the card shows today’s count against that number, how many were sent, are waiting or did not go, and the last requests; you can change the account or the number, or **Turn it off**, which also drops whatever is still waiting.
- **Links in that mail** open only for someone who has opened the app from Hydor: nobody outside can, so do not count on a recipient following one. Unless `APPS_DOMAIN` gives apps an address of their own, the links point at `<name>.localhost` and open only on this computer. The card says so, before you allow it and after.
- **Only the launched version sends.** While the app is being made (Preview, and all of it until you launch it), Hydor keeps its mail in the app and sends none, so trying it out never mails a real person.
  - The card’s second switch, **Also send while it is being made**, off to start, changes that, and goes off again when you turn mail off.
  - Each side has its own count for the day.
- Each person a mail goes to is sent a mail of their own, so no one sees another’s address, and each counts as one. The day starts again at midnight UTC.
- An app may also send at most 60 mails a minute, to 50 people at once, with a subject of 900 characters and 200,000 characters of text.
- The sender is always the account you chose, with the app’s name beside it; the app may say where replies go. Hydor passes on the app’s text and formatted mail as they are, without checking their links or cleaning them.
- For 30 days it keeps when, which app, how many people, the length of the subject and how it ended, never an address or a word of the mail. It adds no copy to your Sent folder, though some providers (Gmail) keep one by themselves.
- While you have not allowed it, or Hydor has no account that can send, the app keeps its mail and says it was not delivered; what it kept is not sent later. Mail still waiting to be tried again is lost if Hydor restarts.

## A web app in plain words

Web apps are shown in plain words unless you turn on **Technical details** ([Settings → General](/settings?s=general&find=Technical%20details), or **More** on an app's page). Each browser keeps its own choice, and the agent speaks the same way.

**In the conversation**, five steps above the message box show where it is: **Describe it**, **Pick a look**, **It gets built**, **Try it** and **Put it online**, with one sentence on what is happening.

- The agent's work is folded into one quiet line, which **Show the work** opens.
- The agent asks one thing at a time, on a card, and every card has **You decide**.
- When it asks permission for anything else, it says in one sentence what for, with **Show the command** behind it; **Always allow** answers appear once you open it.
- Looks to pick from sit side by side; press a picture to see it full size.

**An app's page** shows only what you act on: one line on its state, **Needs you** when something does (a key to add, a choice to make, something to fix, or what the weekly check found), and the app itself with **Open**. Beside it:

- **Try it**: three to five things to try, written by the agent. Press **Works**, or **Something is wrong**, say what happened, and **Point at the part** if you like: it goes to the agent. Once all of them work, it folds to how many do.
- One box: say what should be different, and press **Change it**.
- **Put it online** (or **Share it**, once it is) and **Undo the last change**: before undoing it says which change. What people saved in the app stays.
- **Checked: all fine**, or how many things there are to fix, with **Fix them**. The checks run by themselves after each change.
- **More**: **What it keeps**, **Backups**, **Keys and services**, **Checks** and **Earlier versions**.

**Put it online** asks for one thing on each screen. There are two ways to start:

| Choice | What it is |
| --- | --- |
| **Only here** | Free and ready in a moment: only you can use it, on this computer. |
| **On the internet** | Uses a server you rent. You choose where. |

For **On the internet**:

1. Hydor gives you one text to paste into **Startup scripts** as you create the server there, in three clicks.
2. Then you paste the server's address: Hydor connects only if the machine is the one made with your text, so there is nothing to compare, and the server sets itself up.
3. Then you choose a web address (yours, a new one, or a test address from sslip.io), add the app's keys and press **Put it online**.

The text is for that one server, and what it holds is only for the first connection: as soon as Hydor connects, the server makes itself a new proof of who it is, so what the company keeps of the text can then not pose as your server. If that cannot be done, Hydor does not take the server and says so. The app on the server cannot reach the address at which the company answers about the machine.

**I already have a server**, on the first screen, is the other way: you paste one line into it, compare a code with the one shown there (**They match** or **They do not**), and let Hydor set it up. You can leave at any screen and come back.

Once the app is online, a copy of what it keeps is made every night. Every week Hydor checks it, and if it needs you it says so in one sentence that opens the app's page.

**With Technical details on**, you get the tabs described below, and on **Overview** its folder in **Files**, in the editor and in a terminal, **Download the code**, its hydor.json to read and change, the names each place is started with, your servers and their keys, and each step's changes.

## Launch a web app and keep it running

What follows is what you see with **Technical details** on. With it off, **Put it online** takes you through the same things one screen at a time ([A web app in plain words](#a-web-app-in-plain-words)).

A web app has two last stages, each a tab on its page: **Launch**, and **Run** once something is launched.

**Where it can go.** **Launch** starts with a card of places, each saying what it means, what it takes from you and what it costs each month.

- **Inside this Hydor** is for you, on this computer: only you are signed in to an app there.
- **A server of your own** puts it on a server you rent, at an address of its own, for other people.
- An app that lets Hydor say who is signed in cannot go to a server, where there is no Hydor to say it: the card says **Not for this app**, and the way is to ask the agent to give it accounts of its own.

**Inside this Hydor.** **Launch inside Hydor** does these things, and its steps show as they end:

1. It saves what is not saved yet as a step and takes the committed version.
2. It runs its build and checks it. A failed line that matters stops the launch, and a card lets you let one through, which is written down in the launch record with your name.
3. It gives it a data folder of its own, backs up what the version before wrote, starts it and looks at it.

From then on the app has two sides, side by side: the **launched version**, which you use (the launched commit, with its own data), and the **version being changed**, which is **Preview**, with data of its own.

- Editing never changes what people use until **Launch again**.
- **Back to the launch before** starts the previous one on the data as it is now; the backup made just before is kept.
- **Launch history** lists each launch.

**What stops a launch.** Every failed line about what its hydor.json says stops it. Of the pages, only what could hurt someone does:

- a key in a page, a form another site can post to, a sign-in cookie without its protections, and a page that answers with a server error.

The rest is on the **Checks** tab and stops nothing. A file that cannot be read, a build that fails and an app that never says it is ready cannot be let through.

**It works under any path** lists, by file and line, the app's own addresses that start with `/`, which break when Hydor shows it under a path; it is something to fix and doesn't stop a launch.

### A server of your own

You need a server with its own address (Debian or Ubuntu is easiest; a small one will do) and a name that points at it.

1. **Add a server** (on the **Launch** tab): give it a name and say where it is, as `user@address`. **Make the key** makes a key for this server, kept in Hydor’s own folder, never your own SSH keys, and shows the one line to put on the server.
2. **Connect and show it**, then compare the fingerprint with the one your provider shows for the server. Press **It is the same** only if they match: from then on a machine that shows another one is refused, and nothing is sent to it.
3. **Check the server** says what is there and what is missing. **Prepare this server** installs it (Docker from its own repository, and a firewall that lets in SSH, 80 and 443), after a card that says so.
4. Pick the server, write the address the app should have (`https://app.example.com`), and press **Launch to the server**. If the app needs keys for that place, the [keys card](/guide/connections#several-keys-on-one-card-with-how-to-get-them) asks for them first. A card then says what is sent, where, and which keys go with it.

The launch takes the saved version, never the folder you are editing, checks it, sends it to the server over SSH, builds it there beside the version running, gets it a certificate, backs up its data, switches to it, looks at its address and makes a backup that is read back; each step shows as it ends.

If it fails after the switch, the version before is put back by itself, with its data when the new one had changed it. The app’s keys go to the server and nowhere else; Hydor remembers what it put where, and writes nothing into the app’s folder.

What runs on a server is listed under **Your servers**, with **Open it**, **Back to the launch before** (if the database has changed shape since, it asks whether to put the data back too) and **Take it off the server**, which stops it and leaves its data, keys and backups there. One server holds one app. Removing a server here, or forgetting the app, leaves what runs there running.

**Run.** **Run** says, for each place the app is launched to, whether it is up, shows its log (on a server also Caddy’s and the backups’), restarts it, and keeps backups: one each day, **Back up now**, putting one back, and **Download**.

A SQLite database the app names is copied while it runs; otherwise the app is stopped while its folder is copied, and the list says so. Once a week Hydor checks that it is up and has a recent backup, and tells you only when something needs you.

**Keys.** An app names the keys it needs, and Hydor asks for them on one card, with how to get each ([Several keys on one card](/guide/connections#several-keys-on-one-card-with-how-to-get-them)).

- A web app's keys are **its own**: another app has its own, and agents cannot use them.
- The card appears when the agent reaches a step that needs one, and before a launch that still lacks one (**Continue to the launch** then goes on to the launch's own question).
- Where another app or your vault has a value of that name, the card offers it (**Use the one saved for** …) and keeps a copy; it never takes one by itself, and offers none where a test and a live key could differ (payments among them). Inside Hydor payments take a test key only.
- **Preview** gets the same keys as the launched version and restarts to pick up a new one.
- Keys marked as made (a signing secret) Hydor makes, one for the launched version and another for Preview: never shown or asked for. Each place on a server of your own has values of its own, and the server makes its own made keys.
- The **Keys** tab lists every key with who gives it and what is set, **How to get it**, **Add it**, **Replace** and **Remove**. **Forget this app** removes its keys, after naming them.

**Outside services.** When an app needs a service from outside (a database, mail, web search, files, a model, payments, sign-in with another account, texts, visits and errors, a domain, bot checks, maps), the agent offers them from Hydor’s catalog on a card, or you choose one on the app’s **Overview** under **Services**.

- The card shows at most three side by side, the first marked **Recommended**: the one sentence each is chosen by, what a small app pays (**Free**, then the first paid step, with the day those prices were read; after ninety days it says **Check the current price** instead) and its catch.
- **Why not** lists what the catalog leaves out and why; a service that cannot be had for now is there too, with **See why** to the page that says so.
- Where a provider’s own pages did not confirm a step of getting a key, the card says so and points to the page instead of telling it.
- Where only one service is offered, there is no card: the agent says which it uses and goes on. Where an app can do without (SQLite on its disk, its own log), that is said first.
- After a choice the agent writes the lines for its hydor.json and what uses them, and the keys card asks for that service’s keys. **Change** picks another.

## A web app built from scratch

Every web app is written by an agent from scratch, in whatever stack suits it. It runs in Hydor because it has one file at its root, **hydor.json**, which says:

- how to build it (if it needs building) and the one command that starts it;
- the environment variables it reads its port, data folder, address and secret from, and the address it listens on;
- an address that answers once it is ready, who signs people in, and the keys it needs;
- which of your services it calls (models, search vectors, mail), and where its database file is;
- if it likes, how to try it after a launch and how to make a test person for the checks.

The agent that builds it writes the file. To add an app you already have, choose **New app** → **Add a web app from a folder** and pick its folder; if its file cannot be used yet, Hydor says what is wrong, a sentence for each problem.

**Its page** (with **Technical details** on):

- **Overview** says where it is in the stages and how Hydor runs it.
- **Preview** is the version being changed, as a phone or a computer. It has **Point** (tap a part and a short reference goes into the message box) and **Mark up**.
  - With **Mark up** you pick parts, draw and write notes, then send the agent a picture with your marks and each part's selector, words, HTML, and the file and line it comes from; see [Mark up a page](/guide/web#mark-up-a-page).
- **Data** is there when it names a SQLite database.
- Then **Checks**, **Keys**, **Launch**, and **Run** once it is launched.

**Who signs in.** Either Hydor does, and you use it with no second account (Hydor tells the app who is there on every request, signed so that the app can check it), or the app has accounts of its own. Today only you are signed in to an app inside Hydor.

Through a tunnel that gives Hydor one address only, an app is shown at Hydor's own address under a path of its own, in its **Preview** too, kept apart from Hydor; Hydor keeps its cookies and what it stores in the browser for it.

There, an address the app writes that starts with `/` leaves its path, so apps use relative ones, and the check **It works under any path** lists any that don't. `APPS_DOMAIN` gives each app an address of its own instead.

**The two versions.** The one being changed and the launched one each have a data folder of their own. The one being changed runs the development command when the file names one, else the production command (after **Build**, when there is something to build).

The app runs on this computer in a sandbox: only its data folder is kept and written to, nothing of Hydor's own is in its environment, and it must listen only where it is told (this computer inside Hydor, every address on a server).

**Where a build runs.** **Build**, and a launch’s build, run in a sandbox: they read and write only the app’s folder and a home of its own for the build, with nothing of Hydor’s in their environment, and reach only the package registry the folder needs (npm, PyPI, Go, crates.io or RubyGems).

- A build that downloads from anywhere else fails, and the app’s page then says where it tried to go and what you can do about it.
- The line under **Build** says how it runs on this computer: where the sandbox cannot limit the network, a build can use it; where there is no sandbox at all, it runs with your own access, and the line says so before you build.
- In the sandbox the app’s git history can be read and not changed.

### What the check looks at

**Checks** → **Run the checks** copies the app, builds it, starts the copy with made-up keys and a stand-in for Hydor's services, and tries each thing the file says:

- it answers when ready, and listens only where it is told;
- it lets in only the people Hydor says (when Hydor signs them in), and keeps keys out of the browser;
- it asks for models, vectors and mail the way Hydor takes them;
- it passes its own smoke test, and stops when asked;
- it keeps its data across a restart and writes only in its data folder.

Then it looks at the pages of that copy in a browser, posting its forms too, since nothing there is real:

- on a phone (wide pages, small text, small buttons, things covered);
- reading (contrast, titles, headings, labels, the keyboard) and weight;
- safety (keys in a page, forms another site can post to, the sign-in cookie, headers);
- broken things (pages, links, pictures, errors).

The lines come failed first, those that stop a launch marked; the rest are grouped, and **Fix it** asks the agent.

Signed-in pages are looked at when Hydor signs people in, or when the file says how to make a test person; otherwise the tab says they were not looked at. At the end is what no script can judge, for you to look at.

The check of what the file says also runs without Hydor, in the app's folder, with the one script that comes with the skill agents use to build web apps (`node hydor-check.mjs`).

**Keys and services.** The **Keys** tab lists the keys the file names, each with who gives it, why and how to get it, asked for on the [keys card](/guide/connections#several-keys-on-one-card-with-how-to-get-them). Your models, search vectors and mail are used only once you allow them on **Overview**, within their caps.

## Share an app as a file

An app can travel as one file, to keep or to install on another Hydor.

- **To download one**: open the app, then **More** (⋯) → **Download as a file**, or use **More** (⋯) on its card on the Apps page. Ready-made apps download the same way.
  - The file (`.hydor-app`) holds everything it does and needs, its own files (pictures, videos, data), and the apps its steps call. When it keeps data, **Include the records it keeps** puts those in too.
  - Its folder, keys, public page and the projects its questions start from stay here: the keys it needs travel by their names only, and are asked for where it is installed.
- **To install one**: press **New app** on the Apps page, then **Install from a file**, and pick a `.hydor-app`, `.zip` or `.json` file (up to 160 MB); or drop the file on the Apps page.

Before anything is made, a card shows what it is, in plain words:

- its name and what it does, **What it asks you** (the optional questions marked), **What you get**, **How it works**, **Agents can use it**, with a switch to keep agents from running it, and **A key it needs** (or **Keys it needs**), to give now or at its first run;
- **What it uses here** (folded, and open by itself when something needs a look):
  - who does the work, its steps, its own files, its view's scripts and the libraries they load, its screens;
  - the tools it may use, the models it uses, the apps that come with it, what it installs and the commands it uses;
  - what it keeps, whether it remembers, and its limits.

Each model is shown as set up here, here under another name, through OpenRouter (added to your models when it first runs, its key asked for with the app's keys), or not set up here: for those, pick one of your models to stand in, or leave it to the agent's default. Press **Install**.

Some things change on the way in, and the card says which:

- a folder it worked in elsewhere is left out (each run gets one of its own);
- a mode that allows every step without asking starts as **Auto** instead;
- an agent this computer lacks is dropped;
- an app that comes with it and is the same as one you have is used again; otherwise it installs beside yours;
- its public page starts closed, and it has no API keys.

A ready-made app's file says which app it is: where you uninstalled that app, installing the file brings it back (**Installed again**); where you have it, the file installs as a copy of your own, to change as you like.

Downloading a web app’s code on macOS and Linux preserves filenames with spaces or line breaks. Linking its flows refuses moving an agent app’s folder inside itself, including when different paths point to the same folder.

Changes to a web app’s **hydor.json** take effect when you next open its page or request its state, even if the file’s timestamp stays the same. Fixing an invalid file clears its error after it is read again.

## Ask an agent

- Which backend can run code steps, and what memory limit does Python have?

Agents in Hydor can make and run apps for you through its API, with your OK on a card. For example:

- "Find the app that can map a three-day trip. Plan my Lisbon weekend and group nearby stops to cut travel time."
- "Use Podcast Studio to draft a script from my podcast/ folder and show me any files it skipped. Estimate the readable text before running."
- "Make an app called Weekly report that asks for a project and a date range, and answers with a summary and a table of what changed."
- "Make me an app that tells me the best beach days this week near a town I name." (the App builder shows a sketch first, and builds it when you say so)
- "Make me a web app for my bike shop where customers book repairs and pay a deposit." (if you do not say which kind, the agent can show the kinds on a card, and then a sketch before anything is made)
- "Check my booking app and fix what the checks find on its pages."
- "Turn on Technical details in this browser."
- "Add my server at deploy@203.0.113.7 and launch my bike shop app there as https://bikes.example.com." (it asks on a card before each step that changes something, and you compare the fingerprint yourself)
- "Is my bike shop app on the server up? Show me its last errors."
- "Turn this session into an app I can run again."
- "Let my help-desk app's assistant use my models, up to two dollars a day." (the card on its page asks you first)
- "Let my bike shop app send its mail from my account, up to 50 a day." (it asks you on a card first)
- "Show the answer of my Price check app as a comparison card instead of a table."
- "Pin the Trip planner and my Weekly report to the top of the Apps page, the report first."
- "Which apps did I use lately, and how did their last runs go?"
- "Run my Price check again with the same answers as last time."
- "Plan a 4-day trip to Lisbon in May for the two of us." (the Trip planner runs here, and asks for what it needs)
- "Swap days 2 and 3, and make the last day lighter." (after an app ran here: the change goes to its card, which updates)
- "What's the weather in Zermatt this week? And what can I cook with eggs, spinach and potatoes?" (the Weather outlook and Cook with what you have run here, each showing its answer in its view)
- "Quiz me on the Roman Empire, ten hard questions."
- "Find dog parks and cafés near Alexanderplatz in Berlin." (the Explore a place app runs here, asking first unless it is on your list)
- "Run my Trip planner without asking me each time." (the agent puts it under **Run without asking**, as **Always run it** on its card does)
- "Run the Trip planner app for Lisbon, four days from 20 November, and show me the result when it's done."
- "Run my Company research app for each of these 20 companies and give me the table."
- "Run my Trip planner every Friday at 18:00 for Lisbon, three days."
- "Open a public page for my Cover letter app, with at most $1 a day."
- "Stop all runs of my Price check app, and revoke its API keys."
- "Uninstall the Weekly news digest app, and stop agents from running my Price check app in sessions."
- "Make an app with steps that reads each link I send, sums it up with a quick model and keeps it in a reading list."
- "Make an app that asks for one of my projects, finds what its documents say about a topic, and writes a two-page brief."
- "Make an app that needs the Audio and video plugin and tells me how long a recording is."
- "Have my Quiz app think with Quick."
- "Run the ready-made apps with Custom, but keep Codex for the Deep research report."
- "Set About you: I live in Lyon, I'm vegetarian, and we have Netflix and Canal+." (the agent asks your OK before it changes About you)
- "Make my Recipe ideas app ask for the diet only once, from About you, and answer in my language."
- "Add a step to my Competitor watch app that tells me only when something changed."
- "In my Shopping scout app, after it finds the products, ask me which ones to compare as choices I can tick, then compare only those."
- "Install the app in reading-list.hydor-app from my Downloads folder."
- "Make an app that sums up the weather for a city from OpenWeather. It needs my OpenWeather API key."
- "Add a map of the stops and a chart of what each day costs to my City break app's view."
- "Add the photos in ~/Pictures/Lisbon to my City break app, and show them on its first page."
- "Give my Weekly report app's view a 3D chart of the numbers, as a widget with three.js."
- "Give my Reading list a screen with the unread links on top and a button that makes this week's digest."
- "Design a view for my Weekly report app: a page with the summary and the numbers on top, and a page that shows each change as a card I can tick off."
- "In my Price check app's view, add a button on each shop that runs it again for that shop only."
- "Firm up my Link digest app, and try it on its examples first."
- "Make the Look up its title step of my Link digest hand its work to an agent when it fails."
- "My last Citation alerts run came back nearly empty: what could it not have, and why?"
- "Have Explore make a new edition every morning at 6:30, always with Formula 1 in it."
- "Give my Trip planner an app of its own, with a list of my trips."
- "Let the agents in my sessions look up the findings of my Research desk app, but not add any." (the agent switches on **In sessions** for the one that only reads, on a card)
- "Find what my Research desk says about tram 28." (an agent in a session calls the app's own search as you)
- "Launch my bike shop app inside Hydor." (the agent asks first on a card, and the steps show as they end)
- "Is my bike shop app up, and when was its last backup?"
- "Put this morning's backup back."
- "Which keys does my bike shop app still need before it can launch? Ask me for them."
- "Add the app in my notes folder to Hydor, check its hydor.json and fix what fails."
- "Which mail service should my bike shop app use? Let me pick." (the agent puts the choice on a card, then asks for its keys)

- "Open my web app and its development preview on this Mac."
- "Download this web app’s code and check that its source filenames are preserved."

Folder sources are checked against the opened file and selected folder before and after reading. A changed path is skipped before its contents reach the writer.

The standalone Podcast Studio plugin applies the same folder-source checks.
