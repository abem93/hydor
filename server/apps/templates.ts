// The built-in templates the gallery shows beside your own apps. Each runs as it is (with the agent and model
// picked on its page) or starts an app of your own, and every one has answer fields, so its result comes back as a
// card or a table. The ten tasks work in steps, each the cheapest that does its part well: a model to plan, pull
// out and score; a tool to search the web or read a page or a document; a program for what must come out exact
// (sources ranked, dates worked out, minutes that add up, the tables of the result); an agent only where judgement
// or a session's tools are needed (a report written from what was found, the files of a web app). Repeat and At
// the same time do work side by side, Decide makes the real choices, and Ask a person waits only when someone is
// there to answer: when its form says so and the run comes from the form, a test or a session, never from the API, rows or a
// schedule. The programs run in a sandbox (bubblewrap); where it cannot run, an agent does their work. The blocks
// after them are small templates made to be steps of others.
import type { AnswerField, AppTemplate } from '../../shared/apps.ts';
import { cleanRecipe } from '../../shared/apps.ts';
import type { Step } from '../../shared/app-manifest.ts';
import { EXPLORE, EXPLORE_UI } from './explore.ts';
import { AUDIO, AUDIO_VIEWS } from './templates-audio.ts';
import { BODY, MORE } from './templates-more.ts';
import { LAB } from './templates-lab.ts';
import { PAPERS } from './templates-papers.ts';
import { RESEARCH } from './templates-research.ts';
import { VIEWS } from './views.ts';
import { MORE_VIEWS } from './views-more.ts';
import { LAB_VIEWS } from './views-lab.ts';
import { PAPER_VIEWS } from './views-papers.ts';
import { RESEARCH_VIEWS } from './views-research.ts';

type Draft = Omit<AppTemplate, 'agent' | 'tools' | 'limits'>;

/** An Ask a person step's rule: the form's yes/no says to ask, and someone is there (the form, a test, or a session whose agent ran it). */
const someoneThere = (field: string) => `{{${field}}} and {{run.source}} = web or {{${field}}} and {{run.source}} = test or {{${field}}} and {{run.source}} = session`;

// ---- what the programs share ----------------------------------------------------------------------------------
// The programs are JavaScript (or Python) as the code steps show them: String.raw keeps their backslashes as
// written, so none of them uses a backtick or a template literal.

/** A value as a list: as it is, from the JSON an agent that stood in for a step hands in, or from lines of text. */
const LIST = String.raw`function list(v) {
  if (Array.isArray(v)) return v;
  if (typeof v === 'string' && /^\s*\[/.test(v)) {
    try {
      const x = JSON.parse(v);
      if (Array.isArray(x)) return x;
    } catch (e) {}
  }
  if (typeof v === 'string') return v.split('\n').map((l) => l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim()).filter(Boolean);
  return [];
}
function rows(v) {
  return list(v).filter((x) => x && typeof x === 'object' && !Array.isArray(x));
}
`;

/** A search's results, from its JSON or from the numbered list web_search writes; pages by site, and one key for the same page under small differences of address. */
const HITS = String.raw`// A search's results: from its JSON when it gave some, else from the numbered list it wrote ([1] the title, then
// the address with its date, then the snippet).
function hitsOf(r) {
  if (!r) return [];
  const ok = (h) => /^https?:\/\//.test(h.url);
  if (r.data && Array.isArray(r.data.results))
    return r.data.results.map((h, i) => ({ title: String(h.title || ''), url: String(h.url || ''), date: String(h.date || ''), snippet: String(h.snippet || h.description || ''), rank: i + 1 })).filter(ok);
  const out = [];
  let cur = null;
  for (const line of String(r.text || '').split('\n')) {
    const head = /^\[(\d+)\] (.*)$/.exec(line);
    if (head) {
      cur = { title: head[2].trim(), url: '', date: '', snippet: '', rank: Number(head[1]) };
      out.push(cur);
    } else if (!line.trim()) continue;
    else if (!cur || !/^\s/.test(line)) cur = null;
    else if (!cur.url) {
      const m = /^(\S+)(?: \((.*)\))?$/.exec(line.trim());
      cur.url = m ? m[1] : line.trim();
      for (const part of (m && m[2] ? m[2] : '').split(', ')) if (/^\d{4}(-\d{2}){0,2}$/.test(part)) cur.date = part;
    } else cur.snippet += (cur.snippet ? ' ' : '') + line.trim();
  }
  return out.filter(ok);
}
function siteOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch (e) {
    return '';
  }
}
// The same page under small differences of address: www, a slash at the end, tracking parameters, an anchor.
function keyOf(url) {
  try {
    const u = new URL(url);
    for (const k of Array.from(u.searchParams.keys())) if (/^(utm_|fbclid$|gclid$|ref$|mc_)/.test(k)) u.searchParams.delete(k);
    return (u.hostname.replace(/^(www|m)\./, '') + u.pathname.replace(/\/+$/, '') + u.search).toLowerCase();
  } catch (e) {
    return String(url).toLowerCase();
  }
}
`;

/** How much a site counts as a source. */
const QUALITY = String.raw`// How much a site counts as a source: official and scholarly first, then established reporting; social media,
// shops and video least. Other countries' governments, universities, public broadcasters and news agencies count as
// established by the shape of their domains (.gov.gr, .gouv.fr, .gob.es, .go.jp, .ac.uk, .edu.au, uni-…, univ-…),
// not by a list of sites.
function quality(site) {
  if (/(^|\.)(gov|edu|int|mil)(\.[a-z]{2})?$|(^|\.)(gov|gouv|gob|go|gv|ac|edu|govt|gub|gc)\.[a-z]{2}$|(^|\.)(admin\.ch|bund\.de|gc\.ca|canada\.ca|gov\.uk|gouvernement\.fr|service-public\.fr|overheid\.nl|rijksoverheid\.nl|moncloa\.gob\.es|palazzochigi\.it|kantei\.go\.jp)$|(^|\.)(uni-[a-z0-9-]+|univ-[a-z0-9-]+|universit[a-z0-9-]*|universidad[a-z0-9-]*|universidade[a-z0-9-]*|hochschule[a-z0-9-]*)\.[a-z]{2}$|(^|\.)(ethz\.ch|epfl\.ch|sorbonne-universite\.fr|cnrs\.fr|inserm\.fr|insee\.fr|rki\.de|destatis\.de|eurostat\.eu|ecb\.europa\.eu|europa\.eu|who\.int|oecd\.org|worldbank\.org|imf\.org|un\.org|nature\.com|science\.org|sciencedirect\.com|springer\.com|wiley\.com|thelancet\.com|bmj\.com|nejm\.org|jamanetwork\.com|plos\.org|arxiv\.org|ssrn\.com|nber\.org|ieee\.org|acm\.org|iea\.org|ipcc\.ch|ourworldindata\.org)$/.test(site)) return 6;
  if (/(^|\.)(reuters\.com|apnews\.com|bbc\.co\.uk|bbc\.com|ft\.com|economist\.com|nytimes\.com|theguardian\.com|washingtonpost\.com|wsj\.com|bloomberg\.com|npr\.org|scientificamerican\.com|newscientist\.com|wikipedia\.org)$|(^|\.)(afp\.com|dpa\.com|dpa-international\.com|efe\.com|ansa\.it|kyodonews\.net|kyodonews\.jp|jiji\.com|xinhuanet\.com|aa\.com\.tr|pap\.pl|apa\.at|ana-mpa\.gr|tanjug\.rs|tass\.com|yna\.co\.kr|pti\.news)$|(^|\.)(nhk\.or\.jp|nhk\.jp|ard\.de|tagesschau\.de|zdf\.de|deutschlandfunk\.de|dw\.com|orf\.at|srf\.ch|rtve\.es|rai\.it|raiplay\.it|francetvinfo\.fr|franceinfo\.fr|radiofrance\.fr|rfi\.fr|france24\.com|nos\.nl|npo\.nl|vrt\.be|rtbf\.be|ert\.gr|ertnews\.gr|rte\.ie|dr\.dk|svt\.se|nrk\.no|yle\.fi|rtp\.pt|tvp\.info|polskieradio\.pl|cbc\.ca|abc\.net\.au|sbs\.com\.au|rnz\.co\.nz|pbs\.org|aljazeera\.com|kbs\.co\.kr|cctv\.com|cgtn\.com|ebu\.ch)$/.test(site)) return 3;
  if (/(^|\.)(pinterest\.[a-z.]+|facebook\.com|instagram\.com|tiktok\.com|x\.com|twitter\.com|quora\.com|youtube\.com|amazon\.[a-z.]+|ebay\.[a-z.]+|linkedin\.com)$/.test(site)) return -8;
  return 0;
}
`;

/** The words a program writes itself, in the run's language (a model writes the rest): say({ en: …, el: … }). */
const SAY = String.raw`// The few words a program writes itself, in the run's language (a model writes the rest): English where it has none.
const lang = String((ctx.locale && ctx.locale.lang) || 'en').toLowerCase().split(/[-_]/)[0];
const say = (t) => t[lang] || t.en;
const fill = (t, v) => t.replace(/\{(\w+)\}/g, (all, k) => (k in v ? v[k] : all));
`;

/** Words of any script: runs of letters and digits, and in scripts written without spaces (Japanese, Chinese, Thai…) the words Intl.Segmenter finds in them. */
const TOKENS = String.raw`// A text as words: runs of letters and digits; a run in a script written without spaces (Japanese, Chinese, Thai,
// Khmer…) is cut into its words by Intl.Segmenter, with the particles of one kana left out.
const NOSPACE = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u;
const segmenter = (() => {
  try {
    return new Intl.Segmenter(undefined, { granularity: 'word' });
  } catch (e) {
    return null;
  }
})();
const tokens = (text) => {
  const out = [];
  for (const run of String(text).toLowerCase().match(/[\p{L}\p{N}\p{M}]+/gu) || []) {
    if (segmenter && NOSPACE.test(run)) {
      for (const part of segmenter.segment(run)) if (part.isWordLike && !(part.segment.length === 1 && /[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(part.segment))) out.push(part.segment);
    } else out.push(run);
  }
  return out;
};
`;

// ---- Deep research: its reading steps, the same for the first pages and for those found again ------------------

const FACTS: AnswerField[] = [
  { id: 'facts', label: 'Facts', type: 'list', description: 'One short sentence each, as the page states it' },
  { id: 'publisher', label: 'Publisher', type: 'text', description: 'Who published the page: the organisation, or the site' },
  { id: 'date', label: 'Date', type: 'text', description: 'When it was published, as precisely as known; empty when it is not' },
  { id: 'useful', label: 'Answers it', type: 'yesno', description: 'Whether the page says anything on the question' },
];

/** Reads each page of a list (its item `source`: a question, an address) and pulls out what it says on its question. */
const readPages = (page: string, facts: string): Step[] => [
  { id: page, title: 'Read the page', do: 'tool', tool: 'read_page', with: { url: '{{source.url}}', question: '{{source.question}}' }, failed: 'skip' },
  {
    id: facts,
    title: 'Pull out the facts',
    do: 'model',
    if: `{{${page}.text}} is not empty`,
    instructions: `Pull out of the page below what it says on this question, for a sourced report.

Question: {{source.question}}
The page: {{source.title}}, {{source.url}}{{#source.date}} (dated {{source.date}}){{/source.date}}

{{${page}.text}}

Give each fact as one short sentence, as the page states it: numbers, units, dates and names exactly, and who says so when the page quotes someone. Only what the page itself says, nothing from elsewhere. If it says nothing on the question, give no facts.`,
    outputs: FACTS,
  },
];

/** The Trip planner's days, each with its main sight's picture. */
const TRIP_DAYS: AnswerField['columns'] = [
  { id: 'day', label: 'Day', type: 'number' },
  { id: 'date', label: 'Date', type: 'date' },
  { id: 'area', label: 'Area', type: 'text' },
  { id: 'sight', label: 'Main sight', type: 'text' },
  { id: 'morning', label: 'Morning', type: 'text' },
  { id: 'afternoon', label: 'Afternoon', type: 'text' },
  { id: 'evening', label: 'Evening', type: 'text' },
  { id: 'picture', label: 'Picture', type: 'image' },
];

/** The Trip planner's days on its map. */
/** The columns of Compare products' comparison: the step that works it out gives them, and its answer shows them. */
const COMPARE_COLUMNS: AnswerField['columns'] = [
  { id: 'product', label: 'Product', type: 'text' },
  { id: 'score', label: 'Score', type: 'number', description: 'Out of 100, by what matters to you' },
  { id: 'coverage', label: 'Criteria scored', type: 'text' },
  { id: 'price', label: 'Price', type: 'text' },
  { id: 'shop', label: 'Shop', type: 'text', description: 'Where the price is from, and when' },
  { id: 'strengths', label: 'Strengths', type: 'text' },
  { id: 'weaknesses', label: 'Weaknesses', type: 'text' },
  { id: 'best_for', label: 'Best for', type: 'text' },
  { id: 'scores', label: 'How it scores', type: 'text', description: 'Its score on each thing that matters, one a line' },
  { id: 'link', label: 'Link', type: 'url' },
  { id: 'picture', label: 'Picture', type: 'image' },
];

/** What is on during the trip, as the research found it. */
const TRIP_EVENTS: AnswerField['columns'] = [
  { id: 'name', label: 'Event', type: 'text' },
  { id: 'date', label: 'When', type: 'text' },
  { id: 'where', label: 'Where', type: 'text' },
  { id: 'note', label: 'Note', type: 'text' },
];

const TRIP_STOPS: AnswerField['columns'] = [
  { id: 'day', label: 'Day', type: 'number' },
  { id: 'date', label: 'Date', type: 'date' },
  { id: 'area', label: 'Area', type: 'text' },
  { id: 'lat', label: 'Latitude', type: 'number' },
  { id: 'lng', label: 'Longitude', type: 'number' },
];

/** The Weekly news digest's stories, each with its picture. */
const STORY_COLS: AnswerField['columns'] = [
  { id: 'topic', label: 'Topic', type: 'text' },
  { id: 'title', label: 'Story', type: 'text' },
  { id: 'summary', label: 'What happened', type: 'text' },
  { id: 'why', label: 'Why it matters', type: 'text' },
  { id: 'date', label: 'Date', type: 'date' },
  { id: 'source', label: 'Source', type: 'text' },
  { id: 'url', label: 'Link', type: 'url' },
  { id: 'picture', label: 'Picture', type: 'image' },
];

/** The words the Lesson plan's programs write themselves (its parts, its headings, its table): a model gives them in the language the lesson is taught in; these are the English ones. */
const LESSON_WORDS: Record<string, string> = {
  hook: 'Hook',
  teaching: 'Teaching',
  guided: 'Guided practice',
  independent: 'Independent practice',
  wrapup: 'Wrap-up and check',
  pause: 'Break',
  objectives: 'Objectives',
  success: 'Success criteria',
  timeline: 'Timeline',
  materials: 'Materials',
  handouts: 'Handouts',
  misconceptions: 'Misconceptions to expect',
  support: 'Support and stretch',
  checking: 'Checking understanding',
  facts: 'Facts, as checked',
  time: 'Time',
  activity: 'Activity',
  teacher: 'Teacher',
  learners: 'Learners',
  min: 'min',
  title: '{topic}: a {minutes}-minute lesson',
  for: 'For {learners} · {setting}',
  setting_classroom: 'Classroom',
  setting_online: 'Online',
  setting_one_to_one: 'One-to-one',
  setting_home_school: 'Home school',
};

/** The line that has a lesson's model steps write in the language it is taught in (the person's, unless the form says). */
const LESSON_IN = `Write it in {{#taught_in}}{{taught_in}}{{/taught_in}}{{^taught_in}}{{language}}{{/taught_in}}, the language the lesson is taught in, keeping the names of fields as written.`;

const T: Draft[] = [
  {
    id: 'deep-research',
    name: 'Deep research report',
    icon: 'telescope',
    color: 'violet',
    category: 'Research',
    tier: 'best',
    // The report is read by the person: it is written in their language, headings and list of sources included.
    language: 'person',
    description: 'A sourced report on any question: the web searched, facts cross-checked, every claim cited.',
    fields: [
      { id: 'topic', label: 'What should be researched?', type: 'long', required: true, placeholder: 'e.g. How well do heat pumps work in cold climates, and what do they cost to run compared with gas?' },
      { id: 'focus', label: 'Focus on, or leave out', type: 'text', placeholder: 'e.g. Only studies from the last five years' },
      { id: 'depth', label: 'Depth', type: 'choice', options: ['Quick overview', 'Thorough', 'Exhaustive'], default: 'Thorough', remember: true },
      { id: 'audience', label: 'Written for', type: 'choice', options: ['Anyone', 'Experts', 'Decision makers'], default: 'Anyone', remember: true },
      { id: 'review', label: 'Let me check the questions first', type: 'yesno', help: 'The run waits for you to keep or change the questions it will research', remember: true },
    ],
    prompt: '',
    flow: {
      steps: [
        {
          id: 'budget',
          title: 'Set how deep it goes',
          do: 'code',
          language: 'javascript',
          with: { depth: '{{depth}}' },
          code: String.raw`// How far the research goes at each depth: the questions it asks, the results each search brings, the pages it
// reads, the sources (from different sites) each question needs, and about how long the report is.
const depths = {
  'Quick overview': { questions: 3, results: 6, pages: 4, need: 1, words: 400 },
  Thorough: { questions: 5, results: 8, pages: 8, need: 2, words: 1200 },
  Exhaustive: { questions: 6, results: 10, pages: 10, need: 2, words: 2000 },
};
return depths[input.depth] || depths.Thorough;`,
          outputs: [
            { id: 'questions', label: 'Questions', type: 'number' },
            { id: 'results', label: 'Results for each search', type: 'number' },
            { id: 'pages', label: 'Pages to read', type: 'number' },
            { id: 'need', label: 'Sources each question needs', type: 'number' },
            { id: 'words', label: 'Words', type: 'number' },
          ],
          failed: 'agent',
        },
        {
          id: 'plan',
          title: 'Plan the questions',
          do: 'model',
          instructions: `Plan web research on the topic below. Break it into exactly {{budget.questions}} questions a careful researcher would need answered to cover it, the most important first. For each, write a web search query likely to find primary sources (official statistics, papers, filings, documentation) or recent, reputable reporting, and a second query in other words. Write the queries in the language that finds the best sources on the topic (English for most science, technology and finance; the local language for a local matter), whatever language the questions themselves are in.

Topic: {{topic}}
{{#focus}}Focus on, or leave out: {{focus}}
{{/focus}}Written for: {{audience}}
Today is {{today}}: put a year in a query when recency matters.`,
          outputs: [
            {
              id: 'questions',
              label: 'Questions',
              type: 'table',
              required: true,
              columns: [{ id: 'question', label: 'Question', type: 'text' }, { id: 'query', label: 'Search', type: 'text' }, { id: 'other', label: 'In other words', type: 'text' }],
            },
          ],
        },
        { id: 'asked', title: 'The questions alone', do: 'value', of: '{{plan.questions}}', op: 'pick', arg: 'question' },
        {
          id: 'check_plan',
          title: 'Check the questions',
          do: 'ask',
          if: someoneThere('review'),
          question: 'The research will answer these questions:\n\n{{asked.value}}\n\nKeep them, or write the ones you want instead.',
          fields: [{ id: 'questions', label: 'Your questions instead, one per line', type: 'long', help: 'Leave it empty to research the questions above' }],
          waitHours: 24,
          failed: 'skip',
        },
        {
          id: 'queries',
          title: 'List the searches',
          do: 'code',
          language: 'javascript',
          with: { planned: '{{plan.questions}}', mine: '{{check_plan.questions}}', most: '{{budget.questions}}' },
          code:
            LIST +
            String.raw`// The questions to research: those written in answer to the check, when there are some, else the plan's; each
// with its search, and another in other words for when the first finds too little.
const mine = list(input.mine).map(String).filter(Boolean).slice(0, 8);
const planned = rows(input.planned).filter((x) => x.question).slice(0, Math.max(1, Number(input.most) || 5));
const chosen = mine.length ? mine.map((q) => ({ question: q, query: q, other: q + ' evidence' })) : planned;
const items = chosen.map((x, i) => {
  const question = String(x.question).trim();
  const query = String(x.query || question).trim();
  return { q: i, question, query, other: String(x.other || '').trim() || question };
});
if (!items.length) throw new Error('The plan came back without questions');
return { items, count: items.length };`,
          outputs: [
            {
              id: 'items',
              label: 'Searches',
              type: 'table',
              columns: [
                { id: 'q', label: 'Question number', type: 'number' },
                { id: 'question', label: 'Question', type: 'text' },
                { id: 'query', label: 'Search', type: 'text' },
                { id: 'other', label: 'In other words', type: 'text' },
              ],
            },
            { id: 'count', label: 'How many', type: 'number' },
          ],
          failed: 'agent',
        },
        {
          id: 'search',
          title: 'Search the web',
          do: 'repeat',
          over: '{{queries.items}}',
          atOnce: 3,
          as: 'question',
          steps: [{ id: 'find', title: 'Search for it', do: 'tool', tool: 'web_search', with: { query: '{{question.query}}', k: '{{budget.results}}' }, failed: 'skip' }],
        },
        {
          id: 'rank',
          title: 'Rank the sources',
          do: 'code',
          language: 'javascript',
          with: { searches: '{{search.items}}', questions: '{{queries.items}}', pages: '{{budget.pages}}', today: '{{today}}' },
          code:
            LIST +
            HITS +
            QUALITY +
            String.raw`// Every result once (a page more than one search found counts more), scored by its place in the results, the kind
// of site and how recent it is; then taken in turns, a question at a time and at most two from one site, so each
// question gets its share of the pages to read.
const questions = rows(input.questions);
const searches = list(input.searches);
const year = Number(String(input.today || '').slice(0, 4)) || new Date().getFullYear();
const pages = new Map();
searches.forEach((s, i) => {
  const q = questions[i] ? questions[i].q : i;
  for (const h of hitsOf(s)) {
    const k = keyOf(h.url);
    const p = pages.get(k) || { url: h.url, title: h.title || siteOf(h.url), site: siteOf(h.url), date: h.date, snippet: h.snippet, at: {}, times: 0 };
    p.times++;
    if (!(q in p.at) || h.rank < p.at[q]) p.at[q] = h.rank;
    p.date = p.date || h.date;
    p.snippet = p.snippet || h.snippet;
    pages.set(k, p);
  }
});
const score = (p, q) => {
  const y = Number(String(p.date || '').slice(0, 4));
  return Math.max(1, 11 - p.at[q]) + quality(p.site) + 2 * (p.times - 1) + (/\.pdf($|[?#])/i.test(p.url) ? 1 : 0) + (y ? (y >= year - 2 ? 2 : y < year - 8 ? -2 : 0) : 0);
};
const ranked = questions.map((x) => [...pages.values()].filter((p) => x.q in p.at && score(p, x.q) > 0).sort((a, b) => score(b, x.q) - score(a, x.q)));
const want = Math.max(1, Number(input.pages) || 8);
const items = [];
const taken = new Set();
const perSite = {};
for (let turn = 0; items.length < want && turn < want; turn++) {
  let more = false;
  questions.forEach((x, i) => {
    if (items.length >= want) return;
    const p = ranked[i].find((c) => !taken.has(keyOf(c.url)) && (perSite[c.site] || 0) < 2);
    if (!p) return;
    more = true;
    taken.add(keyOf(p.url));
    perSite[p.site] = (perSite[p.site] || 0) + 1;
    items.push({ q: x.q, question: x.question, url: p.url, title: p.title, site: p.site, date: p.date || '', snippet: String(p.snippet || '').slice(0, 300) });
  });
  if (!more) break;
}
return { items, count: pages.size };`,
          outputs: [
            {
              id: 'items',
              label: 'Pages to read',
              type: 'table',
              columns: [
                { id: 'q', label: 'Question number', type: 'number' },
                { id: 'question', label: 'Question', type: 'text' },
                { id: 'url', label: 'Link', type: 'url' },
                { id: 'title', label: 'Title', type: 'text' },
                { id: 'site', label: 'Site', type: 'text' },
                { id: 'date', label: 'Date', type: 'text' },
                { id: 'snippet', label: 'Snippet', type: 'text' },
              ],
            },
            { id: 'count', label: 'Results found', type: 'number' },
          ],
          failed: 'agent',
        },
        { id: 'read', title: 'Read the best pages', do: 'repeat', over: '{{rank.items}}', atOnce: 4, as: 'source', collect: 'facts', steps: readPages('page', 'facts') },
        {
          id: 'coverage',
          title: 'Check what is answered',
          do: 'code',
          language: 'javascript',
          with: { questions: '{{queries.items}}', pages: '{{rank.items}}', reads: '{{read.items}}', need: '{{budget.need}}' },
          code:
            LIST +
            String.raw`// Which questions the pages answered, and from how many different sites; those short of the sources the depth asks
// for are searched again, in other words.
const questions = rows(input.questions);
const pages = rows(input.pages);
const reads = list(input.reads);
const need = Math.max(1, Number(input.need) || 1);
const sites = {};
pages.forEach((p, i) => {
  const r = reads[i] || {};
  if (list(r.facts).length && r.useful !== false) (sites[p.q] = sites[p.q] || new Set()).add(p.site);
});
const items = questions.filter((x) => !sites[x.q] || sites[x.q].size < need).map((x) => ({ q: x.q, question: x.question, query: x.other || x.query }));
return { items, count: items.length, answered: questions.length - items.length };`,
          outputs: [
            {
              id: 'items',
              label: 'Short of sources',
              type: 'table',
              columns: [{ id: 'q', label: 'Question number', type: 'number' }, { id: 'question', label: 'Question', type: 'text' }, { id: 'query', label: 'Search', type: 'text' }],
            },
            { id: 'count', label: 'How many', type: 'number' },
            { id: 'answered', label: 'Answered', type: 'number' },
          ],
          failed: 'agent',
        },
        {
          id: 'more',
          title: 'Any question short of sources?',
          do: 'decide',
          rule: '{{coverage.count}} > 0',
          then: [
            {
              id: 'search_more',
              title: 'Search again for those',
              do: 'repeat',
              over: '{{coverage.items}}',
              atOnce: 3,
              as: 'gap',
              steps: [{ id: 'find_more', title: 'Search in other words', do: 'tool', tool: 'web_search', with: { query: '{{gap.query}}', k: '{{budget.results}}' }, failed: 'skip' }],
            },
            {
              id: 'pick_more',
              title: 'Pick new pages',
              do: 'code',
              language: 'javascript',
              with: { searches: '{{search_more.items}}', questions: '{{coverage.items}}', read: '{{rank.items}}', pages: '{{budget.pages}}' },
              code:
                LIST +
                HITS +
                QUALITY +
                String.raw`// The best pages the new searches found that were not read already: one for each question, then a second, up to
// half as many pages as the first reading.
const gaps = rows(input.questions);
const searches = list(input.searches);
const read = new Set(rows(input.read).map((p) => keyOf(p.url)));
const most = Math.max(1, Math.ceil((Number(input.pages) || 8) / 2));
const ranked = gaps.map((g, i) =>
  hitsOf(searches[i])
    .filter((h) => quality(siteOf(h.url)) > -5)
    .sort((a, b) => quality(siteOf(b.url)) - b.rank - (quality(siteOf(a.url)) - a.rank)),
);
const items = [];
for (let turn = 0; turn < 2; turn++)
  gaps.forEach((g, i) => {
    const h = ranked[i].find((x) => !read.has(keyOf(x.url)));
    if (!h || items.length >= most) return;
    read.add(keyOf(h.url));
    items.push({ q: g.q, question: g.question, url: h.url, title: h.title || siteOf(h.url), site: siteOf(h.url), date: h.date || '', snippet: String(h.snippet || '').slice(0, 300) });
  });
return { items, count: items.length };`,
              outputs: [
                {
                  id: 'items',
                  label: 'Pages to read',
                  type: 'table',
                  columns: [
                    { id: 'q', label: 'Question number', type: 'number' },
                    { id: 'question', label: 'Question', type: 'text' },
                    { id: 'url', label: 'Link', type: 'url' },
                    { id: 'title', label: 'Title', type: 'text' },
                    { id: 'site', label: 'Site', type: 'text' },
                    { id: 'date', label: 'Date', type: 'text' },
                  ],
                },
                { id: 'count', label: 'How many', type: 'number' },
              ],
              failed: 'agent',
            },
            { id: 'read_more', title: 'Read them', do: 'repeat', over: '{{pick_more.items}}', atOnce: 4, as: 'source', collect: 'facts_more', steps: readPages('page_more', 'facts_more') },
          ],
        },
        {
          id: 'evidence',
          title: 'Number the sources',
          do: 'code',
          language: 'javascript',
          with: { questions: '{{queries.items}}', pages: '{{rank.items}}', reads: '{{read.items}}', more_pages: '{{pick_more.items}}', more_reads: '{{read_more.items}}' },
          code:
            LIST +
            String.raw`// One numbered list of the pages that gave facts, and the facts under each question with the numbers of their sources.
const questions = rows(input.questions);
const pairs = [];
for (const [pages, reads] of [[input.pages, input.reads], [input.more_pages, input.more_reads]]) {
  const r = list(reads);
  rows(pages).forEach((p, i) => pairs.push({ page: p, read: r[i] || {} }));
}
const sources = [];
const under = {};
for (const { page, read } of pairs) {
  const facts = list(read.facts).map(String).filter(Boolean);
  if (!facts.length || read.useful === false) continue;
  let n = sources.findIndex((s) => s.url === page.url) + 1;
  if (!n) {
    sources.push({ title: page.title || page.site, publisher: read.publisher || page.site, date: read.date || page.date || '', url: page.url });
    n = sources.length;
  }
  const at = under[page.q] || (under[page.q] = []);
  for (const f of facts) at.push('- ' + f + ' [' + n + ']');
}
const evidence = questions.map((x, i) => '### ' + (i + 1) + '. ' + x.question + '\n' + ((under[x.q] || []).join('\n') || '- Nothing found on this yet.')).join('\n\n');
const listed = sources.map((s, i) => '[' + (i + 1) + '] ' + s.title + ' (' + [s.publisher, s.date].filter(Boolean).join(', ') + ') ' + s.url).join('\n');
const open = questions.filter((x) => !(under[x.q] || []).length).map((x) => x.question);
return { evidence, list: listed, sources, open, count: sources.length };`,
          outputs: [
            { id: 'evidence', label: 'Evidence', type: 'markdown' },
            { id: 'list', label: 'Sources in a list', type: 'markdown' },
            {
              id: 'sources',
              label: 'Sources',
              type: 'table',
              columns: [{ id: 'title', label: 'Title', type: 'text' }, { id: 'publisher', label: 'Publisher', type: 'text' }, { id: 'date', label: 'Date', type: 'text' }, { id: 'url', label: 'Link', type: 'url' }],
            },
            { id: 'open', label: 'Still open', type: 'list' },
            { id: 'count', label: 'How many sources', type: 'number' },
          ],
          failed: 'agent',
        },
        {
          id: 'write',
          title: 'Write the report',
          do: 'agent',
          instructions: `Write a research report on the topic below from the evidence gathered for it: under each question, the facts pulled from the pages that were read, each with the number of its source.

Topic: {{topic}}
{{#focus}}Focus on, or leave out: {{focus}}
{{/focus}}Written for: {{audience}}
Length: about {{budget.words}} words. Today is {{today}}.

Evidence:
{{evidence.evidence}}

Sources:
{{evidence.list}}
{{#evidence.open}}
Nothing was found yet on these questions; search the web and read for them yourself if you can:
{{evidence.open}}
{{/evidence.open}}
How to write it:
- Rely on the evidence, and check a source yourself when a fact looks doubtful or two sources disagree; say which is more credible and why.
- Cite the sources by their numbers in brackets, like [3], after the claims they support. A page you read yourself takes the next number after the list and goes in extra_sources, in that order.
- The report, in Markdown: the answer in three to five sentences, then one section per question, then a section on the open questions (what stays uncertain, disputed or unknown) headed "Open questions" in the language of the report. Don't add a list of sources: it is added after, under the heading you give as sources_heading.
- Be concrete (numbers, dates, names) and leave out filler.`,
          outputs: [
            { id: 'summary', label: 'Summary', type: 'markdown', required: true, description: 'The answer in three to five sentences, with citations' },
            { id: 'key_findings', label: 'Key findings', type: 'list', required: true, description: 'The most important findings, one sentence each, with citations' },
            { id: 'report', label: 'Report', type: 'markdown', required: true, description: 'The full report in Markdown, with numbered citations and no list of sources' },
            { id: 'confidence', label: 'Confidence', type: 'text', description: 'High, medium or low, with the reason in one sentence' },
            { id: 'sources_heading', label: 'Heading of the sources', type: 'text', description: 'The word for "Sources", as a heading in the language of the report (a word or two)' },
            {
              id: 'extra_sources',
              label: 'Sources you added',
              type: 'table',
              description: 'Pages you read yourself and cite, numbered after the list, in that order',
              columns: [{ id: 'title', label: 'Title', type: 'text' }, { id: 'publisher', label: 'Publisher', type: 'text' }, { id: 'date', label: 'Date', type: 'text' }, { id: 'url', label: 'Link', type: 'url' }],
            },
          ],
        },
        {
          id: 'finish',
          title: 'Number the citations',
          do: 'code',
          language: 'javascript',
          with: { report: '{{write.report}}', summary: '{{write.summary}}', findings: '{{write.key_findings}}', sources: '{{evidence.sources}}', extra: '{{write.extra_sources}}', heading: '{{write.sources_heading}}' },
          code:
            LIST +
            String.raw`// The sources numbered in the order the report first cites them, its citations renumbered to match, and their
// list added at its end, under the heading the writer gave in the report's language ("Sources" without one); the
// sources it cites make the table (all of them, when it cites none).
const heading = /^[^\n#]{1,40}$/.test(String(input.heading || '').trim()) ? String(input.heading).trim().replace(/[:：]$/, '') : 'Sources';
const sources = rows(input.sources).concat(rows(input.extra));
const report = String(input.report || '');
const summary = String(input.summary || '');
const findings = list(input.findings).map(String);
const cite = /(\s?)\[(\d+(?:\s*[,–-]\s*\d+)*)\]/g;
const numbers = (t) => {
  const out = [];
  for (const part of t.split(',')) {
    const r = part.split(/[–-]/).map((x) => Number(x.trim()));
    if (r.length === 2 && r[0] && r[1] >= r[0] && r[1] - r[0] < 20) for (let n = r[0]; n <= r[1]; n++) out.push(n);
    else if (r[0]) out.push(r[0]);
  }
  return out;
};
const order = [];
const to = {};
for (const t of [report, summary, ...findings]) for (const m of t.matchAll(cite)) for (const n of numbers(m[2])) if (sources[n - 1] && !(n in to)) to[n] = order.push(n);
const renumber = (t) =>
  t.replace(cite, (all, space, g) => {
    const ns = [...new Set(numbers(g).map((n) => to[n]).filter(Boolean))].sort((a, b) => a - b);
    return ns.length ? space + '[' + ns.join(', ') + ']' : '';
  });
const used = order.length ? order.map((n) => sources[n - 1]) : sources;
const line = (s, i) => i + 1 + '. ' + [s.title, s.publisher, s.date].filter(Boolean).join(', ') + (s.url ? ' — ' + s.url : '');
return {
  report: renumber(report).trim() + (used.length ? '\n\n## ' + heading + '\n\n' + used.map(line).join('\n') : ''),
  summary: renumber(summary),
  key_findings: findings.map(renumber),
  sources: used.map((s) => ({ title: s.title || '', publisher: s.publisher || '', date: s.date || '', url: /^https?:\/\/\S+$/.test(String(s.url || '')) ? s.url : null })),
};`,
          outputs: [
            { id: 'report', label: 'Report', type: 'markdown' },
            { id: 'summary', label: 'Summary', type: 'markdown' },
            { id: 'key_findings', label: 'Key findings', type: 'list' },
            {
              id: 'sources',
              label: 'Sources',
              type: 'table',
              columns: [{ id: 'title', label: 'Title', type: 'text' }, { id: 'publisher', label: 'Publisher', type: 'text' }, { id: 'date', label: 'Date', type: 'text' }, { id: 'url', label: 'Link', type: 'url' }],
            },
          ],
          failed: 'agent',
        },
      ],
      outputs: { summary: '{{finish.summary}}', key_findings: '{{finish.key_findings}}', report: '{{finish.report}}', sources: '{{finish.sources}}', confidence: '{{write.confidence}}' },
    },
    answer: [
      { id: 'summary', label: 'Summary', type: 'markdown', required: true, description: 'The answer in three to five sentences' },
      { id: 'key_findings', label: 'Key findings', type: 'list', required: true, description: 'The most important findings, one sentence each' },
      { id: 'report', label: 'Report', type: 'markdown', required: true, description: 'The full report in Markdown, with numbered citations' },
      {
        id: 'sources',
        label: 'Sources',
        type: 'table',
        required: true,
        columns: [
          { id: 'title', label: 'Title', type: 'text' },
          { id: 'publisher', label: 'Publisher', type: 'text' },
          { id: 'date', label: 'Date', type: 'text', description: 'When it was published, as precisely as known' },
          { id: 'url', label: 'Link', type: 'url' },
        ],
      },
      { id: 'confidence', label: 'Confidence', type: 'text', description: 'High, medium or low, with the reason in one sentence' },
    ],
    examples: [
      { id: 'heat-pumps', name: 'Heat pumps in the cold', inputs: { topic: 'How well do heat pumps work in cold climates, and what do they cost to run compared with gas?', depth: 'Quick overview' }, checks: ['{{answer.sources}} is not empty', '{{answer.report}} contains ['] },
    ],
  },
  {
    id: 'trip-planner',
    name: 'Trip planner',
    icon: 'plane',
    color: 'indigo',
    category: 'Planning',
    tier: 'standard',
    // What people read (the plan, the weather, the budget) is in their language; the searches stay in English.
    language: 'person',
    description: 'A day-by-day plan checked against your dates: opening hours, events, travel times, budget and what to book.',
    fields: [
      { id: 'destination', label: 'Where to', type: 'text', required: true, placeholder: 'e.g. Lisbon, or the west coast of Ireland' },
      { id: 'start', label: 'First day', type: 'date', required: true },
      { id: 'days', label: 'How many days', type: 'number', required: true, default: '4' },
      { id: 'travelers', label: 'Who’s going', type: 'text', placeholder: 'e.g. Two adults and a six-year-old', remember: true },
      { id: 'budget', label: 'Budget', type: 'text', placeholder: 'e.g. About €1,500 without flights' },
      { id: 'interests', label: 'What you enjoy', type: 'long', placeholder: 'Food markets, easy hikes, museums, no nightlife…', remember: true },
      { id: 'pace', label: 'Pace', type: 'choice', options: ['Relaxed', 'Balanced', 'Packed'], default: 'Balanced', remember: true },
      { id: 'choose', label: 'Let me choose before it plans', type: 'yesno', help: 'The run waits for you to say where to stay and what must be in the plan', remember: true },
    ],
    prompt: '',
    flow: {
      steps: [
        {
          id: 'calendar',
          title: 'Work out the dates',
          do: 'code',
          language: 'javascript',
          with: { start: '{{start}}', days: '{{days}}', today: '{{today}}' },
          code: String.raw`// The days of the trip, each with its date and weekday (three weeks at most, the weekday in the run's language), the
// months it falls in (in English: they only go into searches), and how many days from today it starts.
const start = new Date(String(input.start || '').slice(0, 10) + 'T00:00:00Z');
if (isNaN(start.getTime())) throw new Error('The first day should be a date, like 2026-11-20');
const count = Math.min(21, Math.max(1, Math.round(Number(input.days) || 1)));
const tag = (ctx.locale && ctx.locale.lang) || 'en';
const names = (l, o) => {
  try {
    return new Intl.DateTimeFormat(l, Object.assign({ timeZone: 'UTC' }, o));
  } catch (e) {
    return new Intl.DateTimeFormat('en', Object.assign({ timeZone: 'UTC' }, o));
  }
};
const weekdayOf = names(tag, { weekday: 'long' });
const monthOf = names('en', { month: 'long' });
const dates = [];
for (let i = 0; i < count; i++) {
  const d = new Date(start.getTime() + i * 86400000);
  dates.push({ day: i + 1, date: d.toISOString().slice(0, 10), weekday: weekdayOf.format(d) });
}
const today = new Date(String(input.today || '').slice(0, 10) + 'T00:00:00Z');
const months = [...new Set(dates.map((d) => monthOf.format(new Date(d.date + 'T00:00:00Z'))))];
return {
  dates,
  first: dates[0].date,
  last: dates[count - 1].date,
  count,
  month: months.join(' and '),
  year: start.getUTCFullYear(),
  away: isNaN(today.getTime()) ? null : Math.round((start.getTime() - today.getTime()) / 86400000),
};`,
          outputs: [
            { id: 'dates', label: 'The days', type: 'table', columns: [{ id: 'day', label: 'Day', type: 'number' }, { id: 'date', label: 'Date', type: 'date' }, { id: 'weekday', label: 'Weekday', type: 'text' }] },
            { id: 'first', label: 'First day', type: 'date' },
            { id: 'last', label: 'Last day', type: 'date' },
            { id: 'count', label: 'Days', type: 'number' },
            { id: 'month', label: 'Months', type: 'text' },
            { id: 'year', label: 'Year', type: 'number' },
            { id: 'away', label: 'Days from today', type: 'number' },
          ],
          failed: 'agent',
        },
        {
          id: 'research',
          title: 'Look into the trip',
          do: 'parallel',
          branches: [
            [
              { id: 'events_search', title: 'Search for events', do: 'tool', tool: 'web_search', with: { query: 'events festivals concerts {{destination}} {{calendar.month}} {{calendar.year}}', k: 8 }, failed: 'skip' },
              { id: 'holidays_search', title: 'Search for holidays and closures', do: 'tool', tool: 'web_search', with: { query: 'public holidays closures {{destination}} {{calendar.month}} {{calendar.year}}', k: 6 }, failed: 'skip' },
              {
                id: 'events_pages',
                title: 'Pick listings to read',
                do: 'code',
                language: 'javascript',
                with: { found: '{{events_search}}', dates: '{{calendar.dates}}' },
                code:
                  HITS +
                  String.raw`// Three listing pages of the events search to read: its snippets say which pages list events, seldom the events
// themselves, so What is on came back empty from them alone. Event guides and the city's own pages before social media
// and ticket resellers, one page a site; and what to look for on a page, in the words listings write their dates in
// (the trip's weekdays and months, in English as the searches are).
// (Songkick answers programs 406: a page that cannot be read is no listing to pick.)
const BAD = /(^|\.)(facebook\.com|instagram\.com|x\.com|twitter\.com|tiktok\.com|youtube\.com|reddit\.com|pinterest\.[a-z.]+|tripadvisor\.[a-z.]+|viagogo\.[a-z.]+|stubhub\.[a-z.]+|songkick\.com)$/;
const score = (h) => (/event|what.?s.?on|things to do|agenda|listing|calendar|festival|concert/i.test(h.title + ' ' + h.url) ? 5 : 0) + (/timeout\.com|visit|agenda|culture|allevents\.in|eventbrite\./i.test(h.url) ? 3 : 0) - h.rank / 3;
const sites = new Set();
const items = [];
for (const h of hitsOf(input.found).filter((x) => !BAD.test(siteOf(x.url))).sort((a, b) => score(b) - score(a))) {
  const site = siteOf(h.url);
  if (!site || sites.has(site)) continue;
  sites.add(site);
  items.push({ url: h.url, title: h.title });
  if (items.length === 3) break;
}
const days = (Array.isArray(input.dates) ? input.dates : []).map((d) => new Date(String((d && d.date) || '').slice(0, 10) + 'T00:00:00Z')).filter((d) => !isNaN(d.getTime()));
const said = (o) => [...new Set(days.map((d) => new Intl.DateTimeFormat('en', Object.assign({ timeZone: 'UTC' }, o)).format(d)))];
const when = days.length ? said({ weekday: 'long' }).slice(0, 7).join(', ') + ' in ' + said({ month: 'long' }).join(' and ') + ' ' + days[0].getUTCFullYear() : '';
return { items, question: ('Events, concerts, festivals, markets and exhibitions' + (when ? ' on ' + when : '') + ': name, date, time, venue').slice(0, 300) };`,
                outputs: [
                  { id: 'items', label: 'Pages', type: 'table', columns: [{ id: 'url', label: 'Link', type: 'url' }, { id: 'title', label: 'Title', type: 'text' }] },
                  { id: 'question', label: 'What to look for', type: 'text' },
                ],
                failed: 'agent',
              },
              { id: 'events_read', title: 'Read the listings', do: 'repeat', over: '{{events_pages.items}}', atOnce: 3, as: 'page', steps: [{ id: 'listing', title: 'Read a listing', do: 'tool', tool: 'read_page', with: { url: '{{page.url}}', question: '{{events_pages.question}}' }, failed: 'skip' }] },
              {
                id: 'whats_on',
                title: 'What is on',
                do: 'model',
                instructions: `From the listings and the search results below, list what is on in {{destination}} between {{calendar.first}} and {{calendar.last}}: events and festivals, public holidays, and closures or works that affect visitors. Only what falls on those dates or runs through them (a market, a festival or an exhibition that began before and is still on), each with its date as its source gives it; leave out what you cannot place in them, and add nothing the sources do not say.
- events: at most eight, those a visitor would most want to know of first: its name, when (as its source says), where, and a few words on it.

Listings, as read:
{{events_read.items}}

Events, as searched:
{{events_search.text}}

Holidays and closures:
{{holidays_search.text}}`,
                outputs: [
                  {
                    id: 'events',
                    label: 'Events',
                    type: 'table',
                    columns: [{ id: 'name', label: 'Event', type: 'text' }, { id: 'date', label: 'When', type: 'text' }, { id: 'where', label: 'Where', type: 'text' }, { id: 'note', label: 'Note', type: 'text' }],
                  },
                  { id: 'holidays', label: 'Public holidays', type: 'list' },
                  { id: 'closures', label: 'Closures', type: 'list' },
                ],
              },
            ],
            [
              { id: 'climate_search', title: 'Search for the usual weather', do: 'tool', tool: 'web_search', with: { query: '{{destination}} weather in {{calendar.month}} average temperature rainfall', k: 6 }, failed: 'skip' },
              {
                id: 'soon',
                title: 'Soon enough for a forecast?',
                do: 'decide',
                rule: '{{calendar.away}} <= 10',
                then: [{ id: 'forecast_search', title: 'Search for the forecast', do: 'tool', tool: 'web_search', with: { query: '{{destination}} weather forecast {{calendar.first}}', k: 5 }, failed: 'skip' }],
              },
              {
                id: 'weather',
                title: 'The weather to expect',
                do: 'model',
                instructions: `Say what weather to expect in {{destination}} from {{calendar.first}} to {{calendar.last}}, from the results below{{#forecast_search.text}} (a forecast first, where it reaches those days, else the usual weather){{/forecast_search.text}}.

The usual weather:
{{climate_search.text}}
{{#forecast_search.text}}
The forecast:
{{forecast_search.text}}
{{/forecast_search.text}}{{#me.units}}
Give temperatures in {{me.units}} units.
{{/me.units}}`,
                outputs: [
                  { id: 'summary', label: 'In short', type: 'text', description: 'The weather in a sentence or two' },
                  { id: 'temperatures', label: 'Temperatures', type: 'text', description: 'Highs and lows, with the unit' },
                  { id: 'rain', label: 'Rain', type: 'text' },
                  { id: 'pack', label: 'What to pack', type: 'list' },
                ],
              },
            ],
            [
              { id: 'sights_search', title: 'Search for what to see', do: 'tool', tool: 'web_search', with: { query: 'best things to do in {{destination}} opening hours tickets', k: 8 }, failed: 'skip' },
              { id: 'areas_search', title: 'Search for where to stay', do: 'tool', tool: 'web_search', with: { query: 'best areas neighbourhoods to stay in {{destination}}', k: 6 }, failed: 'skip' },
              {
                id: 'places',
                title: 'Where to go and stay',
                do: 'model',
                instructions: `From the search results below, pick the areas worth staying in and the places worth a visit in {{destination}}, for these travelers.
{{#travelers}}Travelers: {{travelers}}
{{/travelers}}{{#interests}}What they enjoy: {{interests}}
{{/interests}}Pace: {{pace}}

For each place, its area, its opening days and hours as the results give them (say not found otherwise), and whether to book ahead.

What to see:
{{sights_search.text}}

Where to stay:
{{areas_search.text}}`,
                outputs: [
                  {
                    id: 'areas',
                    label: 'Areas to stay in',
                    type: 'table',
                    columns: [{ id: 'area', label: 'Area', type: 'text' }, { id: 'why', label: 'Why', type: 'text' }, { id: 'good_for', label: 'Good for', type: 'text' }],
                  },
                  {
                    id: 'sights',
                    label: 'Places to visit',
                    type: 'table',
                    columns: [{ id: 'name', label: 'Place', type: 'text' }, { id: 'area', label: 'Area', type: 'text' }, { id: 'hours', label: 'Open', type: 'text' }, { id: 'book', label: 'Book ahead', type: 'text' }],
                  },
                ],
              },
            ],
            [
              { id: 'transport_search', title: 'Search for getting around', do: 'tool', tool: 'web_search', with: { query: '{{destination}} public transport pass from the airport to the centre', k: 6 }, failed: 'skip' },
              {
                id: 'transport',
                title: 'Getting there and around',
                do: 'model',
                instructions: `From the search results below, say how visitors get from the airport or the main station into {{destination}}, how they get around (passes, tickets, what they cost), and the local currency.{{#me.home}} The travelers set off from {{me.home}}.{{/me.home}}

{{transport_search.text}}`,
                outputs: [
                  { id: 'arrival', label: 'Getting in', type: 'text' },
                  { id: 'around', label: 'Getting around', type: 'text' },
                  { id: 'currency', label: 'Currency', type: 'text', description: 'The local currency’s code, like EUR' },
                ],
              },
            ],
          ],
        },
        {
          id: 'choices',
          title: 'Ask what you would like',
          do: 'ask',
          if: someoneThere('choose'),
          question: 'This is what the research found for {{destination}}, {{calendar.first}} to {{calendar.last}}.\n\nAreas to stay in:\n{{places.areas}}\n\nWhat is on:\n{{whats_on.events}}\n\nWeather: {{weather.summary}}\n\nSay what you would like, or leave it all empty for the plan to choose.',
          fields: [
            { id: 'stay', label: 'Where you’d like to stay', type: 'text' },
            { id: 'must', label: 'Must be in the plan', type: 'long' },
            { id: 'skip', label: 'Leave out', type: 'long' },
          ],
          waitHours: 24,
          failed: 'skip',
        },
        {
          id: 'plan',
          title: 'Plan the days',
          do: 'agent',
          instructions: `Plan a {{calendar.count}}-day trip to {{destination}}, from {{calendar.first}} to {{calendar.last}}, from the research below. Check on the web what it leaves open about the places you put in the plan (their opening days and hours on those dates, what to book), and keep to what you find.

The days:
{{calendar.dates}}

{{#travelers}}Travelers: {{travelers}}
{{/travelers}}{{#budget}}Budget: {{budget}}
{{/budget}}{{#me.currency}}Their own currency, where the budget names none: {{me.currency}}
{{/me.currency}}{{#me.units}}Units: {{me.units}}
{{/me.units}}{{#interests}}What they enjoy: {{interests}}
{{/interests}}Pace: {{pace}}
{{#choices.stay}}Where they want to stay: {{choices.stay}}
{{/choices.stay}}{{#choices.must}}Must be in the plan: {{choices.must}}
{{/choices.must}}{{#choices.skip}}Leave out: {{choices.skip}}
{{/choices.skip}}
What is on:
{{whats_on.events}}
Public holidays: {{whats_on.holidays}}
Closures: {{whats_on.closures}}

Weather: {{weather.summary}} {{weather.temperatures}} {{weather.rain}}

Areas to stay in:
{{places.areas}}

Places to visit:
{{places.sights}}

Getting in: {{transport.arrival}}
Getting around: {{transport.around}}

How to plan:
- Keep each day to one or two areas, so the distances are short; give rough travel times and how to get around (on foot, transit, car).
- Put each place on a day it is open: mind each date's weekday, the holidays and the closures.
- Plan the meals too: a specific place or a good area to eat, within the budget.
- Match the pace: relaxed means two or three things a day with time to wander; packed fits more in. Suit it to the travelers (children, mobility, interests).
- Say what should be booked ahead, and how far ahead.
- Estimate the costs in the local currency as numbers (a low and a high for each item); the total is added up after.
- Give the travelers' own currency as home (the one the budget is in, else their own above) when it is not the local one, with the rate.
- Give each day's area its latitude and longitude (its centre, as a map gives them), for the trip's map.
- Name each day's main sight by its own name (or its area, on a day without one), for the day's picture.
Hand in one row of the itinerary per day, in order.`,
          outputs: [
            { id: 'overview', label: 'Overview', type: 'markdown', required: true, description: 'The trip in a few sentences: the idea of the plan, where to stay, the weather to expect' },
            {
              id: 'itinerary',
              label: 'Day by day',
              type: 'table',
              required: true,
              columns: [
                { id: 'day', label: 'Day', type: 'number' },
                { id: 'area', label: 'Area', type: 'text' },
                { id: 'sight', label: 'Main sight', type: 'text', description: 'By its own name, for the day’s picture' },
                { id: 'morning', label: 'Morning', type: 'text' },
                { id: 'afternoon', label: 'Afternoon', type: 'text' },
                { id: 'evening', label: 'Evening', type: 'text' },
                { id: 'lat', label: 'Latitude', type: 'number', description: 'Of the day’s area' },
                { id: 'lng', label: 'Longitude', type: 'number', description: 'Of the day’s area' },
              ],
            },
            { id: 'book_ahead', label: 'Book ahead', type: 'list', description: 'What to book, and how far ahead' },
            {
              id: 'costs',
              label: 'Costs',
              type: 'table',
              description: 'Each item with a low and a high estimate, in the local currency',
              columns: [{ id: 'item', label: 'Item', type: 'text' }, { id: 'low', label: 'Low', type: 'number' }, { id: 'high', label: 'High', type: 'number' }, { id: 'note', label: 'Note', type: 'text' }],
            },
            { id: 'currency', label: 'Currency', type: 'text', description: 'The local currency’s code, like EUR' },
            { id: 'home', label: 'Travelers’ currency', type: 'text', description: 'The travelers’ own currency’s code, only when the budget is clearly in a different one' },
            { id: 'rate', label: 'Rate', type: 'number', description: 'What one of the local currency is worth in the travelers’ own, when that is given' },
            { id: 'tips', label: 'Tips', type: 'list', description: 'Getting in from the airport or station, transport passes, money, safety, and what to pack for the weather' },
          ],
        },
        {
          id: 'lookups',
          title: 'Look up the places and the rate',
          do: 'parallel',
          branches: [
            [
              {
                id: 'geo',
                title: 'Find where each day’s area is',
                do: 'code',
                language: 'javascript',
                seconds: 60,
                with: { stops: '{{plan.itinerary}}', destination: '{{destination}}' },
                code:
                  LIST +
                  BODY +
                  String.raw`// Each day's area looked up instead of taken from the model's memory: the destination first (to tell places of the
// same name apart), then Open-Meteo's search for the area, taking the result nearest the destination, and when that
// finds none, OpenStreetMap's search for "area, destination" (the engine spaces those calls as OpenStreetMap asks).
// A day whose area neither finds is left out, and keeps the model's own latitude and longitude.
const UA = 'Hydor (+https://github.com/algoprog/hydor)';
const plain = (s) => String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const km = (a, b) => Math.hypot((a.lat - b.lat) * 111, (a.lng - b.lng) * 111 * Math.cos((((a.lat + b.lat) / 2) * Math.PI) / 180));
const good = (lat, lng) => isFinite(lat) && isFinite(lng) && lat !== 0 && lng !== 0 && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
const dest = String(input.destination || '').trim();
const meteo = async (name) => {
  try {
    const r = await ctx.tool('http_request', { url: 'https://geocoding-api.open-meteo.com/v1/search?count=10&language=en&format=json&name=' + encodeURIComponent(name) }, { title: 'Look up ' + name });
    return ((bodyOf(r) || {}).results || []).map((p) => ({ lat: Number(p.latitude), lng: Number(p.longitude), region: [p.admin1, p.admin2, p.country].filter(Boolean).join(' ') })).filter((p) => good(p.lat, p.lng));
  } catch (e) {
    return [];
  }
};
const osm = async (q) => {
  try {
    const r = await ctx.tool('http_request', { url: 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=en&q=' + encodeURIComponent(q), headers: { 'User-Agent': UA } }, { title: 'Look up ' + q });
    const hit = (bodyOf(r) || [])[0];
    return hit && good(Number(hit.lat), Number(hit.lon)) ? { lat: Number(hit.lat), lng: Number(hit.lon) } : null;
  } catch (e) {
    return null;
  }
};
const after = plain(dest.split(',').slice(1).join(' ')).split(/[^a-z]+/).filter((w) => w.length > 2);
const first = (await meteo(dest.split(',')[0].trim())).filter((p) => !after.length || after.some((w) => plain(p.region).includes(w)));
const anchor = dest ? first[0] || (await osm(dest)) : null;
const words = plain(dest).split(/[^a-z]+/).filter((w) => w.length > 3);
const find = async (area) => {
  const name = area.split(/\s*(?:&|\/|,|;| and | – | - )\s*/)[0] || area;
  const found = await meteo(name);
  if (anchor) {
    const near = found.map((p) => Object.assign({ d: km(p, anchor) }, p)).filter((p) => p.d <= 250).sort((a, b) => a.d - b.d)[0];
    if (near) return { lat: near.lat, lng: near.lng };
  } else {
    const hit = found.find((p) => words.some((w) => plain(p.region).includes(w)));
    if (hit) return { lat: hit.lat, lng: hit.lng };
  }
  const o = await osm(name + (dest ? ', ' + dest : ''));
  return o && (!anchor || km(o, anchor) <= 1000) ? o : null;
};
const stops = rows(input.stops).filter((r) => Number(r.day) > 0);
const areas = [...new Set(stops.map((r) => String(r.area || '').trim()).filter(Boolean))].slice(0, 21);
const where = new Map();
for (let i = 0; i < areas.length; i += 3) await Promise.all(areas.slice(i, i + 3).map(async (a) => where.set(a, await find(a))));
const places = stops.map((r) => {
  const w = where.get(String(r.area || '').trim());
  return { day: Number(r.day), area: String(r.area || ''), lat: w ? w.lat : null, lng: w ? w.lng : null, found: !!w };
});
return { places, found: places.filter((p) => p.found).length };`,
                outputs: [
                  { id: 'places', label: 'Where each day’s area is', type: 'table', columns: [{ id: 'day', label: 'Day', type: 'number' }, { id: 'area', label: 'Area', type: 'text' }, { id: 'lat', label: 'Latitude', type: 'number' }, { id: 'lng', label: 'Longitude', type: 'number' }, { id: 'found', label: 'Looked up', type: 'yesno' }] },
                  { id: 'found', label: 'Found', type: 'number' },
                ],
                failed: 'agent',
              },
            ],
            [
              {
                id: 'fx',
                title: 'Get the exchange rate',
                do: 'code',
                language: 'javascript',
                with: { currency: '{{plan.currency}}', home: '{{plan.home}}', rate: '{{plan.rate}}' },
                code:
                  BODY +
                  String.raw`// What one of the local currency is worth in the travelers' own, as today's rate from Frankfurter (the European
// Central Bank's daily rates, free, no key) when the two currencies differ; else the figure the plan gave from memory.
const from = String(input.currency || '').trim().toUpperCase();
const to = String(input.home || '').trim().toUpperCase();
const own = Number(input.rate);
if (/^[A-Z]{3}$/.test(from) && /^[A-Z]{3}$/.test(to) && from !== to) {
  try {
    const b = bodyOf(await ctx.tool('http_request', { url: 'https://api.frankfurter.dev/v2/rate/' + from.toLowerCase() + '/' + to.toLowerCase() }, { title: 'Get the rate of ' + from + ' to ' + to }));
    const v = b ? Number(b.rate) : NaN;
    if (isFinite(v) && v > 0) return { rate: v, date: String(b.date || '').slice(0, 10), source: 'Frankfurter' };
  } catch (e) {}
}
return { rate: isFinite(own) && own > 0 ? own : 0, date: '', source: isFinite(own) && own > 0 ? 'the plan' : '' };`,
                outputs: [
                  { id: 'rate', label: 'Rate', type: 'number' },
                  { id: 'date', label: 'Its day', type: 'date' },
                  { id: 'source', label: 'Where it is from', type: 'text' },
                ],
                failed: 'agent',
              },
            ],
          ],
        },
        { id: 'media', title: 'Find a picture for each day', do: 'tool', tool: 'find_media', with: { items: '{{plan.itinerary}}', name: 'sight', kind: 'in {{destination}}' }, failed: 'skip' },
        {
          id: 'assemble',
          title: 'Put the plan together',
          do: 'code',
          language: 'javascript',
          with: { dates: '{{calendar.dates}}', itinerary: '{{plan.itinerary}}', media: '{{media.data}}', costs: '{{plan.costs}}', currency: '{{plan.currency}}', home: '{{plan.home}}', rate: '{{fx.rate}}', rate_day: '{{fx.date}}', rate_from: '{{fx.source}}', geo: '{{geo.places}}' },
          code:
            LIST +
            SAY +
            String.raw`// The day-by-day table on the trip's own dates, each day with its main sight's picture, and the budget with its total
// added up (in the travelers' own currency too, when the plan gives a rate); numbers and words in the run's language.
const dates = rows(input.dates);
// The pictures came in the order of the itinerary's rows, as it was handed in.
const all = list(input.itinerary);
const plan = rows(all);
const media = list(input.media && input.media.items);
// A day's picture when it is a photo: a drawing (a map of where it is, a flag, a crest) is left out.
const pictureOf = (r) => {
  const m = media[all.indexOf(r)];
  const src = m && typeof m === 'object' ? String(m.picture || '') : '';
  let file = '';
  try {
    file = decodeURIComponent(new URL(src).pathname.split('/').pop());
  } catch (e) {}
  const drawn = /\.svg\b|(^|[_\-\s(])(map|maps|locator|location|flag|coat_of_arms|emblem|seal|dimos)([_\-\s.)]|$)/i.test(file);
  return file && !drawn && /^https?:\/\/\S+$/.test(src) ? src : null;
};
const days = dates.map((d, i) => {
  const r = plan.find((x) => Number(x.day) === Number(d.day)) || plan[i] || {};
  return { day: d.day, date: d.date, area: r.area || '', sight: r.sight || '', morning: r.morning || '', afternoon: r.afternoon || '', evening: r.evening || '', picture: pictureOf(r) };
});
const num = (v) => {
  const n = Number(String(v === null || v === undefined ? '' : v).replace(/[^\d.\-]/g, ''));
  return isFinite(n) ? n : 0;
};
const nf = (() => {
  try {
    return new Intl.NumberFormat((ctx.locale && ctx.locale.lang) || 'en');
  } catch (e) {
    return new Intl.NumberFormat('en-US');
  }
})();
const money = (n, c) => nf.format(Math.round(n)) + (c ? ' ' + c : '');
const range = (a, b, c) => (b > a ? money(a, '') + '–' + money(b, c) : money(a, c));
const cur = String(input.currency || '').trim();
let low = 0;
let high = 0;
const budget = rows(input.costs)
  .filter((c) => c.item)
  .map((c) => {
    const a = num(c.low);
    const b = Math.max(num(c.high), a);
    low += a;
    high += b;
    return { item: String(c.item), estimate: range(a, b, cur) + (c.note ? ' (' + c.note + ')' : '') };
  });
const rate = num(input.rate);
const home = String(input.home || '').trim();
// Said with the rate and whose day it is, so a figure from a past day or from the plan's memory is not taken for today's.
const TOTAL = { en: 'Total', de: 'Gesamt', es: 'Total', fr: 'Total', pt: 'Total', el: 'Σύνολο', ja: '合計', zh: '合计' };
const ABOUT = { en: 'about', de: 'etwa', es: 'unos', fr: 'environ', pt: 'cerca de', el: 'περίπου', ja: '約', zh: '约' };
const LIVE = { en: ' at 1 {c} = {r} {h}, the rate of {d}', de: ' bei 1 {c} = {r} {h}, Kurs vom {d}', es: ' a 1 {c} = {r} {h}, el cambio del {d}', fr: ' à 1 {c} = {r} {h}, le taux du {d}', pt: ' a 1 {c} = {r} {h}, a cotação de {d}', el: ' με 1 {c} = {r} {h}, η ισοτιμία της {d}', ja: ' 1 {c} = {r} {h}、{d}のレート', zh: ' 按 1 {c} = {r} {h}，{d} 的汇率' };
const OWN = { en: ' at 1 {c} = {r} {h}, the planner’s own figure, not a live rate', de: ' bei 1 {c} = {r} {h}, ein eigener Schätzwert des Planers, kein aktueller Kurs', es: ' a 1 {c} = {r} {h}, una cifra propia del planificador, no un cambio en vivo', fr: ' à 1 {c} = {r} {h}, une estimation du planificateur, pas un taux en direct', pt: ' a 1 {c} = {r} {h}, um valor do próprio planejador, não uma cotação ao vivo', el: ' με 1 {c} = {r} {h}, εκτίμηση του προγραμματιστή, όχι ισοτιμία πραγματικού χρόνου', ja: ' 1 {c} = {r} {h}、プランナー自身の推定値で、実際のレートではありません', zh: ' 按 1 {c} = {r} {h}，规划器自己的估算，并非实时汇率' };
const rateIs = () => fill(say(input.rate_from === 'Frankfurter' && input.rate_day ? LIVE : OWN), { c: cur, r: new Intl.NumberFormat(lang, { maximumFractionDigits: 4 }).format(rate), h: home, d: input.rate_day });
if (budget.length) budget.push({ item: say(TOTAL), estimate: range(low, high, cur) + (rate > 0 && home && home !== cur ? ' (' + say(ABOUT) + ' ' + range(low * rate, high * rate, home) + rateIs() + ')' : '') });
// The days' areas on the map: where the look-up found each (the model's own figure only where it found none), those
// with a place on Earth; one is left out only when it is far (over 400 km) from every other, so a road trip, whose
// stops are far from the middle but near each other, keeps them all.
const geo = rows(input.geo);
const at = days.map((d, i) => {
  const r = plan.find((x) => Number(x.day) === Number(d.day)) || plan[i] || {};
  const g = geo.find((x) => Number(x.day) === Number(d.day) && x.found);
  const lat = g ? Number(g.lat) : Number(r.lat);
  const lng = g ? Number(g.lng) : Number(r.lng);
  return { day: d.day, date: d.date, area: d.area, lat, lng };
}).filter((s) => r0(s.lat, 90) && r0(s.lng, 180));
function r0(v, most) {
  return v !== 0 && isFinite(v) && Math.abs(v) <= most;
}
const apart = (a, b) => Math.hypot((a.lat - b.lat) * 111, (a.lng - b.lng) * 111 * Math.cos((((a.lat + b.lat) / 2) * Math.PI) / 180));
return { days, budget, stops: at.filter((s) => at.length < 2 || at.some((o) => o !== s && apart(s, o) <= 400)) };`,
          outputs: [
            { id: 'days', label: 'Day by day', type: 'table', columns: TRIP_DAYS },
            { id: 'budget', label: 'Budget', type: 'table', columns: [{ id: 'item', label: 'Item', type: 'text' }, { id: 'estimate', label: 'Estimate', type: 'text' }] },
            { id: 'stops', label: 'On the map', type: 'table', columns: TRIP_STOPS },
          ],
          failed: 'agent',
        },
      ],
      // The research's own findings go straight from the early steps that make them, so each shows as soon as its step ends.
      outputs: {
        overview: '{{plan.overview}}',
        days: '{{assemble.days}}',
        book_ahead: '{{plan.book_ahead}}',
        budget: '{{assemble.budget}}',
        tips: '{{plan.tips}}',
        stops: '{{assemble.stops}}',
        weather: '{{weather.summary}}',
        temperatures: '{{weather.temperatures}}',
        rain: '{{weather.rain}}',
        pack: '{{weather.pack}}',
        events: '{{whats_on.events}}',
        holidays: '{{whats_on.holidays}}',
        closures: '{{whats_on.closures}}',
        arrival: '{{transport.arrival}}',
        around: '{{transport.around}}',
      },
    },
    answer: [
      { id: 'overview', label: 'Overview', type: 'markdown', required: true, description: 'The trip in a few sentences: the idea of the plan, where to stay, the weather to expect' },
      { id: 'days', label: 'Day by day', type: 'table', required: true, columns: TRIP_DAYS },
      { id: 'book_ahead', label: 'Book ahead', type: 'list', description: 'What to book, and how far ahead' },
      {
        id: 'budget',
        label: 'Budget',
        type: 'table',
        columns: [
          { id: 'item', label: 'Item', type: 'text' },
          { id: 'estimate', label: 'Estimate', type: 'text' },
        ],
      },
      { id: 'tips', label: 'Tips', type: 'list' },
      { id: 'stops', label: 'On the map', type: 'table', description: 'Each day’s area, with where it is', columns: TRIP_STOPS },
      { id: 'weather', label: 'The weather', type: 'text', description: 'What to expect on the trip’s dates, in a sentence or two' },
      { id: 'temperatures', label: 'Temperatures', type: 'text' },
      { id: 'rain', label: 'Rain', type: 'text' },
      { id: 'pack', label: 'What to pack', type: 'list' },
      { id: 'events', label: 'What is on', type: 'table', description: 'Events and festivals within the dates, each with when', columns: TRIP_EVENTS },
      { id: 'holidays', label: 'Public holidays', type: 'list' },
      { id: 'closures', label: 'Closures and works', type: 'list' },
      { id: 'arrival', label: 'Getting in', type: 'text' },
      { id: 'around', label: 'Getting around', type: 'text', description: 'Passes, tickets and what they cost' },
    ],
    examples: [
      { id: 'lisbon-in-spring', name: 'Lisbon in spring', inputs: { destination: 'Lisbon', start: '2027-04-12', days: 4, travelers: 'Two adults', interests: 'Food markets, viewpoints, tiles' }, checks: ['{{answer.days}} is not empty', '{{answer.budget}} is not empty', '{{answer.weather}} is not empty', '{{answer.around}} is not empty', '{{media.data.pictures}} > 0'] },
      { id: 'a-family-trip', name: 'A relaxed family trip', inputs: { destination: 'Copenhagen', start: '2027-07-05', days: 3, travelers: 'Two adults and a six-year-old', pace: 'Relaxed' }, checks: ['{{calendar.count}} = 3'] },
    ],
  },
  {
    id: 'compare-products',
    name: 'Compare products',
    icon: 'scale',
    color: 'orange',
    category: 'Shopping',
    // The comparison is read by the person: in their language (the product names, prices and links stay as the shops write them).
    language: 'person',
    description: 'Current prices, independent reviews and known problems, weighed against what matters to you, with a clear pick.',
    fields: [
      { id: 'products', label: 'What to compare', type: 'long', required: true, placeholder: 'Name the products, one per line, or describe what you need: e.g. a quiet dishwasher under $900' },
      { id: 'needs', label: 'What matters to you', type: 'long', required: true, placeholder: 'e.g. Quiet, reliable, fits a 60 cm space, enough for a family of four' },
      { id: 'budget', label: 'Budget', type: 'text' },
      { id: 'region', label: 'Where you’ll buy', type: 'text', placeholder: 'e.g. Germany, or online in the US', help: 'Prices come from shops there, in its currency; left empty, from the country of your time zone', from: 'me.country' },
      { id: 'choose', label: 'Let me pick which ones to compare', type: 'yesno', help: 'When you describe a need, the run waits for you to pick from the options it finds', remember: true },
    ],
    prompt: '',
    flow: {
      steps: [
        {
          id: 'understand',
          title: 'Understand what you need',
          do: 'model',
          instructions: `Someone wants help choosing between products. Read what they wrote.

What to compare: {{products}}
What matters to them: {{needs}}
{{#budget}}Budget: {{budget}}
{{/budget}}{{#region}}Buying in: {{region}}
{{/region}}Their time zone: {{timezone}}

- named: yes when they named the products to compare (brand and model), no when they described a need or a kind of product instead ("the best phones", "a quiet dishwasher under €900").
- products: the products they named, each as exactly as it can be told apart (brand and model); none when they described a need.
- kind: what kind of product they are, in a word or two in English (headphones, a dishwasher): it only finds their pictures.
- criteria: one criterion for each thing that matters to them, as they name it (one to six), each weighted from 1 (nice to have) to 5 (a must), with what a good score looks like. Add none they did not ask for, except value for money within their budget when they gave one.
- market: the country they will buy in: the one they gave (a two-letter code such as GR or DE is a country's ISO code: write its name); else one their words show (a currency, a shop, a city); else the country of their time zone; empty when none of these tells.
- market_code: that country's two-letter ISO code (GR, DE, JP); empty when there is no market.
- currency: that country's currency, as its code (USD, EUR, GBP).
- query: when they described a need, a web search query for the strongest current options, as reviewers who test them rate them, in the language those reviews are written in (English for products sold worldwide, the country's own language for local ones); today is {{today}}, so put the year in it, and keep the brands or kinds they mention.`,
          outputs: [
            { id: 'named', label: 'Products named', type: 'yesno', required: true },
            { id: 'products', label: 'Products', type: 'list' },
            { id: 'kind', label: 'What they are', type: 'text', description: 'The kind of product, in a word or two' },
            {
              id: 'criteria',
              label: 'Criteria',
              type: 'table',
              required: true,
              columns: [{ id: 'criterion', label: 'Criterion', type: 'text' }, { id: 'weight', label: 'Weight', type: 'number' }, { id: 'good', label: 'What good looks like', type: 'text' }],
            },
            { id: 'market', label: 'Where they’ll buy', type: 'text', description: 'A country, or empty' },
            { id: 'market_code', label: 'Its country code', type: 'text', description: 'Two letters: GR, DE, JP; or empty' },
            { id: 'currency', label: 'Currency', type: 'text', description: 'Its code: USD, EUR, GBP' },
            { id: 'query', label: 'Search for options', type: 'text' },
          ],
        },
        {
          id: 'find',
          title: 'A need, not products?',
          do: 'decide',
          rule: '{{understand.named}} = no',
          then: [
            { id: 'options_search', title: 'Search for the options', do: 'tool', tool: 'web_search', with: { query: '{{understand.query}}', k: 10 }, failed: 'agent' },
            {
              id: 'options',
              title: 'Pick the strongest options',
              do: 'model',
              instructions: `From the search results below, pick the three to six strongest options on sale now for this need, each as its brand and exact model, preferring those that independent reviewers who test them rate well. Cover the range the person asks for (the brands or kinds they mention), leave out models a newer one has replaced, and keep within their budget when they gave one. Today is {{today}}.

The need: {{products}}
What matters: {{needs}}
{{#budget}}Budget: {{budget}}
{{/budget}}{{#understand.market}}Buying in: {{understand.market}}
{{/understand.market}}
{{options_search.text}}`,
              outputs: [
                { id: 'products', label: 'Products', type: 'list', required: true, description: 'Each as its brand and exact model' },
                { id: 'why', label: 'Why each', type: 'table', description: 'Why each is among the strongest, in one short line', columns: [{ id: 'product', label: 'Product', type: 'text' }, { id: 'why', label: 'Why', type: 'text' }] },
              ],
            },
            {
              id: 'pick',
              title: 'Ask which to compare',
              do: 'ask',
              if: someoneThere('choose'),
              question: 'These look like the strongest options for you:\n\n{{options.why}}\n\nUntick any to leave out, and add others if you like.',
              fields: [
                { id: 'products', label: 'Compare these', type: 'choice', multi: true, options: ['{{options.products}}'], default: '{{options.products}}', help: 'Untick the ones to leave out' },
                { id: 'more', label: 'Anything to add or change', type: 'text', placeholder: 'e.g. add the OnePlus 15, or include Chinese brands' },
              ],
              waitHours: 24,
              failed: 'skip',
            },
            {
              id: 'wanted',
              title: 'Read your answer',
              do: 'model',
              if: '{{pick.more}} is not empty',
              instructions: `Someone is choosing which products to compare ({{understand.kind}}). The run found these options:
{{options.why}}

They kept these ticked:
{{pick.products}}

And they wrote: “{{pick.more}}”

- products: the products to compare, following what they wrote: start from the ones they kept ticked (all of the options when they kept none), leave out those they say to leave out, and add those they name, each as its brand and exact model. Only products' names: never their words themselves ("all", "including Chinese phones").
- find: when they ask for more of a kind the list does not have without naming models ("include Chinese brands", "something cheaper", "a foldable one"), a web search query for the strongest current ones of that kind, with the year (today is {{today}}); empty otherwise.`,
              outputs: [
                { id: 'products', label: 'Products', type: 'list', description: 'Each as its brand and exact model' },
                { id: 'find', label: 'Search for more', type: 'text', description: 'A web search query, or empty' },
              ],
              failed: 'skip',
            },
            {
              id: 'extra',
              title: 'More of a kind you asked for?',
              do: 'decide',
              rule: '{{wanted.find}} is not empty',
              then: [
                { id: 'more_search', title: 'Search for more options', do: 'tool', tool: 'web_search', with: { query: '{{wanted.find}}', k: 8 }, failed: 'skip' },
                {
                  id: 'more',
                  title: 'Pick the ones you asked for',
                  do: 'model',
                  instructions: `From the search results below, pick the two strongest options on sale now that fit this request (three when it is broad), each as its brand and exact model, preferring those independent reviewers rate well; today is {{today}}. Leave out any already in this list, and give none when the results name none:
{{wanted.products}}

The request: {{pick.more}}
What matters: {{needs}}
{{#budget}}Budget: {{budget}}
{{/budget}}
{{more_search.text}}`,
                  outputs: [{ id: 'products', label: 'Products', type: 'list', description: 'Each as its brand and exact model' }],
                  failed: 'skip',
                },
              ],
            },
          ],
        },
        {
          id: 'shortlist',
          title: 'The products to compare',
          do: 'code',
          language: 'javascript',
          with: { named: '{{understand.named}}', products: '{{understand.products}}', options: '{{options.products}}', picked: '{{pick.products}}', wanted: '{{wanted.products}}', more: '{{more.products}}', text: '{{products}}' },
          code:
            LIST +
            String.raw`// The products to compare: those named; or, for a need, the options the person kept (all of them when they kept
// none), as they changed them in words, with the ones they asked to add; each once, eight at most. Only what reads
// as a product's name: never words like "all, including Chinese phones", which once made a run compare one
// "product" of that name.
const yes = (v) => v === true || /^(yes|true)$/i.test(String(v == null ? '' : v).trim());
const NOT_A_NAME = /^(all|any|none|both|each|every|everything|the rest|rest|others?|include|including|plus|and|or|compare|only|just)\b/i;
const clean = (v) =>
  list(v)
    .map((x) => String(x && typeof x === 'object' ? x.product || x.name || '' : x).trim())
    .filter((x) => x && x.length <= 80 && x.split(/\s+/).length <= 10 && !NOT_A_NAME.test(x));
let items;
if (yes(input.named)) items = clean(input.products).length ? clean(input.products) : clean(input.text);
else if (clean(input.wanted).length) items = clean(input.wanted).concat(clean(input.more));
else items = (clean(input.picked).length ? clean(input.picked) : clean(input.options)).concat(clean(input.more));
const seen = new Set();
const key = (x) => x.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
items = items.filter((x) => !seen.has(key(x)) && seen.add(key(x))).slice(0, 8);
if (!items.length) throw new Error(yes(input.named) ? 'There is nothing to compare: name the products, one per line' : 'No products were found for this need: describe it another way, or name the products');
return { items, count: items.length };`,
          outputs: [
            { id: 'items', label: 'Products', type: 'list' },
            { id: 'count', label: 'How many', type: 'number' },
          ],
          failed: 'agent',
        },
        {
          id: 'each',
          title: 'Look into each one',
          do: 'repeat',
          over: '{{shortlist.items}}',
          atOnce: 3,
          as: 'product',
          collect: 'facts',
          steps: [
            { id: 'prices', title: 'Search for prices', do: 'tool', tool: 'web_search', with: { query: '{{product}} price{{#understand.market}} {{understand.market}}{{/understand.market}}', k: 8 }, failed: 'skip' },
            { id: 'reviews', title: 'Search for reviews', do: 'tool', tool: 'web_search', with: { query: '{{product}} review long-term reliability problems', k: 8 }, failed: 'skip' },
            {
              id: 'best',
              title: 'Pick an independent review',
              do: 'code',
              language: 'javascript',
              with: { product: '{{product}}', reviews: '{{reviews}}', prices: '{{prices}}', country: '{{understand.market_code}}' },
              code:
                HITS +
                String.raw`// The most independent review of this very model among the results (testers' and owners' reports before shops, and
// before the maker's own site; a page whose title or address names the model before one about something else), and
// the price results as lines, the shops of the buyer's own country (their domain ends as the country's) first.
const name = String(input.product || '').toLowerCase();
const brand = name.split(/\s+/)[0] || '';
const words = name.split(/[^\p{L}\p{N}+]+/u).filter((w, i) => w && !(i === 0 && w === brand));
// Shops and price-comparison sites (by their name, under any domain) and testers (by domain), of many countries: a
// local shop must not be taken for an independent review.
const SHOPS = new RegExp('(^|\\.)(' + ['amazon', 'ebay', 'walmart', 'bestbuy', 'target', 'argos', 'currys', 'johnlewis', 'mediamarkt', 'saturn', 'otto', 'fnac', 'darty', 'boulanger', 'elgiganten', 'bol', 'coolblue', 'newegg', 'bhphotovideo', 'costco', 'homedepot', 'lowes', 'aliexpress', 'temu', 'idealo', 'pricerunner',
  'geizhals', 'notebooksbilliger', 'alternate', 'cyberport', 'kaufland', 'galaxus', 'cdiscount', 'ldlc', 'rueducommerce', 'materiel', 'laptopsdirect', 'overclockers', 'very', 'tesco', 'flipkart', 'croma', 'jbhifi', 'harveynorman', 'kogan', 'officeworks', 'komplett', 'elkjop', 'prisjakt', 'kelkoo',
  'skroutz', 'bestprice', 'plaisio', 'kotsovolos', 'shopflix', 'rakuten', 'kakaku', 'yodobashi', 'biccamera', 'joshin', 'nojima', 'edion', 'ksdenki', 'pccomponentes', 'elcorteingles', 'carrefour', 'worten', 'miravia',
  'unieuro', 'eprice', 'trovaprezzi', 'euronics', 'mediaworld', 'monclick', 'kieskeurig', 'azerty', 'megekko', 'wehkamp', 'beslist', 'marktplaats', 'allegro', 'ceneo', 'morele', 'x-kom', 'komputronik', 'mediaexpert', 'neonet', 'skapiec', 'olx',
  'mercadolivre', 'mercadolibre', 'magazineluiza', 'magalu', 'americanas', 'casasbahia', 'kabum', 'buscape', 'pontofrio', 'submarino', 'shoptime', 'falabella', 'hepsiburada', 'trendyol', 'akakce', 'heureka', 'alza', 'czc', 'coupang', 'danawa', 'gmarket', 'lazada', 'shopee', 'jumia', 'noon', 'takealot'].join('|') + ')\\.[a-z.]+$');
const hostsOf = (list) => new RegExp('(^|\\.)(' + list.map((d) => d.replace(/\./g, '\\.')).join('|') + ')$');
const TESTERS = hostsOf(['rtings.com', 'which.co.uk', 'consumerreports.org', 'nytimes.com', 'techradar.com', 'tomsguide.com', 'cnet.com', 'theverge.com', 'engadget.com', 'pcmag.com', 'notebookcheck.net', 'dpreview.com', 'soundguys.com', 'whathifi.com', 'choice.com.au', 'test.de', 'tweakers.net', 'quechoisir.org', 'consumentenbond.nl', 'goodhousekeeping.com', 'reviewed.com', 'gsmarena.com', 'phonearena.com', 'androidauthority.com', 'androidcentral.com', 'dxomark.com', 'trustedreviews.com', 'expertreviews.co.uk', 'techadvisor.com', 'digitaltrends.com', 'zdnet.com', 'wired.com', 'arstechnica.com', 'tomshardware.com', '9to5google.com', '9to5mac.com', 'stuff.tv', 't3.com',
  'computerbase.de', 'chip.de', 'heise.de', 'golem.de', 'netzwelt.de', 'pcgameshardware.de', 'oekotest.de', 'frandroid.com', 'numerama.com', '01net.com', 'lesnumeriques.com', 'clubic.com', '60millions-mag.com', 'generation-nt.com',
  'insomnia.gr', 'techblog.gr', 'kepka.org', 'ekpizo.gr', 'ascii.jp', 'impress.co.jp', 'itmedia.co.jp', 'gizmodo.jp', 'mynavi.jp', 'phileweb.com', 'kakakumag.com', 'dime.jp',
  'xataka.com', 'genbeta.com', 'hardzone.es', 'adslzone.net', 'andro4all.com', 'ocu.org', 'computerhoy.com', 'hdblog.it', 'hwupgrade.it', 'tomshw.it', 'dday.it', 'altroconsumo.it', 'tuttotech.net', 'punto-informatico.it', 'smartworld.it',
  'hardware.info', 'androidplanet.nl', 'computertotaal.nl', 'pcmweb.nl', 'benchmark.pl', 'purepc.pl', 'komputerswiat.pl', 'dobreprogramy.pl', 'chip.pl', 'spidersweb.pl', 'antyweb.pl', 'telepolis.pl',
  'tecmundo.com.br', 'canaltech.com.br', 'tecnoblog.net', 'olhardigital.com.br', 'adrenaline.com.br', 'proteste.org.br', 'techtudo.com.br', 'showmetech.com.br', 'hardware.com.br',
  'tek.no', 'sweclockers.com', 'gadgets360.com', '91mobiles.com', 'techguide.com.au']);
// The buyer's own country: its shops end their domain as it does (.gr, .co.jp, .com.br; the UK's is .uk).
const cc = String(input.country || '').trim().toLowerCase().replace(/^gb$/, 'uk');
const local = (h) => /^[a-z]{2}$/.test(cc) && siteOf(h.url).endsWith('.' + cc);
const about = (h) => {
  const t = (h.title + ' ' + h.url).toLowerCase();
  return words.length ? words.filter((w) => t.includes(w)).length / words.length : 0;
};
const score = (h) => {
  const s = siteOf(h.url);
  return (TESTERS.test(s) ? 10 : 0) - (SHOPS.test(s) ? 8 : 0) - (brand.length > 2 && s.includes(brand) ? 6 : 0) + 6 * about(h) - h.rank;
};
const best = hitsOf(input.reviews).sort((a, b) => score(b) - score(a))[0];
const shops = hitsOf(input.prices)
  .sort((a, b) => (local(b) ? 1 : 0) - (local(a) ? 1 : 0) || a.rank - b.rank)
  .slice(0, 8)
  .map((h) => '- ' + h.title + ' (' + siteOf(h.url) + ', ' + h.url + (h.date ? ', ' + h.date : '') + ')' + (h.snippet ? ': ' + h.snippet : ''))
  .join('\n');
return { url: best ? best.url : '', title: best ? best.title : '', shops };`,
              outputs: [{ id: 'url', label: 'Review', type: 'url' }, { id: 'title', label: 'Its title', type: 'text' }, { id: 'shops', label: 'Prices found', type: 'markdown' }],
              failed: 'skip',
            },
            {
              id: 'review',
              title: 'Read the review',
              do: 'tool',
              tool: 'read_page',
              if: '{{best.url}} is not empty',
              with: { url: '{{best.url}}', question: 'Strengths, weaknesses, reliability and known problems of {{product}}' },
              failed: 'skip',
            },
            {
              id: 'facts',
              title: 'Sum it up and score it',
              do: 'model',
              instructions: `Sum up {{product}} for someone choosing, from the results below: today is {{today}}. Prefer independent testers and long-term owners to the maker's claims, say when something could not be confirmed, and use only what the results say about this very model.

What matters to them, with weights:
{{understand.criteria}}

Prices{{#understand.market}} in {{understand.market}}{{/understand.market}} (the shops of that country come first):
{{best.shops}}

{{#review.text}}A review ({{best.url}}):
{{review.text}}

{{/review.text}}Other reviews:
{{reviews.text}}

- found: yes when the results are about this very model; no when they are about something else, or say too little to judge it (then leave the rest empty rather than describe another product).
- product: its brand and model, as the results write it.
- price: what a shop or the maker asks for it new now{{#understand.market}} in {{understand.market}}{{/understand.market}}{{#understand.currency}}, in {{understand.currency}}{{/understand.currency}}, as the amount with its currency ("$1,199", "€1,449"); empty when the results give no such price. Never a price from another country, a used or refurbished one, or a listing site's estimate.
- shop: the shop or the maker that price is from, and the result's date ("Best Buy, 12 Nov 2026"); empty when the results do not name one.
- link: the address of that shop's or the maker's page, as written in the results.
- strengths, weaknesses: short points, a few words each, one a line.
- problems: faults that owners or testers report, one a line; empty when none were found.
- status: on sale now, or replaced by a newer model (which).
- best_for: who it suits, in a few words.
- scores: each criterion above, scored from 1 (poor) to 5 (excellent) for this product, with why in a few words; no score when the results say nothing about it.`,
              outputs: [
                { id: 'found', label: 'Found', type: 'yesno', required: true, description: 'Whether the results are about this very model' },
                { id: 'product', label: 'Product', type: 'text', required: true },
                { id: 'price', label: 'Price', type: 'text' },
                { id: 'shop', label: 'Shop', type: 'text' },
                { id: 'link', label: 'Link', type: 'text' },
                { id: 'strengths', label: 'Strengths', type: 'text' },
                { id: 'weaknesses', label: 'Weaknesses', type: 'text' },
                { id: 'problems', label: 'Known problems', type: 'text' },
                { id: 'status', label: 'Still sold', type: 'text', description: 'On sale now, or replaced by a newer model (which)' },
                { id: 'best_for', label: 'Best for', type: 'text' },
                {
                  id: 'scores',
                  label: 'Scores',
                  type: 'table',
                  columns: [{ id: 'criterion', label: 'Criterion', type: 'text' }, { id: 'score', label: 'Score', type: 'number' }, { id: 'why', label: 'Why', type: 'text' }],
                },
              ],
            },
          ],
        },
        { id: 'media', title: 'Find their pictures', do: 'tool', tool: 'find_media', with: { items: '{{each.items}}', name: 'product', page: 'link', kind: '{{understand.kind}}' }, failed: 'skip' },
        {
          id: 'score',
          title: 'Weigh them up',
          do: 'code',
          language: 'javascript',
          with: { criteria: '{{understand.criteria}}', facts: '{{each.items}}', products: '{{shortlist.items}}', media: '{{media.data}}', budget: '{{budget}}' },
          code:
            LIST +
            SAY +
            String.raw`// Each product the research found against what matters: its score out of 100 by the criteria's weights; the pick
// (within the budget when one was given); a runner-up for another priority (cheaper and nearly as good, when one
// is); and the table to compare them by, best first, each with its picture and its score on each criterion. Those
// the research found nothing reliable on are left out and named. Prices are weighed against each other only in the
// same currency.
const criteria = rows(input.criteria).filter((c) => c.criterion);
const facts = list(input.facts);
const names = list(input.products);
const media = list(input.media && input.media.items);
const no = (v) => v === false || /^(no|false)$/i.test(String(v == null ? '' : v).trim());
const amountOf = (t) => {
  const m = /\d[\d.,]*/.exec(String(t || ''));
  if (!m) return null;
  let s = m[0].replace(/[.,]$/, '');
  const dot = s.lastIndexOf('.');
  const comma = s.lastIndexOf(',');
  if (dot >= 0 && comma >= 0) s = dot > comma ? s.replace(/,/g, '') : s.replace(/\./g, '').replace(',', '.');
  else if (comma >= 0) s = /,\d{3}$/.test(s) ? s.replace(/,/g, '') : s.replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  const n = Number(s);
  return isFinite(n) && n > 0 ? n : null;
};
const CODES = 'USD|EUR|GBP|JPY|CNY|RMB|INR|KRW|AUD|CAD|NZD|CHF|SEK|NOK|DKK|PLN|CZK|HUF|RON|TRY|BRL|MXN|SGD|HKD|ZAR|AED';
const SIGNS = { $: 'USD', US$: 'USD', '€': 'EUR', '£': 'GBP', '¥': 'JPY', '₹': 'INR', '₩': 'KRW', RMB: 'CNY', A$: 'AUD', C$: 'CAD', NZ$: 'NZD', HK$: 'HKD', S$: 'SGD', R$: 'BRL' };
const currencyOf = (t) => {
  const m = new RegExp('(US\\$|A\\$|C\\$|NZ\\$|HK\\$|S\\$|R\\$|[$€£¥₹₩]|\\b(?:' + CODES + ')\\b)').exec(String(t || ''));
  return m ? SIGNS[m[1]] || m[1] : '';
};
const SHORT = new RegExp('(?:US\\$|A\\$|C\\$|NZ\\$|HK\\$|S\\$|R\\$|[$€£¥₹₩]|\\b(?:' + CODES + ')\\b)\\s?\\d[\\d.,]*|\\d[\\d.,]*\\s?(?:[€£₹₩]|\\b(?:' + CODES + ')\\b)');
const shortPrice = (t) => {
  if (t.length <= 32) return t;
  const m = SHORT.exec(t);
  return m ? m[0].trim() : t.slice(0, 30).trim() + '…';
};
const budgetText = String(input.budget || '');
const budget = (budgetText.match(/\d[\d.,]*/g) || []).map(amountOf).filter(Boolean).reduce((a, b) => Math.max(a, b), 0) || null;
const budgetCur = currencyOf(budgetText);
const weight = (c) => Math.max(1, Math.min(5, Number(c.weight) || 3));
// A score from 1 to 5, or null when the research found nothing to score it by.
const scoreOf = (s) => {
  const n = s && s.score !== null && s.score !== undefined && String(s.score).trim() !== '' ? Number(s.score) : NaN;
  return isFinite(n) ? Math.max(1, Math.min(5, Math.round(n))) : null;
};
const all = names.map((name, i) => {
  const f = facts[i] && typeof facts[i] === 'object' ? facts[i] : {};
  const given = rows(f.scores);
  const cells = criteria.map((c, j) => {
    const s = given.find((x) => String(x.criterion || '').toLowerCase() === String(c.criterion).toLowerCase()) || given[j] || {};
    return { v: scoreOf(s), why: String(s.why || '').trim() };
  });
  const price = String(f.price || '').trim();
  const amount = amountOf(price);
  const cur = currencyOf(price);
  const over = !!(budget && amount && (!budgetCur || !cur || budgetCur === cur) && amount > budget * 1.1);
  return { name: String(name), product: String(f.product || name).trim(), found: !no(f.found), total: 0, cells, price, amount, cur, over, f, m: media[i] && typeof media[i] === 'object' ? media[i] : {} };
});
const found = all.filter((r) => r.found);
const use = found.length ? found : all;
// A score not found is no zero: it counts as the middle of the others' scores on that criterion (3 when none has
// one), and shows as "?".
const middle = criteria.map((c, j) => {
  const known = use.map((r) => r.cells[j].v).filter((v) => v !== null).sort((a, b) => a - b);
  const h = Math.floor(known.length / 2);
  return !known.length ? 3 : known.length % 2 ? known[h] : (known[h - 1] + known[h]) / 2;
});
for (const r of all) {
  let got = 0;
  let most = 0;
  criteria.forEach((c, j) => {
    got += weight(c) * (r.cells[j].v === null ? middle[j] : r.cells[j].v);
    most += weight(c) * 5;
  });
  r.total = most ? Math.round((100 * got) / most) : 0;
}
const missing = found.length ? all.filter((r) => !r.found).map((r) => r.name) : [];
const sameCur = (a, b) => !a.cur || !b.cur || a.cur === b.cur;
const ranked = use.slice().sort((a, b) => (a.over ? 1 : 0) - (b.over ? 1 : 0) || b.total - a.total || (a.amount && b.amount && sameCur(a, b) ? a.amount - b.amount : 0));
const top = ranked[0];
const next = ranked[1];
const cheaper = ranked
  .slice(1)
  .filter((r) => !r.over && r.amount && top && top.amount && sameCur(r, top) && r.amount < top.amount * 0.9 && r.total >= top.total - 15)
  .sort((a, b) => a.amount - b.amount)[0];
const runner = cheaper || next;
const cell = (t) => String(t).replace(/\|/g, '/').replace(/\s*\n\s*/g, ' ');
const PRODUCT = { en: 'Product', de: 'Produkt', es: 'Producto', fr: 'Produit', pt: 'Produto', el: 'Προϊόν', ja: '製品', zh: '产品' };
const SCORE = { en: 'Score', de: 'Punkte', es: 'Puntuación', fr: 'Note', pt: 'Pontuação', el: 'Βαθμός', ja: 'スコア', zh: '得分' };
const UNKNOWN = { en: '? Not found: counted as the middle of the others’ scores.', de: '? Nicht gefunden: zählt als Mittelwert der anderen Bewertungen.', es: '? No encontrado: cuenta como el punto medio de las demás puntuaciones.', fr: '? Introuvable : compté comme le milieu des autres notes.', pt: '? Não encontrado: conta como o meio das outras pontuações.', el: '? Δεν βρέθηκε: λογίζεται ως το μέσο των βαθμών των άλλων.', ja: '? 見つからず：他の評価の中間として計算しています。', zh: '? 未找到：按其他产品得分的中间值计算。' };
const OVER = { en: 'Over your budget', de: 'Über deinem Budget', es: 'Por encima de tu presupuesto', fr: 'Au-dessus de votre budget', pt: 'Acima do seu orçamento', el: 'Πάνω από τον προϋπολογισμό σας', ja: '予算オーバー', zh: '超出预算' };
const PROBLEM = { en: 'Known problem', de: 'Bekanntes Problem', es: 'Problema conocido', fr: 'Problème connu', pt: 'Problema conhecido', el: 'Γνωστό πρόβλημα', ja: '既知の問題', zh: '已知问题' };
const MISSING = { en: 'not found', de: 'nicht gefunden', es: 'no encontrado', fr: 'introuvable', pt: 'não encontrado', el: 'δεν βρέθηκε', ja: '見つからず', zh: '未找到' };
const matrix = criteria.length
  ? [
      '| ' + say(PRODUCT) + ' | ' + criteria.map((c) => cell(c.criterion) + ' (×' + weight(c) + ')').join(' | ') + ' | ' + say(SCORE) + ' |',
      '|' + ' --- |'.repeat(criteria.length + 2),
      ...ranked.map((r) => '| ' + cell(r.product) + ' | ' + r.cells.map((c) => (c.v === null ? '?' : c.v)).join(' | ') + ' | ' + r.total + ' |'),
    ].join('\n') + (ranked.some((r) => r.cells.some((c) => c.v === null)) ? '\n\n' + say(UNKNOWN) : '')
  : '';
const link = (v) => {
  const s = String(v || '').trim();
  return /^https?:\/\/\S+$/.test(s) ? s : null;
};
const lines = (v) => list(v).map((x) => String(x).trim()).filter(Boolean);
const comparison = ranked.map((r) => ({
  product: r.product,
  score: r.total,
  coverage: criteria.length ? r.cells.filter((c) => c.v !== null).length + '/' + criteria.length : '',
  price: shortPrice(r.price),
  shop: String(r.f.shop || '').trim(),
  strengths: lines(r.f.strengths).join('\n'),
  weaknesses: [...(r.over ? [say(OVER)] : []), ...lines(r.f.weaknesses), ...lines(r.f.problems).map((p) => say(PROBLEM) + ': ' + p)].join('\n'),
  best_for: String(r.f.best_for || '').trim(),
  scores: criteria.map((c, j) => c.criterion + ': ' + (r.cells[j].v === null ? say(MISSING) : r.cells[j].v + '/5') + (r.cells[j].why ? ' — ' + r.cells[j].why : '')).join('\n'),
  link: link(r.f.link),
  picture: link(r.m.picture),
}));
return {
  matrix,
  pick: top ? top.product : '',
  runner_up: runner && runner !== top ? runner.product : '',
  runner_up_why: runner && runner === cheaper ? 'cheaper, and nearly as good' : 'the next best overall',
  close: !!(top && next && top.total - next.total < 5),
  several: ranked.length > 1,
  count: ranked.length,
  missing: missing.join(', '),
  status: ranked.filter((r) => r.f.status).map((r) => '- ' + r.product + ': ' + String(r.f.status).trim()).join('\n'),
  comparison,
};`,
          outputs: [
            { id: 'matrix', label: 'Scores', type: 'markdown' },
            { id: 'pick', label: 'Best score', type: 'text' },
            { id: 'runner_up', label: 'Runner-up', type: 'text' },
            { id: 'runner_up_why', label: 'Why the runner-up', type: 'text' },
            { id: 'close', label: 'Close call', type: 'yesno' },
            { id: 'several', label: 'More than one', type: 'yesno' },
            { id: 'count', label: 'How many', type: 'number' },
            { id: 'missing', label: 'Too little found on', type: 'text' },
            { id: 'status', label: 'Still sold', type: 'markdown' },
            { id: 'comparison', label: 'Comparison', type: 'table', columns: COMPARE_COLUMNS },
          ],
          failed: 'agent',
        },
        {
          id: 'verdict',
          title: 'Make the call',
          do: 'model',
          instructions: `Write the call for someone choosing between these products. {{score.pick}} has the best score{{#score.runner_up}}, and {{score.runner_up}} is the runner-up ({{score.runner_up_why}}){{/score.runner_up}}.{{#score.close}} It is a close call: the top two are within five points of each other.{{/score.close}}{{^score.several}} Only this one product was compared: say so plainly, and judge it against what matters to them rather than calling it the best of its kind.{{/score.several}} Be honest about what could not be confirmed, and use only what was found below.

What matters to them: {{needs}}
{{#budget}}Budget: {{budget}}
{{/budget}}{{#understand.market}}Buying in: {{understand.market}}
{{/understand.market}}Criteria and their weights:
{{understand.criteria}}

Scores out of 100, weighted by what matters:
{{score.matrix}}

What was found about each:
{{score.comparison}}
{{#score.status}}
Still sold:
{{score.status}}
{{/score.status}}{{#score.missing}}
Too little was found to compare these: {{score.missing}}.
{{/score.missing}}`,
          outputs: [
            { id: 'recommendation', label: 'Recommendation', type: 'text', required: true, description: 'The pick in one sentence, and who it suits' },
            { id: 'why', label: 'Why', type: 'markdown', required: true, description: 'Why it wins against what matters to them, how close it is, and where the runner-up is better: a paragraph or two' },
            { id: 'runner_up_why', label: 'Why the runner-up', type: 'text', description: 'Who should pick the runner-up instead, in a dozen words at most (on a tighter budget, for the best zoom); empty when there is none' },
            { id: 'watch_out', label: 'Watch out for', type: 'list', description: 'Known problems, models about to be replaced, prices that vary, what could not be confirmed, and products too little was found on' },
          ],
        },
      ],
      outputs: {
        recommendation: '{{verdict.recommendation}}',
        pick: '{{score.pick}}',
        why: '{{verdict.why}}',
        runner_up: '{{score.runner_up}}',
        runner_up_why: '{{verdict.runner_up_why}}',
        comparison: '{{score.comparison}}',
        matrix: '{{score.matrix}}',
        watch_out: '{{verdict.watch_out}}',
      },
    },
    answer: [
      { id: 'recommendation', label: 'Recommendation', type: 'text', required: true, description: 'The pick, in one sentence' },
      { id: 'pick', label: 'The pick', type: 'text', description: 'The product recommended, by its name as the comparison lists it' },
      { id: 'why', label: 'Why', type: 'markdown', required: true, description: 'The reasoning, against what matters to the user, and the runner-up' },
      { id: 'runner_up', label: 'Runner-up', type: 'text', description: 'The next choice, by its name as the comparison lists it' },
      { id: 'runner_up_why', label: 'Why the runner-up', type: 'text', description: 'Who should pick the runner-up instead, in a few words' },
      { id: 'comparison', label: 'Comparison', type: 'table', required: true, columns: COMPARE_COLUMNS },
      { id: 'matrix', label: 'Scores by what matters', type: 'markdown', description: 'Each product’s score from 1 to 5 on each thing that matters, and how much each matters' },
      { id: 'watch_out', label: 'Watch out for', type: 'list' },
    ],
    examples: [
      { id: 'named-products', name: 'Two named headphones', inputs: { products: 'Sony WH-1000XM5\nBose QuietComfort Ultra', needs: 'Noise cancelling on flights, comfort, battery', budget: '$400' }, checks: ['{{answer.comparison}} is not empty', '{{answer.pick}} is not empty', '{{answer.runner_up}} is not empty', '{{media.data.pictures}} > 0'] },
      { id: 'a-need', name: 'A need, not products', inputs: { products: 'A quiet dishwasher under €900', needs: 'Quiet, reliable, fits 60 cm', region: 'Germany' }, checks: ['{{understand.named}} = no', '{{shortlist.count}} > 2', '{{answer.comparison}} is not empty'] },
    ],
  },
  {
    id: 'document-qa',
    name: 'Document Q&A',
    icon: 'file-search',
    color: 'teal',
    category: 'Work',
    tier: 'quick',
    // Answers are in the language of the question (the person's own, unless they write it in another); the quotes stay as the document writes them.
    language: 'person',
    description: 'Answers from a document you give it, each with the exact passage and where it is.',
    fields: [
      { id: 'document', label: 'Document', type: 'file', required: true, help: 'A PDF, Word document, spreadsheet or text file' },
      { id: 'questions', label: 'Your questions', type: 'long', required: true, placeholder: 'One per line' },
    ],
    prompt: '',
    flow: {
      steps: [
        { id: 'read', title: 'Read the document', do: 'tool', tool: 'read_document', with: { path: '{{document}}', limit: 1000 }, failed: 'agent' },
        {
          id: 'rest',
          title: 'Plan the rest of it',
          do: 'code',
          language: 'javascript',
          with: { first: '{{read.text}}', per: 1000 },
          code: String.raw`// Where each of the parts after the first starts, when the document is longer than one read (the first part says
// how many lines it has); fifteen parts at most.
const head = /lines (\d+)\D+(\d+) of (\d+)/.exec(String(input.first || '').split('\n')[0]);
const per = Math.max(100, Number(input.per) || 1000);
const items = [];
if (head) for (let at = Number(head[2]) + 1; at <= Number(head[3]) && items.length < 15; at += per) items.push({ offset: at });
return { items, count: items.length, lines: head ? Number(head[3]) : null };`,
          outputs: [
            { id: 'items', label: 'Parts', type: 'table', columns: [{ id: 'offset', label: 'From line', type: 'number' }] },
            { id: 'count', label: 'How many', type: 'number' },
            { id: 'lines', label: 'Lines', type: 'number' },
          ],
          failed: 'agent',
        },
        {
          id: 'more',
          title: 'Read the rest',
          do: 'repeat',
          over: '{{rest.items}}',
          atOnce: 3,
          as: 'part',
          steps: [{ id: 'part_text', title: 'Read a part', do: 'tool', tool: 'read_document', with: { path: '{{document}}', offset: '{{part.offset}}', limit: 1000 }, failed: 'skip' }],
        },
        {
          id: 'passages',
          title: 'Find the passages for each question',
          do: 'code',
          language: 'javascript',
          with: { first: '{{read.text}}', rest: '{{more.items}}', questions: '{{questions}}' },
          code:
            LIST +
            TOKENS +
            String.raw`// The document in passages of about a thousand characters, each with where it is (its page, sheet, slide or
// section, and its lines); and for each question the passages that share the most telling words with it, in the
// document's order (all of them, for a short document). Words are found in any script (Japanese and Chinese are cut
// into words by Intl.Segmenter); the English stop list and suffix stripper are used only on words of Latin letters.
const texts = [input.first, ...list(input.rest).map((r) => r && r.text)].filter(Boolean).map(String);
const lines = [];
const seen = new Set();
for (const t of texts)
  for (const l of t.split('\n')) {
    const m = /^\s*(\d+)\t(.*)$/.exec(l);
    if (m && !seen.has(m[1])) {
      seen.add(m[1]);
      lines.push({ n: Number(m[1]), text: m[2] });
    }
  }
if (!lines.length) texts.join('\n').split('\n').forEach((text, i) => lines.push({ n: i + 1, text }));
lines.sort((a, b) => a.n - b.n);
const passages = [];
let page = '';
let section = '';
let cur = null;
const flush = () => {
  if (cur && cur.text.trim()) passages.push(cur);
  cur = null;
};
for (const l of lines) {
  const h = /^#{1,6}\s+(.*)$/.exec(l.text);
  if (h) {
    flush();
    const t = h[1].trim();
    if (/^(Page|Slide) \d+/.test(t)) page = t.toLowerCase().replace(/:.*$/, '');
    else if (/^Sheet: /.test(t)) page = 'sheet ' + t.slice(7);
    else section = t;
  }
  if (!cur) cur = { from: l.n, to: l.n, page, section, text: '' };
  cur.text += (cur.text ? '\n' : '') + l.text;
  cur.to = l.n;
  if ((cur.text.length > 1000 && !l.text.trim()) || cur.text.length > 1600) flush();
}
flush();
const where = (p) => [p.page, p.section ? '“' + p.section.slice(0, 60) + '”' : '', 'lines ' + p.from + (p.to > p.from ? '–' + p.to : '')].filter(Boolean).join(', ');
const show = (p) => '[' + where(p) + ']\n' + p.text;
let questions = String(input.questions || '').split('\n').map((l) => l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim()).filter(Boolean);
if (questions.length === 1 && (questions[0].match(/[?？]/g) || []).length > 1) questions = questions[0].split(/(?<=[?？])\s*/).filter(Boolean);
questions = questions.slice(0, 15);
const STOP = new Set('the a an and or of to in on for with by at from as is are was were be been it its this that these those what which who whom whose when where why how does do did can could should would will shall may might must not no yes you we they he she them our your their there here than then so if about into over under also only any each other all more most some such'.split(' '));
const words = (t) =>
  tokens(t)
    .map((w) => w.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))
    .filter((w) => (/^[a-z0-9]+$/.test(w) ? w.length > 2 && !STOP.has(w) : w.length > 1 || /\p{Script=Han}/u.test(w)))
    .map((w) => (/^[a-z0-9]+$/.test(w) ? w.replace(/(ing|ed|es|s)$/, '') || w : w));
const docs = passages.map((p) => words(p.section + ' ' + p.text));
const df = {};
for (const d of docs) for (const w of new Set(d)) df[w] = (df[w] || 0) + 1;
const N = docs.length || 1;
const avg = docs.reduce((a, d) => a + d.length, 0) / N || 1;
const score = (q, i) => {
  const tf = {};
  for (const w of docs[i]) tf[w] = (tf[w] || 0) + 1;
  let s = 0;
  for (const w of new Set(q)) if (tf[w]) s += (Math.log(1 + (N - df[w] + 0.5) / (df[w] + 0.5)) * tf[w] * 2.2) / (tf[w] + 1.2 * (0.25 + (0.75 * docs[i].length) / avg));
  return s;
};
const short = passages.reduce((a, p) => a + p.text.length, 0) <= 8000;
const items = questions.map((question) => {
  const q = words(question);
  const best = short ? passages.map((p, i) => i) : passages.map((p, i) => ({ i, s: score(q, i) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 5).map((x) => x.i).sort((a, b) => a - b);
  return { question, context: best.map((i) => show(passages[i])).join('\n\n') || '(No part of the document shares words with this question.)' };
});
const step = Math.max(1, Math.floor(passages.length / 6));
const sample = passages.filter((p, i) => i < 3 || i % step === 0).slice(0, 9);
const heads = [...new Set(passages.map((p) => p.section).filter(Boolean))].slice(0, 40);
const outline = (heads.length ? 'Its sections: ' + heads.join('; ') + '\n\n' : '') + sample.map(show).join('\n\n');
return { items, outline, count: passages.length };`,
          outputs: [
            { id: 'items', label: 'Questions with their passages', type: 'table', columns: [{ id: 'question', label: 'Question', type: 'text' }, { id: 'context', label: 'Passages', type: 'text' }] },
            { id: 'outline', label: 'Outline', type: 'markdown' },
            { id: 'count', label: 'Passages', type: 'number' },
          ],
          failed: 'agent',
        },
        {
          id: 'both',
          title: 'Answer, and sum it up',
          do: 'parallel',
          branches: [
            [
              {
                id: 'answer',
                title: 'Answer each question',
                do: 'repeat',
                over: '{{passages.items}}',
                atOnce: 3,
                as: 'q',
                collect: 'one',
                steps: [
                  {
                    id: 'one',
                    title: 'Answer it from the passages',
                    do: 'model',
                    instructions: `Answer the question from these parts of a document alone, plainly and briefly, in the language the question is asked in (even when the document is in another). Quote the sentence or passage the answer rests on word for word, as it is written (in the document's own language: never translate a quote), and say where it is (its page, section or clause, and lines, as given in brackets before each part). If these parts do not answer it, say so (found: false) and leave the quote empty; don't fill the gap with outside knowledge or guesses.

Question: {{q.question}}

Parts of the document:
{{q.context}}`,
                    outputs: [
                      { id: 'answer', label: 'Answer', type: 'text', required: true },
                      { id: 'quote', label: 'Quote', type: 'text' },
                      { id: 'location', label: 'Where', type: 'text' },
                      { id: 'found', label: 'Answered', type: 'yesno', required: true },
                    ],
                    failed: 'skip',
                  },
                ],
              },
            ],
            [
              {
                id: 'about',
                title: 'Sum up the document',
                do: 'model',
                instructions: `Say briefly what this document is (its kind, who it is from or for, its date if it gives one) and what its main points are, from its sections and the parts of it below. Plain words, a short paragraph and a few points.

{{passages.outline}}`,
                outputs: [{ id: 'summary', label: 'About the document', type: 'markdown', required: true }],
              },
            ],
          ],
        },
        {
          id: 'tally',
          title: 'See what is answered',
          do: 'code',
          language: 'javascript',
          with: { questions: '{{passages.items}}', answers: '{{answer.items}}' },
          code:
            LIST +
            String.raw`// The answers in the questions' order, and the questions the passages did not answer.
const questions = rows(input.questions);
const got = list(input.answers);
const answers = questions.map((q, i) => {
  const a = got[i] && typeof got[i] === 'object' ? got[i] : {};
  return { question: q.question, answer: a.answer || '', quote: a.quote || '', location: a.location || '', found: a.found === true };
});
const items = answers.filter((a) => !a.found).map((a) => a.question);
return { answers, items, count: items.length };`,
          outputs: [
            {
              id: 'answers',
              label: 'Answers',
              type: 'table',
              columns: [
                { id: 'question', label: 'Question', type: 'text' },
                { id: 'answer', label: 'Answer', type: 'text' },
                { id: 'quote', label: 'Quote', type: 'text' },
                { id: 'location', label: 'Where', type: 'text' },
                { id: 'found', label: 'Answered', type: 'yesno' },
              ],
            },
            { id: 'items', label: 'Not answered', type: 'list' },
            { id: 'count', label: 'How many', type: 'number' },
          ],
          failed: 'agent',
        },
        {
          id: 'again',
          title: 'Any question not answered?',
          do: 'decide',
          rule: '{{tally.count}} > 0',
          then: [
            {
              id: 'look',
              title: 'Look through all of it',
              do: 'agent',
              instructions: `Some questions about the document {{document}} were not answered from the passages picked for them by their words. Read the whole document (all pages, tables and appendices) and answer each from it alone: plainly and briefly, in the language the question is asked in, quoting the passage the answer rests on word for word, and saying where it is (page, section or clause). If the document does not answer one, say so; don't fill the gap with outside knowledge or guesses.

The questions:
{{tally.items}}`,
              outputs: [
                {
                  id: 'answers',
                  label: 'Answers',
                  type: 'table',
                  required: true,
                  columns: [
                    { id: 'question', label: 'Question', type: 'text' },
                    { id: 'answer', label: 'Answer', type: 'text' },
                    { id: 'quote', label: 'Quote', type: 'text' },
                    { id: 'location', label: 'Where', type: 'text' },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'final',
          title: 'Put the answers together',
          do: 'code',
          language: 'javascript',
          with: { answers: '{{tally.answers}}', missing: '{{tally.items}}', again: '{{look.answers}}' },
          code:
            LIST +
            SAY +
            TOKENS +
            String.raw`// The answers, in the questions' order: the agent's for those it looked for again, each found by the words of its
// question (or by its place, when the agent answered them all).
const SAYS = { en: 'The document does not say.', de: 'Das Dokument sagt dazu nichts.', es: 'El documento no lo dice.', fr: 'Le document ne le dit pas.', pt: 'O documento não diz.', el: 'Το έγγραφο δεν το αναφέρει.', ja: '文書には書かれていません。', zh: '文件中没有说明。' };
const again = rows(input.again);
const missing = list(input.missing).map(String);
const words = (t) => new Set(tokens(t || ''));
const like = (a, b) => {
  const x = words(a);
  const y = words(b);
  let n = 0;
  for (const w of x) if (y.has(w)) n++;
  return n / Math.max(1, x.size, y.size);
};
const used = new Set();
const theirs = (question) => {
  let best = 0;
  let at = -1;
  again.forEach((x, j) => {
    const s = like(x.question, question);
    if (!used.has(j) && s > best) [best, at] = [s, j];
  });
  if (at < 0 || best < 0.5) at = again.length === missing.length && !used.has(missing.indexOf(question)) ? missing.indexOf(question) : -1;
  if (at < 0) return null;
  used.add(at);
  return again[at];
};
const answers = rows(input.answers).map((r) => {
  if (r.found) return { question: r.question, answer: r.answer, quote: r.quote, location: r.location };
  const a = theirs(r.question);
  if (a) return { question: r.question, answer: a.answer || '', quote: a.quote || '', location: a.location || '' };
  return { question: r.question, answer: r.answer || say(SAYS), quote: '', location: '' };
});
return { answers };`,
          outputs: [
            {
              id: 'answers',
              label: 'Answers',
              type: 'table',
              columns: [
                { id: 'question', label: 'Question', type: 'text' },
                { id: 'answer', label: 'Answer', type: 'text' },
                { id: 'quote', label: 'Quote', type: 'text' },
                { id: 'location', label: 'Where', type: 'text' },
              ],
            },
          ],
          failed: 'agent',
        },
      ],
      outputs: { answers: '{{final.answers}}', summary: '{{about.summary}}' },
    },
    answer: [
      {
        id: 'answers',
        label: 'Answers',
        type: 'table',
        required: true,
        columns: [
          { id: 'question', label: 'Question', type: 'text' },
          { id: 'answer', label: 'Answer', type: 'text' },
          { id: 'quote', label: 'Quote', type: 'text' },
          { id: 'location', label: 'Where', type: 'text' },
        ],
      },
      { id: 'summary', label: 'About the document', type: 'markdown', required: true },
    ],
    examples: [
      { id: 'a-lease', name: 'Questions on a lease', inputs: { document: 'lease.pdf', questions: 'When does the lease end?\nHow much notice do I need to give?' }, checks: ['{{answer.answers}} is not empty'] },
    ],
  },
  {
    id: 'meeting-actions',
    name: 'Meeting notes to actions',
    icon: 'list-checks',
    color: 'green',
    category: 'Work',
    description: 'Decisions, action items with owners and dates, open questions, and a follow-up email, from raw notes.',
    fields: [
      { id: 'notes', label: 'Notes or transcript', type: 'long', required: true, placeholder: 'Paste them here' },
      { id: 'meeting', label: 'Meeting', type: 'text', placeholder: 'e.g. Weekly product sync' },
      { id: 'date', label: 'Date', type: 'date' },
      { id: 'attendees', label: 'Who was there', type: 'text', remember: true },
      { id: 'ask_owners', label: 'Ask me who takes what nobody took', type: 'yesno', help: 'The run waits for you to name owners for the actions the notes leave without one', remember: true },
    ],
    prompt: '',
    flow: {
      steps: [
        {
          id: 'parts',
          title: 'Split the notes',
          do: 'code',
          language: 'javascript',
          with: { notes: '{{notes}}', date: '{{date}}', today: '{{today}}' },
          code: String.raw`// The notes in parts a model reads whole (about 12,000 characters each), split between lines; short notes are one part.
// And the day the meeting was (its date, else today) with its weekday, for the model to count due dates from.
const day = /^\d{4}-\d{2}-\d{2}/.exec(String(input.date || '')) || /^\d{4}-\d{2}-\d{2}/.exec(String(input.today || ''));
const base = day ? day[0] : '';
const weekday = base ? new Intl.DateTimeFormat('en', { weekday: 'long', timeZone: 'UTC' }).format(new Date(base + 'T00:00:00Z')) : '';
const parts = [];
let cur = '';
const add = (piece) => {
  if (cur && cur.length + piece.length + 1 > 12000) {
    parts.push(cur);
    cur = '';
  }
  cur += (cur ? '\n' : '') + piece;
};
for (const l of String(input.notes || '').replace(/\r\n/g, '\n').split('\n')) for (let i = 0; i < Math.max(1, l.length); i += 12000) add(l.slice(i, i + 12000));
if (cur.trim()) parts.push(cur);
return { items: parts.map((text, i) => ({ where: parts.length > 1 ? ' (part ' + (i + 1) + ' of ' + parts.length + ')' : '', text })), count: parts.length, base, weekday };`,
          outputs: [
            { id: 'items', label: 'Parts', type: 'table', columns: [{ id: 'where', label: 'Which part', type: 'text' }, { id: 'text', label: 'Text', type: 'text' }] },
            { id: 'count', label: 'How many', type: 'number' },
            { id: 'base', label: 'The meeting’s day', type: 'date' },
            { id: 'weekday', label: 'Its weekday', type: 'text' },
          ],
          failed: 'agent',
        },
        {
          id: 'extract',
          title: 'Pull out what was decided',
          do: 'repeat',
          over: '{{parts.items}}',
          atOnce: 3,
          as: 'part',
          steps: [
            {
              id: 'pull',
              title: 'Read a part',
              do: 'model',
              grounded: true,
              instructions: `Turn these meeting notes{{part.where}} into decisions and actions. Be faithful to the notes: add nothing that was not said. Write the summary, the decisions, the tasks and the open questions in the language of the notes, whatever language you are asked in.
{{#meeting}}Meeting: {{meeting}}
{{/meeting}}{{#attendees}}Attendees: {{attendees}}
{{/attendees}}
{{part.text}}

- summary: what this part of the meeting covered, in a few sentences.
- decisions: each decision that was made, one sentence each.
- actions: each action item: the task; who owns it, only when the notes say or clearly imply who (otherwise leave it empty); when it is due, in the notes' own words ("next Friday", "by the 15th"), or empty when they don't say; due: that date worked out as YYYY-MM-DD when the notes say or clearly imply one, counted from the day of the meeting{{#parts.base}} ({{parts.base}}, a {{parts.weekday}}){{/parts.base}}, empty when there is no date; and notes.
- open_questions: the open questions, and anything left unresolved.`,
              outputs: [
                { id: 'summary', label: 'Summary', type: 'markdown' },
                { id: 'decisions', label: 'Decisions', type: 'list' },
                {
                  id: 'actions',
                  label: 'Actions',
                  type: 'table',
                  columns: [
                    { id: 'task', label: 'Task', type: 'text' },
                    { id: 'owner', label: 'Owner', type: 'text' },
                    { id: 'when', label: 'When, as said', type: 'text' },
                    { id: 'due', label: 'Due date', type: 'text', description: 'YYYY-MM-DD, or empty' },
                    { id: 'notes', label: 'Notes', type: 'text' },
                  ],
                },
                { id: 'open_questions', label: 'Open questions', type: 'list' },
              ],
            },
          ],
        },
        {
          id: 'due',
          title: 'Work out the due dates',
          do: 'code',
          language: 'python',
          with: { parts: '{{extract.items}}', date: '{{date}}', today: '{{today}}' },
          code: String.raw`# Brings the parts' findings together, each once, and turns when each action is due, in the notes' own words, into a
# date: the date the model worked out from the meeting's day (YYYY-MM-DD) when it gave one, else read from the notes'
# own English words, counted from the meeting's date, or from today when it has none. "Friday" or "by Friday" is the
# coming one, "next Friday" the one in the week after; words it cannot read stay in the action's notes.
import json
import re
from datetime import date, timedelta

def items(v):
    if isinstance(v, str) and v.strip().startswith('['):
        try:
            v = json.loads(v)
        except ValueError:
            return []
    return v if isinstance(v, list) else []

def key(t):
    return re.sub(r'\W+', ' ', str(t or '').lower()).strip()

try:
    base = date.fromisoformat(str(input.get('date') or input.get('today') or '')[:10])
except ValueError:
    base = date.today()

WEEKDAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
NUMBERS = {'a': 1, 'an': 1, 'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10}

def month_end(d):
    return date(d.year + d.month // 12, d.month % 12 + 1, 1) - timedelta(days=1)

def add_months(d, n):
    y, m = divmod(d.month - 1 + n, 12)
    first = date(d.year + y, m + 1, 1)
    return min(first + timedelta(days=d.day - 1), month_end(first))

def due(words):
    t = ' ' + str(words or '').lower() + ' '
    if not t.strip():
        return None
    m = re.search(r'(\d{4})-(\d{1,2})-(\d{1,2})', t)
    if m:
        try:
            return date(int(m.group(1)), int(m.group(2)), int(m.group(3)))
        except ValueError:
            return None
    if re.search(r'\b(today|tonight|end of (the )?day|eod)\b', t):
        return base
    if 'tomorrow' in t:
        return base + timedelta(days=1)
    m = re.search(r'\bin (\d+|' + '|'.join(NUMBERS) + r') (day|week|month)s?\b', t)
    if m:
        n = int(m.group(1)) if m.group(1).isdigit() else NUMBERS[m.group(1)]
        if m.group(2) == 'day':
            return base + timedelta(days=n)
        if m.group(2) == 'week':
            return base + timedelta(weeks=n)
        return add_months(base, n)
    if re.search(r'\bnext week\b', t):
        return base + timedelta(days=7 - base.weekday())
    if re.search(r'\b(end of (the )?week|this week)\b', t):
        return base + timedelta(days=(4 - base.weekday()) % 7)
    if re.search(r'\bnext month\b', t):
        return month_end(base) + timedelta(days=1)
    if re.search(r'\b(end of (the )?month|this month)\b', t):
        return month_end(base)
    for i, name in enumerate(WEEKDAYS):
        m = re.search(r'\b(next )?' + name[:3] + '(' + name[3:] + r')?\b', t)
        if m:
            if m.group(1):
                return base + timedelta(days=7 - base.weekday() + i)
            return base + timedelta(days=(i - base.weekday()) % 7 or 7)
    names = '|'.join(MONTHS)
    m = re.search(r'\b(\d{1,2})(?:st|nd|rd|th)?(?: of)? (' + names + r')[a-z]*\b', t) or re.search(r'\b(' + names + r')[a-z]*\.? (\d{1,2})(?:st|nd|rd|th)?\b', t)
    if m:
        a, b = m.group(1), m.group(2)
        day, month = (int(a), b) if a.isdigit() else (int(b), a)
        try:
            d = date(base.year, MONTHS.index(month[:3]) + 1, day)
            return d if d >= base - timedelta(days=31) else date(base.year + 1, d.month, d.day)
        except ValueError:
            return None
    m = re.search(r'\b(?:the )?(\d{1,2})(?:st|nd|rd|th)\b', t)
    if m:
        try:
            d = base.replace(day=int(m.group(1)))
            return d if d >= base else (month_end(base) + timedelta(days=1)).replace(day=int(m.group(1)))
        except ValueError:
            return None
    return None

try:
    LANG = str(ctx.locale.lang).lower().split('-')[0]
except Exception:
    LANG = 'en'
DUE = {'en': 'Due', 'de': 'Fällig', 'es': 'Plazo', 'fr': 'Échéance', 'pt': 'Prazo', 'el': 'Προθεσμία', 'ja': '期限', 'zh': '截止'}.get(LANG, 'Due')
NOBODY = {'', 'unknown', 'tbd', 'tba', 'n/a', 'none', 'nobody', 'unassigned', '-', '?'}
seen = set()
summaries, decisions, actions, questions = [], [], [], []
for p in items(input.get('parts')):
    if not isinstance(p, dict):
        continue
    if p.get('summary'):
        summaries.append(str(p['summary']).strip())
    for d in items(p.get('decisions')):
        if key(d) and ('d' + key(d)) not in seen:
            seen.add('d' + key(d))
            decisions.append(str(d).strip())
    for q in items(p.get('open_questions')):
        if key(q) and ('q' + key(q)) not in seen:
            seen.add('q' + key(q))
            questions.append(str(q).strip())
    for a in items(p.get('actions')):
        if not isinstance(a, dict) or not key(a.get('task')) or ('a' + key(a.get('task'))) in seen:
            continue
        seen.add('a' + key(a.get('task')))
        said = str(a.get('when') or '').strip()
        when = due(a.get('due')) or due(said)
        owner = str(a.get('owner') or '').strip()
        notes = str(a.get('notes') or '').strip()
        if said and not when:
            notes = (notes + ' ' if notes else '') + '(' + DUE + ': ' + said + ')'
        actions.append({'task': str(a['task']).strip(), 'owner': '' if owner.lower() in NOBODY else owner, 'due': when.isoformat() if when else None, 'notes': notes})
nobody = [a['task'] for a in actions if not a['owner']]
return {'summary': '\n\n'.join(summaries), 'decisions': decisions, 'actions': actions, 'open_questions': questions, 'unowned': len(nobody), 'nobody': nobody, 'from': base.isoformat()}`,
          outputs: [
            { id: 'summary', label: 'What was covered', type: 'markdown' },
            { id: 'decisions', label: 'Decisions', type: 'list' },
            {
              id: 'actions',
              label: 'Actions',
              type: 'table',
              columns: [{ id: 'task', label: 'Task', type: 'text' }, { id: 'owner', label: 'Owner', type: 'text' }, { id: 'due', label: 'Due', type: 'date' }, { id: 'notes', label: 'Notes', type: 'text' }],
            },
            { id: 'open_questions', label: 'Open questions', type: 'list' },
            { id: 'unowned', label: 'Without an owner', type: 'number' },
            { id: 'nobody', label: 'Actions nobody took', type: 'list' },
            { id: 'from', label: 'Dates counted from', type: 'date' },
          ],
          failed: 'agent',
        },
        {
          id: 'owners',
          title: 'Any action without an owner?',
          do: 'decide',
          rule: '{{due.unowned}} > 0',
          then: [
            {
              id: 'who',
              title: 'Ask who takes them',
              do: 'ask',
              if: someoneThere('ask_owners'),
              question: 'Nobody took these actions in the notes:\n\n{{due.nobody}}\n\nWho takes each? One name a line, in the same order (an empty line leaves it open).',
              fields: [{ id: 'owners', label: 'Owners, one a line', type: 'long' }],
              waitHours: 24,
              failed: 'skip',
            },
          ],
        },
        {
          id: 'assign',
          title: 'Put the owners in',
          do: 'code',
          language: 'javascript',
          with: { actions: '{{due.actions}}', owners: '{{who.owners}}' },
          code:
            LIST +
            String.raw`// The owners named in answer to the question, put on the actions nobody took, in the same order.
const names = String(input.owners || '').split('\n').map((l) => l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim());
let n = 0;
const actions = rows(input.actions).map((a) => (a.owner ? a : { ...a, owner: names[n++] || '' }));
return { actions, open: actions.filter((a) => !a.owner).map((a) => a.task) };`,
          outputs: [
            {
              id: 'actions',
              label: 'Actions',
              type: 'table',
              columns: [{ id: 'task', label: 'Task', type: 'text' }, { id: 'owner', label: 'Owner', type: 'text' }, { id: 'due', label: 'Due', type: 'date' }, { id: 'notes', label: 'Notes', type: 'text' }],
            },
            { id: 'open', label: 'Still without an owner', type: 'list' },
          ],
          failed: 'agent',
        },
        {
          id: 'write_up',
          title: 'Write it up',
          do: 'model',
          grounded: true,
          instructions: `Write up this meeting from what was pulled out of its notes: a summary of a few sentences, and a short, friendly follow-up email to the attendees with the decisions, the actions (who does what, by when) and the open questions{{#assign.open}}, asking who takes the actions still without an owner{{/assign.open}}. Plain words, nothing that is not below, in the language of the notes.
{{#meeting}}Meeting: {{meeting}}
{{/meeting}}{{#date}}Date: {{date}}
{{/date}}{{#attendees}}Attendees: {{attendees}}
{{/attendees}}
What it covered:
{{due.summary}}

Decisions:
{{due.decisions}}

Actions:
{{assign.actions}}

Open questions:
{{due.open_questions}}`,
          outputs: [
            { id: 'summary', label: 'Summary', type: 'markdown', required: true },
            { id: 'email', label: 'Follow-up email', type: 'markdown', required: true, description: 'With its subject line first' },
          ],
        },
      ],
      outputs: { summary: '{{write_up.summary}}', decisions: '{{due.decisions}}', actions: '{{assign.actions}}', open_questions: '{{due.open_questions}}', email: '{{write_up.email}}' },
    },
    answer: [
      { id: 'summary', label: 'Summary', type: 'markdown', required: true },
      { id: 'decisions', label: 'Decisions', type: 'list' },
      {
        id: 'actions',
        label: 'Actions',
        type: 'table',
        required: true,
        columns: [
          { id: 'task', label: 'Task', type: 'text' },
          { id: 'owner', label: 'Owner', type: 'text' },
          { id: 'due', label: 'Due', type: 'date' },
          { id: 'notes', label: 'Notes', type: 'text' },
        ],
      },
      { id: 'open_questions', label: 'Open questions', type: 'list' },
      { id: 'email', label: 'Follow-up email', type: 'markdown' },
    ],
    examples: [
      { id: 'weekly-sync', name: 'A weekly sync', inputs: { notes: 'Ana: launch moves to the 20th. Ben will update the pricing page by Friday. We agreed to drop the beta badge. Open: who talks to legal?', meeting: 'Weekly product sync', date: '2026-11-02', attendees: 'Ana, Ben, Chris' }, checks: ['{{answer.actions}} is not empty', '{{answer.decisions}} is not empty'] },
    ],
  },
  {
    id: 'cover-letter',
    name: 'Cover letter',
    icon: 'pen-line',
    color: 'pink',
    category: 'Writing',
    // What the person reads (how they match, the gaps) is in their language; the letter, which goes to the company, is in the posting's.
    language: 'person',
    description: 'A letter for one job, built on real evidence from your background, with the gaps named honestly.',
    fields: [
      { id: 'job', label: 'The job', type: 'long', required: true, placeholder: 'Paste the posting, or its address' },
      { id: 'background', label: 'Your background', type: 'long', required: true, placeholder: 'Paste your CV, or a few lines about your experience', remember: true },
      { id: 'company', label: 'What you know about the company', type: 'long' },
      { id: 'tone', label: 'Tone', type: 'choice', options: ['Warm', 'Confident', 'Formal'], default: 'Confident', remember: true },
      { id: 'length', label: 'Length', type: 'choice', options: ['Short', 'Standard'], default: 'Standard', help: 'Short is about 200 words, standard about 350', remember: true },
    ],
    prompt: '',
    flow: {
      steps: [
        {
          id: 'source',
          title: 'An address, or the posting?',
          do: 'code',
          language: 'javascript',
          with: { job: '{{job}}', length: '{{length}}' },
          code: String.raw`// Whether the job is given as an address to read or pasted as text, and how many words the letter should have.
const t = String(input.job || '').trim();
const m = /^(https?:\/\/\S+)$/.exec(t) || (t.length < 400 ? /(https?:\/\/[^\s<>"]+)/.exec(t) : null);
return { url: m ? m[1] : '', text: m ? '' : t, words: input.length === 'Short' ? 200 : 350 };`,
          outputs: [
            { id: 'url', label: 'Address', type: 'url' },
            { id: 'text', label: 'The posting', type: 'markdown' },
            { id: 'words', label: 'Words', type: 'number' },
          ],
          failed: 'agent',
        },
        { id: 'posting', title: 'Read the posting', do: 'tool', tool: 'read_page', if: '{{source.url}} is not empty', with: { url: '{{source.url}}' }, failed: 'agent' },
        {
          id: 'role',
          title: 'What the job asks for',
          do: 'model',
          instructions: `Read this job posting and pull out what a cover letter for it needs.

{{source.text}}{{posting.text}}

- company and role: as the posting names them.
- requirements: the requirements that matter most for this role, most important first (at most six), each in a few words, with how much it matters (a must, a strong plus, nice to have).
- about: what the posting says about the company, its mission or the team, in two sentences.
- language: the language the posting is written in, as its English name (English, Greek, Japanese…).
- company_forms: the ways the company's name is written, one a line: as the posting writes it, and in the other script or spelling it is also known by (Latin and Greek letters, Japanese and Latin…); only the posting's own when there is no other.`,
          outputs: [
            { id: 'company', label: 'Company', type: 'text' },
            { id: 'role', label: 'Role', type: 'text' },
            {
              id: 'requirements',
              label: 'Requirements',
              type: 'table',
              required: true,
              columns: [{ id: 'requirement', label: 'Requirement', type: 'text' }, { id: 'weight', label: 'How much it matters', type: 'text' }],
            },
            { id: 'about', label: 'About the company', type: 'text' },
            { id: 'language', label: 'Language of the posting', type: 'text', description: 'Its English name: English, Greek, Japanese' },
            { id: 'company_forms', label: 'Ways the company is written', type: 'list' },
          ],
        },
        {
          id: 'together',
          title: 'The company, and your evidence',
          do: 'parallel',
          branches: [
            [
              { id: 'news', title: 'Look the company up', do: 'tool', tool: 'web_search', if: '{{role.company}} is not empty', with: { query: '{{role.company}} news {{today}}', k: 6 }, failed: 'skip' },
              {
                id: 'angle',
                title: 'Why the role matters now',
                do: 'model',
                instructions: `Say in one or two sentences what {{role.company}} does, and something recent that shows why the role of {{role.role}} matters to it now. Only what the sources below say; leave recent empty when they show nothing recent.

From the posting: {{role.about}}
{{#company}}What the applicant knows: {{company}}
{{/company}}{{#news.text}}
Recent results:
{{news.text}}
{{/news.text}}`,
                outputs: [{ id: 'angle', label: 'Why it matters', type: 'text' }, { id: 'recent', label: 'Something recent', type: 'text', description: 'What happened, with its date and source' }],
              },
            ],
            [
              {
                id: 'match',
                title: 'Match your evidence',
                do: 'model',
                grounded: true,
                instructions: `Match the job's requirements to evidence in the applicant's background. For each requirement, the most concrete evidence for it: what they did, with numbers where there are some, in their own facts. Never invent or stretch experience: a requirement the background does not show goes under gaps, with how to address it in an interview.

Requirements:
{{role.requirements}}

Background:
{{background}}`,
                outputs: [
                  { id: 'matched', label: 'How you match', type: 'table', required: true, columns: [{ id: 'requirement', label: 'Requirement', type: 'text' }, { id: 'evidence', label: 'Your evidence', type: 'text' }] },
                  { id: 'gaps', label: 'Gaps', type: 'list', description: 'Requirements the background does not show, and how to address each in an interview' },
                  { id: 'name', label: 'Name', type: 'text', description: 'The applicant’s name, when the background gives it' },
                ],
              },
            ],
          ],
        },
        {
          id: 'write',
          title: 'Write the letter',
          do: 'model',
          grounded: true,
          instructions: `Write a cover letter for the role of {{role.role}} at {{role.company}}. Tone: {{tone}}. About {{source.words}} words.

Write the letter and its subject line in {{#role.language}}{{role.language}}{{/role.language}}{{^role.language}}the language of the posting{{/role.language}}: the company reads them, so this holds whatever other language you are asked to write in.

- An opening specific to this company and role (not "I am writing to express my interest"){{#angle.angle}}, drawing on why it matters now: {{angle.angle}}{{/angle.angle}}.
- One or two paragraphs of evidence: the three or four strongest matches below, with their numbers. Claim nothing else of the background.
- A short close that asks for a conversation.
- Plain words, active voice, no clichés.{{#match.name}} Sign it {{match.name}}.{{/match.name}}{{^match.name}} End with "Kind regards," and no name.{{/match.name}}
Also an email subject line.

How the applicant matches:
{{match.matched}}`,
          outputs: [
            { id: 'letter', label: 'Letter', type: 'markdown', required: true },
            { id: 'subject', label: 'Email subject line', type: 'text' },
          ],
        },
        {
          id: 'polish',
          title: 'Check it, and revise until it passes',
          do: 'code',
          language: 'javascript',
          with: { letter: '{{write.letter}}', words: '{{source.words}}', company: '{{role.company}}', forms: '{{role.company_forms}}' },
          code:
            LIST +
            TOKENS +
            String.raw`// Checks the letter (its length, an opening of its own, no clichés or placeholders, the company named) and has a model
// revise it until it passes, twice at most. Words are counted in any script (Intl.Segmenter for Japanese, Chinese,
// Thai…); the cliché list is English, so it is used only on a letter in English; the company may be named in any of
// the forms its name is written in.
const target = Number(input.words) || 350;
const company = String(input.company || '').trim();
const count = (t) => {
  if (!segmenter || !NOSPACE.test(t)) return t.split(/\s+/).filter(Boolean).length;
  let n = 0;
  for (const p of segmenter.segment(t)) if (p.isWordLike) n++;
  return n;
};
const english = (t) => (t.toLowerCase().match(/\b(the|and|of|with|for|my|that)\b/g) || []).length >= 4;
const flat = (t) => String(t).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/株式会社|有限会社|\(株\)/g, '').replace(/\b(inc|ltd|llc|gmbh|plc|corp|corporation|co)\b/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const names = [company].concat(list(input.forms).map(String)).map(flat).filter(Boolean);
const CLICHES = ['i am writing to express', 'i am writing to apply', 'to whom it may concern', 'dear sir or madam', 'team player', 'hard-working', 'hardworking', 'go-getter', 'think outside the box', 'hit the ground running', 'passionate about', 'synergy', 'results-driven', 'self-starter', 'perfect fit'];
const problems = (letter) => {
  const out = [];
  const words = count(letter);
  if (words < target * 0.8 || words > target * 1.2) out.push('It is ' + words + ' words long: make it about ' + target + '.');
  const low = letter.toLowerCase();
  if (english(letter)) for (const c of CLICHES) if (low.includes(c)) out.push('Say it without "' + c + '".');
  if (/\[[^\]\n]{2,40}\]|\{\{|lorem ipsum/i.test(letter)) out.push('Fill in or take out the placeholders in brackets.');
  const plain = flat(letter);
  if (names.length && !names.some((n) => plain.includes(n))) out.push('Name the company, ' + company + '.');
  return out;
};
let letter = String(input.letter || '');
let left = problems(letter);
let rounds = 0;
while (left.length && rounds < 2) {
  rounds++;
  const r = await ctx.model('Revise this cover letter to fix the problems listed, and change nothing else: keep its facts, its tone, its structure and the language it is written in.\n\nProblems:\n{{problems}}\n\nThe letter:\n{{letter}}', {
    with: { problems: left.map((p) => '- ' + p).join('\n'), letter },
    outputs: { letter: 'long' },
    title: 'Revise the letter',
  });
  if (r && r.letter) letter = String(r.letter);
  left = problems(letter);
}
return { letter, rounds, left };`,
          outputs: [
            { id: 'letter', label: 'Letter', type: 'markdown' },
            { id: 'rounds', label: 'Revisions', type: 'number' },
            { id: 'left', label: 'Still to fix', type: 'list' },
          ],
          failed: 'agent',
        },
      ],
      outputs: { letter: '{{polish.letter}}', subject: '{{write.subject}}', matched: '{{match.matched}}', gaps: '{{match.gaps}}' },
    },
    answer: [
      { id: 'letter', label: 'Letter', type: 'markdown', required: true },
      { id: 'subject', label: 'Email subject line', type: 'text' },
      {
        id: 'matched',
        label: 'How you match',
        type: 'table',
        columns: [
          { id: 'requirement', label: 'Requirement', type: 'text' },
          { id: 'evidence', label: 'Your evidence', type: 'text' },
        ],
      },
      { id: 'gaps', label: 'Gaps', type: 'list', description: 'Requirements the background does not show, and how to address each in an interview' },
    ],
    examples: [
      { id: 'a-data-analyst', name: 'A data analyst role', inputs: { job: 'Data analyst at Acme: SQL, Python, dashboards in Tableau, explaining findings to managers.', background: 'Three years in marketing analytics: weekly SQL reports, a Python churn model that cut churn 8%, Looker dashboards for 40 people.', tone: 'Confident', length: 'Short' }, checks: ['{{polish.left}} is empty', '{{answer.letter}} contains Acme'] },
    ],
  },
  {
    id: 'lesson-plan',
    name: 'Lesson plan',
    icon: 'graduation-cap',
    color: 'amber',
    category: 'Learning',
    // No language: 'person': the plan is in the language the lesson is taught in (the person's, unless "Taught in" says), which each model step is told, so the words of its programs follow the same.
    description: 'A timed lesson planned back from its goals: activities, checks for understanding, support and stretch.',
    fields: [
      { id: 'topic', label: 'Topic', type: 'text', required: true },
      { id: 'learners', label: 'Learners', type: 'text', required: true, placeholder: 'e.g. Year 7, or adult beginners', remember: true },
      { id: 'minutes', label: 'Length in minutes', type: 'number', required: true, default: '50', remember: true },
      { id: 'goals', label: 'What they should be able to do afterwards', type: 'long' },
      { id: 'setting', label: 'Setting', type: 'choice', options: ['Classroom', 'Online', 'One-to-one', 'Home school'], default: 'Classroom', remember: true },
      { id: 'materials', label: 'What you have to work with', type: 'text', placeholder: 'e.g. A projector, mini whiteboards, no devices', remember: true },
      { id: 'taught_in', label: 'Taught in', type: 'text', placeholder: 'e.g. Spanish', help: 'The language of the lesson and its handouts; left empty, your own language', remember: true },
    ],
    prompt: '',
    flow: {
      steps: [
        {
          id: 'terms',
          title: 'The words of the plan',
          do: 'model',
          if: '{{taught_in}} is not empty or {{lang}} != en',
          instructions: `A lesson plan's programs write a few words themselves: the names of its parts, its headings and its table's columns. Give each below in {{#taught_in}}{{taught_in}}{{/taught_in}}{{^taught_in}}{{language}}{{/taught_in}}, as a teacher there would write it, short. Keep each key as written, and where {topic}, {minutes}, {learners} or {setting} stands in a phrase, keep it there exactly as written.

${Object.entries(LESSON_WORDS)
            .map(([k, v]) => `${k}: ${v}`)
            .join('\n')}`,
          outputs: [{ id: 'words', label: 'Words', type: 'table', columns: [{ id: 'key', label: 'Key', type: 'text' }, { id: 'text', label: 'Text', type: 'text' }] }],
          failed: 'skip',
        },
        {
          id: 'aims',
          title: 'Plan back from the goals',
          do: 'model',
          instructions: `Plan the aims of a {{minutes}}-minute lesson on {{topic}} for {{learners}}. Setting: {{setting}}. ${LESSON_IN}
{{#me.country}}The teacher is in {{me.country}} (a two-letter country code): use its school levels and curriculum where that matters.
{{/me.country}}{{#goals}}By the end, they should be able to: {{goals}}
{{/goals}}
- objectives: two or three learning objectives, each something a learner can show, not "understand".
- success: the success criteria: how you will know they got there.
- misconceptions: the misconceptions to expect, and how to address each.
- facts: the facts the lesson rests on that should be checked before teaching them (dates, figures, science, definitions): four at most, each a short statement; none when the topic rests on no such facts.`,
          outputs: [
            { id: 'objectives', label: 'Objectives', type: 'list', required: true },
            { id: 'success', label: 'Success criteria', type: 'list' },
            { id: 'misconceptions', label: 'Misconceptions', type: 'list' },
            { id: 'facts', label: 'Facts to check', type: 'list' },
          ],
        },
        {
          id: 'check',
          title: 'Check the facts',
          do: 'repeat',
          if: '{{aims.facts}} is not empty',
          over: '{{aims.facts}}',
          atOnce: 3,
          as: 'fact',
          collect: 'verdict',
          steps: [
            { id: 'look_up', title: 'Look it up', do: 'tool', tool: 'web_search', with: { query: '{{fact}}', k: 5 }, failed: 'skip' },
            {
              id: 'verdict',
              title: 'Right or not?',
              do: 'model',
              instructions: `Is this statement right, by the search results below? If it is wrong, or needs care when taught, give it as it should be taught. ${LESSON_IN}

The statement: {{fact}}

{{look_up.text}}`,
              outputs: [
                { id: 'fact', label: 'Fact', type: 'text' },
                { id: 'right', label: 'Right', type: 'yesno' },
                { id: 'correct', label: 'As it should be taught', type: 'text' },
                { id: 'source', label: 'Source', type: 'text', description: 'The page that says so: its title and address' },
              ],
            },
          ],
        },
        {
          id: 'shape',
          title: 'Share out the minutes',
          do: 'code',
          language: 'python',
          with: { minutes: '{{minutes}}', setting: '{{setting}}', words: '{{terms.words}}' },
          code:
            'WORDS = ' +
            JSON.stringify(LESSON_WORDS) +
            '\n' +
            String.raw`# The lesson's parts and their minutes, adding up to exactly its length: a hook, teaching, guided and independent
# practice, and a wrap-up with a check; a short break in a lesson over 75 minutes. One-to-one lessons give more time to
# guided practice, online ones to checking in.
import json
total = max(10, min(480, int(round(float(input.get('minutes') or 50)))))
shares = {
    'One-to-one': [10, 20, 35, 20, 15],
    'Online': [10, 20, 25, 25, 20],
}.get(input.get('setting'), [10, 25, 25, 25, 15])
# Their names in the language the lesson is taught in, when the words step gave them (else the English ones).
given = input.get('words')
if isinstance(given, str) and given.strip().startswith('['):
    try:
        given = json.loads(given)
    except ValueError:
        given = []
given = {str(w.get('key')): str(w.get('text') or '').strip() for w in given if isinstance(w, dict)} if isinstance(given, list) else {}
word = lambda k: given.get(k) or WORDS[k]
names = [word(k) for k in ['hook', 'teaching', 'guided', 'independent', 'wrapup']]
pause = 0 if total <= 75 else 5 if total <= 120 else 10
left = total - pause
exact = [left * s / 100 for s in shares]
minutes = [int(x) for x in exact]
# The minutes rounding left over go to the parts that lost the most, until they add up.
for i in sorted(range(5), key=lambda i: exact[i] - minutes[i], reverse=True)[: left - sum(minutes)]:
    minutes[i] += 1
parts = [[n, m] for n, m in zip(names, minutes)]
if pause:
    parts.insert(3, [word('pause'), pause])
phases, at = [], 0
for name, m in parts:
    phases.append({'phase': name, 'minutes': m, 'start': at, 'end': at + m})
    at += m
return {'phases': phases, 'total': at}`,
          outputs: [
            {
              id: 'phases',
              label: 'Parts of the lesson',
              type: 'table',
              columns: [
                { id: 'phase', label: 'Part', type: 'text' },
                { id: 'minutes', label: 'Minutes', type: 'number' },
                { id: 'start', label: 'From minute', type: 'number' },
                { id: 'end', label: 'To minute', type: 'number' },
              ],
            },
            { id: 'total', label: 'Minutes in all', type: 'number' },
          ],
          failed: 'agent',
        },
        {
          id: 'activities',
          title: 'Plan the activities',
          do: 'model',
          instructions: `Plan the activities of a {{minutes}}-minute lesson on {{topic}} for {{learners}}. Setting: {{setting}}. ${LESSON_IN}
{{#me.country}}The teacher is in {{me.country}} (a two-letter country code).
{{/me.country}}{{#materials}}Available: {{materials}}
{{/materials}}
Objectives:
{{aims.objectives}}

Success criteria:
{{aims.success}}

Misconceptions to expect:
{{aims.misconceptions}}
{{#check.items}}
The facts, as checked (teach them as they should be taught):
{{check.items}}
{{/check.items}}
Its parts, with their minutes (keep to them):
{{shape.phases}}

- timeline: one row per part, in order: its minutes, the activity, what the teacher does and what the learners do.
- materials: every material needed.
- handouts: the worksheets, examples and questions, written out in full.
- differentiation: support for those who struggle, and a stretch for those who are ahead.
- assessment: how understanding is checked along the way, and the check at the end.
Keep it practical and pitched to the learners' age and level.`,
          outputs: [
            {
              id: 'timeline',
              label: 'Timeline',
              type: 'table',
              required: true,
              columns: [
                { id: 'minutes', label: 'Minutes', type: 'number' },
                { id: 'activity', label: 'Activity', type: 'text' },
                { id: 'teacher', label: 'Teacher', type: 'text' },
                { id: 'learners', label: 'Learners', type: 'text' },
              ],
            },
            { id: 'materials', label: 'Materials', type: 'list' },
            { id: 'handouts', label: 'Handouts', type: 'markdown' },
            { id: 'differentiation', label: 'Support and stretch', type: 'markdown' },
            { id: 'assessment', label: 'Checking understanding', type: 'markdown' },
          ],
        },
        {
          id: 'fit',
          title: 'Time it, and lay out the plan',
          do: 'code',
          language: 'javascript',
          with: {
            phases: '{{shape.phases}}',
            timeline: '{{activities.timeline}}',
            minutes: '{{shape.total}}',
            topic: '{{topic}}',
            learners: '{{learners}}',
            setting: '{{setting}}',
            objectives: '{{aims.objectives}}',
            success: '{{aims.success}}',
            misconceptions: '{{aims.misconceptions}}',
            facts: '{{check.items}}',
            materials: '{{activities.materials}}',
            handouts: '{{activities.handouts}}',
            differentiation: '{{activities.differentiation}}',
            assessment: '{{activities.assessment}}',
            words: '{{terms.words}}',
          },
          code:
            LIST +
            SAY +
            'const WORDS = ' +
            JSON.stringify(LESSON_WORDS) +
            ';\n' +
            String.raw`// The timeline on the minutes of the lesson's parts, so that it adds up to the lesson's length (rows that do not
// match the parts keep their own minutes, scaled to fit), and the whole plan in Markdown, ready to print, its
// headings in the language the lesson is taught in (the words step gave them; the English ones without).
const given = rows(input.words);
const w = (k) => String((given.find((x) => x.key === k) || {}).text || '').trim() || WORDS[k];
const phases = rows(input.phases);
const plan = rows(input.timeline);
const total = Number(input.minutes) || phases.reduce((a, p) => a + (Number(p.minutes) || 0), 0);
let minutes;
if (plan.length === phases.length) minutes = phases.map((p) => Number(p.minutes) || 0);
else {
  const own = plan.map((r) => Math.max(1, Number(r.minutes) || 1));
  const sum = own.reduce((a, b) => a + b, 0);
  const exact = own.map((m) => (m * total) / sum);
  minutes = exact.map(Math.floor);
  const order = exact.map((x, i) => i).sort((a, b) => exact[b] - minutes[b] - (exact[a] - minutes[a]));
  for (let i = 0; minutes.reduce((a, b) => a + b, 0) < total; i++) minutes[order[i % order.length]]++;
}
const timeline = plan.map((r, i) => ({ minutes: minutes[i], activity: r.activity || '', teacher: r.teacher || '', learners: r.learners || '' }));
const cell = (t) => String(t || '').replace(/\|/g, '/').replace(/\s*\n\s*/g, ' ');
const points = (v) => list(v).map((x) => '- ' + String(x)).join('\n');
let at = 0;
const table = ['| ' + w('time') + ' | ' + w('activity') + ' | ' + w('teacher') + ' | ' + w('learners') + ' |', '| --- | --- | --- | --- |'].concat(timeline.map((r) => '| ' + at + '–' + (at += r.minutes) + ' ' + w('min') + ' | ' + cell(r.activity) + ' | ' + cell(r.teacher) + ' | ' + cell(r.learners) + ' |')).join('\n');
const facts = rows(input.facts).filter((f) => f.correct || f.fact).map((f) => '- ' + (f.correct || f.fact) + (f.source ? ' (' + f.source + ')' : '')).join('\n');
// Headings inside a part sit under its own.
const part = (title, body) => (String(body || '').trim() ? '## ' + title + '\n\n' + String(body).trim().replace(/^#{1,2}\s/gm, '### ') : '');
const settingWord = 'setting_' + String(input.setting || '').toLowerCase().replace(/[^a-z]+/g, '_');
const out = [
  '# ' + fill(w('title'), { topic: input.topic, minutes: total }),
  fill(w('for'), { learners: input.learners, setting: WORDS[settingWord] ? w(settingWord) : input.setting }),
  part(w('objectives'), points(input.objectives)),
  part(w('success'), points(input.success)),
  part(w('timeline'), table),
  part(w('materials'), points(input.materials)),
  part(w('handouts'), input.handouts),
  part(w('misconceptions'), points(input.misconceptions)),
  part(w('support'), input.differentiation),
  part(w('checking'), input.assessment),
  part(w('facts'), facts),
];
return { timeline, plan: out.filter(Boolean).join('\n\n'), minutes: at };`,
          outputs: [
            {
              id: 'timeline',
              label: 'Timeline',
              type: 'table',
              columns: [
                { id: 'minutes', label: 'Minutes', type: 'number' },
                { id: 'activity', label: 'Activity', type: 'text' },
                { id: 'teacher', label: 'Teacher', type: 'text' },
                { id: 'learners', label: 'Learners', type: 'text' },
              ],
            },
            { id: 'plan', label: 'Full plan', type: 'markdown' },
            { id: 'minutes', label: 'Minutes in all', type: 'number' },
          ],
          failed: 'agent',
        },
      ],
      outputs: {
        objectives: '{{aims.objectives}}',
        timeline: '{{fit.timeline}}',
        materials: '{{activities.materials}}',
        differentiation: '{{activities.differentiation}}',
        assessment: '{{activities.assessment}}',
        plan: '{{fit.plan}}',
      },
    },
    answer: [
      { id: 'objectives', label: 'Objectives', type: 'list', required: true },
      {
        id: 'timeline',
        label: 'Timeline',
        type: 'table',
        required: true,
        columns: [
          { id: 'minutes', label: 'Minutes', type: 'number' },
          { id: 'activity', label: 'Activity', type: 'text' },
          { id: 'teacher', label: 'Teacher', type: 'text' },
          { id: 'learners', label: 'Learners', type: 'text' },
        ],
      },
      { id: 'materials', label: 'Materials', type: 'list' },
      { id: 'differentiation', label: 'Support and stretch', type: 'markdown' },
      { id: 'assessment', label: 'Checking understanding', type: 'markdown' },
      { id: 'plan', label: 'Full plan', type: 'markdown', required: true, description: 'The whole plan, ready to print' },
    ],
    examples: [
      { id: 'photosynthesis', name: 'Photosynthesis, Year 8', inputs: { topic: 'Photosynthesis', learners: 'Year 8', minutes: 50, setting: 'Classroom' }, checks: ['{{fit.minutes}} = 50', '{{answer.timeline}} is not empty'] },
    ],
  },
  {
    id: 'news-digest',
    name: 'Weekly news digest',
    icon: 'newspaper',
    color: 'blue',
    category: 'Research',
    // The digest is read by the person: in their language, and (when it is not English) searched in it and in English.
    language: 'person',
    description: 'The past week on the topics you follow: original reporting only, duplicates merged, why each story matters.',
    fields: [
      { id: 'topics', label: 'Topics', type: 'long', required: true, placeholder: 'One per line, e.g. battery technology, EU AI rules, our competitors Acme and Globex', remember: true },
      { id: 'region', label: 'Region or language', type: 'text', from: 'me.country' },
      { id: 'skip', label: 'Leave out', type: 'text', placeholder: 'Subjects or sources to skip', remember: true },
      { id: 'length', label: 'Length', type: 'choice', options: ['Brief', 'Standard', 'Detailed'], default: 'Standard', remember: true },
    ],
    prompt: '',
    flow: {
      steps: [
        { id: 'since', title: 'A week ago', do: 'value', of: '{{today}}', op: 'date', arg: '-7' },
        {
          id: 'topic_list',
          title: 'List the topics',
          do: 'code',
          language: 'javascript',
          with: { topics: '{{topics}}', region: '{{region}}', length: '{{length}}' },
          code:
            SAY +
            String.raw`// The topics (one a line, or between commas on one line), eight at most, each a search (with the region, when one is
// given: a country as its two-letter code is written as its name in the run's language), the languages to search in
// (the run's and English, when the run is not in English), and how many stories the digest's length has room for.
let topics = String(input.topics || '').split('\n').map((l) => l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim()).filter(Boolean);
if (topics.length === 1 && topics[0].includes(',')) topics = topics[0].split(',').map((t) => t.trim()).filter(Boolean);
topics = topics.slice(0, 8);
if (!topics.length) throw new Error('Give the topics to follow, one a line');
let region = String(input.region || '').trim();
if (/^[A-Za-z]{2}$/.test(region)) {
  try {
    const name = new Intl.DisplayNames([lang], { type: 'region' }).of(region.toUpperCase());
    if (name && name !== region.toUpperCase()) region = name;
  } catch (e) {}
}
const languages = lang === 'en' ? '' : lang + ',en';
return { items: topics.map((topic) => ({ topic, query: region ? topic + ' ' + region : topic, languages })), stories: { Brief: 4, Standard: 8, Detailed: 15 }[input.length] || 8, count: topics.length };`,
          outputs: [
            { id: 'items', label: 'Topics', type: 'table', columns: [{ id: 'topic', label: 'Topic', type: 'text' }, { id: 'query', label: 'Search', type: 'text' }, { id: 'languages', label: 'Languages to search in', type: 'text' }] },
            { id: 'stories', label: 'Room for stories', type: 'number' },
            { id: 'count', label: 'How many', type: 'number' },
          ],
          failed: 'agent',
        },
        {
          id: 'search',
          title: 'Search the week’s news',
          do: 'repeat',
          over: '{{topic_list.items}}',
          atOnce: 3,
          as: 'topic',
          steps: [{ id: 'news', title: 'Search the news', do: 'tool', tool: 'web_search', with: { query: '{{topic.query}}', from: '{{since.value}}', to: '{{today}}', categories: ['news'], languages: '{{topic.languages}}', k: 12 }, failed: 'skip' }],
        },
        {
          id: 'group',
          title: 'Merge the same stories',
          do: 'code',
          language: 'javascript',
          with: { searches: '{{search.items}}', topics: '{{topic_list.items}}', since: '{{since.value}}', today: '{{today}}', skip: '{{skip}}', stories: '{{topic_list.stories}}' },
          code:
            LIST +
            HITS +
            TOKENS +
            String.raw`// Every result once; of the past week, when it is dated; none from what to leave out; the same story told by several
// outlets as one, its original reporting first (wires, official sources, the company's own news) and aggregators last;
// then the biggest stories of each topic, in turns, as many as the digest has room for and a few more in case some
// cannot be read.
const topics = rows(input.topics);
const searches = list(input.searches);
const since = String(input.since || '');
const today = String(input.today || '');
const skip = String(input.skip || '').toLowerCase().split(/[,;\n]/).map((s) => s.trim()).filter(Boolean);
// Only a preference, never a verdict: a site on neither list is simply neither (an outlet of another country is not
// "not original" for being absent). Original: wires, official sources, public broadcasters and agencies of many
// countries, and any government's own domain (.gov.xx, .gouv.fr, .gob.es, .go.jp…).
const ORIGINAL = /(^|\.)(reuters\.com|apnews\.com|afp\.com|bloomberg\.com|ft\.com|wsj\.com|nytimes\.com|bbc\.co\.uk|bbc\.com|theguardian\.com|europa\.eu|prnewswire\.com|businesswire\.com|globenewswire\.com|dpa\.com|dpa-international\.com|efe\.com|ansa\.it|kyodonews\.net|jiji\.com|xinhuanet\.com|aa\.com\.tr|pap\.pl|apa\.at|ana-mpa\.gr|nhk\.or\.jp|tagesschau\.de|zdf\.de|dw\.com|rtve\.es|rai\.it|franceinfo\.fr|francetvinfo\.fr|nos\.nl|ert\.gr|ertnews\.gr|srf\.ch|orf\.at|vrt\.be|rte\.ie|dr\.dk|svt\.se|nrk\.no|yle\.fi|tvp\.info|cbc\.ca|abc\.net\.au|pbs\.org|npr\.org)$|(^|\.)(gov|int)(\.[a-z]{2})?$|(^|\.)(gov|gouv|gob|go|gv|govt)\.[a-z]{2}$/;
const AGGREGATOR = /(^|\.)(msn|yahoo|flipboard|newsbreak|inkl|headtopics|newsnow|biztoc|muckrack|smartnews|dailyhunt|upday|newsbreak)\.[a-z.]+$|(^|\.)ground\.news$|^news\.google\.[a-z.]+$/;
const STOP = new Set('the and for with from that this its are was were has have had will new says said after over into amid about than more'.split(' '));
const words = (t) => new Set(tokens(t).filter((w) => (/^[a-z0-9]+$/.test(w) ? w.length > 2 && !STOP.has(w) : w.length > 1 || /\p{Script=Han}/u.test(w))));
const like = (a, b) => {
  let n = 0;
  for (const w of a) if (b.has(w)) n++;
  return n / Math.max(1, Math.min(a.size, b.size));
};
const seen = new Set();
const groups = [];
searches.forEach((s, i) => {
  const topic = topics[i] ? topics[i].topic : '';
  for (const h of hitsOf(s)) {
    const site = siteOf(h.url);
    const day = String(h.date || '').slice(0, 10);
    if (seen.has(keyOf(h.url))) continue;
    seen.add(keyOf(h.url));
    if (/^\d{4}-\d{2}-\d{2}$/.test(day) && ((since && day < since) || (today && day > today))) continue;
    const text = (h.title + ' ' + site).toLowerCase();
    if (skip.some((w) => text.includes(w))) continue;
    const w = words(h.title);
    const item = { title: h.title, url: h.url, site, date: h.date || '', rank: h.rank, original: ORIGINAL.test(site) ? 1 : 0, aggregator: AGGREGATOR.test(site) ? 1 : 0 };
    const g = groups.find((x) => x.topic === topic && like(w, x.words) >= 0.5);
    if (g) g.items.push(item);
    else groups.push({ topic, words: w, items: [item] });
  }
});
const lead = (g) => g.items.slice().sort((a, b) => b.original - a.original || a.aggregator - b.aggregator || a.rank - b.rank)[0];
const per = topics.map((t) => groups.filter((g) => g.topic === t.topic).sort((a, b) => b.items.length - a.items.length || lead(a).rank - lead(b).rank));
// Room for the digest's length, and for at least one story of every topic that has one (twelve at most), so a topic
// with news is not left out for want of room.
const room = Math.max(Math.max(1, Number(input.stories) || 8), Math.min(12, per.filter((p) => p.length).length));
const items = [];
for (let turn = 0; items.length < Math.ceil(room * 1.5) && per.some((p) => p.length > turn); turn++)
  per.forEach((p, i) => {
    const g = p[turn];
    if (!g || items.length >= Math.ceil(room * 1.5)) return;
    const l = lead(g);
    items.push({ topic: topics[i].topic, title: l.title, url: l.url, site: l.site, date: l.date, coverage: g.items.length });
  });
const quiet = topics.filter((t, i) => !per[i].length).map((t) => t.topic);
return { items, quiet, count: items.length };`,
          outputs: [
            {
              id: 'items',
              label: 'Stories to read',
              type: 'table',
              columns: [
                { id: 'topic', label: 'Topic', type: 'text' },
                { id: 'title', label: 'Story', type: 'text' },
                { id: 'url', label: 'Link', type: 'url' },
                { id: 'site', label: 'Site', type: 'text' },
                { id: 'date', label: 'Date', type: 'text' },
                { id: 'coverage', label: 'Outlets', type: 'number' },
              ],
            },
            { id: 'quiet', label: 'Quiet topics', type: 'list' },
            { id: 'count', label: 'How many', type: 'number' },
          ],
          failed: 'agent',
        },
        {
          id: 'read',
          title: 'Read the stories',
          do: 'repeat',
          over: '{{group.items}}',
          atOnce: 4,
          as: 'story',
          collect: 'gist',
          steps: [
            { id: 'article', title: 'Read the article', do: 'tool', tool: 'read_page', with: { url: '{{story.url}}', question: 'What happened, when, and why it matters' }, failed: 'skip' },
            {
              id: 'gist',
              title: 'Sum it up',
              do: 'model',
              if: '{{article.text}} is not empty',
              instructions: `Sum up this news story for a weekly digest on {{story.topic}}.

The article: {{story.title}}, {{story.url}} ({{story.site}}{{#story.date}}, {{story.date}}{{/story.date}})

{{article.text}}

- what: what happened, in two or three sentences, with the names, numbers and dates the article gives.
- why: why it matters, in a sentence.
- date: the day it happened or was published, as the article says (YYYY-MM-DD).
- this_week: whether it happened between {{since.value}} and {{today}}.
- original: whether this is original reporting or a primary source (an announcement, a filing, a paper), rather than a rewrite of someone else's story.
- source: who published it.`,
              outputs: [
                { id: 'what', label: 'What happened', type: 'text' },
                { id: 'why', label: 'Why it matters', type: 'text' },
                { id: 'date', label: 'Date', type: 'text' },
                { id: 'this_week', label: 'This week', type: 'yesno' },
                { id: 'original', label: 'Original reporting', type: 'yesno' },
                { id: 'source', label: 'Source', type: 'text' },
              ],
            },
          ],
        },
        {
          id: 'select',
          title: 'Choose the stories',
          do: 'code',
          language: 'javascript',
          with: { candidates: '{{group.items}}', reads: '{{read.items}}', quiet: '{{group.quiet}}', topics: '{{topic_list.items}}', since: '{{since.value}}', today: '{{today}}', stories: '{{topic_list.stories}}' },
          code:
            LIST +
            SAY +
            String.raw`// The stories that held up (read, and of the past week), original reporting and the most covered first, in turns
// across the topics until the digest is full, with their dates and links checked; a topic without one says so.
const since = String(input.since || '');
const today = String(input.today || '');
const reads = list(input.reads);
const day = (v) => (/\d{4}-\d{2}-\d{2}/.exec(String(v || '')) || [''])[0];
const link = (v) => (/^https?:\/\/\S+$/.test(String(v || '').trim()) ? String(v).trim() : null);
const kept = [];
rows(input.candidates).forEach((c, i) => {
  const r = reads[i] && typeof reads[i] === 'object' ? reads[i] : {};
  if (!r.what || r.this_week === false) return;
  const d = day(r.date) || day(c.date);
  if (d && ((since && d < since) || (today && d > today))) return;
  kept.push({ topic: c.topic, title: c.title, summary: r.what, why: r.why || '', date: d || null, source: r.source || c.site || '', url: link(c.url), weight: (r.original === false ? 0 : 100) + (Number(c.coverage) || 1) });
});
const topics = rows(input.topics).map((t) => t.topic);
const per = topics.map((t) => kept.filter((s) => s.topic === t).sort((a, b) => b.weight - a.weight));
// As many as the digest's length, and at least one for every topic that has a story (twelve at most): a topic is quiet
// only when it had none that held up, never for want of room.
const room = Math.max(Math.max(1, Number(input.stories) || 8), Math.min(12, per.filter((p) => p.length).length));
const chosen = [];
for (let turn = 0; chosen.length < room && per.some((p) => p.length > turn); turn++) per.forEach((p) => p[turn] && chosen.length < room && chosen.push(p[turn]));
const stories = topics.flatMap((t) => chosen.filter((s) => s.topic === t)).map(({ weight, ...s }) => s);
const quiet = topics.filter((t) => !stories.some((s) => s.topic === t));
const NONE = say({ en: 'No real news this week', de: 'Diese Woche keine echten Neuigkeiten', es: 'Sin noticias reales esta semana', fr: 'Pas de véritable actualité cette semaine', pt: 'Sem notícias reais esta semana', el: 'Καμία πραγματική είδηση αυτή την εβδομάδα', ja: '今週は特筆すべきニュースはありません', zh: '本周没有真正的新闻' });
const none = quiet.map((topic) => ({ topic, title: NONE, summary: '', why: '', date: null, source: '', url: null }));
// The real stories, by their headlines and pages, for their pictures (in the same order, before the quiet topics).
const look = stories.map((s) => ({ name: s.title, page: s.url }));
return { stories: stories.concat(none), count: stories.length, quiet, look };`,
          outputs: [
            {
              id: 'stories',
              label: 'Stories',
              type: 'table',
              columns: [
                { id: 'topic', label: 'Topic', type: 'text' },
                { id: 'title', label: 'Story', type: 'text' },
                { id: 'summary', label: 'What happened', type: 'text' },
                { id: 'why', label: 'Why it matters', type: 'text' },
                { id: 'date', label: 'Date', type: 'date' },
                { id: 'source', label: 'Source', type: 'text' },
                { id: 'url', label: 'Link', type: 'url' },
              ],
            },
            { id: 'count', label: 'How many', type: 'number' },
            { id: 'quiet', label: 'Quiet topics', type: 'list' },
            { id: 'look', label: 'Their pictures to find', type: 'table', columns: [{ id: 'name', label: 'Story', type: 'text' }, { id: 'page', label: 'Its page', type: 'url' }] },
          ],
          failed: 'agent',
        },
        { id: 'media', title: 'Find their pictures', do: 'tool', tool: 'find_media', if: '{{select.look}} is not empty', with: { items: '{{select.look}}', name: 'name', page: 'page', kind: 'news' }, failed: 'skip' },
        {
          id: 'pictures',
          title: 'Put each picture with its story',
          do: 'code',
          language: 'javascript',
          with: { stories: '{{select.stories}}', media: '{{media.data}}' },
          code:
            LIST +
            String.raw`// Each story with the picture its own page shows (or a page with the same story, when its own has none), where one
// was found.
const media = list(input.media && input.media.items);
const link = (v) => (/^https?:\/\/\S+$/.test(String(v || '').trim()) ? String(v).trim() : null);
const stories = rows(input.stories).map((s, i) => ({ ...s, picture: link(media[i] && typeof media[i] === 'object' ? media[i].picture : null) }));
return { stories };`,
          outputs: [{ id: 'stories', label: 'Stories', type: 'table', columns: STORY_COLS }],
          failed: 'agent',
        },
        {
          id: 'write',
          title: 'Write the digest',
          do: 'model',
          instructions: `Write a weekly news digest for the week ending {{today}} from the stories below: the week in one sentence (headline), then the digest in Markdown: every story below, by topic, each with what happened and why it matters in a few sentences, and its source, linked.{{#select.quiet}} Say plainly which topics had no real news this week rather than padding them: {{select.quiet}}.{{/select.quiet}}
{{#region}}Region or language: {{region}}
{{/region}}
{{select.stories}}`,
          outputs: [
            { id: 'headline', label: 'The week in a sentence', type: 'text', required: true },
            { id: 'digest', label: 'Digest', type: 'markdown', required: true, description: 'The whole digest, ready to read' },
          ],
        },
      ],
      outputs: { headline: '{{write.headline}}', stories: '{{pictures.stories}}', digest: '{{write.digest}}' },
    },
    answer: [
      { id: 'headline', label: 'The week in a sentence', type: 'text', required: true },
      { id: 'stories', label: 'Stories', type: 'table', required: true, columns: STORY_COLS },
      { id: 'digest', label: 'Digest', type: 'markdown', required: true, description: 'The whole digest, ready to read' },
    ],
    examples: [
      { id: 'batteries-and-ai-rules', name: 'Batteries and AI rules', inputs: { topics: 'battery technology\nEU AI rules', length: 'Brief' }, checks: ['{{answer.stories}} is not empty', '{{answer.digest}} is not empty', '{{media.data.pictures}} > 0'] },
    ],
  },
  {
    id: 'explain-contract',
    name: 'Explain a contract',
    icon: 'scroll-text',
    color: 'slate',
    category: 'Work',
    tier: 'standard',
    // Explained in the person's language, whatever language the contract is written in; its quotes stay as written.
    language: 'person',
    description: 'What an agreement really says, in plain words: key terms, dates, what is unusual, and what to ask before signing.',
    fields: [
      { id: 'contract', label: 'The contract', type: 'file', help: 'A PDF, Word document or text file' },
      { id: 'text', label: 'Or paste it here', type: 'long' },
      { id: 'side', label: 'Your side', type: 'text', placeholder: 'e.g. The tenant, the freelancer, the buyer', remember: true },
      { id: 'concerns', label: 'Anything you’re worried about', type: 'long' },
    ],
    prompt: '',
    flow: {
      steps: [
        { id: 'read', title: 'Read the file', do: 'tool', tool: 'read_document', if: '{{contract}} is not empty', with: { path: '{{contract}}', limit: 5000 }, failed: 'agent' },
        {
          id: 'clauses',
          title: 'Split it into its clauses',
          do: 'code',
          language: 'javascript',
          with: { file: '{{read.text}}', pasted: '{{text}}' },
          code:
            SAY +
            String.raw`// The contract's text (from the file, or as pasted) in parts of whole clauses that a model reads at once (about
// 10,000 characters each, ten at most), and its opening, which says who the parties are.
// Capture the reader's limits before stripping its line numbers and footer.
const file = String(input.file || '');
const range = / · lines (\d+)–(\d+) of (\d+)$/m.exec(file);
const incomplete = range && (Number(range[1]) > 1 || Number(range[2]) < Number(range[3]));
const fromFile = file
  .split('\n')
  .filter((l) => !/ · lines \d+\D\d+ of \d+$/.test(l) && !/^… \(\d+ more lines/.test(l))
  .map((l) => (/^\s*\d+\t/.test(l) ? l.replace(/^\s*\d+\t/, '') : l))
  .join('\n')
  .trim();
const text = fromFile || String(input.pasted || '').trim();
if (!text) throw new Error('Attach the contract, or paste its text');
// A clause starts a line as "Section 4", "Article 5", "Artikel 7", "Artículo 3", "Άρθρο 2", "§ 12", "第5条", "5." or "5.1 ".
const HEAD = /^\s*(?:§+\s*\d|第\s*[\d一二三四五六七八九十百〇零]+\s*[条條章節节]|(?:section|clause|article|artikel|art|art[íi]culo|articolo|artigo|schedule|appendix|annex|exhibit|part|abschnitt|kapitel|chapter|cap[íi]tulo|chapitre|cl[áa]usula|clausola|klausel|άρθρο|αρθρο|παράρτημα|κεφάλαιο|ενότητα|όρος)(?:\s+|\s*\.\s*)[\dIVXLC]+(?![\p{L}])|\d{1,2}(?:\.\d{1,2})*[.)]?\s+\S)/iu;
const blocks = [];
let cur = '';
for (const l of text.split('\n')) {
  if (HEAD.test(l) && cur.trim()) {
    blocks.push(cur);
    cur = '';
  }
  cur += (cur ? '\n' : '') + l;
}
if (cur.trim()) blocks.push(cur);
const parts = [];
let part = '';
for (const b of blocks) {
  if (part && part.length + b.length > 10000) {
    parts.push(part);
    part = '';
  }
  if (b.length > 10000) for (let i = 0; i < b.length; i += 10000) parts.push(b.slice(i, i + 10000));
  else part += (part ? '\n' : '') + b;
}
if (part.trim()) parts.push(part);
const kept = parts.slice(0, 10);
const NOTE = {
  en: 'Only the first {n} of {m} parts of this contract were read: the rest is too long to read whole.',
  de: 'Nur die ersten {n} von {m} Teilen dieses Vertrags wurden gelesen: der Rest ist zu lang, um ihn ganz zu lesen.',
  es: 'Solo se leyeron las primeras {n} de {m} partes de este contrato: el resto es demasiado largo para leerlo entero.',
  fr: 'Seules les {n} premières parties sur {m} de ce contrat ont été lues : le reste est trop long pour être lu en entier.',
  pt: 'Só foram lidas as primeiras {n} de {m} partes deste contrato: o resto é longo demais para ser lido por inteiro.',
  el: 'Διαβάστηκαν μόνο τα πρώτα {n} από {m} μέρη αυτής της σύμβασης: το υπόλοιπο είναι πολύ μεγάλο για να διαβαστεί ολόκληρο.',
  ja: 'この契約書は長すぎるため、{m} 部分のうち最初の {n} 部分だけを読みました。',
  zh: '这份合同太长，无法全部阅读：{m} 部分中只读了前 {n} 部分。',
};
const partial = incomplete || /^… \(\d+ more lines/m.test(file) || /^Note: .*(?:cut at|first [\d,]+ characters|more text than|only the first part)/im.test(file);
const cut = !!partial || parts.length > kept.length;
const PARTIAL = {
  en: 'Only part of the file was available. Check the original for missing clauses.',
  de: 'Nur ein Teil der Datei war verfügbar. Prüfe das Original auf fehlende Klauseln.',
  es: 'Solo se pudo leer parte del archivo. Comprueba las cláusulas que faltan en el original.',
  fr: 'Seule une partie du fichier était disponible. Vérifiez les clauses manquantes dans l’original.',
  pt: 'Só parte do arquivo estava disponível. Confira as cláusulas que faltam no original.',
  el: 'Ήταν διαθέσιμο μόνο μέρος του αρχείου. Ελέγξτε το πρωτότυπο για όρους που λείπουν.',
  ja: 'ファイルの一部しか読み取れませんでした。抜けている条項がないか原本をご確認ください。',
  zh: '只读取了部分文件。请核对原文，查看是否遗漏了条款。',
};
return { items: kept.map((t, i) => ({ part: i + 1, of: kept.length, text: t })), opening: text.slice(0, 6000), whole: text, count: kept.length, cut, cut_note: partial ? say(PARTIAL) : cut ? fill(say(NOTE), { n: kept.length, m: parts.length }) : '' };`,
          outputs: [
            { id: 'items', label: 'Parts', type: 'table', columns: [{ id: 'part', label: 'Part', type: 'number' }, { id: 'of', label: 'Of', type: 'number' }, { id: 'text', label: 'Text', type: 'text' }] },
            { id: 'opening', label: 'Its opening', type: 'markdown' },
            { id: 'whole', label: 'The whole text', type: 'markdown' },
            { id: 'count', label: 'Parts', type: 'number' },
            { id: 'cut', label: 'Too long to read whole', type: 'yesno' },
            { id: 'cut_note', label: 'Said to the reader', type: 'text', description: 'Says, in the run’s language, how much was read when the contract was too long; empty otherwise' },
          ],
          failed: 'agent',
        },
        {
          id: 'both',
          title: 'Read it through',
          do: 'parallel',
          branches: [
            [
              {
                id: 'overview',
                title: 'What kind of agreement',
                do: 'model',
                instructions: `From the opening of this contract below, say what kind of agreement it is, who the parties are, and what each one gives and gets, in a few sentences.{{#side}} The reader is {{side}}.{{/side}}

{{clauses.opening}}`,
                outputs: [{ id: 'kind', label: 'Kind of agreement', type: 'text' }, { id: 'parties', label: 'Parties', type: 'list' }, { id: 'gives_gets', label: 'Who gives and gets what', type: 'markdown' }],
              },
            ],
            [
              {
                id: 'read_parts',
                title: 'Go through its parts',
                do: 'repeat',
                over: '{{clauses.items}}',
                atOnce: 4,
                as: 'part',
                collect: 'part_terms',
                steps: [
                  {
                    id: 'part_terms',
                    title: 'Read a part',
                    do: 'model',
                    instructions: `Read this part ({{part.part}} of {{part.of}}) of a contract for {{#side}}{{side}}{{/side}}{{^side}}one of its parties{{/side}}, who is not a lawyer, and pull out what matters.

{{part.text}}

- terms: the terms that matter in it: how long it runs and how it renews; money (amounts, when, penalties, increases); ending it (notice, fees); liability and indemnities; confidentiality; intellectual property; non-compete or exclusivity; how disputes are settled; anything else that binds. For each, its topic (exactly one of these words, in English as written: term, money, ending, liability, confidentiality, ip, exclusivity, disputes, other), the term in a few words, what it means in practice for the reader, and its clause number as the contract writes it.
- dates: every date or deadline, and what happens then, with its clause.
- flags: anything unusual, one-sided or risky compared with what is typical for this kind of agreement: the clause, the issue (quote the exact words where they matter, in the contract's own language), how serious it is (exactly high, medium or low, in English as written), and what to ask to change.`,
                    outputs: [
                      {
                        id: 'terms',
                        label: 'Terms',
                        type: 'table',
                        columns: [
                          { id: 'topic', label: 'Topic', type: 'text' },
                          { id: 'term', label: 'Term', type: 'text' },
                          { id: 'meaning', label: 'What it means for you', type: 'text' },
                          { id: 'clause', label: 'Clause', type: 'text' },
                        ],
                      },
                      {
                        id: 'dates',
                        label: 'Dates',
                        type: 'table',
                        columns: [{ id: 'when', label: 'When', type: 'text' }, { id: 'what', label: 'What happens', type: 'text' }, { id: 'clause', label: 'Clause', type: 'text' }],
                      },
                      {
                        id: 'flags',
                        label: 'Watch out',
                        type: 'table',
                        columns: [
                          { id: 'clause', label: 'Clause', type: 'text' },
                          { id: 'issue', label: 'Issue', type: 'text' },
                          { id: 'severity', label: 'How serious', type: 'text' },
                          { id: 'ask', label: 'What to ask for', type: 'text' },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          ],
        },
        {
          id: 'merge',
          title: 'Bring it together',
          do: 'code',
          language: 'javascript',
          with: { parts: '{{read_parts.items}}' },
          code:
            LIST +
            SAY +
            String.raw`// All the parts' findings in one: each term once, by topic in the usual order and then by clause; the dates in
// order (those with a day first); what to watch out for, the most serious first; and the usual topics it says nothing on.
const TOPICS = ['term', 'money', 'ending', 'liability', 'confidentiality', 'ip', 'exclusivity', 'disputes', 'other'];
const NAMES = { term: 'How long it runs and how it renews', money: 'Money', ending: 'Ending it', liability: 'Liability and indemnities', confidentiality: 'Confidentiality', ip: 'Intellectual property', disputes: 'How disputes are settled' };
const key = (t) => String(t || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const WORDS = [
  ['ending', /terminat|notice|cancel/],
  ['ip', /intellect|copyright|licen/],
  ['exclusivity', /compet|exclusiv/],
  ['liability', /liab|indemn|insur/],
  ['confidentiality', /confiden|privacy/],
  ['disputes', /disput|arbitra|court|governing/],
  ['money', /pay|fee|price|rent|cost|money/],
  ['term', /durat|renew|length|period/],
];
const topicOf = (t) => {
  const k = key(t.topic);
  return TOPICS.includes(k) ? k : (WORDS.find(([, re]) => re.test(k)) || ['other'])[0];
};
const clause = (c) => (String(c || '').match(/\d+/g) || ['9999']).slice(0, 3).map((n) => n.padStart(4, '0')).join('.');
const level = (s) => (/high|serious|severe/i.test(String(s)) ? 0 : /med/i.test(String(s)) ? 1 : 2);
const seen = new Set();
const once = (k) => !seen.has(k) && !!seen.add(k);
const terms = [];
const dates = [];
const flags = [];
for (const p of list(input.parts)) {
  if (!p || typeof p !== 'object') continue;
  for (const t of rows(p.terms)) if (t.term && once('t' + key(t.term) + clause(t.clause))) terms.push(t);
  for (const d of rows(p.dates)) if (d.when && once('d' + key(d.when) + key(d.what))) dates.push(d);
  for (const f of rows(p.flags)) if (f.issue && once('f' + key(f.issue))) flags.push(f);
}
terms.sort((a, b) => TOPICS.indexOf(topicOf(a)) - TOPICS.indexOf(topicOf(b)) || clause(a.clause).localeCompare(clause(b.clause)));
const iso = (d) => (/\d{4}-\d{2}-\d{2}/.exec(String(d.when)) || [''])[0];
dates.sort((a, b) => (iso(a) ? 0 : 1) - (iso(b) ? 0 : 1) || iso(a).localeCompare(iso(b)) || clause(a.clause).localeCompare(clause(b.clause)));
flags.sort((a, b) => level(a.severity) - level(b.severity) || clause(a.clause).localeCompare(clause(b.clause)));
return {
  terms: terms.map((t) => ({ term: t.term, meaning: t.meaning || '', clause: t.clause || '' })),
  dates: dates.map((d) => ({ when: d.when, what: (d.what || '') + (d.clause ? ' (' + say({ en: 'clause', de: 'Klausel', es: 'cláusula', fr: 'clause', pt: 'cláusula', el: 'όρος', ja: '条項', zh: '条款' }) + ' ' + d.clause + ')' : '') })),
  flags: flags.map((f) => ({ clause: f.clause || '', issue: f.issue, severity: ['High', 'Medium', 'Low'][level(f.severity)], ask: f.ask || '' })),
  high: flags.filter((f) => level(f.severity) === 0).length,
  missing: Object.keys(NAMES).filter((t) => !terms.some((x) => topicOf(x) === t)).map((t) => NAMES[t]),
};`,
          outputs: [
            {
              id: 'terms',
              label: 'Key terms',
              type: 'table',
              columns: [{ id: 'term', label: 'Term', type: 'text' }, { id: 'meaning', label: 'What it means for you', type: 'text' }, { id: 'clause', label: 'Clause', type: 'text' }],
            },
            { id: 'dates', label: 'Dates and deadlines', type: 'table', columns: [{ id: 'when', label: 'When', type: 'text' }, { id: 'what', label: 'What happens', type: 'text' }] },
            {
              id: 'flags',
              label: 'Watch out',
              type: 'table',
              columns: [
                { id: 'clause', label: 'Clause', type: 'text' },
                { id: 'issue', label: 'Issue', type: 'text' },
                { id: 'severity', label: 'How serious', type: 'text' },
                { id: 'ask', label: 'What to ask for', type: 'text' },
              ],
            },
            { id: 'high', label: 'Serious', type: 'number' },
            { id: 'missing', label: 'Says nothing on', type: 'list' },
          ],
          failed: 'agent',
        },
        {
          id: 'serious',
          title: 'Anything serious?',
          do: 'decide',
          rule: '{{merge.high}} > 0',
          then: [
            {
              id: 'second_look',
              title: 'Take a second look',
              do: 'agent',
              instructions: `Some clauses of a contract look serious for {{#side}}{{side}}{{/side}}{{^side}}the reader{{/side}}, who is not a lawyer. Take a second look at each serious one: what is typical for this kind of agreement ({{overview.kind}}), whether such a clause usually holds where it applies (search the web where the law or common practice matters), how serious it really is, and what to ask for instead. Quote the contract's exact words, in its own language. Give how serious each is as exactly High, Medium or Low, in English as written.{{#me.country}} The reader lives in {{me.country}} (a two-letter country code): say where the law of another country would matter.{{/me.country}}{{#concerns}} What the reader is worried about: {{concerns}}{{/concerns}}

What to watch out for, as the first reading found it:
{{merge.flags}}

{{#contract}}The contract is in the file {{contract}}: read it there.{{/contract}}{{^contract}}The contract:
{{clauses.whole}}{{/contract}}

Hand in the whole list of what to watch out for: the serious ones as you now see them, and the others as they are or as you would change them.`,
              outputs: [
                {
                  id: 'flags',
                  label: 'Watch out',
                  type: 'table',
                  required: true,
                  columns: [
                    { id: 'clause', label: 'Clause', type: 'text' },
                    { id: 'issue', label: 'Issue', type: 'text' },
                    { id: 'severity', label: 'How serious', type: 'text' },
                    { id: 'ask', label: 'What to ask for', type: 'text' },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'flags',
          title: 'What to watch out for',
          do: 'code',
          language: 'javascript',
          with: { found: '{{merge.flags}}', again: '{{second_look.flags}}' },
          code:
            LIST +
            String.raw`// What to watch out for: the second look's list when it took one, else as the parts found it; how serious each is
// as High, Medium or Low (the view's filter and colours go by those words).
const again = rows(input.again).filter((f) => f.issue);
const level = (s) => (/high|serious|severe/i.test(String(s)) ? 0 : /med/i.test(String(s)) ? 1 : 2);
return { red_flags: (again.length ? again : rows(input.found)).map((f) => ({ ...f, severity: ['High', 'Medium', 'Low'][level(f.severity)] })) };`,
          outputs: [
            {
              id: 'red_flags',
              label: 'Watch out',
              type: 'table',
              columns: [
                { id: 'clause', label: 'Clause', type: 'text' },
                { id: 'issue', label: 'Issue', type: 'text' },
                { id: 'severity', label: 'How serious', type: 'text' },
                { id: 'ask', label: 'What to ask for', type: 'text' },
              ],
            },
          ],
          failed: 'agent',
        },
        {
          id: 'explain',
          title: 'Explain it in plain words',
          do: 'model',
          instructions: `Explain this contract in plain words to {{#side}}{{side}}{{/side}}{{^side}}one of its parties{{/side}}, who is not a lawyer, from what was found in it below.

- summary: in short: what kind of agreement it is, who the parties are and what each gives and gets; the three or four points that matter most for the reader in practice; what is unusual or risky. Be clear about what is uncertain, and end with: this is an explanation, not legal advice; for anything serious, have a lawyer check it.
- questions: questions to ask the other side before signing.
{{#concerns}}
What the reader is worried about (answer it): {{concerns}}
{{/concerns}}
Kind: {{overview.kind}}
Parties: {{overview.parties}}
Who gives and gets what: {{overview.gives_gets}}

Key terms:
{{merge.terms}}

Dates and deadlines:
{{merge.dates}}

What to watch out for:
{{flags.red_flags}}
{{#merge.missing}}
It says nothing on: {{merge.missing}}
{{/merge.missing}}{{#clauses.cut}}
The contract was too long to read whole: only its first part was gone through.
{{/clauses.cut}}`,
          outputs: [
            { id: 'summary', label: 'In short', type: 'markdown', required: true },
            { id: 'questions', label: 'Questions to ask', type: 'list' },
          ],
        },
      ],
      outputs: { summary: '{{explain.summary}}', cut_note: '{{clauses.cut_note}}', terms: '{{merge.terms}}', dates: '{{merge.dates}}', red_flags: '{{flags.red_flags}}', questions: '{{explain.questions}}' },
    },
    answer: [
      { id: 'summary', label: 'In short', type: 'markdown', required: true },
      { id: 'cut_note', label: 'Not all of it was read', type: 'text', description: 'Says how much was read when the contract was too long to read whole; empty otherwise' },
      {
        id: 'terms',
        label: 'Key terms',
        type: 'table',
        required: true,
        columns: [
          { id: 'term', label: 'Term', type: 'text' },
          { id: 'meaning', label: 'What it means for you', type: 'text' },
          { id: 'clause', label: 'Clause', type: 'text' },
        ],
      },
      {
        id: 'dates',
        label: 'Dates and deadlines',
        type: 'table',
        columns: [
          { id: 'when', label: 'When', type: 'text' },
          { id: 'what', label: 'What happens', type: 'text' },
        ],
      },
      {
        id: 'red_flags',
        label: 'Watch out',
        type: 'table',
        columns: [
          { id: 'clause', label: 'Clause', type: 'text' },
          { id: 'issue', label: 'Issue', type: 'text' },
          { id: 'severity', label: 'How serious', type: 'text' },
          { id: 'ask', label: 'What to ask for', type: 'text' },
        ],
      },
      { id: 'questions', label: 'Questions to ask', type: 'list' },
    ],
    examples: [
      { id: 'a-freelance-contract', name: 'A freelance contract', inputs: { text: '1. Term. This agreement runs for 12 months and renews automatically unless either party gives 90 days notice.\n2. Fees. The client pays within 60 days of invoice.\n3. IP. All work, including prior tools, belongs to the client.', side: 'The freelancer' }, checks: ['{{answer.red_flags}} is not empty', '{{answer.terms}} is not empty'] },
    ],
  },
  {
    id: 'small-web-app',
    name: 'Build a small web app',
    icon: 'app-window',
    color: 'cyan',
    category: 'Build',
    tier: 'standard',
    // The app's own words (its buttons, labels and README) are in the person's language.
    language: 'person',
    description: 'A working app from a description: plain HTML, CSS and JavaScript that opens from a file, tested before it is handed over.',
    fields: [
      { id: 'idea', label: 'What should it do?', type: 'long', required: true, placeholder: 'e.g. A tracker for my plants: when I watered each one, and which are due' },
      { id: 'users', label: 'Who it’s for', type: 'text', remember: true },
      { id: 'features', label: 'Must-haves', type: 'long' },
      { id: 'style', label: 'Look and feel', type: 'text', placeholder: 'e.g. Calm and minimal, big buttons for a phone', remember: true },
      { id: 'review', label: 'Let me check the plan before it is built', type: 'yesno', help: 'The run waits for you to keep or change its screens and features', remember: true },
    ],
    prompt: '',
    flow: {
      steps: [
        {
          id: 'spec',
          title: 'Plan the app',
          do: 'model',
          instructions: `Plan a small web app before it is built: plain HTML, CSS and JavaScript that opens straight from index.html, with no build step and nothing loaded from other sites, keeping its data in the browser (localStorage) with a way to export it to a file and import it back.

What it should do: {{idea}}
{{#users}}Who it's for: {{users}}
{{/users}}{{#features}}Must-haves:
{{features}}
{{/features}}{{#style}}Look and feel: {{style}}
{{/style}}
- name: a short name for it.
- screens: its screens or views, one a line: what each shows, and what you can do there.
- data: what it keeps: its records and their fields.
- features: its features, the must-haves first.
- checks: what to try to know it works, one check a line: every feature, with no data and with a lot, at a phone's width, in dark mode, with the keyboard only.
- later: ideas for a next version, left out of this one.`,
          outputs: [
            { id: 'name', label: 'Name', type: 'text', required: true },
            { id: 'screens', label: 'Screens', type: 'list', required: true },
            { id: 'data', label: 'What it keeps', type: 'markdown' },
            { id: 'features', label: 'Features', type: 'list', required: true },
            { id: 'checks', label: 'Checks', type: 'list', required: true },
            { id: 'later', label: 'Ideas for later', type: 'list' },
          ],
        },
        {
          id: 'approve',
          title: 'Check the plan',
          do: 'ask',
          if: someoneThere('review'),
          question: 'This is the plan for {{spec.name}}.\n\nIts screens:\n{{spec.screens}}\n\nIts features:\n{{spec.features}}\n\nShould it be built like this, or with changes?',
          fields: [{ id: 'changes', label: 'What to change', type: 'long', help: 'Leave it empty to build it as planned' }],
          waitHours: 24,
          failed: 'skip',
        },
        {
          id: 'build',
          title: 'Build it',
          do: 'agent',
          instructions: `Build this small web app in this folder.

{{spec.name}}: {{idea}}
{{#users}}Who it's for: {{users}}
{{/users}}{{#style}}Look and feel: {{style}}
{{/style}}
Its screens:
{{spec.screens}}

What it keeps:
{{spec.data}}

Its features:
{{spec.features}}
{{#approve.changes}}
Changes asked for: {{approve.changes}}
{{/approve.changes}}
Requirements:
- A static app that opens straight from index.html: plain HTML, CSS and JavaScript in a few files (index.html, style.css, app.js), no build step, nothing loaded from other sites.
- Works well on a phone and on a computer, in light and dark mode, and with the keyboard.
- Keeps its data in the browser (localStorage), with a way to export it to a file and import it back.
- Clear, friendly wording, sensible empty states, and no placeholder text left in. Its own words (buttons, labels, messages, the README) are in the language you are asked to write in, unless the description above is written in another one.
- A README.md that says what the app does and how to open it.
Try it as you go. It is tested after you, against these checks:
{{spec.checks}}`,
          outputs: [
            { id: 'files', label: 'Files', type: 'list', required: true },
            { id: 'how_to_open', label: 'How to open it', type: 'text', required: true },
            { id: 'summary', label: 'What was built', type: 'markdown', required: true },
          ],
        },
        {
          id: 'test',
          title: 'Test it',
          do: 'agent',
          instructions: `Test the web app in this folder as its users would, against these checks:
{{spec.checks}}

Open index.html in a browser (serve the folder, with python3 -m http.server, if it does not work from a file) and try each check: with no data and with a lot, at a phone's width, in dark mode, with the keyboard only. Read the code too, for errors the screen does not show. Change nothing: write what fails to CHECK.md in this folder, one problem a line with how to see it (leave it empty when all passes), and hand in whether it passes, the problems, and the app's files as they are.`,
          outputs: [
            { id: 'passes', label: 'Passes', type: 'yesno', required: true },
            { id: 'problems', label: 'Problems', type: 'list' },
            { id: 'files', label: 'Files', type: 'list' },
          ],
        },
        {
          id: 'fix',
          title: 'Fix it until it passes',
          do: 'repeat',
          if: '{{test.passes}} = no',
          until: '{{retest.passes}}',
          max: 2,
          steps: [
            {
              id: 'repair',
              title: 'Fix the problems',
              do: 'agent',
              instructions: 'The web app in this folder failed some of its checks. Read CHECK.md (what the last test found) and fix every problem in it, changing nothing that works. Keep to plain HTML, CSS and JavaScript, with no build step and nothing loaded from other sites. Hand in the files you changed.',
              outputs: [{ id: 'changed', label: 'Files changed', type: 'list' }],
            },
            {
              id: 'retest',
              title: 'Test it again',
              do: 'agent',
              instructions: `Test the web app in this folder again, against these checks:
{{spec.checks}}

Open index.html in a browser (serve the folder, with python3 -m http.server, if it does not work from a file) and try each check: with no data and with a lot, at a phone's width, in dark mode, with the keyboard only. Read the code too, for errors the screen does not show. Change nothing: write what fails to CHECK.md in this folder, in place of what it said, one problem a line with how to see it (leave it empty when all passes), and hand in whether it passes, the problems, and the app's files as they are.`,
              outputs: [{ id: 'passes', label: 'Passes', type: 'yesno', required: true }, { id: 'problems', label: 'Problems', type: 'list' }, { id: 'files', label: 'Files', type: 'list' }],
            },
          ],
        },
        {
          id: 'wrap',
          title: 'Hand it over',
          do: 'code',
          language: 'javascript',
          with: { summary: '{{build.summary}}', files: '{{build.files}}', test: '{{test}}', fixed: '{{fix.last}}', rounds: '{{fix.count}}', later: '{{spec.later}}' },
          code:
            LIST +
            String.raw`// What was built and how its testing went, its files as they are now, and the ideas for next: what is still open first.
const last = input.fixed && typeof input.fixed === 'object' && Object.keys(input.fixed).length ? input.fixed : input.test || {};
const passes = last.passes === true || /^(yes|true)$/i.test(String(last.passes));
const problems = list(last.problems).map(String).filter(Boolean);
const files = [...new Set(list(input.files).concat(list(last.files)).map((f) => String(f).trim()).filter(Boolean))];
const rounds = Number(input.rounds) || 0;
const fixes = rounds ? ', after ' + rounds + (rounds === 1 ? ' round' : ' rounds') + ' of fixes' : '';
const tested = passes
  ? 'Tested against its checks' + fixes + ': everything passed.'
  : 'Tested against its checks' + fixes + ': ' + problems.length + (problems.length === 1 ? ' problem is' : ' problems are') + ' still open (first among the ideas for next, and in CHECK.md).';
return { summary: String(input.summary || '').trim() + '\n\n' + tested, files, next: problems.map((p) => 'Fix: ' + p).concat(list(input.later).map(String)), passes };`,
          outputs: [
            { id: 'summary', label: 'What was built', type: 'markdown' },
            { id: 'files', label: 'Files', type: 'list' },
            { id: 'next', label: 'Ideas for next', type: 'list' },
            { id: 'passes', label: 'Passes', type: 'yesno' },
          ],
          failed: 'agent',
        },
      ],
      outputs: { summary: '{{wrap.summary}}', files: '{{wrap.files}}', how_to_open: '{{build.how_to_open}}', next: '{{wrap.next}}' },
    },
    answer: [
      { id: 'summary', label: 'What was built', type: 'markdown', required: true },
      { id: 'files', label: 'Files', type: 'list', required: true },
      { id: 'how_to_open', label: 'How to open it', type: 'text', required: true },
      { id: 'next', label: 'Ideas for next', type: 'list' },
    ],
    examples: [
      { id: 'plant-tracker', name: 'A plant tracker', inputs: { idea: 'A tracker for my plants: when I watered each one, and which are due', style: 'Calm and minimal, big buttons for a phone' }, checks: ['{{answer.files}} contains index.html'] },
    ],
  },
  // Blocks: small templates made to be steps of others (Add a step offers them), each a few cheap steps.
  {
    id: 'sum-up-page',
    name: 'Sum up a page',
    icon: 'file-search',
    color: 'teal',
    category: 'Blocks',
    block: true,
    description: 'Reads the page at a link and sums it up: a step for other apps, or on its own.',
    fields: [
      { id: 'url', label: 'Link', type: 'text', required: true, placeholder: 'https://…' },
      { id: 'length', label: 'How long', type: 'choice', options: ['A line', 'A paragraph', 'Key points'], default: 'A paragraph' },
    ],
    prompt: '',
    flow: {
      steps: [
        { id: 'read', title: 'Read the page', do: 'tool', tool: 'read_page', with: { url: '{{url}}' }, failed: 'agent' },
        { id: 'sum', title: 'Sum it up', do: 'model', instructions: 'Sum up the page below as {{length}}, in plain words: what it says, leaving out menus, ads and links. Give its title too.\n\n{{read.text}}', outputs: [{ id: 'title', label: 'Title', type: 'text' }, { id: 'summary', label: 'Summary', type: 'markdown', required: true }] },
      ],
    },
    answer: [
      { id: 'title', label: 'Title', type: 'text' },
      { id: 'summary', label: 'Summary', type: 'markdown', required: true },
    ],
  },
  {
    id: 'translate',
    name: 'Translate',
    icon: 'languages',
    color: 'indigo',
    category: 'Blocks',
    block: true,
    description: 'Puts a text into another language, keeping its meaning, names and layout.',
    fields: [
      { id: 'text', label: 'The text', type: 'long', required: true },
      { id: 'language', label: 'Into', type: 'text', required: true, placeholder: 'e.g. French' },
      { id: 'tone', label: 'Tone', type: 'choice', options: ['As it is', 'Plainer', 'More formal'], default: 'As it is' },
    ],
    prompt: '',
    flow: {
      steps: [
        {
          id: 'put',
          title: 'Translate it',
          do: 'model',
          instructions: 'Translate the text below into {{language}}. Keep its meaning, names, numbers and layout (lists, headings, line breaks); tone: {{tone}}. Give only the translation.\n\n{{text}}',
          outputs: [{ id: 'translation', label: 'Translation', type: 'markdown', required: true }],
        },
      ],
    },
    answer: [{ id: 'translation', label: 'Translation', type: 'markdown', required: true }],
  },
  {
    id: 'web-answer',
    name: 'Answer from the web',
    icon: 'globe',
    color: 'blue',
    category: 'Blocks',
    block: true,
    description: 'Searches the web for a question and answers it in a few lines, with the links it used.',
    fields: [{ id: 'question', label: 'The question', type: 'long', required: true, placeholder: 'e.g. What is the population of Lisbon?' }],
    prompt: '',
    flow: {
      steps: [
        { id: 'search', title: 'Search the web', do: 'tool', tool: 'web_search', with: { query: '{{question}}' }, failed: 'agent' },
        {
          id: 'answer',
          title: 'Answer it',
          do: 'model',
          instructions: 'Answer the question from the search results below, in a few plain lines. Say where they disagree or do not say, and do not add what they do not hold. Give the links you used.\n\nQuestion: {{question}}\n\nResults:\n{{search.text}}',
          outputs: [
            { id: 'answer', label: 'Answer', type: 'markdown', required: true },
            { id: 'sources', label: 'Sources', type: 'list' },
          ],
        },
      ],
    },
    answer: [
      { id: 'answer', label: 'Answer', type: 'markdown', required: true },
      { id: 'sources', label: 'Sources', type: 'list' },
    ],
  },
  {
    id: 'sort-into-kinds',
    name: 'Sort into kinds',
    icon: 'list-checks',
    color: 'amber',
    category: 'Blocks',
    block: true,
    description: 'Says which of your kinds a text is (a bug or a question, say), and why in a sentence.',
    fields: [
      { id: 'text', label: 'The text', type: 'long', required: true },
      { id: 'kinds', label: 'The kinds', type: 'text', required: true, placeholder: 'e.g. bug, question, sales, other' },
    ],
    prompt: '',
    flow: {
      steps: [
        {
          id: 'sort',
          title: 'Sort it',
          do: 'model',
          instructions: 'Which one of these kinds is the text below: {{kinds}}? Give the kind word for word as written there, and why in one sentence.\n\n{{text}}',
          outputs: [
            { id: 'kind', label: 'Kind', type: 'text', required: true },
            { id: 'why', label: 'Why', type: 'text' },
          ],
        },
      ],
    },
    answer: [
      { id: 'kind', label: 'Kind', type: 'text', required: true },
      { id: 'why', label: 'Why', type: 'text' },
    ],
  },
  {
    id: 'pull-out-facts',
    name: 'Pull out the facts',
    icon: 'scroll-text',
    color: 'green',
    category: 'Blocks',
    block: true,
    description: 'Lists the facts in a text that you ask for (names, dates, amounts…), each as it is written.',
    fields: [
      { id: 'text', label: 'The text', type: 'long', required: true },
      { id: 'what', label: 'Which facts', type: 'text', placeholder: 'e.g. names, dates and amounts' },
    ],
    prompt: '',
    flow: {
      steps: [
        {
          id: 'pull',
          title: 'Pull them out',
          do: 'model',
          instructions: 'From the text below, list {{#what}}these facts: {{what}}{{/what}}{{^what}}the facts that matter{{/what}}. One short line each, as the text has it; nothing it does not say.\n\n{{text}}',
          outputs: [{ id: 'facts', label: 'Facts', type: 'list', required: true }],
        },
      ],
    },
    answer: [{ id: 'facts', label: 'Facts', type: 'list', required: true }],
  },
];

/**
 * The templates, tidied like any recipe: the ten tasks above, Explore (a magazine made for you, opened on its own
 * page: explore.ts), the apps for keeping up with a research field (Paper radar and the rest: templates-research.ts),
 * those for papers (reading, writing and presenting them: templates-papers.ts), the apps for everyday things (the
 * weather, sports, food, films and games, plans, charts: templates-more.ts), the lab's (labelling, research sprints,
 * sweeps, the weekly report and the lab notebook: templates-lab.ts), then the blocks. The program that runs one is
 * settled for each run (runwith.ts): what the run picks, the choice kept for it, the setting; `agent` here is only the
 * program a model named by name would be for.
 */
const ALL: Draft[] = [...T.filter((t) => !t.block), EXPLORE, ...RESEARCH, ...PAPERS, ...MORE, ...LAB, ...AUDIO, ...T.filter((t) => t.block)];
const UIS = { ...VIEWS, ...MORE_VIEWS, ...RESEARCH_VIEWS, ...PAPER_VIEWS, ...LAB_VIEWS, ...AUDIO_VIEWS, [EXPLORE.id]: EXPLORE_UI };
export const TEMPLATES: AppTemplate[] = ALL.map((t) => ({ ...cleanRecipe({ ...t, agent: 'claude', tools: null, limits: {}, ...(UIS[t.id] ? { ui: UIS[t.id] } : {}) }), id: t.id }));

export const templateById = (id: string): AppTemplate | null => TEMPLATES.find((t) => t.id === id) ?? null;
