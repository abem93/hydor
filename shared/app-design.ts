// The built-in library, launch form and follow-up composer share a task's entry points.
// A copied app has its own ID, so edits to its schema never inherit the original form order.
export interface AppDesign {
  primary: string[];
  summary: string;
  followUp: string;
}

function design(fields: string, summary: string, followUp: string): AppDesign {
  return { primary: fields.split(' '), summary, followUp };
}

export const APP_DESIGNS: Record<string, AppDesign> = {
  'deep-research': design('topic focus depth', 'Trace a question back to its sources and weigh the evidence.', 'Show where the sources disagree and why.'),
  'trip-planner': design('destination start days travelers budget', 'Plan each day around opening hours, travel time and budget.', 'Group nearby stops to cut travel time.'),
  'compare-products': design('products needs budget region', 'Compare prices and trade-offs against your priorities.', 'Which choice wins if I spend less?'),
  'document-qa': design('document questions', 'Get answers with passages from a document.', 'Show the exact passages behind each answer.'),
  'meeting-actions': design('notes meeting date', 'Turn meeting notes into decisions, owners and a follow-up email.', 'Separate firm commitments from suggestions.'),
  'cover-letter': design('job background tone', 'Match your experience to a job and draft a letter.', 'Open with my strongest relevant accomplishment.'),
  'lesson-plan': design('topic learners minutes goals', 'Fit activities and checks for understanding into one lesson.', 'Add a check for the most likely misconception.'),
  'news-digest': design('topics region', 'Catch up on a week of reporting without duplicate stories.', 'Group stories by what changed this week.'),
  'explain-contract': design('contract text side', 'Find obligations, deadlines and clauses worth questioning.', 'Show the clauses that could cost me money.'),
  'small-web-app': design('idea users features review', 'Build a working web app from a description of what it should do.', 'Explain how to try the main workflow.'),
  explore: design('more skip', 'Discover stories related to your recent work.', 'Highlight stories that connect two of my interests.'),
  'paper-radar': design('fields topics people', 'Rank new papers against your interests and projects.', 'Which papers are most relevant to my current work?'),
  'citation-alerts': design('author papers', 'Find new citations and see how other authors use your work.', 'Separate papers that extend the work from passing mentions.'),
  'new-model-watch': design('task words downloads days', 'Track new models and compare them on your evaluation.', 'Group these models by family and size.'),
  'deadline-radar': design('venues reminders', 'Track submission deadlines and set reminders for each venue.', 'Flag deadlines that still need confirmation.'),
  'living-related-work': design('topics seeds', 'Keep a related work section up to date as papers appear.', 'Identify the claims that changed with this update.'),
  'gap-finder': design('papers area compute', 'Find research questions you can test with the compute you have.', 'Rank the ideas by the cost of a decisive test.'),
  'reading-list': design('paper project status', 'Save a paper with its citation, reading status and notes.', 'Summarize what to look for when I read the paper.'),
  'literature-matrix': design('papers columns', 'Compare papers on the same questions in a spreadsheet.', 'Flag results that cannot be compared directly.'),
  'reproduce-paper': design('paper upload target limits', 'Check a reported result against a reproduction run.', 'List the differences from the original setup.'),
  'reviewer-simulator': design('paper upload venue', 'Get independent reviews and a prioritized revision list.', 'Group the major concerns shared by reviewers.'),
  'rebuttal-workbench': design('reviews paper upload limit', 'Draft a point-by-point response within the venue’s limit.', 'Flag claims that need evidence before submission.'),
  'paper-to-talk': design('paper upload minutes slides poster thread page', 'Turn a paper into a timed talk, poster or social thread.', 'Cut the introduction and give the main result more time.'),
  'figure-doctor': design('plots venue span', 'Check plots at publication size and restyle the figures.', 'Which figures are hardest to read at print size?'),
  'weather-outlook': design('place days plans', 'Find the best hours for your plans in the local forecast.', 'Find the longest dry window during daylight.'),
  'best-time-to-visit': design('place for_what', 'Compare months by temperature, rain and planned activities.', 'Compare the best month with the one on either side.'),
  'team-tracker': design('team sport', 'Check recent form, upcoming fixtures and team news.', 'Summarize the last five results.'),
  'match-preview': design('team opponent competition', 'Compare form, previous meetings and team news before a match.', 'Which uncertainties could change the prediction most?'),
  'fridge-recipes': design('have diet time', 'Cook with what you have and see what is missing.', 'Prioritize recipes that need no extra shopping.'),
  'meal-planner': design('days people diet likes', 'Plan dinners and combine ingredients into one shopping list.', 'Reduce waste by reusing ingredients across dinners.'),
  'gift-ideas': design('who occasion budget', 'Find gifts that fit the person, occasion and price range.', 'Show the most personal choices within budget.'),
  'what-to-watch': design('mood kind services', 'Pick a film or series for tonight and check where to watch.', 'Narrow it down to three picks without spoilers.'),
  'game-finder': design('likes platform when', 'Find games for your platform with trailers and prices.', 'Which games work well in short sessions?'),
  quiz: design('topic level count', 'Play a quiz and review the answers with explanations.', 'Explain the three hardest answers in more detail.'),
  'book-finder': design('likes kind length', 'Find books by taste, genre and reading length.', 'Order these from easiest to most demanding.'),
  'whats-on': design('city from to likes', 'Find local events by date and see them on a map.', 'Group nearby events that fit into the same day.'),
  'savings-plan': design('goal target by saved monthly', 'Work out monthly deposits and track progress to a target.', 'Show how the plan changes without interest.'),
  'chart-my-data': design('file data question', 'Chart a spreadsheet or pasted data and explain the patterns.', 'Check whether a few outliers drive the main finding.'),
  'topic-timeline': design('topic detail', 'Trace a topic through key events and turning points.', 'Identify the three turning points that mattered most.'),
  'place-explorer': design('place interests radius', 'Map nearby places and order stops by distance.', 'Shorten the route while keeping the main sights.'),
  'annotation-workbench': design('labels guidelines file dataset texts', 'Label examples and review disagreements with a model.', 'Group disagreements by the labels most often confused.'),
  'research-sprint': design('question repo budget count gates', 'Plan and test hypotheses in an isolated working tree.', 'Which result would change the conclusion most?'),
  'sweep-planner': design('command folder metric better settings budget check', 'Plan a parameter sweep and compare runs within a budget.', 'Show which settings made the most difference.'),
  'weekly-report': design('audience projects', 'Summarize the week’s work, results and blockers for your team.', 'Lead with decisions I need from the reader.'),
  'lab-notebook': design('projects', 'Record today’s experiments, decisions and open questions.', 'Separate observations from interpretations.'),
  'podcast-studio': design('project source topic length voice_a voice_b audio auto', 'Turn project sources into a script and a two-speaker recording.', 'Shorten the introduction and keep the source references.'),
};

export function appDesign(id: string): AppDesign | undefined {
  const key = id.replace(/^tpl:/, '');
  return Object.hasOwn(APP_DESIGNS, key) ? APP_DESIGNS[key] : undefined;
}
