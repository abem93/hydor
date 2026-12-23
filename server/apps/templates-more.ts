// More ready-made apps, for everyday things: the weather where you are going, a team's matches, what to cook and
// eat this week, gifts, what to watch, games and a quiz to play, what is on in a city, plans for training, saving and
// studying, charts of your own numbers and of countries, markets, a topic as a timeline, a place on a map, books.
// Each is small and quick: it asks a few things, gets real data where a free service has it (Open-Meteo, TheSportsDB,
// TheMealDB, TVmaze, CheapShark, Open Library, Wikipedia, the World Bank, Frankfurter, CoinGecko, OpenStreetMap), lets
// a program do what must come out exact (dates, sums, scores, rankings, the shapes the charts draw), and asks a model
// only to read, pick and say it in plain words. No agent does their work unless a step fails. Their views (views-more.ts)
// show the answer as cards, charts, maps and timelines, and work on a phone too.
//
// The programs are JavaScript as the code steps show them: String.raw keeps their backslashes as written, so none of
// them uses a backtick or a template literal. The services that ask for it are told who is calling (User-Agent).
import type { AppTemplate } from '../../shared/apps.ts';

type Draft = Omit<AppTemplate, 'agent' | 'tools' | 'limits'>;

/** Who is calling, for the services that ask (OpenStreetMap, CheapShark, Wikipedia). */
const UA = 'Hydor (+https://github.com/algoprog/hydor)';
const HEADERS = { 'User-Agent': UA };

// ---- what the programs share ----------------------------------------------------------------------------------

/** A value as a list: as it is, from JSON an agent handed in, or from lines of text; rows: the objects in it. */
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
function num(v) {
  if (v === null || v === undefined || v === '') return null;
  const n = typeof v === 'number' ? v : Number(String(v).replace(/[^\d.\-]/g, ''));
  return isFinite(n) ? n : null;
}
`;

/** The JSON an address answered with, from what http_request gives (its status and headers, a blank line, the body). */
export const BODY = String.raw`// The JSON an address answered with: http_request gives its status and headers, a blank line, then the body. An
// answer cut short (a long list) keeps the items that came whole.
function bodyOf(r) {
  if (r && typeof r === 'object' && !Array.isArray(r)) {
    if (r.data && typeof r.data === 'object') return r.data;
    if (!('text' in r)) return Object.keys(r).length ? r : null;
  }
  let t = String(r && typeof r === 'object' ? r.text || '' : r || '');
  if (/^HTTP \d/.test(t)) {
    const at = t.indexOf('\n\n');
    t = at >= 0 ? t.slice(at + 2) : '';
  }
  t = t.replace(/\n(?:… \(cut at [\d,]+ characters of [\d,]+\)|\(The answer was longer than [^)]*\))\s*$/, '').trim();
  if (!/^[[{]/.test(t)) return null;
  try {
    return JSON.parse(t);
  } catch (e) {}
  const open = [];
  let str = false;
  let esc = false;
  let cut = -1;
  let close = '';
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (str) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === '"') str = false;
    } else if (c === '"') str = true;
    else if (c === '{') open.push('}');
    else if (c === '[') open.push(']');
    else if (c === '}' || c === ']') open.pop();
    else if (c === ',' && open.length) {
      cut = i;
      close = open.slice().reverse().join('');
    }
  }
  if (cut < 0) return null;
  try {
    return JSON.parse(t.slice(0, cut) + close);
  } catch (e) {
    return null;
  }
}
`;

/** The place a name stands for: Open-Meteo's search first (names in the person's language), then OpenStreetMap's (any language, any kind of place). */
const PLACE = String.raw`// The place a search found that fits what was asked best: one in the region or country named after a comma ("Paris,
// Texas"), then one of exactly that name, then the most populous. When it finds none (a name in another language, a
// coast, a district), OpenStreetMap's search is asked instead.
async function placeOf(found, asked, ctx) {
  const results = ((bodyOf(found) || {}).results || []).filter((p) => isFinite(Number(p.latitude)) && isFinite(Number(p.longitude)));
  const plain = (s) => String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const name = plain(String(asked || '').split(',')[0]);
  const words = plain(String(asked || '').split(',').slice(1).join(' ')).split(/\s+/).filter((w) => w.length > 1);
  if (results.length) {
    const score = (p) => words.filter((w) => plain([p.admin1, p.admin2, p.country, p.country_code].join(' ')).includes(w)).length * 1e12 + (plain(p.name) === name ? 1e11 : 0) + (Number(p.population) || 0);
    const p = results.slice().sort((a, b) => score(b) - score(a))[0];
    const twins = results.filter((q) => plain(q.name) === plain(p.name)).length > 1;
    const region = twins && p.admin1 && !plain(p.admin1).includes(plain(p.name)) ? p.admin1 : '';
    // An island's point is its middle, often high up: its weather is worked out for the coast instead.
    return { name: p.name, label: [p.name, region, p.country].filter(Boolean).join(', '), lat: Number(p.latitude), lng: Number(p.longitude), country: p.country || '', coast: /^ISLS?$/.test(String(p.feature_code || '')) };
  }
  try {
    const r = await ctx.tool('http_request', { url: 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=' + encodeURIComponent((ctx.locale && ctx.locale.lang) || 'en') + '&q=' + encodeURIComponent(String(asked || '')), headers: { 'User-Agent': '${UA}' } }, { title: 'Look it up on OpenStreetMap' });
    const hit = (bodyOf(r) || [])[0];
    if (hit && isFinite(Number(hit.lat))) {
      const parts = String(hit.display_name || '').split(', ');
      return { name: hit.name || parts[0] || String(asked), label: [parts[0], parts.length > 2 ? parts[parts.length - 1] : ''].filter(Boolean).join(', '), lat: Number(hit.lat), lng: Number(hit.lon), country: parts.length > 1 ? parts[parts.length - 1] : '', coast: hit.type === 'island' };
    }
  } catch (e) {}
  return null;
}
`;

/** The weather codes Open-Meteo gives (WMO), in words and as a picture. */
const SKY = String.raw`const SKY = {
  0: ['Clear', '☀️'], 1: ['Mostly clear', '🌤️'], 2: ['Partly cloudy', '⛅'], 3: ['Overcast', '☁️'], 45: ['Fog', '🌫️'], 48: ['Freezing fog', '🌫️'],
  51: ['Light drizzle', '🌦️'], 53: ['Drizzle', '🌦️'], 55: ['Heavy drizzle', '🌧️'], 56: ['Freezing drizzle', '🌧️'], 57: ['Freezing drizzle', '🌧️'],
  61: ['Light rain', '🌦️'], 63: ['Rain', '🌧️'], 65: ['Heavy rain', '🌧️'], 66: ['Freezing rain', '🌧️'], 67: ['Freezing rain', '🌧️'],
  71: ['Light snow', '🌨️'], 73: ['Snow', '🌨️'], 75: ['Heavy snow', '❄️'], 77: ['Snow grains', '🌨️'], 80: ['Light showers', '🌦️'], 81: ['Showers', '🌧️'],
  82: ['Heavy showers', '⛈️'], 85: ['Snow showers', '🌨️'], 86: ['Heavy snow showers', '❄️'], 95: ['Thunderstorm', '⛈️'], 96: ['Thunderstorm with hail', '⛈️'], 99: ['Thunderstorm with hail', '⛈️'],
};
`;

/** A search's results as the programs read them (the JSON a search gave, or the numbered list it wrote). */
const HITS = String.raw`function hitsOf(r) {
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
`;

// ---- the apps --------------------------------------------------------------------------------------------------

// ---- sports ---------------------------------------------------------------------------------------------------

/** TheSportsDB's free key, for anyone to use (30 calls a minute). */
const SPORTSDB = 'https://www.thesportsdb.com/api/v1/json/123';

const DAY_COLS = [
  { id: 'date', label: 'Date', type: 'date' as const },
  { id: 'icon', label: 'Sky', type: 'text' as const },
  { id: 'sky', label: 'In words', type: 'text' as const },
  { id: 'high', label: 'High', type: 'number' as const },
  { id: 'low', label: 'Low', type: 'number' as const },
  { id: 'rain', label: 'Rain', type: 'number' as const },
  { id: 'chance', label: 'Chance of rain, %', type: 'number' as const },
  { id: 'wind', label: 'Wind', type: 'number' as const },
  { id: 'uv', label: 'UV index', type: 'number' as const },
  { id: 'sunrise', label: 'Sunrise', type: 'text' as const },
  { id: 'sunset', label: 'Sunset', type: 'text' as const },
  { id: 'score', label: 'Good to be out (0 to 10)', type: 'number' as const },
];
const RESULT_COLS = [
  { id: 'date', label: 'Date', type: 'date' as const },
  { id: 'opponent', label: 'Opponent', type: 'text' as const },
  { id: 'venue', label: 'Home or away', type: 'text' as const },
  { id: 'competition', label: 'Competition', type: 'text' as const },
  { id: 'score', label: 'Score', type: 'text' as const },
  { id: 'result', label: 'Result', type: 'text' as const, description: 'W, D or L' },
  { id: 'scored', label: 'Scored', type: 'number' as const },
  { id: 'conceded', label: 'Conceded', type: 'number' as const },
];
const FIXTURE_COLS = [
  { id: 'date', label: 'Date', type: 'date' as const },
  { id: 'time', label: 'Time', type: 'text' as const },
  { id: 'opponent', label: 'Opponent', type: 'text' as const },
  { id: 'venue', label: 'Home or away', type: 'text' as const },
  { id: 'competition', label: 'Competition', type: 'text' as const },
  { id: 'days', label: 'Days from today', type: 'number' as const },
];
const NEWS_COLS = [
  { id: 'title', label: 'Story', type: 'text' as const },
  { id: 'source', label: 'Source', type: 'text' as const },
  { id: 'date', label: 'Date', type: 'text' as const },
  { id: 'gist', label: 'In a sentence', type: 'text' as const },
  { id: 'url', label: 'Link', type: 'url' as const },
];
const MEETING_COLS = [
  { id: 'date', label: 'Date', type: 'text' as const },
  { id: 'home', label: 'Home', type: 'text' as const },
  { id: 'away', label: 'Away', type: 'text' as const },
  { id: 'score', label: 'Score', type: 'text' as const },
  { id: 'winner', label: 'Won', type: 'text' as const },
];

/** The team TheSportsDB knows by a name, in the sport or league asked for. */
const TEAM = String.raw`// The team TheSportsDB knows by that name, the one in the sport, league or country asked for when several are.
function teamOf(found, hint) {
  const teams = (bodyOf(found) || {}).teams || [];
  const words = String(hint || '').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2);
  const score = (t) => words.filter((w) => [t.strSport, t.strLeague, t.strLeague2, t.strCountry].filter(Boolean).join(' ').toLowerCase().includes(w)).length;
  return teams.slice().sort((a, b) => score(b) - score(a))[0] || null;
}
`;

// ---- food ------------------------------------------------------------------------------------------------------

/** TheMealDB with its free test key. */
const MEALDB = 'https://www.themealdb.com/api/json/v1/1';

/** Ingredients as the recipes name them, matched to what someone has; what a diet leaves out; the basics in every cupboard. */
const KITCHEN = String.raw`// Ingredients as words to compare: small letters, no accents, quantities and words like "fresh" left out, plurals as one.
const QUIET = new Set(['a', 'an', 'some', 'of', 'the', 'fresh', 'frozen', 'leftover', 'leftovers', 'cooked', 'raw', 'dried', 'chopped', 'sliced', 'large', 'small', 'big', 'ripe', 'half', 'whole', 'can', 'cans', 'tin', 'tins', 'jar', 'bag', 'bunch', 'pack', 'packet', 'few', 'couple', 'g', 'kg', 'ml', 'l', 'lb', 'lbs', 'oz', 'cup', 'cups', 'tbsp', 'tsp', 'piece', 'pieces']);
const stem = (w) => (w.length > 3 ? w.replace(/ies$/, 'y').replace(/(o|ch|sh|ss|x)es$/, '$1').replace(/([^s])s$/, '$1') : w);
const words = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z ]+/g, ' ')
    .split(' ')
    .filter((w) => w.length > 1 && !QUIET.has(w))
    .map(stem);
// One thing matches another when all the words of one are in the other ("chicken" and "chicken breasts").
const matches = (a, b) => {
  const x = words(a);
  const y = words(b);
  return !!x.length && !!y.length && (x.every((w) => y.includes(w)) || y.every((w) => x.includes(w)));
};
const STAPLE = /^(salt|sea salt|table salt|pepper|black pepper|white pepper|ground pepper|oil|olive oil|extra virgin olive oil|vegetable oil|sunflower oil|canola oil|rapeseed oil|water|cold water|hot water|boiling water|ice|sugar|caster sugar|granulated sugar|brown sugar|flour|plain flour|paprika|smoked paprika|cumin|ground cumin|cumin seeds|oregano|dried oregano|thyme|dried thyme|cinnamon|ground cinnamon|chilli powder|chili powder|chilli flakes|red pepper flakes|cayenne pepper|turmeric|ground turmeric|ground coriander|coriander seeds|garam masala|curry powder|bay leaf|bay leaves|nutmeg|mixed herbs|vinegar|white wine vinegar|stock cube|stock|vegetable stock|chicken stock)$/;
const isStaple = (s) => STAPLE.test(String(s || '').toLowerCase().trim());
const MEAT = /\b(chicken|beef|pork|lamb|mutton|goat|veal|bacon|ham|prosciutto|pancetta|salami|chorizo|sausages?|mince|turkey|duck|venison|steak|brisket|ribs?|liver|kidney|gammon)\b/i;
const FISH = /\b(fish|salmon|tuna|cod|haddock|mackerel|sardines?|anchov(y|ies)|prawns?|shrimps?|crab|lobster|mussels|clams|squid|octopus|scallops?|trout|sea bass|monkfish|tilapia|fish sauce|oyster sauce)\b/i;
const ANIMAL = /\b(eggs?|milk|cheese|butter|cream|yogh?urt|honey|ghee|mayonnaise|parmesan|mozzarella|cheddar|feta|ricotta|gelatine)\b/i;
const PORK = /\b(pork|bacon|ham|prosciutto|pancetta|salami|chorizo|sausages?|gammon|lard)\b/i;
const GLUTEN = /\b(flour|bread|breadcrumbs|pasta|spaghetti|penne|fusilli|linguine|tagliatelle|lasagne|macaroni|noodles|couscous|bulgur|barley|semolina|wheat|tortillas?|pitta|pita|naan|soy sauce|beer|biscuits?|cake|pastry|puff pastry|filo)\b/i;
// Whether a recipe (its category and ingredients) suits a diet.
function suits(diet, category, items) {
  const all = items.join(' | ');
  const cat = String(category || '');
  if (diet === 'Vegetarian') return !/^(Beef|Chicken|Lamb|Pork|Seafood|Goat)$/.test(cat) && !MEAT.test(all) && !FISH.test(all);
  if (diet === 'Vegan') return !/^(Beef|Chicken|Lamb|Pork|Seafood|Goat)$/.test(cat) && !MEAT.test(all) && !FISH.test(all) && !ANIMAL.test(all);
  if (diet === 'Pescatarian') return !/^(Beef|Chicken|Lamb|Pork|Goat)$/.test(cat) && !MEAT.test(all);
  if (diet === 'No pork') return cat !== 'Pork' && !PORK.test(all);
  if (diet === 'Gluten-free') return !GLUTEN.test(all);
  return true;
}
// A recipe's ingredients with their amounts, as TheMealDB lists them.
function ingredientsOf(m) {
  const out = [];
  for (let i = 1; i <= 20; i++) {
    const item = String(m['strIngredient' + i] || '').trim();
    if (item) out.push({ item, amount: String(m['strMeasure' + i] || '').trim() });
  }
  return out;
}
const linkOf = (v) => (/^https?:\/\/\S+$/.test(String(v || '').trim()) ? String(v).trim() : null);
`;

const RECIPE_COLS = [
  { id: 'name', label: 'Recipe', type: 'text' as const },
  { id: 'picture', label: 'Picture', type: 'image' as const },
  { id: 'area', label: 'Cuisine', type: 'text' as const },
  { id: 'minutes', label: 'Minutes', type: 'number' as const },
  { id: 'difficulty', label: 'How hard', type: 'text' as const },
  { id: 'uses', label: 'Uses of yours', type: 'number' as const },
  { id: 'missing', label: 'Missing', type: 'number' as const },
  { id: 'uses_list', label: 'What it uses of yours', type: 'text' as const },
  { id: 'missing_list', label: 'What you would need', type: 'text' as const },
  { id: 'fits', label: 'Fits your time', type: 'yesno' as const },
  { id: 'video', label: 'Video', type: 'url' as const },
  { id: 'link', label: 'Recipe page', type: 'url' as const },
];
const STEP_COLS = [
  { id: 'recipe', label: 'Recipe', type: 'text' as const },
  { id: 'n', label: 'Step', type: 'number' as const },
  { id: 'step', label: 'What to do', type: 'text' as const },
  { id: 'minutes', label: 'Minutes', type: 'number' as const },
];
const INGREDIENT_COLS = [
  { id: 'recipe', label: 'Recipe', type: 'text' as const },
  { id: 'item', label: 'Ingredient', type: 'text' as const },
  { id: 'amount', label: 'Amount', type: 'text' as const },
  { id: 'have', label: 'You have it', type: 'yesno' as const },
];
const DINNER_COLS = [
  { id: 'day', label: 'Day', type: 'number' as const },
  { id: 'date', label: 'Date', type: 'date' as const },
  { id: 'meal', label: 'Dinner', type: 'text' as const },
  { id: 'picture', label: 'Picture', type: 'image' as const },
  { id: 'area', label: 'Cuisine', type: 'text' as const },
  { id: 'category', label: 'Kind', type: 'text' as const },
  { id: 'why', label: 'Why', type: 'text' as const },
  { id: 'ingredients', label: 'Ingredients', type: 'text' as const },
  { id: 'method', label: 'Method', type: 'text' as const },
  { id: 'video', label: 'Video', type: 'url' as const },
  { id: 'link', label: 'Recipe page', type: 'url' as const },
];
const SHOP_COLS = [
  { id: 'item', label: 'Item', type: 'text' as const },
  { id: 'amount', label: 'How much', type: 'text' as const },
  { id: 'aisle', label: 'Aisle', type: 'text' as const },
  { id: 'meals', label: 'For', type: 'text' as const },
  { id: 'staple', label: 'Probably in the cupboard', type: 'yesno' as const },
];

// ---- shopping, films and games, plans, charts, timelines, places, books ---------------------------------------------

const GIFT_COLS = [
  { id: 'idea', label: 'Idea', type: 'text' as const },
  { id: 'kind', label: 'Kind', type: 'text' as const },
  { id: 'why', label: 'Why it suits them', type: 'text' as const },
  { id: 'low', label: 'From', type: 'number' as const },
  { id: 'high', label: 'To', type: 'number' as const },
  { id: 'example', label: 'One to buy', type: 'text' as const },
  { id: 'price', label: 'Its price', type: 'number' as const },
  { id: 'shop', label: 'Shop', type: 'text' as const },
  { id: 'link', label: 'Link', type: 'url' as const },
  { id: 'fits', label: 'Within the budget', type: 'yesno' as const },
  { id: 'picture', label: 'Picture', type: 'image' as const },
];
const WATCH_COLS = [
  { id: 'title', label: 'Title', type: 'text' as const },
  { id: 'year', label: 'Year', type: 'number' as const },
  { id: 'kind', label: 'Film or show', type: 'text' as const },
  { id: 'genre', label: 'Genre', type: 'text' as const },
  { id: 'minutes', label: 'Minutes', type: 'number' as const },
  { id: 'rating', label: 'Rating', type: 'number' as const },
  { id: 'where', label: 'Where to watch', type: 'text' as const },
  { id: 'on_yours', label: 'On your services', type: 'yesno' as const },
  { id: 'why', label: 'Why', type: 'text' as const },
  { id: 'picture', label: 'Picture', type: 'image' as const },
  { id: 'video', label: 'Trailer', type: 'url' as const },
  { id: 'link', label: 'More about it', type: 'url' as const },
];
const GAME_COLS = [
  { id: 'title', label: 'Game', type: 'text' as const },
  { id: 'year', label: 'Year', type: 'number' as const },
  { id: 'out', label: 'Comes out', type: 'text' as const },
  { id: 'coming', label: 'Coming soon', type: 'yesno' as const },
  { id: 'genre', label: 'Genre', type: 'text' as const },
  { id: 'platforms', label: 'Plays on', type: 'text' as const },
  { id: 'hours', label: 'Hours to finish', type: 'number' as const },
  { id: 'why', label: 'Why', type: 'text' as const },
  { id: 'free', label: 'Free to play', type: 'yesno' as const },
  { id: 'price', label: 'Best price now, US$', type: 'number' as const },
  { id: 'lowest', label: 'Lowest ever, US$', type: 'number' as const },
  { id: 'price_now', label: 'Best price now', type: 'text' as const, description: 'The price in US dollars as the person reads it, with its worth in their currency when that is another' },
  { id: 'store', label: 'Store', type: 'text' as const },
  { id: 'deal', label: 'Deal', type: 'url' as const },
  { id: 'picture', label: 'Picture', type: 'image' as const },
  { id: 'video', label: 'Trailer', type: 'url' as const },
];
const QUESTION_COLS = [
  { id: 'n', label: 'Number', type: 'number' as const },
  { id: 'question', label: 'Question', type: 'text' as const },
  { id: 'a', label: 'A', type: 'text' as const },
  { id: 'b', label: 'B', type: 'text' as const },
  { id: 'c', label: 'C', type: 'text' as const },
  { id: 'd', label: 'D', type: 'text' as const },
  { id: 'answer', label: 'Right answer', type: 'text' as const, description: 'A, B, C or D' },
  { id: 'explain', label: 'Why', type: 'text' as const },
];
const EVENT_COLS = [
  { id: 'name', label: 'What', type: 'text' as const },
  { id: 'date', label: 'Date', type: 'date' as const },
  { id: 'time', label: 'Time', type: 'text' as const },
  { id: 'venue', label: 'Where', type: 'text' as const },
  { id: 'kind', label: 'Kind', type: 'text' as const },
  { id: 'price', label: 'Price', type: 'text' as const },
  { id: 'why', label: 'Why go', type: 'text' as const },
  { id: 'url', label: 'Link', type: 'url' as const },
  { id: 'lat', label: 'Latitude', type: 'number' as const },
  { id: 'lng', label: 'Longitude', type: 'number' as const },
  { id: 'picture', label: 'Picture', type: 'image' as const },
];
const SAVING_COLS = [
  { id: 'month', label: 'Month', type: 'text' as const },
  { id: 'put_in', label: 'Put in so far', type: 'number' as const },
  { id: 'interest', label: 'Interest so far', type: 'number' as const },
  { id: 'balance', label: 'Balance', type: 'number' as const },
  { id: 'needed', label: 'On track for the goal', type: 'number' as const },
];
const TIMELINE_COLS = [
  { id: 'year', label: 'Year', type: 'number' as const, description: 'Negative before the common era' },
  { id: 'date', label: 'When', type: 'text' as const },
  { id: 'title', label: 'What happened', type: 'text' as const },
  { id: 'what', label: 'In a few sentences', type: 'text' as const },
  { id: 'kind', label: 'Kind', type: 'text' as const },
  { id: 'importance', label: 'How much it matters (1 to 3)', type: 'number' as const },
];
const PLACE_COLS = [
  { id: 'n', label: 'Stop', type: 'number' as const },
  { id: 'name', label: 'Place', type: 'text' as const },
  { id: 'kind', label: 'Kind', type: 'text' as const },
  { id: 'about', label: 'What it is', type: 'text' as const },
  { id: 'why', label: 'Why go', type: 'text' as const },
  { id: 'km', label: 'Km from the centre', type: 'number' as const },
  { id: 'lat', label: 'Latitude', type: 'number' as const },
  { id: 'lng', label: 'Longitude', type: 'number' as const },
  { id: 'picture', label: 'Picture', type: 'image' as const },
  { id: 'link', label: 'More about it', type: 'url' as const },
  { id: 'pick', label: 'A pick for you', type: 'yesno' as const },
];
const BOOK_COLS = [
  { id: 'title', label: 'Book', type: 'text' as const },
  { id: 'author', label: 'Author', type: 'text' as const },
  { id: 'year', label: 'First published', type: 'number' as const },
  { id: 'pages', label: 'Pages', type: 'number' as const },
  { id: 'rating', label: 'Rating (out of 5)', type: 'number' as const },
  { id: 'genre', label: 'Kind', type: 'text' as const },
  { id: 'why', label: 'Why you may like it', type: 'text' as const },
  { id: 'cover', label: 'Cover', type: 'image' as const },
  { id: 'link', label: 'At Open Library', type: 'url' as const },
  { id: 'subjects', label: 'About', type: 'text' as const },
];

export const MORE: Draft[] = [
  // ---- the weather -----------------------------------------------------------------------------------------------
  {
    id: 'weather-outlook',
    name: 'Weather outlook',
    icon: 'cloud-sun',
    color: 'cyan',
    category: 'Weather',
    description: 'The days ahead anywhere: highs and lows, rain and wind on charts, the next 48 hours, the best days for what you plan, and what to wear.',
    fields: [
      { id: 'place', label: 'Where', type: 'text', required: true, placeholder: 'e.g. Lisbon, or Zermatt, Switzerland', from: 'me.home' },
      { id: 'days', label: 'How far ahead', type: 'choice', options: ['3 days', '7 days', '14 days'], default: '7 days', remember: true },
      { id: 'plans', label: 'What you’re planning', type: 'text', placeholder: 'e.g. A hike, a picnic, drying the washing' },
      { id: 'units', label: 'Units', type: 'choice', options: ['Metric', 'Imperial'], default: 'Metric', from: 'me.units' },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        { id: 'search', title: 'Look the place up', do: 'tool', tool: 'http_request', with: { url: 'https://geocoding-api.open-meteo.com/v1/search?count=10&language={{lang}}&format=json&name={{place}}' }, failed: 'skip' },
        {
          id: 'spot',
          title: 'Pick the place',
          do: 'code',
          language: 'javascript',
          with: { found: '{{search}}', place: '{{place}}', days: '{{days}}', units: '{{units}}' },
          code:
            BODY +
            PLACE +
            String.raw`// The place, and the address of its forecast: the days asked for, the next 48 hours and the weather now, in the units asked for.
const p = await placeOf(input.found, input.place, ctx);
if (!p) throw new Error('No place called “' + input.place + '” was found: check its spelling, or add its country');
const days = Math.min(16, Math.max(1, parseInt(String(input.days || '7'), 10) || 7));
const us = /^(?:imperial|fahrenheit)$/i.test(String(input.units || ''));
const url =
  'https://api.open-meteo.com/v1/forecast?latitude=' + p.lat + '&longitude=' + p.lng + (p.coast ? '&elevation=0' : '') + '&timezone=auto&forecast_days=' + days + '&forecast_hours=48' +
  '&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m' +
  '&hourly=temperature_2m,precipitation_probability,weather_code' +
  '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,uv_index_max,sunrise,sunset' +
  (us ? '&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch' : '');
return { label: p.label, lat: p.lat, lng: p.lng, at: p.lat + ',' + p.lng, url };`,
          outputs: [
            { id: 'label', label: 'Place', type: 'text' },
            { id: 'lat', label: 'Latitude', type: 'number' },
            { id: 'lng', label: 'Longitude', type: 'number' },
            { id: 'at', label: 'Where on a map', type: 'text' },
            { id: 'url', label: 'Its forecast', type: 'url' },
          ],
          failed: 'agent',
        },
        { id: 'forecast', title: 'Get the forecast', do: 'tool', tool: 'http_request', with: { url: '{{spot.url}}', max_chars: 200000 }, failed: 'agent' },
        {
          id: 'shape',
          title: 'Lay out the days',
          do: 'code',
          language: 'javascript',
          with: { forecast: '{{forecast}}', units: '{{units}}' },
          code:
            BODY +
            SKY +
            String.raw`// Each day as the view shows it (its sky in words and as a picture, highs and lows, rain, wind, UV, sunrise and sunset)
// with a score for how good it is to be out (dry, mild and calm days highest), the next 48 hours, and the weather now.
const f = bodyOf(input.forecast);
if (!f || !f.daily || !Array.isArray(f.daily.time)) throw new Error('The forecast did not come back: try again in a minute');
const us = /^(?:imperial|fahrenheit)$/i.test(String(input.units || ''));
const at = (a, i) => (Array.isArray(a) && a[i] !== null && a[i] !== undefined && isFinite(Number(a[i])) ? Number(a[i]) : null);
const one = (v) => (v === null ? null : Math.round(v * 10) / 10);
const d = f.daily;
const ideal = us ? 72 : 22;
const days = d.time.map((date, i) => {
  const code = at(d.weather_code, i);
  const w = SKY[code] || ['', '🌡️'];
  const high = one(at(d.temperature_2m_max, i));
  const rain = one(at(d.precipitation_sum, i));
  const chance = at(d.precipitation_probability_max, i);
  const wind = at(d.wind_speed_10m_max, i);
  let score = 10 - (chance || 0) / 15 - Math.min(4, (rain || 0) / (us ? 0.1 : 2.5)) - Math.abs((high === null ? ideal : high) - ideal) / (us ? 7 : 4) - Math.max(0, (wind || 0) - (us ? 18 : 30)) / (us ? 6 : 10);
  if (code !== null && code >= 95) score -= 3;
  return {
    date,
    icon: w[1],
    sky: w[0],
    high,
    low: one(at(d.temperature_2m_min, i)),
    rain,
    chance,
    wind: wind === null ? null : Math.round(wind),
    uv: one(at(d.uv_index_max, i)),
    sunrise: String((d.sunrise || [])[i] || '').slice(11, 16),
    sunset: String((d.sunset || [])[i] || '').slice(11, 16),
    score: Math.max(0, Math.round(score * 10) / 10),
  };
});
const h = f.hourly || {};
const hours = (h.time || []).map((t, i) => ({ time: String(t).replace('T', ' '), hour: String(t).slice(11, 16), temp: one(at(h.temperature_2m, i)), chance: at(h.precipitation_probability, i), icon: (SKY[at(h.weather_code, i)] || ['', ''])[1] }));
const c = f.current || {};
const now = SKY[c.weather_code] || ['', ''];
const best = days.slice().sort((a, b) => b.score - a.score)[0];
return {
  days,
  hours,
  now_temp: one(at([c.temperature_2m], 0)),
  feels: one(at([c.apparent_temperature], 0)),
  now_sky: now[0],
  now_icon: now[1],
  wind_now: at([c.wind_speed_10m], 0),
  humidity: at([c.relative_humidity_2m], 0),
  dry: days.filter((x) => (x.chance === null || x.chance < 30) && (x.rain || 0) < (us ? 0.04 : 1)).length,
  best_day: best ? best.date : null,
  unit: us ? '°F' : '°C',
  rain_unit: us ? 'in' : 'mm',
  wind_unit: us ? 'mph' : 'km/h',
  // The sky in words is English here; for a person who reads another language, the next step says each phrase in it.
  phrases: ctx.locale && ctx.locale.lang && ctx.locale.lang !== 'en' ? [...new Set(days.map((x) => x.sky).concat([now[0]]).filter(Boolean))] : [],
};`,
          outputs: [
            {
              id: 'days',
              label: 'The days',
              type: 'table',
              columns: DAY_COLS,
            },
            { id: 'hours', label: 'The next 48 hours', type: 'table', columns: [{ id: 'time', label: 'Time', type: 'text' }, { id: 'hour', label: 'Hour', type: 'text' }, { id: 'temp', label: 'Temperature', type: 'number' }, { id: 'chance', label: 'Chance of rain, %', type: 'number' }, { id: 'icon', label: 'Sky', type: 'text' }] },
            { id: 'now_temp', label: 'Now', type: 'number' },
            { id: 'feels', label: 'Feels like', type: 'number' },
            { id: 'now_sky', label: 'The sky now', type: 'text' },
            { id: 'now_icon', label: 'The sky now, as a picture', type: 'text' },
            { id: 'wind_now', label: 'Wind now', type: 'number' },
            { id: 'humidity', label: 'Humidity, %', type: 'number' },
            { id: 'dry', label: 'Dry days', type: 'number' },
            { id: 'best_day', label: 'Best day to be out', type: 'date' },
            { id: 'unit', label: 'Temperature unit', type: 'text' },
            { id: 'rain_unit', label: 'Rain unit', type: 'text' },
            { id: 'wind_unit', label: 'Wind unit', type: 'text' },
            { id: 'phrases', label: 'The skies to say in the person’s language', type: 'list' },
          ],
          failed: 'agent',
        },
        {
          id: 'skies',
          title: 'Say the skies in your language',
          do: 'model',
          if: '{{shape.phrases}} is not empty',
          instructions: `Say each of these weather descriptions in {{language}}, in a few plain words each (they sit on a small card):

{{shape.phrases}}

- skies: one row for each, in the same order: the description exactly as written above (sky), and what it says in {{language}} (words).`,
          outputs: [{ id: 'skies', label: 'The skies', type: 'table', columns: [{ id: 'sky', label: 'As written', type: 'text' }, { id: 'words', label: 'In their language', type: 'text' }] }],
          failed: 'skip',
        },
        {
          id: 'words',
          title: 'Put the words on the days',
          do: 'code',
          language: 'javascript',
          with: { days: '{{shape.days}}', now_sky: '{{shape.now_sky}}', skies: '{{skies.skies}}' },
          code:
            LIST +
            String.raw`// The days and the sky now with their words said in the person's language where the step before gave them; as they are
// (English) where it did not, or for an English reader.
const said = new Map(rows(input.skies).map((r) => [String(r.sky || '').trim().toLowerCase(), String(r.words || '').trim()]));
const say = (w) => said.get(String(w || '').trim().toLowerCase()) || w;
return { days: rows(input.days).map((d) => ({ ...d, sky: say(d.sky) })), now_sky: say(input.now_sky) };`,
          outputs: [
            { id: 'days', label: 'The days', type: 'table', columns: DAY_COLS },
            { id: 'now_sky', label: 'The sky now', type: 'text' },
          ],
          failed: 'agent',
        },
        {
          id: 'read',
          title: 'Say what it means',
          do: 'model',
          grounded: true,
          instructions: `Read this weather forecast for {{spot.label}} and say in plain words what to expect{{#plans}}, and when is best for this: {{plans}}{{/plans}}. Today is {{today}}. Temperatures in {{shape.unit}}, rain in {{shape.rain_unit}}, wind in {{shape.wind_unit}}; "score" is how good a day is to be out, from 0 to 10.

{{words.days}}

- summary: the days ahead in two or three sentences: the trend, the best of it and the worst of it.
- best: the best days {{#plans}}for that{{/plans}}{{^plans}}to be out{{/plans}}, best first, at most three: each its date exactly as listed (YYYY-MM-DD) and why, in a few words.
- wear: what to wear or take, a few short items.
- alerts: what to watch out for (storms, heavy rain, strong wind, heat, frost, a high UV index), each with its day; none when there is nothing.`,
          outputs: [
            { id: 'summary', label: 'In short', type: 'markdown', required: true },
            { id: 'best', label: 'Best days', type: 'table', columns: [{ id: 'date', label: 'Date', type: 'date' }, { id: 'why', label: 'Why', type: 'text' }] },
            { id: 'wear', label: 'What to wear', type: 'list' },
            { id: 'alerts', label: 'Watch out for', type: 'list' },
          ],
        },
      ],
      outputs: {
        place: '{{spot.label}}',
        at: '{{spot.at}}',
        summary: '{{read.summary}}',
        now_temp: '{{shape.now_temp}}',
        feels: '{{shape.feels}}',
        now_sky: '{{words.now_sky}}',
        now_icon: '{{shape.now_icon}}',
        days: '{{words.days}}',
        hours: '{{shape.hours}}',
        best: '{{read.best}}',
        wear: '{{read.wear}}',
        alerts: '{{read.alerts}}',
        dry: '{{shape.dry}}',
        unit: '{{shape.unit}}',
        wind_unit: '{{shape.wind_unit}}',
        rain_unit: '{{shape.rain_unit}}',
      },
    },
    answer: [
      { id: 'place', label: 'Place', type: 'text', required: true },
      { id: 'at', label: 'Where on a map', type: 'text', description: 'Its latitude and longitude, as "38.72,-9.14"' },
      { id: 'summary', label: 'In short', type: 'markdown', required: true },
      { id: 'now_temp', label: 'Now', type: 'number' },
      { id: 'feels', label: 'Feels like', type: 'number' },
      { id: 'now_sky', label: 'The sky now', type: 'text' },
      { id: 'now_icon', label: 'The sky now, as a picture', type: 'text' },
      {
        id: 'days',
        label: 'The days',
        type: 'table',
        required: true,
        columns: DAY_COLS,
      },
      { id: 'hours', label: 'The next 48 hours', type: 'table', columns: [{ id: 'time', label: 'Time', type: 'text' }, { id: 'hour', label: 'Hour', type: 'text' }, { id: 'temp', label: 'Temperature', type: 'number' }, { id: 'chance', label: 'Chance of rain, %', type: 'number' }, { id: 'icon', label: 'Sky', type: 'text' }] },
      { id: 'best', label: 'Best days', type: 'table', columns: [{ id: 'date', label: 'Date', type: 'date' }, { id: 'why', label: 'Why', type: 'text' }] },
      { id: 'wear', label: 'What to wear', type: 'list' },
      { id: 'alerts', label: 'Watch out for', type: 'list' },
      { id: 'dry', label: 'Dry days', type: 'number' },
      { id: 'unit', label: 'Temperature unit', type: 'text' },
      { id: 'wind_unit', label: 'Wind unit', type: 'text' },
      { id: 'rain_unit', label: 'Rain unit', type: 'text' },
    ],
    examples: [
      { id: 'a-week-in-lisbon', name: 'A week in Lisbon', inputs: { place: 'Lisbon', days: '7 days', plans: 'A day at the beach' }, checks: ['{{answer.days}} is not empty', '{{answer.place}} contains Portugal', '{{answer.unit}} = °C'] },
      { id: 'a-town-by-its-region-in-fahrenheit', name: 'A town by its region, in Fahrenheit', inputs: { place: 'Paris, Texas', days: '3 days', units: 'Imperial' }, checks: ['{{answer.place}} contains Texas', '{{answer.unit}} = °F'] },
    ],
  },
  {
    id: 'best-time-to-visit',
    name: 'Best time to go',
    icon: 'sun',
    color: 'amber',
    category: 'Weather',
    description: 'The weather month by month anywhere, from the last five years: temperatures, rain and sunshine on charts, and the best months for what you want to do there.',
    fields: [
      { id: 'place', label: 'Where', type: 'text', required: true, placeholder: 'e.g. Crete, or Kyoto' },
      { id: 'for_what', label: 'Best for', type: 'choice', options: ['City sightseeing', 'Beach and sun', 'Hiking', 'Snow and skiing', 'Escaping the heat'], default: 'City sightseeing' },
      { id: 'units', label: 'Units', type: 'choice', options: ['Metric', 'Imperial'], default: 'Metric', from: 'me.units' },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        { id: 'search', title: 'Look the place up', do: 'tool', tool: 'http_request', with: { url: 'https://geocoding-api.open-meteo.com/v1/search?count=10&language={{lang}}&format=json&name={{place}}' }, failed: 'skip' },
        {
          id: 'spot',
          title: 'Pick the place',
          do: 'code',
          language: 'javascript',
          with: { found: '{{search}}', place: '{{place}}', today: '{{today}}' },
          code:
            BODY +
            PLACE +
            String.raw`// The place, and the address of its weather day by day over the last five whole years; and, for its picture, its name
// as it is known without its country ("Paris, Texas", "Kyoto") and what it is (a country, or a place in one).
const p = await placeOf(input.found, input.place, ctx);
if (!p) throw new Error('No place called “' + input.place + '” was found: check its spelling, or add its country');
const year = Number(String(input.today || '').slice(0, 4)) || new Date().getFullYear();
const url =
  'https://archive-api.open-meteo.com/v1/archive?latitude=' + p.lat + '&longitude=' + p.lng + (p.coast ? '&elevation=0' : '') + '&timezone=auto' +
  '&start_date=' + (year - 5) + '-01-01&end_date=' + (year - 1) + '-12-31' +
  '&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,sunshine_duration,snowfall_sum';
const name = p.country && p.label.endsWith(', ' + p.country) ? p.label.slice(0, -(p.country.length + 2)) : p.label;
const kind = p.country && name === p.country ? 'country' : p.country ? 'in ' + p.country : '';
return { label: p.label, name, kind, lat: p.lat, lng: p.lng, at: p.lat + ',' + p.lng, url, years: (year - 5) + '–' + (year - 1) };`,
          outputs: [
            { id: 'label', label: 'Place', type: 'text' },
            { id: 'name', label: 'Its name', type: 'text' },
            { id: 'kind', label: 'What it is', type: 'text', description: 'A country, or a place in one' },
            { id: 'lat', label: 'Latitude', type: 'number' },
            { id: 'lng', label: 'Longitude', type: 'number' },
            { id: 'at', label: 'Where on a map', type: 'text' },
            { id: 'url', label: 'Its weather', type: 'url' },
            { id: 'years', label: 'Years', type: 'text' },
          ],
          failed: 'agent',
        },
        { id: 'media', title: 'Find its picture', do: 'tool', tool: 'find_media', with: { items: ['{{spot.name}}'], kind: '{{spot.kind}}' }, failed: 'skip' },
        {
          id: 'photo',
          title: 'Keep it if it is a photo',
          do: 'code',
          language: 'javascript',
          with: { media: '{{media.data}}' },
          code:
            LIST +
            String.raw`// The place's picture when it is a photo of it: a drawing (a map of where it is, its flag, a crest) is left out.
const m = list(input.media && input.media.items)[0];
const src = m && typeof m === 'object' ? String(m.picture || '') : '';
let file = '';
try {
  file = decodeURIComponent(new URL(src).pathname.split('/').pop());
} catch (e) {}
const drawn = /\.svg\b|(^|[_\-\s(])(map|maps|locator|location|flag|coat_of_arms|emblem|seal|dimos)([_\-\s.)]|$)/i.test(file);
return { picture: file && !drawn && /^https?:\/\/\S+$/.test(src) ? src : null };`,
          outputs: [{ id: 'picture', label: 'Picture', type: 'url' }],
          failed: 'agent',
        },
        { id: 'history', title: 'Get five years of weather', do: 'tool', tool: 'http_request', with: { url: '{{spot.url}}', max_chars: 200000 }, failed: 'agent' },
        {
          id: 'months',
          title: 'Average it by month',
          do: 'code',
          language: 'javascript',
          with: { history: '{{history}}', for_what: '{{for_what}}', units: '{{units}}' },
          code:
            BODY +
            String.raw`// Each month, averaged over the years: highs and lows, rain and rainy days, hours of sun a day and days with snow,
// with a score from 0 to 100 for what you want to do there; then the months in order of that score.
const h = bodyOf(input.history);
const d = h && h.daily;
if (!d || !Array.isArray(d.time) || !d.time.length) throw new Error('The weather of past years did not come back: try again in a minute');
// The months' short names in the person's language (Jan, Feb… in English).
const monthName = new Intl.DateTimeFormat((ctx.locale && ctx.locale.lang) || 'en', { month: 'short', timeZone: 'UTC' });
const NAMES = Array.from({ length: 12 }, (_v, k) => monthName.format(new Date(Date.UTC(2024, k, 15))));
const m = NAMES.map(() => ({ high: [], low: [], rain: 0, wet: 0, sun: [], snow: 0, years: new Set() }));
d.time.forEach((t, i) => {
  const k = Number(String(t).slice(5, 7)) - 1;
  const x = m[k];
  if (!x) return;
  x.years.add(String(t).slice(0, 4));
  const v = (a) => (Array.isArray(a) && a[i] !== null && a[i] !== undefined && isFinite(Number(a[i])) ? Number(a[i]) : null);
  if (v(d.temperature_2m_max) !== null) x.high.push(v(d.temperature_2m_max));
  if (v(d.temperature_2m_min) !== null) x.low.push(v(d.temperature_2m_min));
  if (v(d.precipitation_sum) !== null) {
    x.rain += v(d.precipitation_sum);
    if (v(d.precipitation_sum) >= 1) x.wet++;
  }
  if (v(d.sunshine_duration) !== null) x.sun.push(v(d.sunshine_duration) / 3600);
  if ((v(d.snowfall_sum) || 0) >= 1) x.snow++;
});
const mean = (a) => (a.length ? a.reduce((s, y) => s + y, 0) / a.length : null);
const us = /^(?:imperial|fahrenheit)$/i.test(String(input.units || ''));
const temp = (c) => (c === null ? null : Math.round((us ? c * 9 / 5 + 32 : c) * 10) / 10);
const fit = (x, lo, hi, soft) => (x === null ? 0 : x < lo ? Math.max(0, 1 - (lo - x) / soft) : x > hi ? Math.max(0, 1 - (x - hi) / soft) : 1);
const SCORE = {
  'City sightseeing': (r) => 50 * fit(r.high, 16, 26, 10) + 30 * Math.max(0, 1 - r.wet / 15) + 20 * Math.min(1, (r.sun || 0) / 8),
  'Beach and sun': (r) => 45 * fit(r.high, 27, 33, 7) + 30 * Math.min(1, (r.sun || 0) / 10) + 25 * Math.max(0, 1 - r.wet / 10),
  Hiking: (r) => 45 * fit(r.high, 12, 23, 9) + 35 * Math.max(0, 1 - r.wet / 14) + 20 * Math.max(0, 1 - r.snow / 6),
  'Snow and skiing': (r) => 60 * Math.min(1, r.snow / 10) + 40 * fit(r.high, -12, 2, 8),
  'Escaping the heat': (r) => 60 * fit(r.high, 8, 20, 10) + 25 * Math.max(0, 1 - r.wet / 15) + 15 * Math.max(0, 1 - r.snow / 6),
};
const score = SCORE[input.for_what] || SCORE['City sightseeing'];
const months = m.map((x, k) => {
  const years = Math.max(1, x.years.size);
  const r = { month: NAMES[k], n: k + 1, high: mean(x.high), low: mean(x.low), wet: x.wet / years, sun: mean(x.sun), snow: x.snow / years };
  const rain = x.rain / years;
  return {
    month: NAMES[k],
    n: k + 1,
    high: temp(r.high),
    low: temp(r.low),
    rain: Math.round((us ? rain / 25.4 : rain) * 10) / 10,
    wet_days: Math.round(r.wet * 10) / 10,
    sun: r.sun === null ? null : Math.round(r.sun * 10) / 10,
    snow_days: Math.round(r.snow * 10) / 10,
    score: Math.round(score(r)),
  };
});
const ranked = months.slice().sort((a, b) => b.score - a.score);
return { months, best: ranked.slice(0, 3).map((x) => x.month), worst: ranked.slice(-3).reverse().map((x) => x.month), unit: us ? '°F' : '°C', rain_unit: us ? 'in' : 'mm' };`,
          outputs: [
            {
              id: 'months',
              label: 'Months',
              type: 'table',
              columns: [
                { id: 'month', label: 'Month', type: 'text' },
                { id: 'n', label: 'Number', type: 'number' },
                { id: 'high', label: 'High', type: 'number' },
                { id: 'low', label: 'Low', type: 'number' },
                { id: 'rain', label: 'Rain in the month', type: 'number' },
                { id: 'wet_days', label: 'Rainy days', type: 'number' },
                { id: 'sun', label: 'Hours of sun a day', type: 'number' },
                { id: 'snow_days', label: 'Days with snow', type: 'number' },
                { id: 'score', label: 'Score', type: 'number' },
              ],
            },
            { id: 'best', label: 'Best months', type: 'list' },
            { id: 'worst', label: 'Worst months', type: 'list' },
            { id: 'unit', label: 'Temperature unit', type: 'text' },
            { id: 'rain_unit', label: 'Rain unit', type: 'text' },
          ],
          failed: 'agent',
        },
        {
          id: 'advise',
          title: 'Say when to go',
          do: 'model',
          grounded: true,
          instructions: `Say when to go to {{spot.label}} for {{for_what}}, from its weather month by month over {{spot.years}} below (temperatures in {{months.unit}}, rain in {{months.rain_unit}} a month; "score" is how well a month suits {{for_what}}, from 0 to 100). The scores put {{months.best}} first.

{{months.months}}

- summary: when to go and why in two or three sentences, the shoulder months too.
- best: the three best months, best first: each the month exactly as written in the table above, and why, in a sentence with the numbers that matter.
- avoid: the months to avoid, each with why, in a few words.
- tips: a few tips for a visit then: what to pack for that weather, and what the season is usually like there (busy or quiet, dearer or cheaper) as far as is well known; say so when unsure.`,
          outputs: [
            { id: 'summary', label: 'In short', type: 'markdown', required: true },
            { id: 'best', label: 'Best months', type: 'table', columns: [{ id: 'month', label: 'Month', type: 'text' }, { id: 'why', label: 'Why', type: 'text' }] },
            { id: 'avoid', label: 'Months to avoid', type: 'list' },
            { id: 'tips', label: 'Tips', type: 'list' },
          ],
        },
      ],
      outputs: { place: '{{spot.label}}', years: '{{spot.years}}', summary: '{{advise.summary}}', months: '{{months.months}}', best: '{{advise.best}}', avoid: '{{advise.avoid}}', tips: '{{advise.tips}}', unit: '{{months.unit}}', rain_unit: '{{months.rain_unit}}', picture: '{{photo.picture}}' },
    },
    answer: [
      { id: 'place', label: 'Place', type: 'text', required: true },
      { id: 'years', label: 'Years', type: 'text' },
      { id: 'summary', label: 'In short', type: 'markdown', required: true },
      {
        id: 'months',
        label: 'Months',
        type: 'table',
        required: true,
        columns: [
          { id: 'month', label: 'Month', type: 'text' },
          { id: 'n', label: 'Number', type: 'number' },
          { id: 'high', label: 'High', type: 'number' },
          { id: 'low', label: 'Low', type: 'number' },
          { id: 'rain', label: 'Rain in the month', type: 'number' },
          { id: 'wet_days', label: 'Rainy days', type: 'number' },
          { id: 'sun', label: 'Hours of sun a day', type: 'number' },
          { id: 'snow_days', label: 'Days with snow', type: 'number' },
          { id: 'score', label: 'Score', type: 'number' },
        ],
      },
      { id: 'best', label: 'Best months', type: 'table', columns: [{ id: 'month', label: 'Month', type: 'text' }, { id: 'why', label: 'Why', type: 'text' }] },
      { id: 'avoid', label: 'Months to avoid', type: 'list' },
      { id: 'tips', label: 'Tips', type: 'list' },
      { id: 'unit', label: 'Temperature unit', type: 'text' },
      { id: 'rain_unit', label: 'Rain unit', type: 'text' },
      { id: 'picture', label: 'Picture', type: 'media', description: 'A picture of the place' },
    ],
    examples: [
      { id: 'crete-for-the-beach', name: 'Crete for the beach', inputs: { place: 'Crete', for_what: 'Beach and sun' }, checks: ['{{answer.months}} is not empty', '{{answer.best}} is not empty', '{{answer.picture}} is not empty'] },
      { id: 'somewhere-to-ski', name: 'Somewhere to ski', inputs: { place: 'Zermatt, Switzerland', for_what: 'Snow and skiing' }, checks: ['{{months.best}} does not contain Jul'] },
    ],
  },
  // ---- sports ------------------------------------------------------------------------------------------------------
  {
    id: 'team-tracker',
    name: 'Team tracker',
    icon: 'trophy',
    color: 'green',
    category: 'Sports',
    description: 'Any team at a glance: its next matches, latest results and form, where it stands in its league, and the week’s news about it.',
    fields: [
      { id: 'team', label: 'Team', type: 'text', required: true, placeholder: 'e.g. Arsenal, Boston Celtics, Olympiacos', from: 'me.teams' },
      { id: 'sport', label: 'Sport or league', type: 'text', placeholder: 'e.g. Premier League, or basketball', help: 'Helps when several teams share the name' },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        {
          id: 'mine',
          title: 'Which team',
          do: 'code',
          language: 'javascript',
          with: { team: '{{team}}' },
          code: String.raw`// The team asked for. When the question started from the teams in About you it holds several, separated by commas: the
// first is looked up (naming another is one change in the box).
return { team: String(input.team || '').split(/\s*[,;\n]\s*/).map((t) => t.trim()).filter(Boolean)[0] || '' };`,
          outputs: [{ id: 'team', label: 'Team', type: 'text' }],
          failed: 'agent',
        },
        { id: 'find_team', title: 'Find the team', do: 'tool', tool: 'http_request', with: { url: `${SPORTSDB}/searchteams.php?t={{mine.team}}` }, failed: 'skip' },
        {
          id: 'team_info',
          title: 'Pick the team',
          do: 'code',
          language: 'javascript',
          with: { found: '{{find_team}}', team: '{{mine.team}}', sport: '{{sport}}' },
          code:
            BODY +
            TEAM +
            String.raw`// The team, what TheSportsDB says of it, the addresses of its next and last matches there, and what to search the web
// for. A team it does not know is searched for by its name as written.
const t = teamOf(input.found, input.sport);
const name = t ? t.strTeam : String(input.team || '').trim();
const about = t && t.strDescriptionEN ? String(t.strDescriptionEN).replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/).slice(0, 2).join(' ') : '';
const base = '${SPORTSDB}/';
return {
  id: t ? String(t.idTeam) : '',
  name,
  sport: t ? t.strSport || '' : String(input.sport || '').trim(),
  league: t ? t.strLeague || '' : '',
  badge: t && /^https:\/\//.test(t.strBadge || '') ? t.strBadge : null,
  stadium: t ? t.strStadium || '' : '',
  country: t ? t.strCountry || '' : '',
  about,
  next_url: t ? base + 'eventsnext.php?id=' + t.idTeam : '',
  last_url: t ? base + 'eventslast.php?id=' + t.idTeam : '',
  query: [name, t ? t.strLeague || t.strSport : input.sport].filter(Boolean).join(' '),
};`,
          outputs: [
            { id: 'id', label: 'Its number at TheSportsDB', type: 'text' },
            { id: 'name', label: 'Team', type: 'text' },
            { id: 'sport', label: 'Sport', type: 'text' },
            { id: 'league', label: 'League', type: 'text' },
            { id: 'badge', label: 'Badge', type: 'url' },
            { id: 'stadium', label: 'Stadium', type: 'text' },
            { id: 'country', label: 'Country', type: 'text' },
            { id: 'about', label: 'About it', type: 'text' },
            { id: 'next_url', label: 'Its next match', type: 'text' },
            { id: 'last_url', label: 'Its last match', type: 'text' },
            { id: 'query', label: 'What to search for', type: 'text' },
          ],
          failed: 'agent',
        },
        { id: 'week_ago', title: 'A week ago', do: 'value', of: '{{today}}', op: 'date', arg: '-7' },
        {
          id: 'look',
          title: 'Look up its matches and news',
          do: 'parallel',
          branches: [
            [
              { id: 'next', title: 'Its next match', do: 'tool', tool: 'http_request', if: '{{team_info.next_url}} is not empty', with: { url: '{{team_info.next_url}}' }, failed: 'skip' },
              { id: 'last', title: 'Its last match', do: 'tool', tool: 'http_request', if: '{{team_info.last_url}} is not empty', with: { url: '{{team_info.last_url}}' }, failed: 'skip' },
            ],
            [{ id: 'games', title: 'Search for its results and fixtures', do: 'tool', tool: 'web_search', with: { query: '{{team_info.query}} results fixtures schedule', k: 10 }, failed: 'skip' }],
            [{ id: 'news', title: 'Search the week’s news', do: 'tool', tool: 'web_search', with: { query: '{{team_info.name}} {{team_info.sport}}', categories: ['news'], from: '{{week_ago.value}}', to: '{{today}}', k: 8 }, failed: 'skip' }],
          ],
        },
        {
          id: 'pick_page',
          title: 'Pick a page of its matches',
          do: 'code',
          language: 'javascript',
          with: { games: '{{games}}', next: '{{next}}', last: '{{last}}', team: '{{team_info.name}}' },
          code:
            BODY +
            HITS +
            String.raw`// The page most likely to list the team's results and fixtures (a sports site's page for the team, before news, social
// media and ticket shops), and its next and last matches as TheSportsDB lists them, in a line each.
const GOOD = /(^|\.)(bbc\.co\.uk|bbc\.com|espn\.com|espn\.co\.uk|skysports\.com|nba\.com|nfl\.com|mlb\.com|nhl\.com|wnba\.com|premierleague\.com|uefa\.com|fifa\.com|cbssports\.com|foxsports\.com|eurosport\.[a-z.]+|theguardian\.com|transfermarkt\.[a-z.]+|worldfootball\.net|soccerway\.com|fbref\.com|basketball-reference\.com|pro-football-reference\.com|baseball-reference\.com|hockey-reference\.com|espncricinfo\.com|formula1\.com|euroleaguebasketball\.net|laliga\.com|bundesliga\.com|legaseriea\.it|ligue1\.com|rugbypass\.com)$/;
const BAD = /(^|\.)(facebook\.com|instagram\.com|x\.com|twitter\.com|tiktok\.com|youtube\.com|reddit\.com|pinterest\.[a-z.]+|amazon\.[a-z.]+|ebay\.[a-z.]+|ticketmaster\.[a-z.]+|stubhub\.[a-z.]+|seatgeek\.com|viagogo\.[a-z.]+|vividseats\.com)$/;
const WORDS = /fixture|result|schedule|score|calendar|match/i;
const hits = hitsOf(input.games).filter((h) => !BAD.test(siteOf(h.url)));
const score = (h) => (GOOD.test(siteOf(h.url)) ? 10 : 0) + (WORDS.test(h.title + ' ' + h.url) ? 5 : 0) - h.rank;
const best = hits.sort((a, b) => score(b) - score(a))[0];
const line = (e) => [e.dateEvent, String(e.strTime || '').slice(0, 5), e.strEvent, e.strLeague, e.intHomeScore !== null && e.intHomeScore !== undefined && e.intHomeScore !== '' ? e.intHomeScore + '–' + e.intAwayScore : ''].filter(Boolean).join(' · ');
const events = (r) => {
  const b = bodyOf(r) || {};
  return b.events || b.results || [];
};
const known = [...events(input.next).map((e) => 'Next: ' + line(e)), ...events(input.last).map((e) => 'Last: ' + line(e))].join('\n');
return { url: best ? best.url : '', title: best ? best.title : '', known };`,
          outputs: [
            { id: 'url', label: 'Page', type: 'url' },
            { id: 'title', label: 'Its title', type: 'text' },
            { id: 'known', label: 'Its next and last match', type: 'text' },
          ],
          failed: 'agent',
        },
        { id: 'read', title: 'Read its results and fixtures', do: 'tool', tool: 'read_page', if: '{{pick_page.url}} is not empty', with: { url: '{{pick_page.url}}', question: 'Results and upcoming fixtures of {{team_info.name}}: dates, opponents, home or away, competition, scores' }, failed: 'skip' },
        {
          id: 'extract',
          title: 'Pull out its matches and news',
          do: 'model',
          instructions: `Today is {{today}}. From the sources below, say what {{team_info.name}} ({{team_info.sport}}{{#team_info.league}}, {{team_info.league}}{{/team_info.league}}) did lately and what comes next. Only what the sources say; where they disagree, the most recent wins.
{{#pick_page.known}}
As TheSportsDB lists them:
{{pick_page.known}}
{{/pick_page.known}}{{#read.text}}
A page of its matches ({{pick_page.url}}):
{{read.text}}
{{/read.text}}
Search results:
{{games.text}}

News of the past week:
{{news.text}}

- results: its latest results, newest first, at most ten: the date (YYYY-MM-DD), the opponent, whether it played at home, the competition, and what it scored and conceded (goals, points or runs).
- fixtures: its next matches, soonest first, at most six: the date (YYYY-MM-DD), the local time if given (HH:MM), the opponent, whether at home, and the competition.
- position: where it stands in its league or group, in a few words (like "2nd of 20, 21 points after 9 games"); empty when the sources do not say.
- news: up to five stories of the past week about it: the title, its address, its source, its date and the gist in a sentence.
- summary: how the team is doing, in two or three sentences.`,
          outputs: [
            {
              id: 'results',
              label: 'Results',
              type: 'table',
              columns: [
                { id: 'date', label: 'Date', type: 'text' },
                { id: 'opponent', label: 'Opponent', type: 'text' },
                { id: 'home', label: 'At home', type: 'yesno' },
                { id: 'competition', label: 'Competition', type: 'text' },
                { id: 'scored', label: 'Scored', type: 'number' },
                { id: 'conceded', label: 'Conceded', type: 'number' },
              ],
            },
            {
              id: 'fixtures',
              label: 'Fixtures',
              type: 'table',
              columns: [
                { id: 'date', label: 'Date', type: 'text' },
                { id: 'time', label: 'Time', type: 'text' },
                { id: 'opponent', label: 'Opponent', type: 'text' },
                { id: 'home', label: 'At home', type: 'yesno' },
                { id: 'competition', label: 'Competition', type: 'text' },
              ],
            },
            { id: 'position', label: 'Where it stands', type: 'text' },
            { id: 'news', label: 'News', type: 'table', columns: [{ id: 'title', label: 'Story', type: 'text' }, { id: 'url', label: 'Link', type: 'url' }, { id: 'source', label: 'Source', type: 'text' }, { id: 'date', label: 'Date', type: 'text' }, { id: 'gist', label: 'In a sentence', type: 'text' }] },
            { id: 'summary', label: 'How it is doing', type: 'markdown', required: true },
          ],
        },
        {
          id: 'tally',
          title: 'Count up its form',
          do: 'code',
          language: 'javascript',
          with: { results: '{{extract.results}}', fixtures: '{{extract.fixtures}}', news: '{{extract.news}}', next: '{{next}}', last: '{{last}}', team: '{{team_info.name}}', today: '{{today}}' },
          code:
            LIST +
            BODY +
            String.raw`// Its results newest first, each won, drawn or lost, and its form (the last five, oldest first); its fixtures soonest
// first, with the days to each; the next one on its own. What TheSportsDB lists stands in where the sources gave none.
const today = String(input.today || '').slice(0, 10);
const day = (v) => (/^\d{4}-\d{2}-\d{2}/.exec(String(v || '')) || [''])[0];
const yes = (v) => v === true || /^(yes|true|home|h)$/i.test(String(v || '').trim());
const link = (v) => (/^https?:\/\/\S+$/.test(String(v || '').trim()) ? String(v).trim() : null);
let results = rows(input.results).map((r) => ({ date: day(r.date), opponent: String(r.opponent || '').trim(), home: yes(r.home), competition: String(r.competition || '').trim(), scored: num(r.scored), conceded: num(r.conceded) }));
let fixtures = rows(input.fixtures).map((f) => ({ date: day(f.date), time: String(f.time || '').slice(0, 5), opponent: String(f.opponent || '').trim(), home: yes(f.home), competition: String(f.competition || '').trim() }));
const events = (r) => {
  const b = bodyOf(r) || {};
  return b.events || b.results || [];
};
const me = String(input.team || '').toLowerCase();
const side = (e) => String(e.strHomeTeam || '').toLowerCase() === me || (me && String(e.strHomeTeam || '').toLowerCase().includes(me));
if (!fixtures.length) for (const e of events(input.next)) fixtures.push({ date: day(e.dateEvent), time: String(e.strTime || '').slice(0, 5), opponent: side(e) ? e.strAwayTeam : e.strHomeTeam, home: side(e), competition: e.strLeague || '' });
if (!results.length)
  for (const e of events(input.last)) {
    const h = num(e.intHomeScore);
    const a = num(e.intAwayScore);
    if (h !== null && a !== null) results.push({ date: day(e.dateEvent), opponent: side(e) ? e.strAwayTeam : e.strHomeTeam, home: side(e), competition: e.strLeague || '', scored: side(e) ? h : a, conceded: side(e) ? a : h });
  }
const seen = new Set();
results = results
  .filter((r) => r.opponent && r.scored !== null && r.conceded !== null && (!r.date || !today || r.date <= today))
  .filter((r) => !seen.has(r.date + r.opponent) && seen.add(r.date + r.opponent))
  .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  .slice(0, 10)
  .map((r) => ({ date: r.date || null, opponent: r.opponent, venue: r.home ? 'Home' : 'Away', competition: r.competition, score: r.scored + '–' + r.conceded, result: r.scored > r.conceded ? 'W' : r.scored < r.conceded ? 'L' : 'D', scored: r.scored, conceded: r.conceded }));
const until = (d) => (d && today ? Math.round((Date.parse(d + 'T00:00:00Z') - Date.parse(today + 'T00:00:00Z')) / 86400000) : null);
fixtures = fixtures
  .filter((f) => f.opponent && (!f.date || !today || f.date >= today))
  .sort((a, b) => (a.date || '9').localeCompare(b.date || '9'))
  .slice(0, 6)
  .map((f) => ({ date: f.date || null, time: /^\d{1,2}:\d{2}$/.test(f.time) ? f.time : '', opponent: f.opponent, venue: f.home ? 'Home' : 'Away', competition: f.competition, days: until(f.date) }));
const n = (k) => results.filter((r) => r.result === k).length;
const next = fixtures[0] || {};
return {
  results,
  fixtures,
  news: rows(input.news).filter((x) => x.title).slice(0, 5).map((x) => ({ title: String(x.title), source: String(x.source || ''), date: String(x.date || ''), gist: String(x.gist || ''), url: link(x.url) })),
  form: results.slice(0, 5).reverse().map((r) => r.result).join(' '),
  wins: n('W'),
  draws: n('D'),
  losses: n('L'),
  next_opponent: next.opponent || '',
  next_date: next.date || null,
  next_time: next.time || '',
  next_venue: next.venue || '',
  next_competition: next.competition || '',
  next_days: next.days === undefined ? null : next.days,
};`,
          outputs: [
            { id: 'results', label: 'Results', type: 'table', columns: RESULT_COLS },
            { id: 'fixtures', label: 'Fixtures', type: 'table', columns: FIXTURE_COLS },
            { id: 'news', label: 'News', type: 'table', columns: NEWS_COLS },
            { id: 'form', label: 'Form', type: 'text' },
            { id: 'wins', label: 'Won', type: 'number' },
            { id: 'draws', label: 'Drawn', type: 'number' },
            { id: 'losses', label: 'Lost', type: 'number' },
            { id: 'next_opponent', label: 'Next opponent', type: 'text' },
            { id: 'next_date', label: 'Next match', type: 'date' },
            { id: 'next_time', label: 'Kick-off', type: 'text' },
            { id: 'next_venue', label: 'Home or away', type: 'text' },
            { id: 'next_competition', label: 'Competition', type: 'text' },
            { id: 'next_days', label: 'Days to go', type: 'number' },
          ],
          failed: 'agent',
        },
      ],
      outputs: {
        team: '{{team_info.name}}',
        badge: '{{team_info.badge}}',
        sport: '{{team_info.sport}}',
        league: '{{team_info.league}}',
        stadium: '{{team_info.stadium}}',
        about: '{{team_info.about}}',
        summary: '{{extract.summary}}',
        position: '{{extract.position}}',
        form: '{{tally.form}}',
        wins: '{{tally.wins}}',
        draws: '{{tally.draws}}',
        losses: '{{tally.losses}}',
        next_opponent: '{{tally.next_opponent}}',
        next_date: '{{tally.next_date}}',
        next_time: '{{tally.next_time}}',
        next_venue: '{{tally.next_venue}}',
        next_competition: '{{tally.next_competition}}',
        next_days: '{{tally.next_days}}',
        results: '{{tally.results}}',
        fixtures: '{{tally.fixtures}}',
        news: '{{tally.news}}',
      },
    },
    answer: [
      { id: 'team', label: 'Team', type: 'text', required: true },
      { id: 'badge', label: 'Badge', type: 'url' },
      { id: 'sport', label: 'Sport', type: 'text' },
      { id: 'league', label: 'League', type: 'text' },
      { id: 'stadium', label: 'Stadium', type: 'text' },
      { id: 'about', label: 'About it', type: 'text' },
      { id: 'summary', label: 'How it is doing', type: 'markdown', required: true },
      { id: 'position', label: 'Where it stands', type: 'text' },
      { id: 'form', label: 'Form', type: 'text', description: 'Its last five results, oldest first: W, D or L, with spaces between' },
      { id: 'wins', label: 'Won', type: 'number' },
      { id: 'draws', label: 'Drawn', type: 'number' },
      { id: 'losses', label: 'Lost', type: 'number' },
      { id: 'next_opponent', label: 'Next opponent', type: 'text' },
      { id: 'next_date', label: 'Next match', type: 'date' },
      { id: 'next_time', label: 'Kick-off', type: 'text' },
      { id: 'next_venue', label: 'Home or away', type: 'text' },
      { id: 'next_competition', label: 'Competition', type: 'text' },
      { id: 'next_days', label: 'Days to go', type: 'number' },
      { id: 'results', label: 'Results', type: 'table', columns: RESULT_COLS },
      { id: 'fixtures', label: 'Fixtures', type: 'table', columns: FIXTURE_COLS },
      { id: 'news', label: 'News', type: 'table', columns: NEWS_COLS },
    ],
    examples: [
      { id: 'a-football-club', name: 'A football club', inputs: { team: 'Arsenal', sport: 'Premier League' }, checks: ['{{answer.team}} contains Arsenal', '{{answer.summary}} is not empty'] },
      { id: 'a-basketball-team', name: 'A basketball team', inputs: { team: 'Boston Celtics' }, checks: ['{{team_info.sport}} = Basketball'] },
    ],
  },
  {
    id: 'match-preview',
    name: 'Match preview',
    icon: 'trophy',
    color: 'orange',
    category: 'Sports',
    description: 'Two teams before they meet: their form, the last meetings, team news and what the experts expect, with the chances of each result.',
    fields: [
      { id: 'team', label: 'Team', type: 'text', required: true, placeholder: 'e.g. Arsenal', from: 'me.teams' },
      { id: 'opponent', label: 'Opponent', type: 'text', required: true, placeholder: 'e.g. Chelsea' },
      { id: 'competition', label: 'Sport or competition', type: 'text', placeholder: 'e.g. Premier League, or the NBA' },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        {
          id: 'mine',
          title: 'Which team',
          do: 'code',
          language: 'javascript',
          with: { team: '{{team}}' },
          code: String.raw`// The team asked for. When the question started from the teams in About you it holds several, separated by commas: the
// first is looked up (naming another is one change in the box).
return { team: String(input.team || '').split(/\s*[,;\n]\s*/).map((t) => t.trim()).filter(Boolean)[0] || '' };`,
          outputs: [{ id: 'team', label: 'Team', type: 'text' }],
          failed: 'agent',
        },
        {
          id: 'look',
          title: 'Look both teams up',
          do: 'parallel',
          branches: [
            [{ id: 'find_team', title: 'Find the team', do: 'tool', tool: 'http_request', with: { url: `${SPORTSDB}/searchteams.php?t={{mine.team}}` }, failed: 'skip' }],
            [{ id: 'find_opponent', title: 'Find the opponent', do: 'tool', tool: 'http_request', with: { url: `${SPORTSDB}/searchteams.php?t={{opponent}}` }, failed: 'skip' }],
            [{ id: 'previews', title: 'Search for previews', do: 'tool', tool: 'web_search', with: { query: '{{mine.team}} vs {{opponent}} {{competition}} preview prediction team news', k: 10 }, failed: 'skip' }],
            [{ id: 'meetings', title: 'Search for their last meetings', do: 'tool', tool: 'web_search', with: { query: '{{mine.team}} {{opponent}} head to head last meetings results', k: 8 }, failed: 'skip' }],
          ],
        },
        {
          id: 'sources',
          title: 'Pick the previews to read',
          do: 'code',
          language: 'javascript',
          with: { previews: '{{previews}}', team: '{{find_team}}', opponent: '{{find_opponent}}', team_name: '{{mine.team}}', opponent_name: '{{opponent}}', competition: '{{competition}}' },
          code:
            BODY +
            HITS +
            TEAM +
            String.raw`// Two previews to read, from sports sites and newspapers before betting tips and social media; and the two teams as
// TheSportsDB has them, for their names and badges.
const GOOD = /(^|\.)(bbc\.co\.uk|bbc\.com|espn\.com|espn\.co\.uk|skysports\.com|nba\.com|nfl\.com|mlb\.com|nhl\.com|premierleague\.com|uefa\.com|cbssports\.com|foxsports\.com|theguardian\.com|independent\.co\.uk|telegraph\.co\.uk|nytimes\.com|theathletic\.com|si\.com|goal\.com|football365\.com|eurosport\.[a-z.]+|marca\.com|as\.com|gazzetta\.it|lequipe\.fr|kicker\.de|reuters\.com|apnews\.com)$/;
const BAD = /(^|\.)(facebook\.com|instagram\.com|x\.com|twitter\.com|tiktok\.com|youtube\.com|reddit\.com|pinterest\.[a-z.]+)$|bet|odds|tips|casino|gambl/i;
const hits = hitsOf(input.previews).filter((h) => !BAD.test(siteOf(h.url)));
const score = (h) => (GOOD.test(siteOf(h.url)) ? 10 : 0) + (/preview|predict|team news|line-?up/i.test(h.title) ? 4 : 0) - h.rank;
const items = hits.sort((a, b) => score(b) - score(a)).slice(0, 2).map((h) => ({ url: h.url, title: h.title }));
const a = teamOf(input.team, input.competition);
const b = teamOf(input.opponent, input.competition);
const badge = (t) => (t && /^https:\/\//.test(t.strBadge || '') ? t.strBadge : null);
return {
  items,
  team: a ? a.strTeam : String(input.team_name || '').trim(),
  opponent: b ? b.strTeam : String(input.opponent_name || '').trim(),
  team_badge: badge(a),
  opponent_badge: badge(b),
  sport: (a && a.strSport) || (b && b.strSport) || '',
};`,
          outputs: [
            { id: 'items', label: 'Previews to read', type: 'table', columns: [{ id: 'url', label: 'Link', type: 'url' }, { id: 'title', label: 'Title', type: 'text' }] },
            { id: 'team', label: 'Team', type: 'text' },
            { id: 'opponent', label: 'Opponent', type: 'text' },
            { id: 'team_badge', label: 'Its badge', type: 'url' },
            { id: 'opponent_badge', label: 'The opponent’s badge', type: 'url' },
            { id: 'sport', label: 'Sport', type: 'text' },
          ],
          failed: 'agent',
        },
        {
          id: 'read',
          title: 'Read the previews',
          do: 'repeat',
          over: '{{sources.items}}',
          atOnce: 2,
          as: 'page',
          steps: [{ id: 'page_text', title: 'Read a preview', do: 'tool', tool: 'read_page', with: { url: '{{page.url}}', question: 'Form, head-to-head, team news (injuries, suspensions), likely line-ups, and the prediction for {{mine.team}} against {{opponent}}' }, failed: 'skip' }],
        },
        {
          id: 'preview',
          title: 'Write the preview',
          do: 'model',
          instructions: `Write a short preview of {{sources.team}} against {{sources.opponent}}{{#competition}} ({{competition}}){{/competition}}{{#sources.sport}}, a {{sources.sport}} match{{/sources.sport}}, from the sources below. Today is {{today}}: it is their next meeting. Only what the sources say; say so where they say nothing.

Previews:
{{read.items}}

Search results:
{{previews.text}}

Their last meetings:
{{meetings.text}}

- when, competition, venue: when and where they play, as the sources say.
- summary: what to expect, in three or four sentences.
- prediction: a likely result, like "{{sources.team}} 2–1 {{sources.opponent}}".
- team_win, draw, opponent_win: the chances of each result in percent (they add up to 100; a draw is 0 where the sport has none), from the sources' predictions and the form.
- team_form, opponent_form: each team's last five results, oldest first, as the letters W, D and L (always these three letters, in whatever language you write).
- meetings: their last meetings, newest first, at most six: the date, the home team, the away team and the score.
- team_news, opponent_news: injuries, suspensions and doubts for each.
- keys: three to five things to watch.`,
          outputs: [
            { id: 'when', label: 'When', type: 'text' },
            { id: 'competition', label: 'Competition', type: 'text' },
            { id: 'venue', label: 'Where', type: 'text' },
            { id: 'summary', label: 'What to expect', type: 'markdown', required: true },
            { id: 'prediction', label: 'Prediction', type: 'text' },
            { id: 'team_win', label: 'Chance the team wins, %', type: 'number' },
            { id: 'draw', label: 'Chance of a draw, %', type: 'number' },
            { id: 'opponent_win', label: 'Chance the opponent wins, %', type: 'number' },
            { id: 'team_form', label: 'The team’s form', type: 'text' },
            { id: 'opponent_form', label: 'The opponent’s form', type: 'text' },
            { id: 'meetings', label: 'Last meetings', type: 'table', columns: [{ id: 'date', label: 'Date', type: 'text' }, { id: 'home', label: 'Home', type: 'text' }, { id: 'away', label: 'Away', type: 'text' }, { id: 'score', label: 'Score', type: 'text' }] },
            { id: 'team_news', label: 'The team’s news', type: 'list' },
            { id: 'opponent_news', label: 'The opponent’s news', type: 'list' },
            { id: 'keys', label: 'What to watch', type: 'list' },
          ],
        },
        {
          id: 'odds',
          title: 'Weigh up the chances',
          do: 'code',
          language: 'javascript',
          with: { team: '{{sources.team}}', opponent: '{{sources.opponent}}', team_win: '{{preview.team_win}}', draw: '{{preview.draw}}', opponent_win: '{{preview.opponent_win}}', team_form: '{{preview.team_form}}', opponent_form: '{{preview.opponent_form}}', meetings: '{{preview.meetings}}' },
          code:
            LIST +
            String.raw`// The chances made to add up to 100, the forms as five letters at most, and who won each of the last meetings, counted.
let a = Math.max(0, num(input.team_win) || 0);
let d = Math.max(0, num(input.draw) || 0);
let b = Math.max(0, num(input.opponent_win) || 0);
const sum = a + d + b;
if (sum > 0) {
  a = Math.round((a * 100) / sum);
  d = Math.round((d * 100) / sum);
  b = 100 - a - d;
}
const team = String(input.team || '');
const opp = String(input.opponent || '');
const chances = sum > 0 ? [{ outcome: team, pct: a }, ...(d > 0 ? [{ outcome: 'Draw', pct: d }] : []), { outcome: opp, pct: b }] : [];
const letters = (s) => (String(s || '').toUpperCase().match(/[WDL]/g) || []).slice(-5).join(' ');
const low = (s) => String(s || '').toLowerCase();
const same = (x, y) => low(x) && (low(x).includes(low(y)) || low(y).includes(low(x)));
const meetings = rows(input.meetings).slice(0, 6).map((m) => {
  const s = /(\d+)\s*[-–:]\s*(\d+)/.exec(String(m.score || ''));
  const h = s ? Number(s[1]) : null;
  const w = s ? Number(s[2]) : null;
  const winner = h === null ? '' : h === w ? 'Draw' : h > w ? String(m.home || '') : String(m.away || '');
  return { date: String(m.date || ''), home: String(m.home || ''), away: String(m.away || ''), score: String(m.score || ''), winner };
});
const tally = [
  { who: team, wins: meetings.filter((m) => same(m.winner, team)).length },
  { who: 'Draw', wins: meetings.filter((m) => m.winner === 'Draw').length },
  { who: opp, wins: meetings.filter((m) => same(m.winner, opp)).length },
];
return { chances, team_pct: a, draw_pct: d, opponent_pct: b, total_pct: a + d + b, team_form: letters(input.team_form), opponent_form: letters(input.opponent_form), meetings, tally };`,
          outputs: [
            { id: 'chances', label: 'Chances', type: 'table', columns: [{ id: 'outcome', label: 'Result', type: 'text' }, { id: 'pct', label: 'Chance, %', type: 'number' }] },
            { id: 'team_pct', label: 'Chance the team wins, %', type: 'number' },
            { id: 'draw_pct', label: 'Chance of a draw, %', type: 'number' },
            { id: 'opponent_pct', label: 'Chance the opponent wins, %', type: 'number' },
            { id: 'total_pct', label: 'The chances added up, %', type: 'number', description: '100 when there are chances, for the examples to check' },
            { id: 'team_form', label: 'The team’s form', type: 'text' },
            { id: 'opponent_form', label: 'The opponent’s form', type: 'text' },
            { id: 'meetings', label: 'Last meetings', type: 'table', columns: MEETING_COLS },
            { id: 'tally', label: 'Who won them', type: 'table', columns: [{ id: 'who', label: 'Who', type: 'text' }, { id: 'wins', label: 'Times', type: 'number' }] },
          ],
          failed: 'agent',
        },
      ],
      outputs: {
        team: '{{sources.team}}',
        opponent: '{{sources.opponent}}',
        team_badge: '{{sources.team_badge}}',
        opponent_badge: '{{sources.opponent_badge}}',
        when: '{{preview.when}}',
        competition: '{{preview.competition}}',
        venue: '{{preview.venue}}',
        summary: '{{preview.summary}}',
        prediction: '{{preview.prediction}}',
        chances: '{{odds.chances}}',
        team_pct: '{{odds.team_pct}}',
        draw_pct: '{{odds.draw_pct}}',
        opponent_pct: '{{odds.opponent_pct}}',
        team_form: '{{odds.team_form}}',
        opponent_form: '{{odds.opponent_form}}',
        meetings: '{{odds.meetings}}',
        tally: '{{odds.tally}}',
        team_news: '{{preview.team_news}}',
        opponent_news: '{{preview.opponent_news}}',
        keys: '{{preview.keys}}',
      },
    },
    answer: [
      { id: 'team', label: 'Team', type: 'text', required: true },
      { id: 'opponent', label: 'Opponent', type: 'text', required: true },
      { id: 'team_badge', label: 'Its badge', type: 'url' },
      { id: 'opponent_badge', label: 'The opponent’s badge', type: 'url' },
      { id: 'when', label: 'When', type: 'text' },
      { id: 'competition', label: 'Competition', type: 'text' },
      { id: 'venue', label: 'Where', type: 'text' },
      { id: 'summary', label: 'What to expect', type: 'markdown', required: true },
      { id: 'prediction', label: 'Prediction', type: 'text' },
      { id: 'chances', label: 'Chances', type: 'table', columns: [{ id: 'outcome', label: 'Result', type: 'text' }, { id: 'pct', label: 'Chance, %', type: 'number' }] },
      { id: 'team_pct', label: 'Chance the team wins, %', type: 'number' },
      { id: 'draw_pct', label: 'Chance of a draw, %', type: 'number' },
      { id: 'opponent_pct', label: 'Chance the opponent wins, %', type: 'number' },
      { id: 'team_form', label: 'The team’s form', type: 'text' },
      { id: 'opponent_form', label: 'The opponent’s form', type: 'text' },
      { id: 'meetings', label: 'Last meetings', type: 'table', columns: MEETING_COLS },
      { id: 'tally', label: 'Who won them', type: 'table', columns: [{ id: 'who', label: 'Who', type: 'text' }, { id: 'wins', label: 'Times', type: 'number' }] },
      { id: 'team_news', label: 'The team’s news', type: 'list' },
      { id: 'opponent_news', label: 'The opponent’s news', type: 'list' },
      { id: 'keys', label: 'What to watch', type: 'list' },
    ],
    examples: [
      { id: 'a-league-match', name: 'A league match', inputs: { team: 'Arsenal', opponent: 'Chelsea', competition: 'Premier League' }, checks: ['{{answer.summary}} is not empty', '{{answer.team_pct}} >= 0 and {{answer.team_pct}} <= 100 and {{answer.draw_pct}} >= 0 and {{answer.draw_pct}} <= 100 and {{answer.opponent_pct}} >= 0 and {{answer.opponent_pct}} <= 100', '{{odds.total_pct}} = 100'] },
      { id: 'basketball-no-draws', name: 'Basketball, no draws', inputs: { team: 'Boston Celtics', opponent: 'New York Knicks', competition: 'NBA' }, checks: ['{{answer.draw_pct}} = 0', '{{odds.total_pct}} = 100'] },
    ],
  },
  // ---- food --------------------------------------------------------------------------------------------------------
  {
    id: 'fridge-recipes',
    name: 'Cook with what you have',
    icon: 'chef-hat',
    color: 'orange',
    category: 'Food',
    description: 'Recipes for what is in your fridge: what each uses of yours and what is missing, with photos, the steps timed out, and a video when there is one.',
    fields: [
      { id: 'have', label: 'What you have', type: 'long', required: true, placeholder: 'e.g. chicken, rice, peppers, garlic, a lemon, eggs' },
      { id: 'diet', label: 'Diet', type: 'choice', options: ['Anything', 'Vegetarian', 'Vegan', 'Pescatarian', 'No pork', 'Gluten-free'], default: 'Anything', from: 'me.diet' },
      { id: 'time', label: 'Time to cook', type: 'choice', options: ['Any', 'Under 30 minutes', 'Under an hour'], default: 'Any', remember: true },
      { id: 'basics', label: 'Count salt, oil and spices as there', type: 'yesno', default: 'Yes' },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        {
          id: 'items',
          title: 'List what you have',
          do: 'code',
          language: 'javascript',
          with: { have: '{{have}}', diet: '{{diet}}' },
          code:
            LIST +
            KITCHEN +
            String.raw`// What you have, one thing each, without amounts; and the searches of the recipe database: each thing as written and
// in the other number ("egg" and "eggs" find different recipes), six things at most, the basics last; and the
// recipes of a vegetarian or vegan diet, to keep to them. The database names ingredients in English: a list in another
// language (or with letters beyond a to z) is first turned into English names by a quick model, and what the person
// wrote for each is kept (own), to show it back in their words.
let said = String(input.have || '');
const own = [];
const named = [];
if (((ctx.locale && ctx.locale.lang) || 'en') !== 'en' || /[^\x00-\x7f]/.test(said)) {
  try {
    const got = await ctx.model(
      'The recipe database names ingredients in English. Turn what this person has into English ingredient names: one row for each thing, without amounts, in the singular (chicken, red pepper, egg), and with it the words they wrote for it, exactly as they wrote them.\n\nWhat they have: {{have}}\n\nThe English names are words to search with, not text for people to read: write them in English, whatever language the rest of your answer is in.',
      { with: { have: said }, title: 'Say what they have in English', outputs: [{ id: 'names', label: 'Ingredients', type: 'table', required: true, columns: [{ id: 'english', label: 'In English', type: 'text' }, { id: 'own', label: 'As they wrote it', type: 'text' }] }] },
    );
    for (const r of rows(got && got.names)) if (String(r.english || '').trim()) named.push({ english: String(r.english).trim(), own: String(r.own || '').trim() });
  } catch (e) {}
  if (named.length) said = named.map((r) => r.english).join(', ');
}
const have = [];
for (const part of said.split(/,|;|\n|\band\b|\+/i)) {
  const t = part.replace(/^\s*(?:[-*•]|\d+[.)])\s+/, '').replace(/^\s*[\d.,\/½¼¾]+\s*[a-z]{0,5}\.?\s+(?:of\s+)?/i, '').trim();
  const w = words(t);
  if (w.length && !have.some((h) => words(h).join(' ') === w.join(' '))) have.push(w.join(' '));
}
for (const r of named) {
  const key = words(r.english).join(' ');
  if (key && r.own && r.own.toLowerCase() !== r.english.toLowerCase() && !own.some((o) => o.have === key)) own.push({ have: key, own: r.own });
}
if (!have.length) throw new Error('Say what you have, like: chicken, rice, peppers');
const main = have.filter((h) => !isStaple(h)).concat(have.filter((h) => isStaple(h))).slice(0, 6);
const other = (t) => {
  const w = t.split(' ');
  const last = w[w.length - 1];
  w[w.length - 1] = /o$/.test(last) ? last + 'es' : last + 's';
  return w.join(' ');
};
const items = [];
main.forEach((t, n) => {
  for (const term of [t, other(t)]) items.push({ n: n + 1, term, url: '${MEALDB}/filter.php?i=' + encodeURIComponent(term.replace(/ /g, '_')) });
});
if (input.diet === 'Vegetarian' || input.diet === 'Vegan') for (const c of input.diet === 'Vegan' ? ['Vegan'] : ['Vegetarian', 'Vegan']) items.push({ n: 0, term: c, url: '${MEALDB}/filter.php?c=' + c });
return { items, have, own, count: have.length };`,
          outputs: [
            { id: 'items', label: 'Searches', type: 'table', columns: [{ id: 'n', label: 'Thing', type: 'number' }, { id: 'term', label: 'Search', type: 'text' }, { id: 'url', label: 'Address', type: 'url' }] },
            { id: 'have', label: 'What you have', type: 'list' },
            { id: 'own', label: 'In their own words', type: 'table', columns: [{ id: 'have', label: 'In English', type: 'text' }, { id: 'own', label: 'As they wrote it', type: 'text' }] },
            { id: 'count', label: 'How many things', type: 'number' },
          ],
          failed: 'agent',
        },
        { id: 'search', title: 'Find recipes with them', do: 'repeat', over: '{{items.items}}', atOnce: 4, as: 'term', steps: [{ id: 'found', title: 'Search the recipes', do: 'tool', tool: 'http_request', with: { url: '{{term.url}}' }, failed: 'skip' }] },
        {
          id: 'shortlist',
          title: 'Shortlist the recipes',
          do: 'code',
          language: 'javascript',
          with: { items: '{{items.items}}', found: '{{search.items}}' },
          code:
            LIST +
            BODY +
            String.raw`// The recipes that use the most of what you have (a recipe found for several of your things counts each once), eight to
// look at closely; with a vegetarian or vegan diet, only the recipes of that kind when there are enough of them.
const items = rows(input.items);
const found = list(input.found);
const meals = new Map();
const diet = new Set();
found.forEach((r, i) => {
  const it = items[i];
  if (!it) return;
  for (const m of (bodyOf(r) || {}).meals || []) {
    if (!it.n) {
      diet.add(m.idMeal);
      continue;
    }
    const x = meals.get(m.idMeal) || { id: m.idMeal, name: m.strMeal, hits: new Set() };
    x.hits.add(it.n);
    meals.set(m.idMeal, x);
  }
});
let all = [...meals.values()];
if (diet.size && all.filter((m) => diet.has(m.id)).length >= 3) all = all.filter((m) => diet.has(m.id));
all.sort((a, b) => b.hits.size - a.hits.size);
return { items: all.slice(0, 8).map((m) => ({ id: m.id, name: m.name, matched: m.hits.size, url: '${MEALDB}/lookup.php?i=' + m.id })), count: meals.size };`,
          outputs: [
            { id: 'items', label: 'Recipes to look at', type: 'table', columns: [{ id: 'id', label: 'Its number', type: 'text' }, { id: 'name', label: 'Recipe', type: 'text' }, { id: 'matched', label: 'Of your things', type: 'number' }, { id: 'url', label: 'Address', type: 'url' }] },
            { id: 'count', label: 'Recipes found', type: 'number' },
          ],
          failed: 'agent',
        },
        { id: 'details', title: 'Get each recipe', do: 'repeat', over: '{{shortlist.items}}', atOnce: 4, as: 'meal', steps: [{ id: 'recipe', title: 'Get the recipe', do: 'tool', tool: 'http_request', with: { url: '{{meal.url}}' }, failed: 'skip' }] },
        {
          id: 'rank',
          title: 'See what each needs',
          do: 'code',
          language: 'javascript',
          with: { found: '{{details.items}}', have: '{{items.have}}', own: '{{items.own}}', diet: '{{diet}}', basics: '{{basics}}' },
          code:
            LIST +
            BODY +
            KITCHEN +
            String.raw`// Each recipe against what you have: what it uses of yours, what you would need (the basics count as there when the
// form says so), whether it suits the diet; the closest six first. And the method of the first four, for timing.
const have = list(input.have).map(String);
const ownOf = new Map(rows(input.own).map((r) => [String(r.have), String(r.own)]));
// What of yours a recipe uses, in the words they wrote it in where they wrote it in another language.
const mineAs = (x) => {
  const h = have.find((y) => matches(y, x.item));
  return (h && ownOf.get(h)) || x.item;
};
const basics = input.basics !== 'No';
const out = [];
for (const r of list(input.found)) {
  const m = ((bodyOf(r) || {}).meals || [])[0];
  if (!m) continue;
  const ings = ingredientsOf(m);
  if (!suits(input.diet, m.strCategory, ings.map((x) => x.item))) continue;
  const mine = (x) => have.some((h) => matches(h, x.item));
  const used = ings.filter(mine);
  const needed = ings.filter((x) => !mine(x) && !(basics && isStaple(x.item)));
  // Meat or fish you would have to buy counts against a recipe most.
  out.push({ m, ings, used, needed, score: used.length * 10 - needed.length * 3 - needed.filter((x) => MEAT.test(x.item) || FISH.test(x.item)).length * 12 });
}
out.sort((a, b) => b.score - a.score);
const top = out.slice(0, 6);
const recipes = top.map(({ m, used, needed }) => ({
  name: m.strMeal,
  picture: linkOf(m.strMealThumb),
  area: m.strArea || m.strCountry || '',
  minutes: null,
  difficulty: '',
  uses: used.length,
  missing: needed.length,
  uses_list: used.map(mineAs).join(', '),
  missing_list: needed.map((x) => x.item).join(', '),
  fits: null,
  video: linkOf(m.strYoutube),
  link: linkOf(m.strSource) || 'https://www.themealdb.com/meal/' + m.idMeal,
}));
const ingredients = top.flatMap(({ m, ings }) => ings.map((x) => ({ recipe: m.strMeal, item: x.item, amount: x.amount, have: have.some((h) => matches(h, x.item)) || (basics && isStaple(x.item)) })));
const texts = top.slice(0, 4).map(({ m }) => '### ' + m.strMeal + '\n' + String(m.strInstructions || '').replace(/\r/g, '').slice(0, 2500)).join('\n\n');
return { recipes, ingredients, texts, count: recipes.length };`,
          outputs: [
            { id: 'recipes', label: 'Recipes', type: 'table', columns: RECIPE_COLS },
            { id: 'ingredients', label: 'Ingredients', type: 'table', columns: INGREDIENT_COLS },
            { id: 'texts', label: 'Their methods', type: 'markdown' },
            { id: 'count', label: 'How many', type: 'number' },
          ],
          failed: 'agent',
        },
        {
          id: 'timing',
          title: 'Time the steps',
          do: 'model',
          instructions: `{{#rank.texts}}Split each recipe's method below into short steps, in order, each with the minutes it takes (waiting time included: baking, simmering, resting). Then each recipe's total minutes and how hard it is (Easy, Medium or Hard).

{{rank.texts}}
{{/rank.texts}}{{^rank.texts}}No recipe in the database uses what they have. Make up two simple, good recipes from it (salt, oil and spices may be used), each split into short steps with minutes, its total minutes and how hard it is (Easy, Medium or Hard).
{{/rank.texts}}
What they have: {{items.have}}
Diet: {{diet}}. Time to cook: {{time}}.

- steps: every recipe's steps: the recipe's name exactly as above, the step's number, what to do (one sentence) and its minutes.
- totals: each recipe's name, its total minutes and how hard it is.
- tip: one tip for using up what they have.`,
          outputs: [
            { id: 'steps', label: 'Steps', type: 'table', required: true, columns: [{ id: 'recipe', label: 'Recipe', type: 'text' }, { id: 'n', label: 'Step', type: 'number' }, { id: 'step', label: 'What to do', type: 'text' }, { id: 'minutes', label: 'Minutes', type: 'number' }] },
            { id: 'totals', label: 'Totals', type: 'table', required: true, columns: [{ id: 'recipe', label: 'Recipe', type: 'text' }, { id: 'minutes', label: 'Minutes', type: 'number' }, { id: 'difficulty', label: 'How hard', type: 'text' }] },
            { id: 'tip', label: 'Tip', type: 'text' },
          ],
        },
        {
          id: 'assemble',
          title: 'Put the recipes together',
          do: 'code',
          language: 'javascript',
          with: { recipes: '{{rank.recipes}}', totals: '{{timing.totals}}', steps: '{{timing.steps}}', time: '{{time}}', have: '{{items.have}}' },
          code:
            LIST +
            String.raw`// Each recipe with its minutes and how hard it is, and whether it fits the time you have: those that do first; the
// recipes the model made up when the database had none; the steps of each in order; what to buy for the first three.
const low = (s) => String(s || '').toLowerCase().trim();
const totals = rows(input.totals).filter((t) => low(t.recipe));
const limit = input.time === 'Under 30 minutes' ? 30 : input.time === 'Under an hour' ? 60 : Infinity;
let recipes = rows(input.recipes);
if (!recipes.length)
  recipes = totals.map((t) => ({ name: String(t.recipe || 'An idea'), picture: null, area: '', minutes: null, difficulty: '', uses: list(input.have).length, missing: 0, uses_list: list(input.have).join(', '), missing_list: '', fits: null, video: null, link: null }));
recipes = recipes.map((r, i) => {
  const t = totals.find((x) => low(x.recipe) === low(r.name)) || totals.find((x) => low(x.recipe).includes(low(r.name)) || low(r.name).includes(low(x.recipe))) || {};
  const duration = Number(t.minutes);
  const minutes = Number.isFinite(duration) && duration > 0 ? duration : null;
  const fits = limit === Infinity ? true : minutes === null ? null : minutes <= limit;
  return { ...r, minutes, difficulty: String(t.difficulty || ''), fits, at: i };
});
recipes.sort((a, b) => Number(b.fits) - Number(a.fits) || a.at - b.at);
recipes = recipes.map(({ at, ...r }) => r);
const steps = rows(input.steps)
  .filter((s) => s.step)
  .map((s) => ({ recipe: String(s.recipe || ''), n: num(s.n), step: String(s.step), minutes: num(s.minutes) }));
const shopping = [...new Set(recipes.slice(0, 3).flatMap((r) => String(r.missing_list || '').split(', ').filter(Boolean)))];
const best = recipes[0];
const summary = !best
  ? 'Nothing came up for these: try naming a main thing, like chicken, eggs or chickpeas.'
  : rows(input.recipes).length
    ? recipes.length + (recipes.length === 1 ? ' recipe uses' : ' recipes use') + ' what you have. ' + best.name + ' uses ' + best.uses + ' of your things' + (best.missing ? ' and needs ' + best.missing + ' more' : ' and needs nothing else') + '.'
    : 'No recipe in the database uses these, so here are ideas made from them.';
return { recipes, steps, shopping, summary };`,
          outputs: [
            { id: 'recipes', label: 'Recipes', type: 'table', columns: RECIPE_COLS },
            { id: 'steps', label: 'Steps', type: 'table', columns: STEP_COLS },
            { id: 'shopping', label: 'What to buy', type: 'list' },
            { id: 'summary', label: 'In short', type: 'text' },
          ],
          failed: 'agent',
        },
      ],
      outputs: { summary: '{{assemble.summary}}', recipes: '{{assemble.recipes}}', steps: '{{assemble.steps}}', ingredients: '{{rank.ingredients}}', shopping: '{{assemble.shopping}}', tip: '{{timing.tip}}' },
    },
    answer: [
      { id: 'summary', label: 'In short', type: 'text', required: true },
      { id: 'recipes', label: 'Recipes', type: 'table', required: true, columns: RECIPE_COLS },
      { id: 'steps', label: 'Steps', type: 'table', columns: STEP_COLS },
      { id: 'ingredients', label: 'Ingredients', type: 'table', columns: INGREDIENT_COLS },
      { id: 'shopping', label: 'What to buy', type: 'list' },
      { id: 'tip', label: 'Tip', type: 'text' },
    ],
    examples: [
      { id: 'chicken-and-rice', name: 'Chicken and rice', inputs: { have: 'chicken, rice, peppers, garlic, a lemon, eggs' }, checks: ['{{answer.recipes}} is not empty', '{{answer.steps}} is not empty'] },
      { id: 'vegetarian-quick', name: 'Vegetarian, quick', inputs: { have: 'eggs, spinach, potatoes, cheese', diet: 'Vegetarian', time: 'Under 30 minutes' }, checks: ['{{answer.recipes}} is not empty', '{{answer.recipes}} does not contain Chicken'] },
    ],
  },
  {
    id: 'meal-planner',
    name: 'Meal plan and shopping list',
    icon: 'utensils',
    color: 'green',
    category: 'Food',
    description: 'A week of dinners picked for your household and diet, each with its recipe and photo, and one shopping list for all of them, by aisle.',
    fields: [
      { id: 'days', label: 'How many dinners', type: 'number', default: '7', remember: true },
      { id: 'people', label: 'For how many people', type: 'number', default: '2', from: 'me.household' },
      { id: 'diet', label: 'Diet', type: 'choice', options: ['Anything', 'Vegetarian', 'Vegan', 'Pescatarian', 'No pork'], default: 'Anything', from: 'me.diet' },
      { id: 'likes', label: 'Likes and dislikes', type: 'text', placeholder: 'e.g. Loves Mexican food, no mushrooms, quick on weekdays', remember: true },
      { id: 'start', label: 'Starting on', type: 'date', help: 'Today, unless you say' },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        {
          id: 'plan',
          title: 'Plan the week',
          do: 'code',
          language: 'javascript',
          with: { days: '{{days}}', diet: '{{diet}}', start: '{{start}}', today: '{{today}}' },
          code: String.raw`// The days of the plan (two weeks at most), each with its date and weekday, and the kinds of recipe to choose from for the diet.
const n = Math.min(14, Math.max(1, Math.round(Number(input.days) || 7)));
const from = /^\d{4}-\d{2}-\d{2}$/.test(String(input.start || '')) ? input.start : String(input.today || '').slice(0, 10);
const start = new Date(from + 'T00:00:00Z');
if (isNaN(start.getTime())) throw new Error('The first day should be a date, like 2026-11-20');
// The weekday in the person's language (Monday in English).
const weekday = new Intl.DateTimeFormat((ctx.locale && ctx.locale.lang) || 'en', { weekday: 'long', timeZone: 'UTC' });
const dates = [];
for (let i = 0; i < n; i++) {
  const d = new Date(start.getTime() + i * 86400000);
  dates.push({ day: i + 1, date: d.toISOString().slice(0, 10), weekday: weekday.format(d) });
}
const KINDS = {
  Vegetarian: ['Vegetarian', 'Vegan', 'Pasta', 'Side'],
  Vegan: ['Vegan', 'Vegetarian'],
  Pescatarian: ['Seafood', 'Vegetarian', 'Pasta', 'Vegan'],
  'No pork': ['Chicken', 'Beef', 'Seafood', 'Pasta', 'Vegetarian', 'Lamb'],
};
const kinds = KINDS[input.diet] || ['Chicken', 'Beef', 'Seafood', 'Pasta', 'Vegetarian', 'Pork', 'Lamb'];
return { dates, count: n, kinds: kinds.map((c) => ({ kind: c, url: '${MEALDB}/filter.php?c=' + c })) };`,
          outputs: [
            { id: 'dates', label: 'The days', type: 'table', columns: [{ id: 'day', label: 'Day', type: 'number' }, { id: 'date', label: 'Date', type: 'date' }, { id: 'weekday', label: 'Weekday', type: 'text' }] },
            { id: 'count', label: 'Dinners', type: 'number' },
            { id: 'kinds', label: 'Kinds of recipe', type: 'table', columns: [{ id: 'kind', label: 'Kind', type: 'text' }, { id: 'url', label: 'Address', type: 'url' }] },
          ],
          failed: 'agent',
        },
        { id: 'fetch', title: 'Get recipes of each kind', do: 'repeat', over: '{{plan.kinds}}', atOnce: 4, as: 'kind', steps: [{ id: 'list', title: 'Get the recipes', do: 'tool', tool: 'http_request', with: { url: '{{kind.url}}' }, failed: 'skip' }] },
        {
          id: 'pool',
          title: 'Gather the choices',
          do: 'code',
          language: 'javascript',
          with: { kinds: '{{plan.kinds}}', found: '{{fetch.items}}', likes: '{{likes}}', seed: '{{run.id}}' },
          code:
            LIST +
            BODY +
            String.raw`// The recipes to choose from, numbered: up to sixty, shuffled for each run so each plan differs, taken in turns from
// each kind; those whose names hold something the likes and dislikes rule out ("no mushrooms") are left out.
const kinds = rows(input.kinds);
let h = 2166136261;
for (const c of String(input.seed || 'plan')) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
const rnd = () => {
  h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909);
  return ((h >>>= 0) % 100000) / 100000;
};
// What they rule out, as English words to look for in the recipes' names ("no mushrooms"): read from the likes as
// written in English; a quick model reads them when the likes are in another language.
let no = [...String(input.likes || '').toLowerCase().matchAll(/\b(?:no|not|without|hates?|avoid|dislikes?)\s+([a-z]+)/g)].map((m) => m[1].replace(/s$/, ''));
if (String(input.likes || '').trim() && (((ctx.locale && ctx.locale.lang) || 'en') !== 'en' || /[^\x00-\x7f]/.test(String(input.likes)))) {
  try {
    const got = await ctx.model(
      'List the foods this person says they dislike or do not want in their dinners, each as one English word for the food in the singular (mushroom, onion, cheese): "{{likes}}"\n\nNothing for what they like. The words are for searching recipe names, not for people to read: English, whatever language the rest of your answer is in.',
      { with: { likes: String(input.likes) }, title: 'Read what they do not want', outputs: [{ id: 'avoid', label: 'Foods to leave out', type: 'list' }] },
    );
    no = no.concat(list(got && got.avoid).map((w) => String(w).toLowerCase().trim().replace(/s$/, '')).filter((w) => /^[a-z]{3,}$/.test(w)));
  } catch (e) {}
}
const per = list(input.found).map((r, i) => {
  const meals = ((bodyOf(r) || {}).meals || []).filter((m) => !no.some((w) => String(m.strMeal).toLowerCase().includes(w)));
  for (let j = meals.length - 1; j > 0; j--) {
    const k = Math.floor(rnd() * (j + 1));
    [meals[j], meals[k]] = [meals[k], meals[j]];
  }
  return meals.map((m) => ({ id: m.idMeal, meal: m.strMeal, kind: kinds[i] ? kinds[i].kind : '' }));
});
const items = [];
const seen = new Set();
for (let turn = 0; items.length < 60 && per.some((p) => p.length > turn); turn++)
  for (const p of per) {
    const m = p[turn];
    if (m && !seen.has(m.id) && items.length < 60) {
      seen.add(m.id);
      items.push({ n: items.length + 1, ...m });
    }
  }
if (!items.length) throw new Error('The recipe database did not answer: try again in a minute');
return { items, count: items.length };`,
          outputs: [
            { id: 'items', label: 'Choices', type: 'table', columns: [{ id: 'n', label: 'Number', type: 'number' }, { id: 'id', label: 'Its number in the database', type: 'text' }, { id: 'meal', label: 'Dinner', type: 'text' }, { id: 'kind', label: 'Kind', type: 'text' }] },
            { id: 'count', label: 'How many', type: 'number' },
          ],
          failed: 'agent',
        },
        {
          id: 'choose',
          title: 'Choose the dinners',
          do: 'model',
          instructions: `Choose {{plan.count}} dinners for {{people}} people from the numbered recipes below, one for each day in order, so the week is varied (not the same main ingredient two days running, a mix of cuisines, something lighter after something rich).
Diet: {{diet}}.{{#likes}} Likes and dislikes: {{likes}}.{{/likes}}
The days: {{plan.dates}}

{{pool.items}}

- picks: one row per day, in order: the recipe's number from the list (n) and why it suits that day, in a few words.
- overview: the week in one or two sentences.
- tips: three or four tips: what to prepare ahead, what to cook double and eat again, what keeps.`,
          outputs: [
            { id: 'picks', label: 'Picks', type: 'table', required: true, columns: [{ id: 'n', label: 'Number', type: 'number' }, { id: 'why', label: 'Why', type: 'text' }] },
            { id: 'overview', label: 'The week', type: 'text' },
            { id: 'tips', label: 'Tips', type: 'list' },
          ],
        },
        {
          id: 'picked',
          title: 'Check the picks',
          do: 'code',
          language: 'javascript',
          with: { picks: '{{choose.picks}}', pool: '{{pool.items}}', count: '{{plan.count}}' },
          code:
            LIST +
            String.raw`// The recipes picked, each once and from the list; the days left without one get the next in the list.
const pool = rows(input.pool);
const want = Math.max(1, Number(input.count) || 7);
const used = new Set();
const items = [];
for (const p of rows(input.picks)) {
  const m = pool.find((x) => Number(x.n) === Number(p.n));
  if (m && !used.has(m.id) && items.length < want) {
    used.add(m.id);
    items.push({ id: m.id, why: String(p.why || ''), url: '${MEALDB}/lookup.php?i=' + m.id });
  }
}
for (const m of pool) {
  if (items.length >= want) break;
  if (!used.has(m.id)) {
    used.add(m.id);
    items.push({ id: m.id, why: '', url: '${MEALDB}/lookup.php?i=' + m.id });
  }
}
return { items, count: items.length };`,
          outputs: [
            { id: 'items', label: 'Dinners', type: 'table', columns: [{ id: 'id', label: 'Its number in the database', type: 'text' }, { id: 'why', label: 'Why', type: 'text' }, { id: 'url', label: 'Address', type: 'url' }] },
            { id: 'count', label: 'How many', type: 'number' },
          ],
          failed: 'agent',
        },
        { id: 'details', title: 'Get each recipe', do: 'repeat', over: '{{picked.items}}', atOnce: 4, as: 'meal', steps: [{ id: 'recipe', title: 'Get the recipe', do: 'tool', tool: 'http_request', with: { url: '{{meal.url}}' }, failed: 'skip' }] },
        {
          id: 'assemble',
          title: 'Write the plan and the list',
          do: 'code',
          language: 'javascript',
          with: { found: '{{details.items}}', picked: '{{picked.items}}', dates: '{{plan.dates}}', diet: '{{diet}}', people: '{{people}}', pool: '{{pool.items}}' },
          seconds: 60,
          code:
            LIST +
            BODY +
            KITCHEN +
            String.raw`// The dinners on their days, each with its ingredients and method; and one shopping list for all of them: the same
// thing once (its amounts added up where their units agree, scaled to the people), by aisle, the basics marked as
// probably there already. A dinner that does not suit the diet is swapped for a choice that does; only what no choice
// could replace is listed as not quite the diet.
const dates = rows(input.dates);
const picked = rows(input.picked);
const meals = list(input.found).map((r) => ((bodyOf(r) || {}).meals || [])[0] || null);
const dayOf = (m, d, why) => {
  const ings = ingredientsOf(m);
  return {
    day: d.day,
    date: d.date,
    meal: m.strMeal,
    picture: linkOf(m.strMealThumb),
    area: m.strArea || m.strCountry || '',
    category: m.strCategory || '',
    why,
    ingredients: ings.map((x) => (x.amount ? x.amount + ' ' : '') + x.item).join('\n'),
    method: String(m.strInstructions || '').replace(/\r/g, '').trim(),
    video: linkOf(m.strYoutube),
    link: linkOf(m.strSource) || 'https://www.themealdb.com/meal/' + m.idMeal,
    ings,
    fits: suits(input.diet, m.strCategory, ings.map((x) => x.item)),
  };
};
const days = [];
meals.forEach((m, i) => {
  if (!m || days.length >= dates.length) return;
  days.push(dayOf(m, dates[days.length], picked[i] ? picked[i].why : ''));
});
// The swaps: the choices not picked yet are looked up in their order, four at once, until as many fit the diet as
// there are dinners that do not (at most 24 looked up, so a diet the choices rarely suit does not go on for long).
const off = days.filter((d) => !d.fits);
if (off.length) {
  const used = new Set(meals.filter(Boolean).map((m) => String(m.idMeal)));
  const spare = rows(input.pool).filter((x) => !used.has(String(x.id)));
  const fitting = [];
  for (let looked = 0; fitting.length < off.length && spare.length && looked < 24; looked += 4) {
    const got = await Promise.all(spare.splice(0, 4).map((c) => ctx.tool('http_request', { url: '${MEALDB}/lookup.php?i=' + c.id }).then((r) => ((bodyOf(r) || {}).meals || [])[0] || null, () => null)));
    for (const m of got) if (m && !used.has(String(m.idMeal)) && suits(input.diet, m.strCategory, ingredientsOf(m).map((x) => x.item))) (used.add(String(m.idMeal)), fitting.push(m));
  }
  off.forEach((d, k) => {
    if (!fitting[k]) return;
    const slot = days.indexOf(d);
    days[slot] = dayOf(fitting[k], d, 'Swapped in for ' + d.meal + ', which did not suit the diet');
  });
}
// A recipe of TheMealDB gives no servings: each is taken to serve four, and the amounts on the list are scaled to the people.
const people = Math.max(1, Math.round(Number(input.people) || 2));
const SCALE = people / 4;
const AISLES = [
  ['Meat and fish', MEAT],
  ['Meat and fish', FISH],
  ['Dairy and eggs', /\b(eggs?|milk|cheese|butter|cream|yogh?urt|parmesan|mozzarella|cheddar|feta|ricotta|creme fraiche|ghee)\b/i],
  ['Fruit and vegetables', /\b(onions?|shallots?|garlic|tomato(es)?|peppers?|chill(i|ies)|carrots?|potato(es)?|lettuce|spinach|kale|cabbage|broccoli|cauliflower|celery|cucumber|courgettes?|zucchini|aubergines?|eggplant|mushrooms?|leeks?|spring onions?|scallions?|peas|green beans|beansprouts|avocados?|lemons?|limes?|oranges?|apples?|bananas?|berries|parsley|coriander leaves|cilantro|basil|mint|dill|rosemary|ginger|squash|pumpkin|sweet potato(es)?|beetroot|asparagus|corn)\b/i],
  ['Bread, pasta and rice', /\b(bread|rolls?|buns?|tortillas?|pitta|pita|naan|pasta|spaghetti|penne|fusilli|linguine|tagliatelle|lasagne|macaroni|noodles|rice|couscous|bulgur|quinoa|oats|breadcrumbs)\b/i],
  ['Tins and jars', /\b(tinned|canned|chopped tomatoes|tomato (puree|paste|sauce)|passata|kidney beans|black beans|chickpeas|lentils|coconut milk|stock|broth|soy sauce|fish sauce|worcestershire|ketchup|mustard|mayonnaise|honey|jam|olives|capers|vinegar|oil|tahini|peanut butter|sauce)\b/i],
  ['Herbs and spices', /\b(salt|pepper|paprika|cumin|oregano|thyme|cinnamon|turmeric|curry|garam masala|nutmeg|cloves|cardamom|bay|chilli powder|chili powder|seeds|spice)\b/i],
  ['Baking', /\b(flour|sugar|baking powder|bicarbonate|yeast|vanilla|cocoa|chocolate)\b/i],
];
const aisleOf = (item) => (AISLES.find(([, re]) => re.test(item)) || ['Other'])[0];
// An amount as a number and a unit where it reads so ("200g", "2 tbsp", "1/2 cup"), the units of weight and volume as grams and millilitres.
const UNITS = { g: ['g', 1], gram: ['g', 1], grams: ['g', 1], kg: ['g', 1000], ml: ['ml', 1], l: ['ml', 1000], litre: ['ml', 1000], liter: ['ml', 1000], tbsp: ['tbsp', 1], tablespoon: ['tbsp', 1], tablespoons: ['tbsp', 1], tbs: ['tbsp', 1], tsp: ['tsp', 1], teaspoon: ['tsp', 1], teaspoons: ['tsp', 1], cup: ['cup', 1], cups: ['cup', 1], oz: ['oz', 1], lb: ['lb', 1], lbs: ['lb', 1], clove: ['clove', 1], cloves: ['clove', 1] };
const FRACTION = { '½': 0.5, '¼': 0.25, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3 };
function amountOf(s) {
  const t = String(s || '').trim().toLowerCase().replace(/[½¼¾⅓⅔]/g, (c) => ' ' + FRACTION[c]);
  const m = /^(\d+(?:\.\d+)?)(?:\s+(\d+)\s*\/\s*(\d+)|\s*\/\s*(\d+)|\s+(0\.\d+))?\s*([a-z]+)?/.exec(t.trim());
  if (!m || /^\s*[-–]\s*\d/.test(t.slice(m[0].length))) return null;
  let n = Number(m[1]);
  if (m[2]) n += Number(m[2]) / Number(m[3]);
  else if (m[4]) n = n / Number(m[4]);
  else if (m[5]) n += Number(m[5]);
  const u = m[6] ? UNITS[m[6]] : ['', 1];
  if (m[6] && !u) return null;
  return { n: n * u[1], unit: u[0] };
}
// An amount scaled and rounded to what can be measured out: weights and volumes to 1, 5 or 10, spoons and cups to a
// quarter, things to count to a half (a whole from three up); fractions written as ¼ ½ ¾ ⅓ ⅔.
const GLYPHS = [[0.25, '¼'], [0.5, '½'], [0.75, '¾'], [1 / 3, '⅓'], [2 / 3, '⅔']];
const nice = (n) => {
  const whole = Math.floor(n + 0.04);
  const f = n - whole;
  const g = GLYPHS.find(([v]) => Math.abs(f - v) < 0.04);
  if (g) return (whole ? whole + ' ' : '') + g[1];
  return String(Math.round(n * 100) / 100);
};
const roundTo = (n, unit) => {
  if (SCALE === 1) return Math.round(n * 100) / 100;
  if (unit === 'g' || unit === 'ml') {
    const step = n >= 100 ? 10 : n >= 20 ? 5 : 1;
    return Math.max(step, Math.round(n / step) * step);
  }
  if (unit === 'tbsp' || unit === 'tsp' || unit === 'cup' || unit === 'oz' || unit === 'lb') return Math.max(0.25, Math.round(n * 4) / 4);
  return n >= 3 ? Math.round(n) : Math.max(0.5, Math.round(n * 2) / 2);
};
const shown = (n, unit) => {
  const big = unit === 'g' && n >= 1000 ? [n / 1000, 'kg'] : unit === 'ml' && n >= 1000 ? [n / 1000, 'l'] : [n, unit];
  return (big[1] === unit ? nice(roundTo(big[0], unit)) : String(Math.round(big[0] * 100) / 100)) + (big[1] ? ' ' + big[1] : '');
};
// A measure that is not a weight or a volume ("2 large", "3 sprigs") scaled by its leading number; one with no number
// at the start, or a range ("2-3"), stays as written.
const scaleText = (s) => {
  const t = String(s || '').trim().replace(/[½¼¾⅓⅔]/g, (c) => ' ' + FRACTION[c]).trim();
  const m = /^(\d+(?:\.\d+)?)(?:\s+(\d+)\s*\/\s*(\d+)|\s*\/\s*(\d+)|\s+(0\.\d+))?(?![\d\-–/])/.exec(t);
  if (!m || SCALE === 1 || /^\s*(?:-|–|to\b|or\b)\s*\d/.test(t.slice(m[0].length))) return String(s || '').trim();
  let n = Number(m[1]);
  if (m[2]) n += Number(m[2]) / Number(m[3]);
  else if (m[4]) n = n / Number(m[4]);
  else if (m[5]) n += Number(m[5]);
  return nice(roundTo(n * SCALE, '')) + t.slice(m[0].length);
};
const list2 = new Map();
for (const d of days)
  for (const x of d.ings) {
    const key = words(x.item).join(' ') || x.item.toLowerCase();
    const e = list2.get(key) || { item: x.item, sums: {}, other: [], meals: new Set() };
    const a = amountOf(x.amount);
    if (a) e.sums[a.unit] = (e.sums[a.unit] || 0) + a.n * SCALE;
    else if (x.amount) e.other.push(scaleText(x.amount));
    e.meals.add(d.meal);
    list2.set(key, e);
  }
const ORDER = ['Fruit and vegetables', 'Meat and fish', 'Dairy and eggs', 'Bread, pasta and rice', 'Tins and jars', 'Herbs and spices', 'Baking', 'Other'];
const shopping = [...list2.values()]
  .map((e) => ({
    item: e.item,
    amount: [...Object.entries(e.sums).map(([u, n]) => shown(n, u)), ...e.other].join(' + '),
    aisle: aisleOf(e.item),
    meals: [...e.meals].join(', '),
    staple: isStaple(e.item),
  }))
  .sort((a, b) => Number(a.staple) - Number(b.staple) || ORDER.indexOf(a.aisle) - ORDER.indexOf(b.aisle) || a.item.localeCompare(b.item));
const note = SCALE === 1 ? 'The amounts are the recipes’, which are for four.' : 'The recipes are for four; the amounts here are scaled for ' + people + ' ' + (people === 1 ? 'person' : 'people') + ' and rounded. A measure that could not be read is as the recipe has it.';
return { days: days.map(({ ings, fits, ...d }) => d), shopping, note, count: days.length, off: days.filter((d) => !d.fits).map((d) => d.meal) };`,
          outputs: [
            { id: 'days', label: 'Dinners', type: 'table', columns: DINNER_COLS },
            { id: 'shopping', label: 'Shopping list', type: 'table', columns: SHOP_COLS },
            { id: 'note', label: 'About the amounts', type: 'text' },
            { id: 'count', label: 'Dinners planned', type: 'number' },
            { id: 'off', label: 'Not quite the diet', type: 'list' },
          ],
          failed: 'agent',
        },
      ],
      outputs: { overview: '{{choose.overview}}', days: '{{assemble.days}}', shopping: '{{assemble.shopping}}', note: '{{assemble.note}}', off: '{{assemble.off}}', tips: '{{choose.tips}}' },
    },
    answer: [
      { id: 'overview', label: 'The week', type: 'text', required: true },
      { id: 'days', label: 'Dinners', type: 'table', required: true, columns: DINNER_COLS },
      { id: 'shopping', label: 'Shopping list', type: 'table', required: true, columns: SHOP_COLS },
      { id: 'note', label: 'About the amounts', type: 'text' },
      { id: 'off', label: 'Not quite the diet', type: 'list' },
      { id: 'tips', label: 'Tips', type: 'list' },
    ],
    examples: [
      { id: 'a-week-for-two', name: 'A week for two', inputs: { days: 7, people: 2 }, checks: ['{{assemble.count}} = 7', '{{answer.shopping}} is not empty'] },
      { id: 'vegetarian-family', name: 'Vegetarian, for a family', inputs: { days: 5, people: 4, diet: 'Vegetarian', likes: 'Kids like pasta, no mushrooms' }, checks: ['{{assemble.count}} = 5', '{{assemble.off}} is empty'] },
    ],
  },
  // ---- shopping --------------------------------------------------------------------------------------------------
  {
    id: 'gift-ideas',
    name: 'Gift ideas',
    icon: 'gift',
    color: 'pink',
    category: 'Shopping',
    description: 'Thoughtful gifts for someone, within your budget: why each suits them, things and experiences, with one you can buy now, its price and where.',
    fields: [
      { id: 'who', label: 'Who it’s for', type: 'long', required: true, placeholder: 'e.g. My dad, 65, loves gardening and jazz, has everything' },
      { id: 'occasion', label: 'Occasion', type: 'text', placeholder: 'e.g. A birthday, a thank-you, Christmas' },
      { id: 'budget', label: 'Budget', type: 'text', placeholder: 'e.g. €50, or under $100' },
      { id: 'region', label: 'Where you’ll buy', type: 'text', placeholder: 'e.g. the UK, or online', from: 'me.home' },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        {
          id: 'ideas',
          title: 'Think of gifts',
          do: 'model',
          instructions: `Think of eight gift ideas for this person: varied (things, experiences, something handmade or personal, a treat, a subscription), each one they would really use or remember, none generic.

Who: {{who}}
{{#occasion}}Occasion: {{occasion}}
{{/occasion}}{{#budget}}Budget: {{budget}}
{{/budget}}{{#region}}Buying in: {{region}}
{{/region}}{{#me.currency}}Their currency: {{me.currency}} (the one for the budget and the prices when the budget names none)
{{/me.currency}}
- ideas: each idea in a few words, its kind (Thing, Experience, Handmade, Treat or Subscription), why it suits them in a sentence, a usual price range as two numbers (low and high, in the budget's currency), and a web search that finds one to buy.
- currency: the budget's currency as a symbol or code (€, $, £…).
- approach: the thinking behind the ideas, in a sentence.`,
          outputs: [
            { id: 'ideas', label: 'Ideas', type: 'table', required: true, columns: [{ id: 'idea', label: 'Idea', type: 'text' }, { id: 'kind', label: 'Kind', type: 'text' }, { id: 'why', label: 'Why', type: 'text' }, { id: 'low', label: 'From', type: 'number' }, { id: 'high', label: 'To', type: 'number' }, { id: 'query', label: 'Search', type: 'text' }] },
            { id: 'currency', label: 'Currency', type: 'text' },
            { id: 'approach', label: 'The thinking', type: 'text' },
          ],
        },
        { id: 'search', title: 'Search for each', do: 'repeat', over: '{{ideas.ideas}}', atOnce: 4, as: 'idea', steps: [{ id: 'shops', title: 'Search the shops', do: 'tool', tool: 'web_search', with: { query: '{{idea.query}} {{region}} price', k: 5 }, failed: 'skip' }] },
        {
          id: 'found',
          title: 'Line up what was found',
          do: 'code',
          language: 'javascript',
          with: { ideas: '{{ideas.ideas}}', found: '{{search.items}}' },
          code:
            LIST +
            HITS +
            String.raw`// Each idea with the first results of its search, numbered, for a model to pick one to buy from.
const found = list(input.found);
const text = rows(input.ideas)
  .map((x, i) => '### ' + (i + 1) + '. ' + x.idea + '\n' + (hitsOf(found[i]).slice(0, 4).map((h) => '- ' + h.title + ' (' + siteOf(h.url) + ') ' + h.url + (h.snippet ? ': ' + h.snippet.slice(0, 220) : '')).join('\n') || '- Nothing found'))
  .join('\n\n');
return { text };`,
          outputs: [{ id: 'text', label: 'What was found', type: 'markdown' }],
          failed: 'agent',
        },
        {
          id: 'prices',
          title: 'Pick one to buy for each',
          do: 'model',
          instructions: `For each numbered gift idea below, pick one real product or offer from its search results that someone could buy now{{#region}} in {{region}}{{/region}}: its name, its price as a number when the results give one, the shop, and its address as written in the results. Leave them empty for an idea whose results show nothing to buy.

{{found.text}}`,
          outputs: [{ id: 'picks', label: 'Picks', type: 'table', columns: [{ id: 'n', label: 'Idea', type: 'number' }, { id: 'example', label: 'One to buy', type: 'text' }, { id: 'price', label: 'Price', type: 'number' }, { id: 'shop', label: 'Shop', type: 'text' }, { id: 'link', label: 'Address', type: 'text' }] }],
        },
        {
          id: 'shown',
          title: 'Choose what to picture',
          do: 'code',
          language: 'javascript',
          with: { ideas: '{{ideas.ideas}}', picks: '{{prices.picks}}' },
          code:
            LIST +
            String.raw`// What each idea's picture shows: the one to buy, with its own page, when there is one; else the idea.
const picks = rows(input.picks);
const link = (v) => (/^https?:\/\/\S+$/.test(String(v || '').trim()) ? String(v).trim() : null);
const items = rows(input.ideas).map((x, i) => {
  const p = picks.find((q) => Number(q.n) === i + 1) || {};
  return { name: String(p.example || '').trim() || String(x.idea || '').trim(), page: link(p.link) };
});
return { items };`,
          outputs: [{ id: 'items', label: 'Pictures to find', type: 'table', columns: [{ id: 'name', label: 'Of', type: 'text' }, { id: 'page', label: 'Its page', type: 'url' }] }],
          failed: 'agent',
        },
        { id: 'media', title: 'Find their pictures', do: 'tool', tool: 'find_media', with: { items: '{{shown.items}}', name: 'name', page: 'page', kind: 'gift' }, failed: 'skip' },
        {
          id: 'merge',
          title: 'Weigh them against the budget',
          do: 'code',
          language: 'javascript',
          with: { ideas: '{{ideas.ideas}}', picks: '{{prices.picks}}', media: '{{media.data}}', budget: '{{budget}}', approach: '{{ideas.approach}}' },
          code:
            LIST +
            String.raw`// Each idea with one to buy and its picture, and whether it fits the budget (the first number in it): those that do first.
const budget = num((/\d[\d.,]*/.exec(String(input.budget || '')) || [''])[0].replace(/,(?=\d{3}\b)/g, '').replace(/^(\d{1,3})(?:\.(\d{3}))+(?![\d.,])/, (m) => m.replace(/\./g, '')));
const picks = rows(input.picks);
const media = list(input.media && input.media.items);
const link = (v) => (/^https?:\/\/\S+$/.test(String(v || '').trim()) ? String(v).trim() : null);
const ideas = rows(input.ideas).map((x, i) => {
  const p = picks.find((q) => Number(q.n) === i + 1) || {};
  const m = media[i] && typeof media[i] === 'object' ? media[i] : {};
  const low = num(x.low);
  const high = num(x.high);
  const price = num(p.price);
  const cost = price !== null ? price : low;
  return { idea: String(x.idea || ''), kind: String(x.kind || ''), why: String(x.why || ''), low, high, example: String(p.example || ''), price, shop: String(p.shop || ''), link: link(p.link), fits: budget === null || cost === null ? true : cost <= budget * 1.05, picture: link(m.picture), at: i };
});
ideas.sort((a, b) => Number(b.fits) - Number(a.fits) || a.at - b.at);
const fit = ideas.filter((x) => x.fits).length;
return { ideas: ideas.map(({ at, ...x }) => x), budget, summary: String(input.approach || '').trim() + (budget !== null ? ' ' + fit + ' of ' + ideas.length + ' ideas fit the budget.' : '') };`,
          outputs: [
            { id: 'ideas', label: 'Ideas', type: 'table', columns: GIFT_COLS },
            { id: 'budget', label: 'Budget', type: 'number' },
            { id: 'summary', label: 'In short', type: 'text' },
          ],
          failed: 'agent',
        },
      ],
      outputs: { summary: '{{merge.summary}}', ideas: '{{merge.ideas}}', budget: '{{merge.budget}}', currency: '{{ideas.currency}}' },
    },
    answer: [
      { id: 'summary', label: 'In short', type: 'text', required: true },
      { id: 'ideas', label: 'Ideas', type: 'table', required: true, columns: GIFT_COLS },
      { id: 'budget', label: 'Budget', type: 'number' },
      { id: 'currency', label: 'Currency', type: 'text' },
    ],
    examples: [
      { id: 'a-gardener', name: 'A gardener who has everything', inputs: { who: 'My dad, 65, loves gardening and jazz, has everything', occasion: 'Birthday', budget: '€60' }, checks: ['{{answer.ideas}} is not empty', '{{answer.budget}} = 60', '{{media.data.pictures}} > 0'] },
      { id: 'a-teenager', name: 'A teenager into games', inputs: { who: 'My niece, 15, into video games and drawing', budget: '$40', region: 'the US' }, checks: ['{{answer.ideas}} is not empty'] },
    ],
  },
  // ---- films, shows, games, quizzes, books -----------------------------------------------------------------------
  {
    id: 'what-to-watch',
    name: 'What to watch',
    icon: 'clapperboard',
    color: 'violet',
    category: 'Fun',
    description: 'Films and shows picked for your mood tonight, with where each streams in your country, its rating, its picture and trailer, and why it fits.',
    fields: [
      { id: 'mood', label: 'In the mood for', type: 'text', required: true, placeholder: 'e.g. Something funny and light, or a gripping thriller' },
      { id: 'kind', label: 'Film or show', type: 'choice', options: ['Either', 'A film', 'A show'], default: 'Either', remember: true },
      { id: 'services', label: 'Services you have', type: 'text', placeholder: 'e.g. Netflix, Prime Video, Disney+', from: 'me.services' },
      { id: 'country', label: 'Country', type: 'text', placeholder: 'e.g. United Kingdom', from: 'me.country' },
      { id: 'seen', label: 'Loved lately, or seen already', type: 'long', placeholder: 'e.g. Loved Severance and Knives Out' },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        { id: 'fresh', title: 'Search what is new', do: 'tool', tool: 'web_search', with: { query: 'best new {{kind}} to stream {{services}} {{mood}} {{today}}', k: 8 }, failed: 'skip' },
        {
          id: 'pick',
          title: 'Pick some to watch',
          do: 'model',
          instructions: `Pick six things to watch tonight for someone in the mood for: {{mood}}. {{#kind}}Kind: {{kind}}. {{/kind}}{{#seen}}They loved or have seen: {{seen}} (pick none of those). {{/seen}}{{#services}}Their services: {{services}}. {{/services}}Mix newer things (the results below show what is new) with proven ones. Today is {{today}}.

{{fresh.text}}

- picks: each its title as it is known in English, its year, its kind (the word Film or the word Show, exactly), its genre, its length in minutes (an episode's, for a show), and why it fits tonight in a sentence.`,
          outputs: [{ id: 'picks', label: 'Picks', type: 'table', required: true, columns: [{ id: 'title', label: 'Title', type: 'text' }, { id: 'year', label: 'Year', type: 'number' }, { id: 'kind', label: 'Film or show', type: 'text' }, { id: 'genre', label: 'Genre', type: 'text' }, { id: 'minutes', label: 'Minutes', type: 'number' }, { id: 'why', label: 'Why', type: 'text' }] }],
        },
        {
          id: 'urls',
          title: 'Plan the look-ups',
          do: 'code',
          language: 'javascript',
          with: { picks: '{{pick.picks}}', country: '{{country}}' },
          code:
            LIST +
            String.raw`// For each pick: where to find more about it (TVmaze for a show, Wikipedia for a film: in the person's language first,
// English when that has nothing) and the search for where it streams; and its title with its year in brackets, which
// finds its own trailer and not another's of the same name. The country as a name (About you keeps its two letters).
const lang = (ctx.locale && ctx.locale.lang) || 'en';
let country = String(input.country || '').trim();
if (/^[A-Za-z]{2}$/.test(country)) {
  try {
    country = new Intl.DisplayNames(['en'], { type: 'region' }).of(country.toUpperCase()) || country;
  } catch (e) {}
}
const picks = rows(input.picks).slice(0, 6);
const items = picks.map((p) => {
  const show = /show|series/i.test(String(p.kind || ''));
  const title = String(p.title || '').trim();
  const wiki = (l, film) => 'https://' + l + '.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&generator=search&gsrlimit=1&prop=pageimages|description|info&inprop=url&piprop=thumbnail&pithumbsize=400&gsrsearch=' + encodeURIComponent(title + ' ' + (p.year || '') + (film ? ' film' : ''));
  const info = show ? 'https://api.tvmaze.com/singlesearch/shows?q=' + encodeURIComponent(title) : wiki(lang, lang === 'en');
  return { title, show, info, info_en: !show && lang !== 'en' ? wiki('en', true) : '', query: title + ' ' + (p.year || '') + ' where to watch streaming ' + country };
});
const names = picks.map((p) => {
  const title = String(p.title || '').trim();
  return title && num(p.year) ? title + ' (' + num(p.year) + ')' : title;
});
const shows = items.filter((x) => x.show).length;
return { items, names, country, kind: shows && shows === items.length ? 'TV series' : shows ? 'film or TV series' : 'film' };`,
          outputs: [
            { id: 'items', label: 'Look-ups', type: 'table', columns: [{ id: 'title', label: 'Title', type: 'text' }, { id: 'show', label: 'A show', type: 'yesno' }, { id: 'info', label: 'Where to find more', type: 'url' }, { id: 'info_en', label: 'The English Wikipedia, when the first has nothing', type: 'text' }, { id: 'query', label: 'Search', type: 'text' }] },
            { id: 'names', label: 'Titles and years', type: 'list' },
            { id: 'country', label: 'Country', type: 'text' },
            { id: 'kind', label: 'What they are', type: 'text' },
          ],
          failed: 'agent',
        },
        { id: 'media', title: 'Find their trailers', do: 'tool', tool: 'find_media', with: { items: '{{urls.names}}', kind: '{{urls.kind}}', pictures: false, videos: 'official trailer' }, failed: 'skip' },
        {
          id: 'look',
          title: 'Look each one up',
          do: 'repeat',
          over: '{{urls.items}}',
          atOnce: 3,
          as: 'it',
          collect: 'merge',
          steps: [
            { id: 'info', title: 'Find out about it', do: 'tool', tool: 'http_request', with: { url: '{{it.info}}', headers: HEADERS }, failed: 'skip' },
            { id: 'where', title: 'Search where it streams', do: 'tool', tool: 'web_search', with: { query: '{{it.query}}', k: 5 }, failed: 'skip' },
            {
              id: 'merge',
              title: 'Put it together',
              do: 'code',
              language: 'javascript',
              with: { info: '{{info}}', where: '{{where}}', title: '{{it.title}}', info_en: '{{it.info_en}}' },
              code:
                BODY +
                HITS +
                String.raw`// Its picture, rating and channel (from TVmaze) or its picture and page (from Wikipedia), and what the search says of where it streams.
// A film the person's own Wikipedia has no page for is looked for at the English one.
let b = bodyOf(input.info) || {};
let page = b.query && b.query.pages ? b.query.pages[0] || {} : null;
if (input.info_en && !(page && page.fullurl)) {
  try {
    const en = bodyOf(await ctx.tool('http_request', { url: input.info_en, headers: { 'User-Agent': '${UA}' } }, { title: 'Look for it on the English Wikipedia' })) || {};
    if (en.query && en.query.pages) (b = en), (page = en.query.pages[0] || {});
  } catch (e) {}
}
const link = (v) => (/^https?:\/\/\S+$/.test(String(v || '')) ? String(v) : null);
const channel = b.webChannel ? b.webChannel.name : b.network ? b.network.name : '';
return {
  title: input.title,
  picture: page ? link(page.thumbnail && page.thumbnail.source) : link(b.image && (b.image.medium || b.image.original)),
  rating: page ? null : b.rating && b.rating.average ? Number(b.rating.average) : null,
  channel,
  link: page ? link(page.fullurl) : link(b.url),
  where: hitsOf(input.where).slice(0, 5).map((h) => h.title + ' (' + siteOf(h.url) + '): ' + h.snippet.slice(0, 200)).join('\n'),
};`,
              outputs: [
                { id: 'title', label: 'Title', type: 'text' },
                { id: 'picture', label: 'Picture', type: 'url' },
                { id: 'rating', label: 'Rating', type: 'number' },
                { id: 'channel', label: 'Its channel', type: 'text' },
                { id: 'link', label: 'More about it', type: 'url' },
                { id: 'where', label: 'Where it streams, as searched', type: 'text' },
              ],
              failed: 'skip',
            },
          ],
        },
        {
          id: 'streams',
          title: 'Find where each streams',
          do: 'model',
          instructions: `Say where each of these streams in {{#urls.country}}{{urls.country}}{{/urls.country}}{{^urls.country}}the viewer's country{{/urls.country}}, from what was found about it (services like Netflix, Prime Video, Disney+, Max, Apple TV+; or to rent or buy){{#services}}, and whether it is on one of their services: {{services}}{{/services}}. Use only the search evidence in each title’s where field. A channel or network alone does not establish current availability. Leave where blank and on_yours unset if unconfirmed. Then pick the one to watch tonight.

{{look.items}}

- where: one row per title, as written above: where it streams, in a few words, and whether it is on their services.
- tonight: the one to watch tonight and why, in a sentence.`,
          outputs: [
            { id: 'where', label: 'Where', type: 'table', columns: [{ id: 'title', label: 'Title', type: 'text' }, { id: 'where', label: 'Where to watch', type: 'text' }, { id: 'on_yours', label: 'On their services', type: 'yesno' }] },
            { id: 'tonight', label: 'Tonight', type: 'text', required: true },
          ],
        },
        {
          id: 'final',
          title: 'Put the picks together',
          do: 'code',
          language: 'javascript',
          with: { picks: '{{pick.picks}}', look: '{{look.items}}', where: '{{streams.where}}', media: '{{media.data}}', services: '{{services}}' },
          code:
            LIST +
            String.raw`// Each pick with its picture, trailer, rating, where it streams and whether that is one of your services: those that are first.
const low = (s) => String(s || '').toLowerCase().trim();
const look = rows(input.look);
const where = rows(input.where);
const media = list(input.media && input.media.items);
const picks = rows(input.picks)
  .slice(0, 6)
  .map((p, i) => {
    const l = look.find((x) => low(x.title) === low(p.title)) || {};
    const w = where.find((x) => low(x.title) === low(p.title)) || {};
    const m = media[i] && typeof media[i] === 'object' ? media[i] : {};
    const available = low(l.where) ? String(w.where || '').trim() : '';
    const on = /^(yes|true)$/i.test(String(w.on_yours)) ? true : /^(no|false)$/i.test(String(w.on_yours)) ? false : null;
    return { title: String(p.title || ''), year: num(p.year), kind: /show|series/i.test(String(p.kind)) ? 'Show' : 'Film', genre: String(p.genre || ''), minutes: num(p.minutes), rating: num(l.rating), where: available, on_yours: available && input.services ? on : null, why: String(p.why || ''), picture: l.picture || null, video: m.video || null, link: l.link || null, at: i };
  })
  .sort((a, b) => Number(!!b.on_yours) - Number(!!a.on_yours) || a.at - b.at)
  .map(({ at, ...p }) => p);
return { picks };`,
          outputs: [{ id: 'picks', label: 'Picks', type: 'table', columns: WATCH_COLS }],
          failed: 'agent',
        },
      ],
      outputs: { tonight: '{{streams.tonight}}', picks: '{{final.picks}}' },
    },
    answer: [
      { id: 'tonight', label: 'Tonight', type: 'text', required: true },
      { id: 'picks', label: 'Picks', type: 'table', required: true, columns: WATCH_COLS },
    ],
    examples: [
      { id: 'light-and-funny', name: 'Light and funny', inputs: { mood: 'Something funny and light', services: 'Netflix, Prime Video', country: 'United Kingdom' }, checks: ['{{answer.picks}} is not empty', '{{answer.tonight}} is not empty', '{{media.data.videos}} > 0'] },
      { id: 'a-gripping-show', name: 'A gripping show', inputs: { mood: 'A gripping mystery', kind: 'A show', seen: 'Severance, True Detective' }, checks: ['{{answer.picks}} does not contain Severance'] },
    ],
  },
  {
    id: 'game-finder',
    name: 'Game finder',
    icon: 'gamepad',
    color: 'red',
    category: 'Fun',
    description: 'Games for what you like and where you play, out now or coming soon: each with its picture, its trailer and why it fits, and for PC its best price.',
    fields: [
      { id: 'likes', label: 'What you like', type: 'long', placeholder: 'e.g. Cozy co-op games like Stardew Valley, or tense strategy. Empty: the best of them', remember: true },
      { id: 'platform', label: 'Where you play', type: 'choice', options: ['Any', 'PC', 'PlayStation', 'Xbox', 'Nintendo Switch 2', 'Nintendo Switch', 'Phone or tablet'], default: 'Any', remember: true },
      { id: 'when', label: 'Out now or coming', type: 'choice', options: ['Out now', 'Coming soon', 'Both'], default: 'Out now' },
      { id: 'budget', label: 'Budget', type: 'choice', options: ['Any price', 'Free to play', 'Under 20'], default: 'Any price', remember: true },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        {
          id: 'ask',
          title: 'Word the searches',
          do: 'code',
          language: 'javascript',
          with: { likes: '{{likes}}', platform: '{{platform}}', when: '{{when}}', today: '{{today}}' },
          code: String.raw`// What to search for: the games out now like these, and those announced and still to come, on that platform; and
// which games to pick, as one rule (a model given the three choices to read took "Coming soon" for "Both").
const on = input.platform && input.platform !== 'Any' ? input.platform + ' ' : '';
const where = input.platform && input.platform !== 'Any' ? ' on ' + input.platform : '';
const likes = String(input.likes || '').replace(/\s+/g, ' ').trim().slice(0, 160);
const year = Number(String(input.today || '').slice(0, 4)) || new Date().getFullYear();
const rule =
  input.when === 'Coming soon'
    ? 'Pick up to eight games still to come' + where + ', announced with a date, a month or a season: none that is out already, none that is only a rumour. The soonest first; fewer is better than one already out.'
    : input.when === 'Both'
      ? 'Pick four games already out' + where + ', then four still to come (announced, the soonest first).'
      : 'Pick eight games already out' + where + ': none still to come.';
return {
  now: (likes ? 'best ' + on + 'games like ' + likes : 'best ' + on + 'games to play right now').trim(),
  coming: ('upcoming ' + on + 'games ' + (likes ? likes + ' ' : '') + 'release dates ' + year + ' ' + (year + 1)).trim(),
  rule,
};`,
          outputs: [
            { id: 'now', label: 'Out now', type: 'text' },
            { id: 'coming', label: 'Coming soon', type: 'text' },
            { id: 'rule', label: 'Which games', type: 'text' },
          ],
          failed: 'agent',
        },
        { id: 'scan', title: 'Search for games out now', do: 'tool', tool: 'web_search', if: '{{when}} = Out now or {{when}} = Both', with: { query: '{{ask.now}}', k: 10 }, failed: 'skip' },
        { id: 'coming', title: 'Search for games coming soon', do: 'tool', tool: 'web_search', if: '{{when}} = Coming soon or {{when}} = Both', with: { query: '{{ask.coming}}', k: 12, snippets: 'filtered' }, failed: 'skip' },
        {
          id: 'pick',
          title: 'Pick the games',
          do: 'model',
          instructions: `Games for someone who likes: {{likes}}{{^likes}}anything (they did not say: pick the best and most talked-about){{/likes}}. Where they play: {{platform}}. Budget: {{budget}}. Today is {{today}}.

{{ask.rule}} Good ones, not only the famous ones.

{{scan.text}}

{{coming.text}}

- games: one row each, with
  - title: as its makers write it;
  - year: when it came or comes out;
  - out: for a game still to come, when it comes out, as the sources give it ("12 Nov 2026", "Feb 2027", "Spring 2027"); empty for one out now;
  - coming: true for a game still to come, false for one out now (the words true and false, whatever language you write in);
  - genre, and platforms: the ones it is on;
  - hours: about how long its main part takes; empty when not known;
  - why: why it fits, in a sentence;
  - free: whether it is free to play (true or false).
- summary: the picks in a sentence, for the person who asked (nothing on what the sources leave out).`,
          outputs: [
            {
              id: 'games',
              label: 'Games',
              type: 'table',
              required: true,
              columns: [
                { id: 'title', label: 'Game', type: 'text' },
                { id: 'year', label: 'Year', type: 'number' },
                { id: 'out', label: 'Comes out', type: 'text' },
                { id: 'coming', label: 'Coming soon', type: 'yesno' },
                { id: 'genre', label: 'Genre', type: 'text' },
                { id: 'platforms', label: 'Plays on', type: 'text' },
                { id: 'hours', label: 'Hours', type: 'number' },
                { id: 'why', label: 'Why', type: 'text' },
                { id: 'free', label: 'Free to play', type: 'yesno' },
              ],
            },
            { id: 'summary', label: 'In short', type: 'text', required: true },
          ],
        },
        { id: 'media', title: 'Find their pictures and trailers', do: 'tool', tool: 'find_media', with: { items: '{{pick.games}}', name: 'title', kind: 'video game', videos: 'trailer' }, failed: 'skip' },
        {
          id: 'deals',
          title: 'Check PC prices',
          do: 'repeat',
          if: '{{platform}} = Any or {{platform}} = PC',
          over: '{{pick.games}}',
          atOnce: 3,
          as: 'game',
          steps: [
            {
              id: 'price',
              title: 'Check its price',
              do: 'code',
              language: 'javascript',
              with: { title: '{{game.title}}', coming: '{{game.coming}}' },
              code:
                BODY +
                String.raw`// The game at CheapShark (PC stores): its best price now, the store, and the lowest it has ever been. One still to come has none.
if (input.coming === true || /^(yes|true)$/i.test(String(input.coming))) return { title: input.title, found: false };
const STORES = { 1: 'Steam', 2: 'GamersGate', 3: 'GreenManGaming', 7: 'GOG', 11: 'Humble Store', 13: 'Ubisoft Store', 15: 'Fanatical', 21: 'WinGameStore', 23: 'GameBillet', 25: 'Epic Games Store', 27: 'Gamesplanet', 28: 'Gamesload', 30: 'IndieGala', 35: 'DreamGame' };
const headers = { 'User-Agent': '${UA}' };
const plain = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
// A title as its game: the same once an edition word (Deluxe, GOTY, Definitive, Remastered…) and a leading "The" are
// left out, so "Cyberpunk 2077: Ultimate Edition" is Cyberpunk 2077, and "Portal 2" is not Portal.
const EDITION = /\b(?:deluxe|goty|game of the year|definitive|remastered|remaster|complete|gold|ultimate|special|enhanced|anniversary|collectors|premium|standard|digital|directors cut|edition|version)\b/g;
const core = (s) => plain(String(s || '').toLowerCase().replace(/['’]/g, '').replace(/&/g, ' and ').replace(/^the\s+/, '').replace(EDITION, ' '));
const found = bodyOf(await ctx.tool('http_request', { url: 'https://www.cheapshark.com/api/1.0/games?limit=5&title=' + encodeURIComponent(input.title), headers }, { title: 'Find it at CheapShark' })) || [];
// Only a hit that is this game: the first of another game would show that game's price. None is no price.
const g = found.find((x) => plain(x.external) === plain(input.title)) || found.find((x) => core(x.external) && core(x.external) === core(input.title));
if (!g) return { title: input.title, found: false };
const d = bodyOf(await ctx.tool('http_request', { url: 'https://www.cheapshark.com/api/1.0/games?id=' + g.gameID, headers }, { title: 'Get its prices' })) || {};
const deals = (d.deals || []).slice().sort((a, b) => Number(a.price) - Number(b.price));
const best = deals[0];
return {
  title: input.title,
  found: true,
  price: best ? Number(best.price) : null,
  store: best ? STORES[best.storeID] || 'Store ' + best.storeID : '',
  deal: best ? 'https://www.cheapshark.com/redirect?dealID=' + best.dealID : null,
  lowest: d.cheapestPriceEver ? Number(d.cheapestPriceEver.price) : null,
  picture: /^https:\/\//.test(String(g.thumb || '')) ? g.thumb : null,
};`,
              outputs: [
                { id: 'title', label: 'Game', type: 'text' },
                { id: 'found', label: 'Found', type: 'yesno' },
                { id: 'price', label: 'Best price now', type: 'number' },
                { id: 'store', label: 'Store', type: 'text' },
                { id: 'deal', label: 'Deal', type: 'url' },
                { id: 'lowest', label: 'Lowest ever', type: 'number' },
                { id: 'picture', label: 'Picture', type: 'url' },
              ],
              failed: 'skip',
            },
          ],
        },
        {
          id: 'final',
          title: 'Put the list together',
          do: 'code',
          language: 'javascript',
          with: { games: '{{pick.games}}', deals: '{{deals.items}}', media: '{{media.data}}', budget: '{{budget}}', summary: '{{pick.summary}}' },
          code:
            LIST +
            BODY +
            String.raw`// Each game with its picture and trailer, and its price where one was found; with a budget, those within it first.
// A note a model may still add on its sources ("(from general knowledge; not in the snippets)", "; one source gives
// another date") is left out: the cards show the fields as they are.
const NOTE = /\b(?:sources?|snippets?|calendars?|unverified|general knowledge|not (?:given|listed|in the))\b/i;
const clean = (v) => {
  const said = String(v || '').trim();
  const kept = said
    .replace(/\s*\([^()]*\)/g, (m) => (NOTE.test(m) ? '' : m))
    .split(/;\s+/)
    .filter((part, i) => i === 0 || !NOTE.test(part))
    .join('; ')
    .replace(/\s+([,.;])/g, '$1')
    .replace(/[;,]\s*$/, '')
    .trim();
  return kept !== said && /[.!?]$/.test(said) && !/[.!?]$/.test(kept) ? kept + '.' : kept;
};
const deals = list(input.deals);
const media = list(input.media && input.media.items);
const yes = (v) => v === true || /^(yes|true)$/i.test(String(v));
const games = rows(input.games).map((g, i) => {
  const d = deals[i] && deals[i].found ? deals[i] : {};
  const m = media[i] && typeof media[i] === 'object' ? media[i] : {};
  const coming = yes(g.coming);
  return {
    title: String(g.title || ''), year: num(g.year), out: coming ? clean(g.out || num(g.year) || '') : '', coming, genre: clean(g.genre), platforms: clean(g.platforms), hours: num(g.hours), why: clean(g.why), free: yes(g.free),
    price: num(d.price), lowest: num(d.lowest), store: String(d.store || ''), deal: d.deal || null, picture: m.picture || d.picture || null, video: m.video || null, at: i,
  };
});
// Prices are CheapShark's, in US dollars: written as the person's language writes money, as "US$" (plain "$" for one whose
// currency is the dollar). For another currency, its worth at the rate of the day, from one call (left out when it fails).
const lang = (ctx.locale && ctx.locale.lang) || 'en';
const mine = String((ctx.locale && ctx.locale.currency) || '').toUpperCase();
const dollars = (n) => new Intl.NumberFormat(lang, { style: 'currency', currency: 'USD' }).formatToParts(n).map((p) => (p.type === 'currency' && p.value === '$' && mine !== 'USD' ? 'US$' : p.value)).join('');
let rate = null;
let rateNote = '';
if (/^[A-Z]{3}$/.test(mine) && mine !== 'USD' && games.some((g) => g.price !== null)) {
  try {
    const r = bodyOf(await ctx.tool('http_request', { url: 'https://api.frankfurter.dev/v2/rate/usd/' + mine.toLowerCase() }, { title: 'Get the dollar’s rate in ' + mine }));
    if (r && Number(r.rate) > 0) {
      rate = Number(r.rate);
      rateNote = '1 US$ = ' + new Intl.NumberFormat(lang, { style: 'currency', currency: mine, maximumFractionDigits: 4 }).format(rate) + (r.date ? ' (' + r.date + ')' : '');
    }
  } catch (e) {}
}
const money = (n) => {
  if (n === null) return '';
  try {
    return dollars(n) + (rate ? ' (≈ ' + new Intl.NumberFormat(lang, { style: 'currency', currency: mine }).format(n * rate) + ')' : '');
  } catch (e) {
    return String(n);
  }
};
for (const g of games) g.price_now = money(g.price);
const within = (g) => (input.budget === 'Free to play' ? g.free : input.budget === 'Under 20' ? g.free || g.coming || (g.price !== null && g.price < 20) : true);
games.sort((a, b) => Number(within(b)) - Number(within(a)) || a.at - b.at);
// The picks in their first sentence: what follows it is a model's notes on what the sources lacked.
const said = String(input.summary || '').replace(/\s+/g, ' ').trim();
const first = (/^.*?[.!?](?=\s+[A-Z]|$)/.exec(said) || [said])[0];
return { games: games.map(({ at, ...g }) => g), summary: first.length > 20 ? first : said, rate: rateNote };`,
          outputs: [
            { id: 'games', label: 'Games', type: 'table', columns: GAME_COLS },
            { id: 'summary', label: 'In short', type: 'text' },
            { id: 'rate', label: 'The dollar’s rate', type: 'text', description: 'What a US dollar is worth in the person’s currency, with its date; empty when they use dollars or the rate could not be had' },
          ],
          failed: 'agent',
        },
      ],
      outputs: { summary: '{{final.summary}}', games: '{{final.games}}', rate: '{{final.rate}}' },
    },
    answer: [
      { id: 'summary', label: 'In short', type: 'text', required: true },
      { id: 'games', label: 'Games', type: 'table', required: true, columns: GAME_COLS },
      { id: 'rate', label: 'The dollar’s rate', type: 'text' },
    ],
    examples: [
      { id: 'cozy-co-op', name: 'Cozy co-op on PC', inputs: { likes: 'Cozy co-op games like Stardew Valley', platform: 'PC' }, checks: ['{{answer.games}} is not empty'] },
      { id: 'switch-for-kids', name: 'Switch games for kids', inputs: { likes: 'Fun games for an 8-year-old, no violence', platform: 'Nintendo Switch' }, checks: ['{{answer.games}} is not empty', '{{deals.count}} is empty'] },
      { id: 'coming-to-switch-2', name: 'Coming to Switch 2', inputs: { platform: 'Nintendo Switch 2', when: 'Coming soon' }, checks: ['{{answer.games}} is not empty', '{{scan.text}} is empty'] },
    ],
  },
  {
    id: 'quiz',
    name: 'Quiz on any topic',
    icon: 'lightbulb',
    color: 'amber',
    category: 'Fun',
    description: 'A quiz on any topic to play right on its page: pick your answers, see what you got right with a short explanation, and your score.',
    fields: [
      { id: 'topic', label: 'Topic', type: 'text', required: true, placeholder: 'e.g. The solar system, 90s films, the Roman Empire' },
      { id: 'level', label: 'How hard', type: 'choice', options: ['Easy', 'Medium', 'Hard'], default: 'Medium', remember: true },
      { id: 'count', label: 'Questions', type: 'choice', options: ['5', '10', '15'], default: '10', remember: true },
      { id: 'players', label: 'Who’s playing', type: 'text', placeholder: 'e.g. Kids aged 10, or a pub quiz team' },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        { id: 'wiki', title: 'Find the topic on Wikipedia', do: 'tool', tool: 'http_request', with: { url: 'https://{{lang}}.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&list=search&srlimit=1&srsearch={{topic}}', headers: HEADERS }, failed: 'skip' },
        {
          id: 'page',
          title: 'Pick its page',
          do: 'code',
          language: 'javascript',
          with: { found: '{{wiki}}', topic: '{{topic}}' },
          code:
            BODY +
            String.raw`// The Wikipedia page that search found first, to read for facts: in the person's language, else the English one.
const lang = (ctx.locale && ctx.locale.lang) || 'en';
const first = (r, l) => {
  const hit = (((bodyOf(r) || {}).query || {}).search || [])[0];
  return hit ? { title: hit.title, url: 'https://' + l + '.wikipedia.org/wiki/' + encodeURIComponent(hit.title.replace(/ /g, '_')) } : null;
};
let page = first(input.found, lang);
if (!page && lang !== 'en') {
  try {
    page = first(await ctx.tool('http_request', { url: 'https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&list=search&srlimit=1&srsearch=' + encodeURIComponent(String(input.topic || '')), headers: { 'User-Agent': '${UA}' } }, { title: 'Look for it on the English Wikipedia' }), 'en');
  } catch (e) {}
}
return page || { title: '', url: null };`,
          outputs: [{ id: 'title', label: 'Its page', type: 'text' }, { id: 'url', label: 'Address', type: 'url' }],
          failed: 'agent',
        },
        { id: 'facts', title: 'Read up on it', do: 'tool', tool: 'read_page', if: '{{page.url}} is not empty', with: { url: '{{page.url}}', question: 'Key facts about {{topic}}: names, dates, numbers, firsts and records' }, failed: 'skip' },
        {
          id: 'write',
          title: 'Write the questions',
          do: 'model',
          instructions: `Write a {{level}} quiz of {{count}} questions on: {{topic}}.{{#players}} For: {{players}}.{{/players}} Use the facts below where you can, and only facts you are sure of; no trick questions; vary them (who, what, when, where, how many).
{{#facts.text}}
Facts ({{page.title}}, Wikipedia):
{{facts.text}}
{{/facts.text}}
- questions: each the question, four answers (a, b, c, d), only one right, the others believable, the right one's letter (the Latin letter A, B, C or D, even when you write in another language), and why it is right in a sentence.
- intro: two sentences that set up the topic.`,
          outputs: [
            { id: 'questions', label: 'Questions', type: 'table', required: true, columns: [{ id: 'question', label: 'Question', type: 'text' }, { id: 'a', label: 'A', type: 'text' }, { id: 'b', label: 'B', type: 'text' }, { id: 'c', label: 'C', type: 'text' }, { id: 'd', label: 'D', type: 'text' }, { id: 'answer', label: 'Right answer', type: 'text' }, { id: 'explain', label: 'Why', type: 'text' }] },
            { id: 'intro', label: 'About the topic', type: 'text', required: true },
          ],
        },
        {
          id: 'check',
          title: 'Check and shuffle them',
          do: 'code',
          language: 'javascript',
          with: { questions: '{{write.questions}}', seed: '{{run.id}}' },
          code:
            LIST +
            String.raw`// Only questions with four different answers and one right letter; the answers shuffled for each run, so the right
// one is not always in the same place; numbered.
let h = 2166136261;
for (const c of String(input.seed || 'quiz')) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
const rnd = () => {
  h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909);
  return ((h >>>= 0) % 100000) / 100000;
};
const L = ['a', 'b', 'c', 'd'];
const questions = [];
for (const q of rows(input.questions)) {
  const opts = L.map((k) => String(q[k] || '').trim());
  // The letter A to D, as a Latin letter even when the model wrote its Greek or Cyrillic look-alike or a full-width one.
  const said = String(q.answer || '').trim().normalize('NFKC').toLowerCase().charAt(0);
  const right = L.indexOf({ 'α': 'a', 'β': 'b', 'γ': 'c', 'δ': 'd', 'а': 'a', 'в': 'b', 'с': 'c', 'д': 'd' }[said] || said);
  if (!q.question || right < 0 || opts.some((o) => !o) || new Set(opts.map((o) => o.toLowerCase())).size < 4) continue;
  const order = [0, 1, 2, 3];
  for (let j = 3; j > 0; j--) {
    const k = Math.floor(rnd() * (j + 1));
    [order[j], order[k]] = [order[k], order[j]];
  }
  const row = { n: questions.length + 1, question: String(q.question).trim() };
  order.forEach((from, to) => (row[L[to]] = opts[from]));
  row.answer = L[order.indexOf(right)].toUpperCase();
  row.explain = String(q.explain || '').trim();
  questions.push(row);
}
if (!questions.length) throw new Error('The questions did not come out right: try again');
return { questions, count: questions.length };`,
          outputs: [{ id: 'questions', label: 'Questions', type: 'table', columns: QUESTION_COLS }, { id: 'count', label: 'How many', type: 'number' }],
          failed: 'agent',
        },
      ],
      outputs: { title: '{{page.title}}', intro: '{{write.intro}}', questions: '{{check.questions}}', source: '{{page.url}}' },
    },
    answer: [
      { id: 'title', label: 'Read more', type: 'text' },
      { id: 'intro', label: 'About the topic', type: 'text', required: true },
      { id: 'questions', label: 'Questions', type: 'table', required: true, columns: QUESTION_COLS },
      { id: 'source', label: 'Source', type: 'url' },
    ],
    examples: [
      { id: 'the-solar-system', name: 'The solar system, for kids', inputs: { topic: 'The solar system', level: 'Easy', count: '5', players: 'Kids aged 10' }, checks: ['{{check.count}} >= 4'] },
      { id: 'the-roman-empire', name: 'The Roman Empire, hard', inputs: { topic: 'The Roman Empire', level: 'Hard' }, checks: ['{{check.count}} >= 8', '{{answer.source}} contains wikipedia'] },
    ],
  },
  {
    id: 'book-finder',
    name: 'Book finder',
    icon: 'book-open',
    color: 'indigo',
    category: 'Fun',
    description: 'Books you are likely to love, from the ones you did: covers, pages, ratings and why each fits, checked against Open Library.',
    fields: [
      { id: 'likes', label: 'Books you loved, or what you’re after', type: 'long', required: true, placeholder: 'e.g. The Martian, Project Hail Mary; or a cozy mystery set in Japan' },
      { id: 'kind', label: 'Fiction or not', type: 'choice', options: ['Either', 'Fiction', 'Non-fiction'], default: 'Either', remember: true },
      { id: 'length', label: 'Length', type: 'choice', options: ['Any length', 'Short (under 250 pages)', 'Long (over 400 pages)'], default: 'Any length', remember: true },
      { id: 'read', label: 'Read already', type: 'long', placeholder: 'Titles to leave out' },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        {
          id: 'suggest',
          title: 'Think of books',
          do: 'model',
          instructions: `Suggest ten books for someone who likes: {{likes}}. Kind: {{kind}}. Length: {{length}}.{{#read}} They have read (leave these out): {{read}}.{{/read}} Real books only, a mix of well known and less known, by different authors.

- books: each its title and author exactly as published (in English where it was translated), the year it first came out, its kind (genre), and why they may like it in a sentence.
- summary: the thread that joins them, in a sentence.`,
          outputs: [
            { id: 'books', label: 'Books', type: 'table', required: true, columns: [{ id: 'title', label: 'Book', type: 'text' }, { id: 'author', label: 'Author', type: 'text' }, { id: 'year', label: 'Year', type: 'number' }, { id: 'genre', label: 'Kind', type: 'text' }, { id: 'why', label: 'Why', type: 'text' }] },
            { id: 'summary', label: 'In short', type: 'text', required: true },
          ],
        },
        {
          id: 'urls',
          title: 'Plan the look-ups',
          do: 'code',
          language: 'javascript',
          with: { books: '{{suggest.books}}' },
          code:
            LIST +
            String.raw`// Each book's search at Open Library, by its title and author.
const items = rows(input.books).slice(0, 10).map((b) => ({ title: String(b.title || ''), url: 'https://openlibrary.org/search.json?limit=1&fields=key,title,author_name,first_publish_year,cover_i,number_of_pages_median,ratings_average,ratings_count,subject&title=' + encodeURIComponent(String(b.title || '')) + '&author=' + encodeURIComponent(String(b.author || '')) }));
return { items };`,
          outputs: [{ id: 'items', label: 'Look-ups', type: 'table', columns: [{ id: 'title', label: 'Book', type: 'text' }, { id: 'url', label: 'Address', type: 'url' }] }],
          failed: 'agent',
        },
        { id: 'lookup', title: 'Check each at Open Library', do: 'repeat', over: '{{urls.items}}', atOnce: 4, as: 'book', steps: [{ id: 'found', title: 'Look it up', do: 'tool', tool: 'http_request', with: { url: '{{book.url}}', headers: HEADERS }, failed: 'skip' }] },
        {
          id: 'shelf',
          title: 'Put them on the shelf',
          do: 'code',
          language: 'javascript',
          with: { books: '{{suggest.books}}', found: '{{lookup.items}}', length: '{{length}}' },
          code:
            LIST +
            BODY +
            String.raw`// Each book with what Open Library has of it (its cover, pages, rating, subjects, page): those found first, and those
// of the length asked for before the others.
const found = list(input.found);
const pages = (n) => (input.length === 'Short (under 250 pages)' ? n === null || n < 250 : input.length === 'Long (over 400 pages)' ? n === null || n > 400 : true);
const books = rows(input.books).slice(0, 10).map((b, i) => {
  const d = ((bodyOf(found[i]) || {}).docs || [])[0] || null;
  const p = d ? num(d.number_of_pages_median) : null;
  return {
    title: d ? d.title : String(b.title || ''),
    author: d && d.author_name ? d.author_name.slice(0, 2).join(', ') : String(b.author || ''),
    year: d && d.first_publish_year ? d.first_publish_year : num(b.year),
    pages: p,
    rating: d && d.ratings_average && d.ratings_count >= 5 ? Math.round(d.ratings_average * 10) / 10 : null,
    genre: String(b.genre || ''),
    why: String(b.why || ''),
    cover: d && d.cover_i ? 'https://covers.openlibrary.org/b/id/' + d.cover_i + '-M.jpg' : null,
    link: d ? 'https://openlibrary.org' + d.key : null,
    subjects: d && d.subject ? d.subject.filter((s) => s.length < 30 && !/[:=]/.test(s)).slice(0, 4).join(', ') : '',
    at: i,
    fits: pages(p),
    found: !!d,
  };
});
books.sort((a, b) => Number(b.found) - Number(a.found) || Number(b.fits) - Number(a.fits) || a.at - b.at);
return { books: books.map(({ at, fits, found, ...b }) => b), checked: books.filter((b) => b.found).length };`,
          outputs: [{ id: 'books', label: 'Books', type: 'table', columns: BOOK_COLS }, { id: 'checked', label: 'Found at Open Library', type: 'number' }],
          failed: 'agent',
        },
      ],
      outputs: { summary: '{{suggest.summary}}', books: '{{shelf.books}}' },
    },
    answer: [
      { id: 'summary', label: 'In short', type: 'text', required: true },
      { id: 'books', label: 'Books', type: 'table', required: true, columns: BOOK_COLS },
    ],
    examples: [
      { id: 'like-the-martian', name: 'Like The Martian', inputs: { likes: 'The Martian, Project Hail Mary', kind: 'Fiction' }, checks: ['{{shelf.checked}} >= 6', '{{answer.books}} does not contain The Martian'] },
      { id: 'short-non-fiction', name: 'Short non-fiction on the brain', inputs: { likes: 'Curious, readable books about how the brain works', kind: 'Non-fiction', length: 'Short (under 250 pages)' }, checks: ['{{answer.books}} is not empty'] },
    ],
  },
  // ---- plans -----------------------------------------------------------------------------------------------------
  {
    id: 'whats-on',
    name: 'What’s on',
    icon: 'ticket',
    color: 'pink',
    category: 'Planning',
    description: 'Things to do in a city on the days you pick: concerts, markets, exhibitions and family outings, by day and on a map, with the weather for each day.',
    fields: [
      { id: 'city', label: 'City or town', type: 'text', required: true, placeholder: 'e.g. Lisbon', from: 'me.home' },
      { id: 'from', label: 'From', type: 'date', help: 'The coming weekend, unless you say' },
      { id: 'to', label: 'To', type: 'date' },
      { id: 'likes', label: 'What you like', type: 'text', placeholder: 'e.g. Live music, food markets, things for kids', remember: true },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        {
          id: 'dates',
          title: 'Work out the days',
          do: 'code',
          language: 'javascript',
          with: { from: '{{from}}', to: '{{to}}', today: '{{today}}' },
          code: String.raw`// The days to look at: those asked for, else the coming weekend (this one, from Friday on), a week at most.
const iso = (d) => d.toISOString().slice(0, 10);
const today = new Date(String(input.today || '').slice(0, 10) + 'T00:00:00Z');
let from = /^\d{4}-\d{2}-\d{2}$/.test(String(input.from || '')) ? new Date(input.from + 'T00:00:00Z') : null;
const asked = !!from;
let to = /^\d{4}-\d{2}-\d{2}$/.test(String(input.to || '')) ? new Date(input.to + 'T00:00:00Z') : null;
if (!from) {
  const dow = today.getUTCDay();
  from = new Date(today.getTime() + (dow === 0 ? 0 : dow === 6 ? 0 : dow === 5 ? 0 : 6 - dow) * 86400000);
  if (!to) to = new Date(today.getTime() + (dow === 0 ? 0 : 7 - dow) * 86400000);
}
if (!to || to < from) to = from;
if (to.getTime() - from.getTime() > 6 * 86400000) to = new Date(from.getTime() + 6 * 86400000);
// The days in words, in the person's language ("20 November to 22 November 2026" in English; the language's own way
// of writing a range in others), and "this weekend" for the default, which is what the searches for listings say.
const lang = (ctx.locale && ctx.locale.lang) || 'en';
const tag = lang === 'en' ? 'en-GB' : lang;
const dayMonth = new Intl.DateTimeFormat(tag, { day: 'numeric', month: 'long', timeZone: 'UTC' });
const full = new Intl.DateTimeFormat(tag, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const monthYear = new Intl.DateTimeFormat(tag, { month: 'long', year: 'numeric', timeZone: 'UTC' });
const several = iso(to) !== iso(from);
const label = lang === 'en' ? dayMonth.format(from) + (several ? ' to ' + dayMonth.format(to) : '') + ' ' + to.getUTCFullYear() : several ? full.formatRange(from, to) : full.format(from);
const month = monthYear.format(from);
return { from: iso(from), to: iso(to), label, month, when: asked ? label : 'this weekend ' + month, soon: Math.round((to - today) / 86400000) <= 15 };`,
          outputs: [
            { id: 'from', label: 'From', type: 'date' },
            { id: 'to', label: 'To', type: 'date' },
            { id: 'label', label: 'The days', type: 'text' },
            { id: 'month', label: 'Month', type: 'text' },
            { id: 'when', label: 'What to search for', type: 'text', description: '"this weekend" and its month, or the days asked for' },
            { id: 'soon', label: 'Soon enough for a forecast', type: 'yesno' },
          ],
          failed: 'agent',
        },
        { id: 'search', title: 'Look the city up', do: 'tool', tool: 'http_request', with: { url: 'https://geocoding-api.open-meteo.com/v1/search?count=10&language={{lang}}&format=json&name={{city}}' }, failed: 'skip' },
        {
          id: 'spot',
          title: 'Pick the city',
          do: 'code',
          language: 'javascript',
          with: { found: '{{search}}', city: '{{city}}', from: '{{dates.from}}', to: '{{dates.to}}', soon: '{{dates.soon}}' },
          code:
            BODY +
            PLACE +
            String.raw`// The city, and the address of its forecast for those days when they are near enough.
const p = await placeOf(input.found, input.city, ctx);
if (!p) throw new Error('No place called “' + input.city + '” was found: check its spelling, or add its country');
const soon = input.soon === true || /^(yes|true)$/i.test(String(input.soon));
const url = soon ? 'https://api.open-meteo.com/v1/forecast?latitude=' + p.lat + '&longitude=' + p.lng + '&timezone=auto&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&start_date=' + input.from + '&end_date=' + input.to : '';
return { label: p.label, name: p.name, lat: p.lat, lng: p.lng, at: p.lat + ',' + p.lng, url };`,
          outputs: [
            { id: 'label', label: 'City', type: 'text' },
            { id: 'name', label: 'Its name', type: 'text' },
            { id: 'lat', label: 'Latitude', type: 'number' },
            { id: 'lng', label: 'Longitude', type: 'number' },
            { id: 'at', label: 'Where on a map', type: 'text' },
            { id: 'url', label: 'Its forecast', type: 'text' },
          ],
          failed: 'agent',
        },
        {
          id: 'look',
          title: 'Look for what is on',
          do: 'parallel',
          branches: [
            [{ id: 'events_search', title: 'Search for events', do: 'tool', tool: 'web_search', with: { query: 'events in {{spot.name}} {{dates.label}} {{likes}}', k: 10 }, failed: 'skip' }],
            [{ id: 'guide_search', title: 'Search for listings', do: 'tool', tool: 'web_search', with: { query: 'what’s on in {{spot.name}} {{dates.when}} things to do', k: 8 }, failed: 'skip' }],
            [{ id: 'weather', title: 'Get the forecast', do: 'tool', tool: 'http_request', if: '{{spot.url}} is not empty', with: { url: '{{spot.url}}' }, failed: 'skip' }],
          ],
        },
        {
          id: 'pages',
          title: 'Pick listings to read',
          do: 'code',
          language: 'javascript',
          with: { a: '{{events_search}}', b: '{{guide_search}}' },
          code:
            HITS +
            String.raw`// Three listing pages to read (event guides and the city's own pages before social media and ticket resellers).
const BAD = /(^|\.)(facebook\.com|instagram\.com|x\.com|twitter\.com|tiktok\.com|youtube\.com|reddit\.com|pinterest\.[a-z.]+|tripadvisor\.[a-z.]+|viagogo\.[a-z.]+|stubhub\.[a-z.]+)$/;
const seen = new Set();
const all = hitsOf(input.a).concat(hitsOf(input.b)).filter((h) => !BAD.test(siteOf(h.url)) && !seen.has(h.url) && seen.add(h.url));
const score = (h) => (/event|what.?s.?on|things to do|agenda|listing|weekend|calendar/i.test(h.title + ' ' + h.url) ? 5 : 0) + (/timeout\.com|eventbrite\.|visit|allevents\.in|songkick\.com|ra\.co|culture/i.test(h.url) ? 3 : 0) - h.rank / 3;
return { items: all.sort((a, b) => score(b) - score(a)).slice(0, 3).map((h) => ({ url: h.url, title: h.title })) };`,
          outputs: [{ id: 'items', label: 'Pages', type: 'table', columns: [{ id: 'url', label: 'Link', type: 'url' }, { id: 'title', label: 'Title', type: 'text' }] }],
          failed: 'agent',
        },
        { id: 'read', title: 'Read the listings', do: 'repeat', over: '{{pages.items}}', atOnce: 3, as: 'page', steps: [{ id: 'listing', title: 'Read a listing', do: 'tool', tool: 'read_page', with: { url: '{{page.url}}', question: 'Events from {{dates.from}} to {{dates.to}}: name, date, time, venue, price' }, failed: 'skip' }] },
        {
          id: 'events',
          title: 'Pick out the events',
          do: 'model',
          instructions: `List what is on in {{spot.label}} from {{dates.from}} to {{dates.to}}, from the listings and results below.{{#likes}} They like: {{likes}}: put those first.{{/likes}} Only events the sources confirm for those dates (or running through them). Omit undated listings, even from the summary. If none qualify, return an empty list.

Listings:
{{read.items}}

Search results:
{{events_search.text}}
{{guide_search.text}}

- events: at most twelve: the name, the date it is on (YYYY-MM-DD; the first of those days for something running through them), the time if given, the venue (name, as a map would find it), its kind (Music, Art, Food, Family, Market, Theatre, Sport, Outdoors or Other), the price as given, why go in a few words, and its address.
- summary: the days in two sentences.`,
          outputs: [
            { id: 'events', label: 'Events', type: 'table', columns: [{ id: 'name', label: 'What', type: 'text' }, { id: 'date', label: 'Date', type: 'text' }, { id: 'time', label: 'Time', type: 'text' }, { id: 'venue', label: 'Where', type: 'text' }, { id: 'kind', label: 'Kind', type: 'text' }, { id: 'price', label: 'Price', type: 'text' }, { id: 'why', label: 'Why go', type: 'text' }, { id: 'url', label: 'Address', type: 'text' }] },
            { id: 'summary', label: 'In short', type: 'text', required: true },
          ],
        },
        { id: 'media', title: 'Find their pictures', do: 'tool', tool: 'find_media', with: { items: '{{events.events}}', name: 'name', page: 'url', kind: 'event in {{spot.name}}' }, failed: 'skip' },
        {
          id: 'where',
          title: 'Plan the map',
          do: 'code',
          language: 'javascript',
          with: { events: '{{events.events}}', city: '{{spot.name}}', lat: '{{spot.lat}}', lng: '{{spot.lng}}' },
          code:
            LIST +
            String.raw`// Each venue's search on OpenStreetMap's map (Photon), near the city.
const items = rows(input.events).slice(0, 12).map((e, i) => ({ n: i + 1, url: 'https://photon.komoot.io/api/?limit=1&lat=' + input.lat + '&lon=' + input.lng + '&q=' + encodeURIComponent(String(e.venue || e.name || '') + ' ' + String(input.city || '')) }));
return { items };`,
          outputs: [{ id: 'items', label: 'Venues', type: 'table', columns: [{ id: 'n', label: 'Event', type: 'number' }, { id: 'url', label: 'Address', type: 'url' }] }],
          failed: 'agent',
        },
        { id: 'locate', title: 'Find each venue', do: 'repeat', over: '{{where.items}}', atOnce: 3, as: 'venue', steps: [{ id: 'spot_of', title: 'Find it on the map', do: 'tool', tool: 'http_request', with: { url: '{{venue.url}}', headers: HEADERS }, failed: 'skip' }] },
        {
          id: 'final',
          title: 'Lay out the days',
          do: 'code',
          language: 'javascript',
          with: { events: '{{events.events}}', found: '{{locate.items}}', media: '{{media.data}}', weather: '{{weather}}', from: '{{dates.from}}', to: '{{dates.to}}', lat: '{{spot.lat}}', lng: '{{spot.lng}}' },
          code:
            LIST +
            BODY +
            SKY +
            String.raw`// The events on those days in order, each with its picture, and on the map when its venue was found near the city
// (within 30 km); and each day with its weather.
const found = list(input.found);
const media = list(input.media && input.media.items);
const day = (v) => {
  const date = String(v || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return '';
  const d = new Date(date + 'T00:00:00Z');
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === date ? date : '';
};
const near = (a, b) => Math.hypot((a - Number(input.lat)) * 111, (b - Number(input.lng)) * 111 * Math.cos((Number(input.lat) * Math.PI) / 180)) < 30;
const link = (v) => (/^https?:\/\/\S+$/.test(String(v || '').trim()) ? String(v).trim() : null);
const events = rows(input.events)
  .slice(0, 12)
  .map((e, i) => {
    const f = (((bodyOf(found[i]) || {}).features || [])[0] || {}).geometry;
    const c = f && Array.isArray(f.coordinates) && near(f.coordinates[1], f.coordinates[0]) ? f.coordinates : null;
    const m = media[i] && typeof media[i] === 'object' ? media[i] : {};
    return { name: String(e.name || '').trim(), date: day(e.date), time: String(e.time || ''), venue: String(e.venue || ''), kind: String(e.kind || 'Other'), price: String(e.price || ''), why: String(e.why || ''), url: link(e.url), lat: c ? c[1] : null, lng: c ? c[0] : null, picture: link(m.picture) };
  })
  .filter((e) => e.name && e.date && e.date >= input.from && e.date <= input.to)
  .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
const w = (bodyOf(input.weather) || {}).daily || {};
const days = [];
for (let d = new Date(input.from + 'T00:00:00Z'); d.toISOString().slice(0, 10) <= input.to; d = new Date(d.getTime() + 86400000)) {
  const k = d.toISOString().slice(0, 10);
  const i = (w.time || []).indexOf(k);
  days.push({ date: k, icon: SKY[w.weather_code?.[i]]?.[1] || '', high: w.temperature_2m_max?.[i] ?? null, low: w.temperature_2m_min?.[i] ?? null, chance: w.precipitation_probability_max?.[i] ?? null, events: events.filter((e) => e.date === k).length });
}
return { events, days, mapped: events.filter((e) => e.lat !== null).length };`,
          outputs: [
            { id: 'events', label: 'Events', type: 'table', columns: EVENT_COLS },
            { id: 'days', label: 'The days', type: 'table', columns: [{ id: 'date', label: 'Date', type: 'date' }, { id: 'icon', label: 'Sky', type: 'text' }, { id: 'high', label: 'High', type: 'number' }, { id: 'low', label: 'Low', type: 'number' }, { id: 'chance', label: 'Chance of rain, %', type: 'number' }, { id: 'events', label: 'Events', type: 'number' }] },
            { id: 'mapped', label: 'On the map', type: 'number' },
          ],
          failed: 'agent',
        },
      ],
      outputs: { city: '{{spot.label}}', at: '{{spot.at}}', when: '{{dates.label}}', summary: '{{events.summary}}', days: '{{final.days}}', events: '{{final.events}}' },
    },
    answer: [
      { id: 'city', label: 'City', type: 'text', required: true },
      { id: 'at', label: 'Where on a map', type: 'text' },
      { id: 'when', label: 'The days', type: 'text' },
      { id: 'summary', label: 'In short', type: 'text', required: true },
      { id: 'days', label: 'The days', type: 'table', columns: [{ id: 'date', label: 'Date', type: 'date' }, { id: 'icon', label: 'Sky', type: 'text' }, { id: 'high', label: 'High', type: 'number' }, { id: 'low', label: 'Low', type: 'number' }, { id: 'chance', label: 'Chance of rain, %', type: 'number' }, { id: 'events', label: 'Events', type: 'number' }] },
      { id: 'events', label: 'Events', type: 'table', columns: EVENT_COLS },
    ],
    examples: [
      { id: 'lisbon-this-weekend', name: 'Lisbon this weekend', inputs: { city: 'Lisbon', likes: 'Live music and food markets' }, checks: ['{{answer.days}} is not empty', '{{answer.city}} contains Lisbon'] },
      { id: 'set-days', name: 'Set days, for a family', inputs: { city: 'Edinburgh', from: '2027-08-06', to: '2027-08-08', likes: 'Things for kids' }, checks: ['{{dates.from}} = 2027-08-06', '{{dates.to}} = 2027-08-08'] },
    ],
  },
  {
    id: 'savings-plan',
    name: 'Savings plan',
    icon: 'piggy-bank',
    color: 'teal',
    category: 'Planning',
    description: 'How to reach a savings goal by a date: what to put aside each month, the balance growing with interest on a chart, and what saving more or less would change.',
    fields: [
      { id: 'goal', label: 'Saving for', type: 'text', placeholder: 'e.g. A house deposit' },
      { id: 'target', label: 'Amount to reach', type: 'number', required: true, placeholder: 'e.g. 20000' },
      { id: 'by', label: 'By when', type: 'date', required: true },
      { id: 'saved', label: 'Saved already', type: 'number', default: '0' },
      { id: 'monthly', label: 'You can put aside each month', type: 'number', help: 'Leave it empty to see what it takes' },
      { id: 'rate', label: 'Interest a year, %', type: 'number', default: '3', remember: true },
      { id: 'currency', label: 'Currency', type: 'text', placeholder: 'e.g. €, $, £', from: 'me.currency' },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        {
          id: 'project',
          title: 'Work out the plan',
          do: 'code',
          language: 'javascript',
          with: { target: '{{target}}', by: '{{by}}', saved: '{{saved}}', monthly: '{{monthly}}', rate: '{{rate}}', currency: '{{currency}}', today: '{{today}}' },
          code: String.raw`// The months to the date, what it takes each month to get there with the interest added monthly, and the balance month
// by month at what you put aside (or at what it takes); when you would get there at 20% less, as planned and 20% more;
// and the months you pass a quarter, half and three quarters of the goal.
const target = Number(input.target) || 0;
const saved = Math.max(0, Number(input.saved) || 0);
const r = Math.max(0, Number(input.rate) || 0) / 100 / 12;
const today = new Date(String(input.today).slice(0, 10) + 'T00:00:00Z');
const by = new Date(String(input.by).slice(0, 10) + 'T00:00:00Z');
if (!(target > 0)) throw new Error('Give the amount to reach');
if (isNaN(by.getTime()) || by <= today) throw new Error('By when should be a date after today');
const months = Math.max(1, (by.getUTCFullYear() - today.getUTCFullYear()) * 12 + by.getUTCMonth() - today.getUTCMonth());
const grow = Math.pow(1 + r, months);
const needed = Math.max(0, r ? ((target - saved * grow) * r) / (grow - 1) : (target - saved) / months);
const plan = String(input.monthly || '').trim() !== '' ? Math.max(0, Number(input.monthly) || 0) : needed;
const round = (n) => Math.round(n * 100) / 100;
const label = (k) => {
  const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + k, 1));
  return d.toISOString().slice(0, 7);
};
const rows = [];
let bal = saved;
let ontrack = saved;
let put = saved;
for (let k = 1; k <= months; k++) {
  bal = bal * (1 + r) + plan;
  ontrack = ontrack * (1 + r) + needed;
  put += plan;
  rows.push({ month: label(k), put_in: round(put), interest: round(bal - put), balance: round(bal), needed: round(ontrack) });
}
// When a monthly amount gets there: the month the balance first reaches the goal (within 50 years).
const reach = (m) => {
  let b = saved;
  for (let k = 1; k <= 600; k++) {
    b = b * (1 + r) + m;
    if (b >= target) return label(k);
  }
  return '';
};
// Money as the person's language writes it: "€20,000" or "20.000 €", by the currency they gave as a code or a symbol.
const lang = (ctx.locale && ctx.locale.lang) || 'en';
const SYMBOLS = { '€': 'EUR', $: 'USD', '£': 'GBP', '¥': 'JPY', '₹': 'INR', '₩': 'KRW', '₽': 'RUB', '₺': 'TRY', '₪': 'ILS', '₫': 'VND', '฿': 'THB', zł: 'PLN', Kč: 'CZK', R$: 'BRL', A$: 'AUD', C$: 'CAD' };
const said = String(input.currency || '').trim();
const code = /^[A-Za-z]{3}$/.test(said) ? said.toUpperCase() : SYMBOLS[said] || '';
const money = (n) => {
  const whole = Number.isInteger(n);
  try {
    if (code) return new Intl.NumberFormat(lang, { style: 'currency', currency: code, ...(whole ? { minimumFractionDigits: 0, maximumFractionDigits: 0 } : {}) }).format(n);
  } catch (e) {}
  const num = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 }).format(n);
  return !said ? num : lang === 'en' ? said + num : num + ' ' + said;
};
const scenarios = [0.8, 1, 1.2].map((f) => ({ plan: f === 1 ? 'As planned' : f < 1 ? '20% less' : '20% more', monthly: round(plan * f), monthly_text: money(round(plan * f)), reach: plan * f > 0 ? reach(plan * f) : '' }));
const milestones = [25, 50, 75, 100].map((p) => ({ pct: p, month: (rows.find((x) => x.balance >= (target * p) / 100) || {}).month || '' }));
return { months, needed: round(needed), plan: round(plan), final: round(bal), short: round(Math.max(0, target - bal)), target_text: money(target), needed_text: money(round(needed)), plan_text: money(round(plan)), rows, scenarios, milestones, reach: reach(plan) || '' };`,
          outputs: [
            { id: 'months', label: 'Months to go', type: 'number' },
            { id: 'needed', label: 'It takes a month', type: 'number' },
            { id: 'plan', label: 'Put aside a month', type: 'number' },
            { id: 'final', label: 'At the date', type: 'number' },
            { id: 'short', label: 'Short of the goal', type: 'number' },
            { id: 'target_text', label: 'The goal, written out', type: 'text' },
            { id: 'needed_text', label: 'It takes a month, written out', type: 'text' },
            { id: 'plan_text', label: 'Put aside a month, written out', type: 'text' },
            { id: 'rows', label: 'Month by month', type: 'table', columns: SAVING_COLS },
            { id: 'scenarios', label: 'If you save more or less', type: 'table', columns: [{ id: 'plan', label: 'Plan', type: 'text' }, { id: 'monthly', label: 'A month', type: 'number' }, { id: 'monthly_text', label: 'A month, written out', type: 'text' }, { id: 'reach', label: 'Goal reached', type: 'text' }] },
            { id: 'milestones', label: 'Milestones', type: 'table', columns: [{ id: 'pct', label: 'Of the goal, %', type: 'number' }, { id: 'month', label: 'Month', type: 'text' }] },
            { id: 'reach', label: 'Goal reached', type: 'text' },
          ],
          failed: 'agent',
        },
        {
          id: 'advice',
          title: 'Say how it looks',
          do: 'model',
          grounded: true,
          instructions: `Say in plain words how this savings plan looks{{#goal}} for {{goal}}{{/goal}}, and give a few practical tips. Amounts in {{#currency}}{{currency}}{{/currency}}{{^currency}}their currency{{/currency}}.

Goal: {{target}} by {{by}} ({{project.months}} months), saved already: {{saved}}, interest: {{rate}}% a year.
It takes {{project.needed}} a month; the plan puts aside {{project.plan}} a month, which gives {{project.final}} by then{{#project.short}}, {{project.short}} short{{/project.short}}{{#project.reach}}, and reaches the goal in {{project.reach}}{{/project.reach}}.
Saving more or less: {{project.scenarios}}

- summary: two or three sentences: whether the plan gets there and what it takes.
- tips: three to five tips (automating it, where to keep the money, small cuts), with no product named; not financial advice.`,
          outputs: [{ id: 'summary', label: 'In short', type: 'markdown', required: true }, { id: 'tips', label: 'Tips', type: 'list' }],
        },
      ],
      outputs: { summary: '{{advice.summary}}', needed: '{{project.needed}}', plan: '{{project.plan}}', target_text: '{{project.target_text}}', needed_text: '{{project.needed_text}}', plan_text: '{{project.plan_text}}', months: '{{project.months}}', final: '{{project.final}}', reach: '{{project.reach}}', rows: '{{project.rows}}', scenarios: '{{project.scenarios}}', milestones: '{{project.milestones}}', tips: '{{advice.tips}}' },
    },
    answer: [
      { id: 'summary', label: 'In short', type: 'markdown', required: true },
      { id: 'needed', label: 'It takes a month', type: 'number', required: true },
      { id: 'plan', label: 'Put aside a month', type: 'number' },
      { id: 'months', label: 'Months to go', type: 'number' },
      { id: 'final', label: 'At the date', type: 'number' },
      { id: 'target_text', label: 'The goal, written out', type: 'text', description: 'The amount to reach with its currency, as the person’s language writes money' },
      { id: 'needed_text', label: 'It takes a month, written out', type: 'text' },
      { id: 'plan_text', label: 'Put aside a month, written out', type: 'text' },
      { id: 'reach', label: 'Goal reached', type: 'text', description: 'The month the goal is reached, as YYYY-MM' },
      { id: 'rows', label: 'Month by month', type: 'table', columns: SAVING_COLS },
      { id: 'scenarios', label: 'If you save more or less', type: 'table', columns: [{ id: 'plan', label: 'Plan', type: 'text' }, { id: 'monthly', label: 'A month', type: 'number' }, { id: 'monthly_text', label: 'A month, written out', type: 'text' }, { id: 'reach', label: 'Goal reached', type: 'text' }] },
      { id: 'milestones', label: 'Milestones', type: 'table', columns: [{ id: 'pct', label: 'Of the goal, %', type: 'number' }, { id: 'month', label: 'Month', type: 'text' }] },
      { id: 'tips', label: 'Tips', type: 'list' },
    ],
    examples: [
      { id: 'a-deposit', name: 'A deposit in three years', inputs: { goal: 'A house deposit', target: 20000, by: '2031-01-01', saved: 2000, rate: 3, currency: '€' }, checks: ['{{answer.needed}} > 0', '{{answer.rows}} is not empty'] },
      { id: 'at-a-set-amount', name: 'At a set amount a month', inputs: { target: 5000, by: '2030-12-01', monthly: 200, rate: 0 }, checks: ['{{answer.plan}} = 200', '{{answer.reach}} is not empty'] },
    ],
  },
  // ---- charts, timelines, places ---------------------------------------------------------------------------------
  {
    id: 'chart-my-data',
    name: 'Chart my data',
    icon: 'chart',
    color: 'blue',
    category: 'Work',
    description: 'A spreadsheet, a CSV or numbers you paste, turned into clear charts, with the totals, trends and what stands out in a few plain sentences.',
    fields: [
      { id: 'file', label: 'A spreadsheet or CSV', type: 'file', help: 'Excel, CSV or OpenDocument' },
      { id: 'data', label: 'Or paste the numbers', type: 'long', placeholder: 'e.g. Month, Sales, Costs\nJan, 120, 80\nFeb, 135, 82' },
      { id: 'question', label: 'What you want to see', type: 'text', placeholder: 'e.g. How sales changed by month and region' },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        { id: 'read', title: 'Read the file', do: 'tool', tool: 'read_document', if: '{{file}} is not empty', with: { path: '{{file}}', limit: 2010 }, failed: 'agent' },
        {
          id: 'parse',
          title: 'Read the table',
          do: 'code',
          language: 'javascript',
          with: { file: '{{read.text}}', pasted: '{{data}}' },
          code: String.raw`// The table: from the file (the first sheet's table, its row numbers and column letters left out) or as pasted (commas,
// tabs, semicolons or a Markdown table), its first row the names when it reads as words; each column's kind (numbers,
// dates or words) and what sums it up.
const file = String(input.file || '').trim();
const src = (file || String(input.pasted || '')).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
// Only read_document prefixes lines with numbers. A pasted TSV may begin with a numeric column.
const numbered = file && / · lines \d+–\d+ of \d+/.test(src.split('\n')[0]);
let lines = src.split('\n');
if (numbered) lines = lines.filter((l) => /^\s*\d+\t/.test(l)).map((l) => l.replace(/^\s*\d+\t/, ''));
const sheet = lines.findIndex((l) => /^## Sheet: /.test(l));
if (sheet >= 0) {
  const next = lines.findIndex((l, i) => i > sheet && /^## Sheet: /.test(l));
  lines = lines.slice(sheet, next < 0 ? undefined : next);
}
const partialFile = !!file && (/^… \((?:\d+ more lines:|cut here)/m.test(src) || /^## Sheet: .+ \(first \d+ rows/.test(lines[0] || ''));
let table = [];
const md = lines.filter((l) => /^\s*\|.*\|\s*$/.test(l) && !/^\s*\|[\s:|-]+\|\s*$/.test(l));
if (md.length >= 2) {
  table = md.map((l) => l.trim().slice(1, -1).split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|')));
  if (table[0].slice(1).every((c) => /^[A-Z]{1,3}$/.test(c)) && !table[0][0]) table = table.slice(1).map((r) => r.slice(1));
} else {
  // Detect the delimiter on the first logical record, ignoring quoted separators and line breaks.
  const text = lines.join('\n').replace(/^(?:[ \t]*\n|#+ [^\n]*\n)+/, '');
  const counts = new Map([['\t', 0], [';', 0], [',', 0]]);
  let quoted = false;
  for (const c of text) {
    if (c === '"') quoted = !quoted;
    else if (!quoted && c === '\n') break;
    else if (!quoted && counts.has(c)) counts.set(c, counts.get(c) + 1);
  }
  const [sep, count] = [...counts].sort((a, b) => b[1] - a[1])[0];
  if (!count) {
    table = text.split('\n').map((l) => {
      const m = /^(.*?)[\s:=]+(-?[\d.,]+%?)\s*$/.exec(l.trim());
      return m ? [m[1], m[2]] : [l.trim()];
    });
  } else {
    let row = [];
    let field = '';
    quoted = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quoted && c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else quoted = false;
      } else if (!quoted && c === '"' && !field.trim()) quoted = true;
      else if (!quoted && (c === sep || c === '\n')) {
        row.push(field.trim());
        field = '';
        if (c === '\n') { table.push(row); row = []; }
      } else field += c;
    }
    if (quoted) throw new Error('Unclosed quote in the table');
    if (field || row.length) table.push([...row, field.trim()]);
  }
}
table = table.filter((r) => r.some((c) => c !== ''));
if (table.length < 2) throw new Error('Give a table with at least two rows: attach a spreadsheet, or paste the numbers');
// A number as its column writes it: "12,5" (a decimal comma), "1.234,56", "1,234.56", "1 234,5", "12.5", with a currency
// sign or a percent. A mark that stands alone ("1,234": a thousand or one and a bit?) is read the way the rest of its
// column writes it (decimalOf), else as thousands.
const cleaned = (v) => String(v === undefined || v === null ? '' : v).trim().replace(/[$€£¥%]/g, '').replace(/[\s  ']/g, '');
const markOf = (t) => {
  const c = t.lastIndexOf(',');
  const d = t.lastIndexOf('.');
  if (c >= 0 && d >= 0) return c > d ? ',' : '.';
  if (c >= 0) return t.split(',').length > 2 || t.length - c - 1 === 3 ? '.' : ',';
  return d >= 0 && t.split('.').length > 2 ? ',' : '.';
};
const decimalOf = (vals) => {
  let comma = 0;
  let dot = 0;
  for (const v of vals) {
    const t = cleaned(v);
    if (!/^[-+]?[\d.,]*\d[\d.,]*$/.test(t)) continue;
    const c = t.lastIndexOf(',');
    const d = t.lastIndexOf('.');
    if (c >= 0 && d >= 0) c > d ? comma++ : dot++;
    else if (c >= 0 && (t.split(',').length > 2 || t.length - c - 1 !== 3)) t.split(',').length > 2 ? dot++ : comma++;
    else if (d >= 0 && (t.split('.').length > 2 || t.length - d - 1 !== 3)) t.split('.').length > 2 ? comma++ : dot++;
  }
  return comma > dot ? ',' : '.';
};
const asNum = (v, dec) => {
  let t = cleaned(v);
  if (!/^[-+]?[\d.,]*\d[\d.,]*(e[-+]?\d+)?$/i.test(t)) return null;
  const c = t.lastIndexOf(',');
  const d = t.lastIndexOf('.');
  let mark = markOf(t);
  if (dec && (c >= 0) !== (d >= 0) && t.split(c >= 0 ? ',' : '.').length === 2) {
    const sole = c >= 0 ? ',' : '.';
    mark = sole === dec ? sole : t.length - Math.max(c, d) - 1 === 3 ? dec : sole === ',' ? '.' : ',';
  }
  t = t.split(mark === ',' ? '.' : ',').join('').replace(mark, '.');
  return /^[-+]?\d*\.?\d+(e[-+]?\d+)?$/i.test(t) ? Number(t) : null;
};
// Dates as written in the person's language: month names in it and in English (with or without a day and a year, the
// day before or after), numbers in any order with / . or -, quarters and years.
const lang = (ctx.locale && ctx.locale.lang) || 'en';
const flat = (x) => String(x).normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\.$/, '').trim();
const monthNames = new Set();
for (const l of new Set([lang, 'en']))
  for (let k = 0; k < 12; k++)
    for (const o of [{ month: 'long' }, { month: 'short' }, { day: 'numeric', month: 'long' }, { day: 'numeric', month: 'short' }])
      for (const p of new Intl.DateTimeFormat(l, { ...o, timeZone: 'UTC' }).formatToParts(new Date(Date.UTC(2024, k, 15)))) if (p.type === 'month') monthNames.add(flat(p.value));
// Some languages have a month in two forms (the standalone "Ιανουάριος" and the one beside a day "Ιανουαρίου"): a long
// name outside a to z also matches by its stem with up to three more letters.
const esc = (n) => n.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&');
const alternatives = [...monthNames].filter(Boolean).flatMap((n) => (/[^\x00-\x7f]/.test(n) && n.length >= 6 ? [esc(n), esc(n.slice(0, -2)) + '[^ \\d.,-]{0,3}'] : [esc(n)]));
const named = new RegExp('^(?:\\d{1,2}[ .-]?)?(?:' + alternatives.join('|') + ')\\.?(?:[ ,.-]+\\d{1,4})?(?:[ ,.-]+\\d{2,4})?$');
const isDate = (v) => {
  const t = String(v || '').trim();
  return /^\d{4}-\d{2}(-\d{2})?$|^\d{1,4}[\/.-]\d{1,2}[\/.-]\d{1,4}$|^\d{4}\/\d{1,2}$|^(?:\d{4}年)?\d{1,2}月(\d{1,2}日)?$|^(q[1-4]|h[12])( \d{4})?$|^(19|20)\d{2}$/i.test(t) || named.test(flat(t));
};
const head = table[0].every((c) => asNum(c) === null) ? table[0] : table[0].map((_c, i) => 'Column ' + (i + 1));
const data = table[0] === head ? table.slice(1) : table;
const body = data.slice(0, 2000);
const truncated = partialFile || body.length < data.length;
const width = Math.max(head.length, ...body.map((r) => r.length));
const names = Array.from({ length: width }, (_v, i) => String(head[i] || 'Column ' + (i + 1)).trim() || 'Column ' + (i + 1));
const decs = [];
const columns = names.map((name, i) => {
  const vals = body.map((r) => r[i]).filter((v) => v !== undefined && String(v).trim() !== '');
  const dec = decimalOf(vals);
  decs[i] = dec;
  const nums = vals.map((v) => asNum(v, dec)).filter((n) => n !== null);
  const kind = vals.length && vals.every(isDate) ? 'date' : nums.length >= vals.length * 0.8 && nums.length ? 'number' : 'text';
  const sum = nums.reduce((a, b) => a + b, 0);
  return { name, kind, filled: vals.length, distinct: new Set(vals).size, min: kind === 'number' ? Math.min(...nums) : null, max: kind === 'number' ? Math.max(...nums) : null, mean: kind === 'number' ? Math.round((sum / nums.length) * 100) / 100 : null, total: kind === 'number' ? Math.round(sum * 100) / 100 : null };
});
const records = body.map((r) => Object.fromEntries(names.map((n, i) => [n, columns[i].kind === 'number' ? asNum(r[i], decs[i]) : String(r[i] === undefined ? '' : r[i]).trim()])));
const cell = (v) => String(v ?? '').replace(/\|/g, '/').replace(/\n/g, ' ');
const preview = ['| ' + names.map(cell).join(' | ') + ' |', '|' + ' --- |'.repeat(names.length), ...body.slice(0, 25).map((r) => '| ' + names.map((_n, i) => cell(r[i])).join(' | ') + ' |')].join('\n');
return { columns, records, preview, truncated, rows: body.length };`,
          outputs: [
            { id: 'columns', label: 'Columns', type: 'table', columns: [{ id: 'name', label: 'Column', type: 'text' }, { id: 'kind', label: 'Kind', type: 'text' }, { id: 'filled', label: 'Filled', type: 'number' }, { id: 'distinct', label: 'Different values', type: 'number' }, { id: 'min', label: 'Smallest', type: 'number' }, { id: 'max', label: 'Largest', type: 'number' }, { id: 'mean', label: 'Average', type: 'number' }, { id: 'total', label: 'Total', type: 'number' }] },
            { id: 'records', label: 'Rows', type: 'list' },
            { id: 'preview', label: 'The first rows', type: 'markdown' },
            { id: 'rows', label: 'How many rows', type: 'number' },
            { id: 'truncated', label: 'Partial data', type: 'yesno' },
          ],
          failed: 'agent',
        },
        {
          id: 'plan',
          title: 'Choose the charts',
          do: 'model',
          grounded: true,
          instructions: `Choose up to three charts that show this table best{{#question}}, for this question: {{question}}{{/question}}, and say what it shows.

{{#parse.truncated}}Only the first {{parse.rows}} data rows were read. Limit all claims and totals to those rows.{{/parse.truncated}}
Its columns (kind, how many filled, smallest, largest, average, total):
{{parse.columns}}

Its first rows (of {{parse.rows}}):
{{parse.preview}}

- charts: each its kind (exactly one of the words line, bar, pie or scatter: line for change over time, bar to compare, pie for shares of a whole with few parts, scatter for two measures), a title, the column for the x axis (or a pie's labels), the column of numbers (y), each column named exactly as in the list above, a column to split it into series when that helps (else empty), and how to add up rows that share an x (exactly one of the words sum, average or none).
- summary: what the data shows, in two or three sentences.
- findings: three to five findings, with the numbers: totals, the biggest and smallest, trends, anything that stands out.`,
          outputs: [
            { id: 'charts', label: 'Charts', type: 'table', required: true, columns: [{ id: 'kind', label: 'Kind', type: 'text' }, { id: 'title', label: 'Title', type: 'text' }, { id: 'x', label: 'X axis', type: 'text' }, { id: 'y', label: 'Numbers', type: 'text' }, { id: 'series', label: 'Series', type: 'text' }, { id: 'combine', label: 'Add up', type: 'text' }] },
            { id: 'summary', label: 'What it shows', type: 'markdown', required: true },
            { id: 'findings', label: 'Findings', type: 'list' },
          ],
        },
        {
          id: 'build',
          title: 'Draw the charts',
          do: 'code',
          language: 'javascript',
          with: { charts: '{{plan.charts}}', records: '{{parse.records}}', columns: '{{parse.columns}}' },
          code: String.raw`// Each chart's points from the rows: the column for x, the numbers, the series, rows sharing an x added up (or
// averaged) as asked; at most 300 points. A chart naming no column it has is left out.
const rows = Array.isArray(input.records) ? input.records : [];
const cols = (Array.isArray(input.columns) ? input.columns : []).map((c) => c.name);
const find = (n) => cols.find((c) => c.toLowerCase() === String(n || '').toLowerCase().trim()) || '';
const charts = [];
const points = [];
for (const c of Array.isArray(input.charts) ? input.charts : []) {
  const kind = ['line', 'bar', 'pie', 'scatter', 'area'].includes(String(c.kind).toLowerCase()) ? String(c.kind).toLowerCase() : 'bar';
  const x = find(c.x);
  const y = find(c.y);
  const s = find(c.series);
  if (!x || !y || charts.length >= 3) continue;
  const n = charts.length + 1;
  const groups = new Map();
  for (const r of rows) {
    const v = typeof r[y] === 'number' ? r[y] : null;
    if (v === null) continue;
    const key = String(r[x]) + '\u0000' + (s ? String(r[s]) : '');
    const g = groups.get(key) || { x: String(r[x]), series: s ? String(r[s]) : '', sum: 0, n: 0 };
    g.sum += v;
    g.n++;
    groups.set(key, g);
  }
  const how = String(c.combine || '').toLowerCase();
  const list = [...groups.values()].slice(0, 300).map((g) => ({ chart: n, x: g.x, y: Math.round((how.startsWith('av') ? g.sum / g.n : g.sum) * 100) / 100, series: g.series }));
  if (!list.length) continue;
  charts.push({ n, kind, title: String(c.title || y + ' by ' + x), x_label: x, y_label: y, truncated: groups.size > list.length });
  points.push(...list);
}
if (!charts.length) throw new Error('No chart could be drawn from those columns');
return { charts, points };`,
          outputs: [
            { id: 'charts', label: 'Charts', type: 'table', columns: [{ id: 'n', label: 'Chart', type: 'number' }, { id: 'kind', label: 'Kind', type: 'text' }, { id: 'title', label: 'Title', type: 'text' }, { id: 'x_label', label: 'X axis', type: 'text' }, { id: 'y_label', label: 'Numbers', type: 'text' }, { id: 'truncated', label: 'Partial data', type: 'yesno' }] },
            { id: 'points', label: 'Points', type: 'table', columns: [{ id: 'chart', label: 'Chart', type: 'number' }, { id: 'x', label: 'X', type: 'text' }, { id: 'y', label: 'Y', type: 'number' }, { id: 'series', label: 'Series', type: 'text' }] },
          ],
          failed: 'agent',
        },
      ],
      outputs: { summary: '{{plan.summary}}', findings: '{{plan.findings}}', charts: '{{build.charts}}', points: '{{build.points}}', columns: '{{parse.columns}}', rows: '{{parse.rows}}', truncated: '{{parse.truncated}}' },
    },
    answer: [
      { id: 'summary', label: 'What it shows', type: 'markdown', required: true },
      { id: 'findings', label: 'Findings', type: 'list' },
      { id: 'charts', label: 'Charts', type: 'table', required: true, columns: [{ id: 'n', label: 'Chart', type: 'number' }, { id: 'kind', label: 'Kind', type: 'text' }, { id: 'title', label: 'Title', type: 'text' }, { id: 'x_label', label: 'X axis', type: 'text' }, { id: 'y_label', label: 'Numbers', type: 'text' }, { id: 'truncated', label: 'Partial data', type: 'yesno' }] },
      { id: 'points', label: 'Points', type: 'table', columns: [{ id: 'chart', label: 'Chart', type: 'number' }, { id: 'x', label: 'X', type: 'text' }, { id: 'y', label: 'Y', type: 'number' }, { id: 'series', label: 'Series', type: 'text' }] },
      { id: 'columns', label: 'Columns', type: 'table', columns: [{ id: 'name', label: 'Column', type: 'text' }, { id: 'kind', label: 'Kind', type: 'text' }, { id: 'filled', label: 'Filled', type: 'number' }, { id: 'distinct', label: 'Different values', type: 'number' }, { id: 'min', label: 'Smallest', type: 'number' }, { id: 'max', label: 'Largest', type: 'number' }, { id: 'mean', label: 'Average', type: 'number' }, { id: 'total', label: 'Total', type: 'number' }] },
      { id: 'rows', label: 'Rows', type: 'number' },
      { id: 'truncated', label: 'Partial data', type: 'yesno' },
    ],
    examples: [
      { id: 'sales-by-month', name: 'Sales by month', inputs: { data: 'Month, Sales, Costs\nJan, 120, 80\nFeb, 135, 82\nMar, 150, 90\nApr, 140, 95\nMay, 170, 99\nJun, 185, 101', question: 'How did sales and costs change?' }, checks: ['{{parse.rows}} = 6', '{{answer.charts}} is not empty'] },
      { id: 'label-and-number', name: 'A list of labels and numbers', inputs: { data: 'Rent: 1200\nFood: 450\nTransport: 120\nFun: 200\nSavings: 300' }, checks: ['{{parse.rows}} >= 4'] },
    ],
  },
  {
    id: 'topic-timeline',
    name: 'A topic as a timeline',
    icon: 'history',
    color: 'indigo',
    category: 'Learning',
    description: 'Any topic, from a war to a technology, as a timeline you can scroll and see on a chart: its key moments with dates, its eras, and the story in short.',
    fields: [
      { id: 'topic', label: 'Topic', type: 'text', required: true, placeholder: 'e.g. The space race, the history of jazz, the iPhone' },
      { id: 'detail', label: 'How much', type: 'choice', options: ['Key moments', 'In depth'], default: 'Key moments', remember: true },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        { id: 'wiki', title: 'Find the topic on Wikipedia', do: 'tool', tool: 'http_request', with: { url: 'https://{{lang}}.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&list=search&srlimit=5&srsearch={{topic}}', headers: HEADERS }, failed: 'skip' },
        {
          id: 'page',
          title: 'Pick its page',
          do: 'code',
          language: 'javascript',
          with: { found: '{{wiki}}', topic: '{{topic}}' },
          code:
            BODY +
            String.raw`// The page to read: a "Timeline of…" or "History of…" page (or the same in the person's language) among the first
// results, else the first; from the person's Wikipedia, else the English one.
const lang = (ctx.locale && ctx.locale.lang) || 'en';
const HISTORY = /^(?:(?:timeline|history) of |(?:geschichte|zeitleiste|chronik|histoire|chronologie|historia|cronolog[ií]a|hist[oó]ria|cronologia|ιστορία|χρονολόγιο)(?=\s|$))|歴史|年表|历史|歷史/i;
const best = (r, l) => {
  const hits = ((bodyOf(r) || {}).query || {}).search || [];
  const hit = hits.find((h) => HISTORY.test(h.title)) || hits[0];
  return hit ? { title: hit.title, url: 'https://' + l + '.wikipedia.org/wiki/' + encodeURIComponent(hit.title.replace(/ /g, '_')) } : null;
};
let page = best(input.found, lang);
if (!page && lang !== 'en') {
  try {
    page = best(await ctx.tool('http_request', { url: 'https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&list=search&srlimit=5&srsearch=' + encodeURIComponent(String(input.topic || '')), headers: { 'User-Agent': '${UA}' } }, { title: 'Look for it on the English Wikipedia' }), 'en');
  } catch (e) {}
}
return page || { title: '', url: null };`,
          outputs: [{ id: 'title', label: 'Its page', type: 'text' }, { id: 'url', label: 'Address', type: 'url' }],
          failed: 'agent',
        },
        { id: 'article', title: 'Read it', do: 'tool', tool: 'read_page', if: '{{page.url}} is not empty', with: { url: '{{page.url}}', question: 'Dates and events of {{topic}}, in order: what happened when' }, failed: 'skip' },
        {
          id: 'events',
          title: 'Pick out the moments',
          do: 'model',
          instructions: `Make a timeline of {{topic}}: {{#detail}}{{detail}}{{/detail}} ({{^article.text}}from what is well established{{/article.text}}{{#article.text}}from the article below, and what is well established{{/article.text}}). Key moments means twelve to fifteen; in depth, up to thirty.
{{#article.text}}
{{page.title}} (Wikipedia):
{{article.text}}
{{/article.text}}
- events: in order: the year (a number; negative before the common era), the date as precisely as known (like "20 July 1969", "1960s"), what happened in a few words, what happened and why it mattered in a sentence or two, its kind (one word, the same for events of one strand: Politics, Science, People, War, Culture…), and how much it matters, from 1 (a detail) to 3 (a turning point).
- eras: the periods it falls into, each its name and first and last year.
- summary: the story in three or four sentences.`,
          outputs: [
            { id: 'events', label: 'Events', type: 'table', required: true, columns: [{ id: 'year', label: 'Year', type: 'number' }, { id: 'date', label: 'When', type: 'text' }, { id: 'title', label: 'What happened', type: 'text' }, { id: 'what', label: 'In a few sentences', type: 'text' }, { id: 'kind', label: 'Kind', type: 'text' }, { id: 'importance', label: 'How much it matters', type: 'number' }] },
            { id: 'eras', label: 'Eras', type: 'table', columns: [{ id: 'name', label: 'Era', type: 'text' }, { id: 'from', label: 'From', type: 'number' }, { id: 'to', label: 'To', type: 'number' }] },
            { id: 'summary', label: 'The story', type: 'markdown', required: true },
          ],
        },
        {
          id: 'order',
          title: 'Put them in order',
          do: 'code',
          language: 'javascript',
          with: { events: '{{events.events}}', eras: '{{events.eras}}' },
          code:
            LIST +
            String.raw`// The events in order of their year, each in its era, how much each matters kept between 1 and 3; the span it covers.
const eras = rows(input.eras).map((e) => ({ name: String(e.name || ''), from: num(e.from), to: num(e.to) })).filter((e) => e.name && e.from !== null);
const events = rows(input.events)
  .map((e) => ({ year: num(e.year), date: String(e.date || e.year || ''), title: String(e.title || ''), what: String(e.what || ''), kind: String(e.kind || 'Other'), importance: Math.min(3, Math.max(1, Math.round(num(e.importance) || 2))) }))
  .filter((e) => e.year !== null && e.title)
  .sort((a, b) => a.year - b.year);
if (!events.length) throw new Error('No dated moments came out of it: try naming the topic another way');
const era = (y) => (eras.find((e) => y >= e.from && y <= (e.to === null ? Infinity : e.to)) || {}).name || '';
// A year before the common era as the person's language writes it ("BCE" in English; "π.Χ." in Greek, "紀元前" in Japanese).
const lang = (ctx.locale && ctx.locale.lang) || 'en';
const bce = new Intl.DateTimeFormat(lang, { year: 'numeric', era: 'short', timeZone: 'UTC' });
const before = (y) => {
  try {
    const d = new Date(Date.UTC(2000, 0, 1));
    d.setUTCFullYear(y + 1);
    return bce.format(d);
  } catch (e) {
    return -y + ' BCE';
  }
};
const shown = (y) => (y < 0 ? (lang === 'en' ? -y + ' BCE' : before(y)) : String(y));
const kinds = [...new Set(events.map((e) => e.kind))];
const figure = {
  data: kinds.map((k) => {
    const of = events.filter((e) => e.kind === k);
    return { type: 'scatter', mode: 'markers', name: k, x: of.map((e) => e.year), y: of.map(() => k), text: of.map((e) => e.date + ': ' + e.title), hovertemplate: '%{text}<extra></extra>', marker: { size: of.map((e) => 8 + e.importance * 6), opacity: 0.85 } };
  }),
  layout: { showlegend: false, yaxis: { type: 'category', automargin: true }, xaxis: { zeroline: false }, margin: { l: 90 } },
};
return { events: events.map((e) => ({ ...e, era: era(e.year) })), eras, span: shown(events[0].year) + '–' + shown(events[events.length - 1].year), count: events.length, figure: JSON.stringify(figure) };`,
          outputs: [
            { id: 'events', label: 'Events', type: 'table', columns: [...TIMELINE_COLS, { id: 'era', label: 'Era', type: 'text' }] },
            { id: 'eras', label: 'Eras', type: 'table', columns: [{ id: 'name', label: 'Era', type: 'text' }, { id: 'from', label: 'From', type: 'number' }, { id: 'to', label: 'To', type: 'number' }] },
            { id: 'span', label: 'Span', type: 'text' },
            { id: 'count', label: 'How many', type: 'number' },
            { id: 'figure', label: 'On a chart', type: 'text', description: 'A Plotly figure, as JSON' },
          ],
          failed: 'agent',
        },
      ],
      outputs: { title: '{{page.title}}', summary: '{{events.summary}}', events: '{{order.events}}', eras: '{{order.eras}}', span: '{{order.span}}', figure: '{{order.figure}}', source: '{{page.url}}' },
    },
    answer: [
      { id: 'title', label: 'Read more', type: 'text' },
      { id: 'summary', label: 'The story', type: 'markdown', required: true },
      { id: 'events', label: 'Events', type: 'table', required: true, columns: [...TIMELINE_COLS, { id: 'era', label: 'Era', type: 'text' }] },
      { id: 'eras', label: 'Eras', type: 'table', columns: [{ id: 'name', label: 'Era', type: 'text' }, { id: 'from', label: 'From', type: 'number' }, { id: 'to', label: 'To', type: 'number' }] },
      { id: 'span', label: 'Span', type: 'text' },
      { id: 'figure', label: 'On a chart', type: 'text', description: 'A Plotly figure, as JSON' },
      { id: 'source', label: 'Source', type: 'url' },
    ],
    examples: [
      { id: 'the-space-race', name: 'The space race', inputs: { topic: 'The space race' }, checks: ['{{order.count}} >= 10', '{{answer.events}} contains 1969'] },
      { id: 'ancient-rome', name: 'Ancient Rome, in depth', inputs: { topic: 'Ancient Rome', detail: 'In depth' }, checks: ['{{order.count}} >= 15'] },
    ],
  },
  {
    id: 'place-explorer',
    name: 'Explore a place',
    icon: 'map-pin',
    color: 'teal',
    category: 'Research',
    description: 'What is around any place, on a map: the kinds of place you name (dog parks, cafés, playgrounds…) from OpenStreetMap, and sights, museums, parks and landmarks from Wikipedia and Wikidata, with pictures and a line on each, your picks ordered by straight-line distance from one stop to the next.',
    fields: [
      { id: 'place', label: 'Where', type: 'text', required: true, placeholder: 'e.g. Alfama, Lisbon, or the Colosseum' },
      { id: 'interests', label: 'What you like', type: 'text', placeholder: 'e.g. History, views, or kinds of place on OpenStreetMap: dog parks, cafés, playgrounds' },
      { id: 'radius', label: 'How far around', type: 'choice', options: ['A short walk (1 km)', 'Nearby (3 km)', 'The wider area (10 km)'], default: 'Nearby (3 km)', remember: true },
    ],
    language: 'person',
    prompt: '',
    flow: {
      steps: [
        { id: 'search', title: 'Look the place up', do: 'tool', tool: 'http_request', with: { url: 'https://geocoding-api.open-meteo.com/v1/search?count=10&language={{lang}}&format=json&name={{place}}' }, failed: 'skip' },
        {
          id: 'spot',
          title: 'Pick the place',
          do: 'code',
          language: 'javascript',
          with: { found: '{{search}}', place: '{{place}}', radius: '{{radius}}' },
          code:
            BODY +
            PLACE +
            String.raw`// The place: OpenStreetMap's search knows sights as well as towns, the best known first ("Colosseum" is Rome's); a
// little-known hit (a name a building site somewhere shares) gives way to Open-Meteo's towns.
let p = null;
try {
  const r = await ctx.tool('http_request', { url: 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=' + encodeURIComponent((ctx.locale && ctx.locale.lang) || 'en') + '&q=' + encodeURIComponent(String(input.place || '')), headers: { 'User-Agent': '${UA}' } }, { title: 'Look it up on OpenStreetMap' });
  const hit = (bodyOf(r) || [])[0];
  if (hit && isFinite(Number(hit.lat)) && isFinite(Number(hit.lon)) && Number(hit.importance) >= 0.4) {
    const parts = String(hit.display_name || '').split(', ');
    const name = hit.name || parts[0] || String(input.place);
    p = { name, label: [name, parts.length > 1 ? parts[parts.length - 1] : ''].filter(Boolean).join(', '), lat: Number(hit.lat), lng: Number(hit.lon) };
  }
} catch (e) {}
if (!p) p = await placeOf(input.found, input.place, ctx);
if (!p) throw new Error('No place called “' + input.place + '” was found: check its spelling, or add its city');
// Where to ask what is around it: Wikidata, for everything with a place on the map there and how well known each is
// (how many Wikipedias write about it); Wikipedia, for its articles there, with their pictures.
const m = /(\d+) km/.exec(String(input.radius || ''));
const km = Math.min(10, m ? Number(m[1]) : 3);
// The best known hundred first, then pictures, articles and names for those alone: quick in a big city too. A work held
// in a collection (a painting, a statue in a museum) is marked, to leave out.
const lang = (ctx.locale && ctx.locale.lang) || 'en';
const local = lang !== 'en';
const q = 'SELECT ?item ?itemLabel ?itemDescription ' + (local ? '?descEn ' : '') + '?loc ?links ?image ?article ?held WHERE { { SELECT ?item ?loc ?links WHERE { SERVICE wikibase:around { ?item wdt:P625 ?loc . bd:serviceParam wikibase:center "Point(' + p.lng + ' ' + p.lat + ')"^^geo:wktLiteral . bd:serviceParam wikibase:radius "' + km + '" . } ?item wikibase:sitelinks ?links . FILTER(?links >= 2) } ORDER BY DESC(?links) LIMIT 100 } OPTIONAL { ?item wdt:P18 ?image } ' + (local ? 'OPTIONAL { ?articleLocal schema:about ?item ; schema:isPartOf <https://' + lang + '.wikipedia.org/> } OPTIONAL { ?articleEn schema:about ?item ; schema:isPartOf <https://en.wikipedia.org/> } BIND(COALESCE(?articleLocal, ?articleEn) AS ?article) OPTIONAL { ?item schema:description ?descEn . FILTER(LANG(?descEn) = "en") } ' : 'OPTIONAL { ?article schema:about ?item ; schema:isPartOf <https://en.wikipedia.org/> } ') + 'BIND(EXISTS { ?item wdt:P195 [] } AS ?held) SERVICE wikibase:label { bd:serviceParam wikibase:language "' + (local ? lang + ',en,mul' : 'en,mul') + '" . } } ORDER BY DESC(?links)';
const wikidata = 'https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q);
// The articles around it: at the person's Wikipedia, with each one's Wikidata number (to read its English description,
// which the program sorts by); the English one when that has none (url_en).
const around = (l) => 'https://' + l + '.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&generator=geosearch&ggslimit=200&ggsradius=' + km * 1000 + '&ggscoord=' + p.lat + '|' + p.lng + '&prop=coordinates|pageimages|description|info|pageprops&ppprop=wikibase_item&colimit=max&coprop=type&pilimit=max&piprop=thumbnail&pithumbsize=500&inprop=url';
return { label: p.label, name: p.name, lat: p.lat, lng: p.lng, km, at: p.lat + ',' + p.lng, wikidata, url: around(lang), url_en: local ? around('en') : '' };`,
          outputs: [
            { id: 'label', label: 'Place', type: 'text' },
            { id: 'name', label: 'Its name', type: 'text' },
            { id: 'lat', label: 'Latitude', type: 'number' },
            { id: 'lng', label: 'Longitude', type: 'number' },
            { id: 'km', label: 'Km around it', type: 'number' },
            { id: 'at', label: 'Where on a map', type: 'text' },
            { id: 'wikidata', label: 'What is best known around it', type: 'url' },
            { id: 'url', label: 'What is around it', type: 'url' },
            { id: 'url_en', label: 'What is around it, at the English Wikipedia', type: 'text', description: 'Empty when the person reads English' },
          ],
          failed: 'agent',
        },
        { id: 'famous', title: 'Find what is best known there', do: 'tool', tool: 'http_request', with: { url: '{{spot.wikidata}}', headers: { ...HEADERS, Accept: 'application/sparql-results+json' }, max_chars: 200000 }, failed: 'skip' },
        { id: 'nearby', title: 'Find what is around', do: 'tool', tool: 'http_request', with: { url: '{{spot.url}}', headers: HEADERS, max_chars: 200000 }, failed: 'skip' },
        {
          id: 'kinds',
          title: 'Which kinds of place they like',
          do: 'model',
          if: '{{interests}} is not empty',
          instructions: `Which kinds of place on OpenStreetMap match what someone likes: {{interests}}

Give up to six OpenStreetMap tags (a key and a value) for kinds of place a person would go to: dog parks are leisure=dog_park, playgrounds leisure=playground, cafés amenity=cafe, viewpoints tourism=viewpoint, breweries craft=brewery, bookshops shop=books. Give each a short label naming the kind in the words of what they wrote, in their language ("Dog park"). Give none for what is no kind of place (history, architecture, quiet), and none for a tag you are not sure exists.

- tags: each the key, the value and the label.`,
          outputs: [{ id: 'tags', label: 'Kinds of place', type: 'table', columns: [{ id: 'key', label: 'Key', type: 'text' }, { id: 'value', label: 'Value', type: 'text' }, { id: 'label', label: 'Label', type: 'text' }] }],
          failed: 'skip',
        },
        {
          id: 'osm',
          title: 'Find them on OpenStreetMap',
          do: 'code',
          language: 'javascript',
          if: '{{kinds.tags}} is not empty',
          with: { tags: '{{kinds.tags}}', lat: '{{spot.lat}}', lng: '{{spot.lng}}', km: '{{spot.km}}' },
          code:
            LIST +
            BODY +
            String.raw`// What OpenStreetMap has of the kinds of place they like, around the place: one question to a public Overpass server (the
// main one, then another when it is busy or down). Kept: the named ones that anyone may go to, the nearest first; up to
// five with no name only when fewer than three have one.
const tags = rows(input.tags)
  .map((t) => ({ key: String(t.key || '').trim(), value: String(t.value || '').trim(), label: String(t.label || '').trim() }))
  .filter((t) => /^[a-z][a-z0-9_:]*$/.test(t.key) && /^[A-Za-z0-9_:+-]+$/.test(t.value))
  .slice(0, 6)
  .map((t) => ({ ...t, label: t.label || t.value.charAt(0).toUpperCase() + t.value.slice(1).replace(/_/g, ' ') }));
if (!tags.length) return { found: [] };
const lat0 = Number(input.lat);
const lng0 = Number(input.lng);
const metres = Math.round(Math.min(10, Number(input.km) || 3) * 1000);
const query = '[out:json][timeout:20];(' + tags.map((t) => 'nwr["' + t.key + '"="' + t.value + '"](around:' + metres + ',' + lat0 + ',' + lng0 + ');').join('') + ');out center tags 200;';
let els = null;
for (const server of ['https://overpass-api.de/api/interpreter', 'https://overpass.openstreetmap.fr/api/interpreter']) {
  try {
    const r = await ctx.tool('http_request', { method: 'POST', url: server, headers: { 'User-Agent': '${UA}', 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(query), max_chars: 200000 }, { title: 'Ask OpenStreetMap what is there' });
    const b = bodyOf(r);
    // A server that ran out of time says so in "remark" and gives what it had: that is no answer.
    if (b && Array.isArray(b.elements) && (b.elements.length || !b.remark)) {
      els = b.elements;
      break;
    }
  } catch (e) {}
}
// Neither answered (they are often busy or down): nothing from OpenStreetMap, and the answer comes from Wikipedia and Wikidata.
if (!els) return { found: [] };
const between = (a, b) => Math.hypot((a.lat - b.lat) * 111.2, (a.lng - b.lng) * 111.2 * Math.cos((a.lat * Math.PI) / 180));
const away = (lat, lng) => Math.round(between({ lat, lng }, { lat: lat0, lng: lng0 }) * 100) / 100;
const all = [];
for (const e of els) {
  const t = e.tags || {};
  const at = e.type === 'node' ? e : e.center;
  const hit = tags.find((x) => t[x.key] === x.value);
  if (!hit || !at || !isFinite(at.lat) || !isFinite(at.lon) || /^(?:private|no|customers|delivery)$/i.test(String(t.access || ''))) continue;
  const name = String(t.name || t['name:en'] || '').trim();
  const row = { name: name || hit.label, label: hit.label, type: e.type, id: String(e.id), lat: at.lat, lng: at.lon, km: away(at.lat, at.lon), unnamed: !name, hours: String(t.opening_hours || ''), website: String(t.website || t['contact:website'] || ''), operator: String(t.operator || ''), fee: String(t.fee || ''), access: String(t.access || ''), image: String(t.image || ''), commons: String(t.wikimedia_commons || ''), wikidata: String(t.wikidata || ''), wikipedia: String(t.wikipedia || '') };
  // The same place mapped twice (a point inside its outline): once.
  if (!all.some((o) => o.label === row.label && o.name === row.name && between(o, row) < 0.15)) all.push(row);
}
all.sort((a, b) => a.km - b.km);
const named = all.filter((r) => !r.unnamed);
const found = (named.length >= 3 ? named : named.concat(all.filter((r) => r.unnamed).slice(0, 5))).sort((a, b) => a.km - b.km).slice(0, 60);
return { found };`,
          outputs: [
            {
              id: 'found',
              label: 'On OpenStreetMap',
              type: 'table',
              columns: [
                { id: 'name', label: 'Place', type: 'text' },
                { id: 'label', label: 'Kind', type: 'text' },
                { id: 'type', label: 'Type on the map', type: 'text' },
                { id: 'id', label: 'Number on the map', type: 'text' },
                { id: 'lat', label: 'Latitude', type: 'number' },
                { id: 'lng', label: 'Longitude', type: 'number' },
                { id: 'km', label: 'Km from the centre', type: 'number' },
                { id: 'unnamed', label: 'No name on the map', type: 'yesno' },
                { id: 'hours', label: 'Opening hours', type: 'text' },
                { id: 'website', label: 'Website', type: 'text' },
                { id: 'operator', label: 'Run by', type: 'text' },
                { id: 'fee', label: 'Fee', type: 'text' },
                { id: 'access', label: 'Who may go', type: 'text' },
                { id: 'image', label: 'Picture', type: 'text' },
                { id: 'commons', label: 'Wikimedia Commons file', type: 'text' },
                { id: 'wikidata', label: 'Wikidata', type: 'text' },
                { id: 'wikipedia', label: 'Wikipedia', type: 'text' },
              ],
            },
          ],
          failed: 'agent',
        },
        {
          id: 'sort',
          title: 'Sort what is there',
          do: 'code',
          language: 'javascript',
          with: { famous: '{{famous}}', found: '{{nearby}}', found_en: '{{spot.url_en}}', osm: '{{osm.found}}', name: '{{spot.name}}', lat: '{{spot.lat}}', lng: '{{spot.lng}}' },
          code:
            BODY +
            LIST +
            String.raw`// The places around it: first the kinds of place they asked for that OpenStreetMap has (nearest first, about twenty), then
// the best known: Wikidata's, by how many Wikipedias write about each, and Wikipedia's articles there, by how much each
// says (either alone when the other did not answer). What is no place to go (the place
// itself and other towns and areas, events, states, institutions, languages) is left out; schools, firms, stations,
// roads and a World Heritage listing of many sites go lower. In the person's language the places come with their names
// and descriptions in it, but what is a place and what is not is read from the English description (Wikidata's own).
const lang = (ctx.locale && ctx.locale.lang) || 'en';
const lat0 = Number(input.lat);
const lng0 = Number(input.lng);
const away = (lat, lng) => Math.round(Math.hypot((lat - lat0) * 111.2, (lng - lng0) * 111.2 * Math.cos((lat0 * Math.PI) / 180)) * 10) / 10;
const KINDS = [
  ['Museum', /museum|gallery/i],
  ['Religious site', /church|cathedral|chapel|basilica|monastery|convent|abbey|mosque|temple|synagogue|shrine|rotunda/i],
  ['Park', /park|garden|botanical|forest|beach|lake|river|viewpoint|nature|promenade|waterfront|seafront|\bhill|mountain/i],
  ['Square', /square|plaza|piazza|street|avenue|boulevard/i],
  ['Building', /palace|castle|fort|walls?\b|gate|arch\b|tower|house|building|bridge|monument|statue|memorial|column|obelisk|lighthouse|aqueduct|ruins?|archaeological|ancient|circus|forum|agora|amphitheatre|theatre|theater|library|opera|hall|station|market|bazaar|bath|hamam|hammam|fountain|harbou?r|port\b/i],
  ['Area', /neighbou?rhood|district|quarter|old town|upper town|village|area/i],
];
const AREA = /^(?:\S+\s+){0,2}(?:city|town|village|hamlet|suburb|municipality|municipal unit|commune|county|province|region|prefecture|state|country|capital|human settlement|(?:metropolitan|urban) area|census[- ]designated place|unincorporated community|borough|ward|civil parish|constituency|arrondissement)(?:\s+(?:in|of|and|on|near|within|that|which|located)\b|,|$)|^(?:\S+\s+){0,3}(?:country|sovereign state|nation)\b/i;
const EVENT = /\b(?:siege|battle|massacre|conflagration|festival|exhibition|conference|congress|summit|earthquake|riot|treaty|agreement|election|referendum|uprising|revolt|revolution|pogrom|bombing|terrorist|attacks?|incident|accident|disaster|olympi\w*|championships?|tournament|crusader|empire|kingdom|dynasty|principality|regime|republic|legislature|parliament|agency|government|ministry|council|political party|intergovernmental|meeting|scandal|affair|stock exchange|(?:rapid )?(?:transit|transport) system|metro system|tram system|bus network|administrative (?:districts?|divisions?|units?|regions?)|language|dialect|ethnic group|diocese|archdiocese|vicariate|eparchy|bishopric|military unit|regiment)\b/i;
// A work of art kept in a museum (a painting, a sculpture) is seen in that museum, not where it was found.
const ART = /\b(?:sculpture|painting|fresco|statue|artwork|manuscript|tapestry)\b.*\b(?:in|at) the\b.*\b(?:museums?|museo|mus[ée]e|galleries|gallery|collection|vatican|louvre)\b/i;
const GROUP = (r) => /world heritage/i.test(r.aboutEn) && /\b(?:monuments|sites|churches|buildings|works|ensembles?)\b/i.test(r.name);
// An event's description starts with its year ("2019 church fire", "1894–1906 political scandal").
const DATED = /^\d{3,4}(?:[–-]\d{2,4})?\b(?!s)/;
const TOPIC = /^(?:siege|battle|kingdom|empire|treaty|massacre|great fire|history|list|timeline|demographics|economy|culture|politics|geography|transport|education|religion)\b/i;
const LESS = /\b(?:university|college|grande école|higher education|research (?:establishment|institute|centre|center)|school|faculty|institute|academy|hospital|clinic|company|bank|corporation|organi[sz]ation|association|federation|club|team|newspaper|broadcaster|consulate|embassy|headquarters|hotel|(?:metro|subway|railway|train|bus|tram) (?:station|stop|line)|railway|highway|motorway|interchange|tunnel|apartment|office|stadium|arena|cemetery|street|avenue|road)\b/i;
const titleOf = (u) => {
  try {
    return decodeURIComponent(String(u || '').split('/wiki/')[1] || '').replace(/_/g, ' ');
  } catch (e) {
    return '';
  }
};
const own = String(input.name || '').trim();
const plain = (s) => (own ? String(s).replace(new RegExp('(?:, ' + own.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&') + '| \\(' + own.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&') + '\\))$', 'i'), '') : String(s));
const hostOf = (u) => (/^https?:\/\/([^/]+)\//.exec(String(u || '')) || [])[1] || '';
const all = new Map();
const add = (key, row) => {
  const had = all.get(key);
  if (!had) return all.set(key, row);
  for (const k of Object.keys(row)) if (had[k] === undefined || had[k] === null || had[k] === '') had[k] = row[k];
  had.fame = Math.max(had.fame, row.fame);
};
for (const b of ((bodyOf(input.famous) || {}).results || {}).bindings || []) {
  const v = (k) => (b[k] ? String(b[k].value) : '');
  const at = /Point\(([-\d.eE]+) ([-\d.eE]+)\)/.exec(v('loc'));
  const name = v('itemLabel');
  if (!at || !name || /^Q\d+$/.test(name) || v('held') === 'true') continue;
  const links = Number(v('links')) || 0;
  add(titleOf(v('article')) || v('item'), { qid: v('item').split('/').pop(), name: plain(name), about: v('itemDescription'), aboutEn: v('descEn') || v('itemDescription'), lat: Number(at[2]), lng: Number(at[1]), fame: links, langs: links, picture: v('image') ? v('image').replace(/^http:/, 'https:') + '?width=330' : null, link: v('article') || v('item').replace(/^http:/, 'https:') });
}
let pages = ((bodyOf(input.found) || {}).query || {}).pages || [];
let edition = lang;
// The person's Wikipedia has nothing around it (a small one): the English one's articles.
if (!pages.length && lang !== 'en' && input.found_en) {
  try {
    pages = ((bodyOf(await ctx.tool('http_request', { url: input.found_en, headers: { 'User-Agent': '${UA}' } }, { title: 'Try the English Wikipedia' })) || {}).query || {}).pages || [];
    edition = 'en';
  } catch (e) {}
}
// English descriptions for articles that came without one (Wikidata has the same description in each language).
const english = {};
const wanted = edition === 'en' ? [] : [...new Set(pages.map((p) => p.pageprops && p.pageprops.wikibase_item).filter(Boolean))];
for (let i = 0; i < wanted.length && i < 200; i += 50)
  try {
    const d = bodyOf(await ctx.tool('http_request', { url: 'https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=descriptions&languages=en&ids=' + wanted.slice(i, i + 50).join('|'), headers: { 'User-Agent': '${UA}' } }, { title: 'Read their English descriptions' })) || {};
    for (const [id, e] of Object.entries(d.entities || {})) if (e && e.descriptions && e.descriptions.en) english[id] = String(e.descriptions.en.value || '');
  } catch (e) {}
for (const p of pages) {
  const c = p.coordinates && p.coordinates[0];
  if (!c || /^(?:event|country|adm)/.test(String(c.type || ''))) continue;
  add(p.title, { name: plain(p.title), about: String(p.description || ''), aboutEn: edition === 'en' ? String(p.description || '') : english[p.pageprops && p.pageprops.wikibase_item] || String(p.description || ''), lat: c.lat, lng: c.lon, fame: Math.min(40, (Number(p.length) || 0) / 2500), langs: null, picture: p.thumbnail ? p.thumbnail.source : null, link: p.fullurl || null });
}
const wiki = [...all.values()]
  .filter((r) => Number.isFinite(r.lat) && Number.isFinite(r.lng) && !AREA.test(r.aboutEn) && !EVENT.test(r.aboutEn) && !DATED.test(r.aboutEn) && !ART.test(r.aboutEn) && !TOPIC.test(r.name))
  .map((r) => {
    const text = r.name + ' ' + r.aboutEn;
    const kind = (KINDS.find(([, re]) => re.test(text)) || ['Other'])[0];
    return { qid: r.qid || '', name: r.name, kind, about: r.about, km: away(r.lat, r.lng), lat: r.lat, lng: r.lng, picture: r.picture, link: r.link, langs: r.langs, fame: r.fame * (LESS.test(text) || GROUP(r) ? 0.3 : 1) };
  })
  // The district asked about is where the walk is, not a stop of it.
  .filter((r) => !(r.kind === 'Area' && own && r.name.toLowerCase() === own.toLowerCase()))
  .sort((a, b) => b.fame - a.fame);
// What they asked for, from OpenStreetMap: each with its kind (what the chips show), what its tags say in plain words, a
// picture and a link. One that Wikipedia or Wikidata has as well (the same name, or nearly, within 300 m) is one place.
const squash = (s) => String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
const between = (a, b) => Math.hypot((a.lat - b.lat) * 111.2, (a.lng - b.lng) * 111.2 * Math.cos((a.lat * Math.PI) / 180));
const alike = (a, b) => a === b || (Math.min(a.length, b.length) >= 5 && (a.includes(b) || b.includes(a)));
const clock = (s) => {
  const t = String(s || '').trim();
  if (!t) return '';
  if (t === '24/7') return 'Open 24 hours';
  if (t.length > 70 || /["\[\]+]|sunrise|sunset|week|easter|\bSH\b/i.test(t)) return '';
  return 'Open ' + t.replace(/(\d)-(?=\d)/g, '$1–').replace(/\b([A-Z][a-z])-(?=[A-Z][a-z])/g, '$1–').replace(/;\s*/g, ', ').replace(/\bPH\b/g, 'public holidays').replace(/\boff\b/g, 'closed');
};
const site = (s) => {
  const t = String(s || '').trim().split(/[;\s]/)[0];
  return /^https?:\/\/[^\s/]+\.[^\s/]+/i.test(t) ? t : /^(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:\/\S*)?$/i.test(t) ? 'https://' + t : '';
};
const commons = (f) => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(String(f).replace(/^File:/i, '').trim()) + '?width=330';
const pictureOf = (o) => {
  const img = o.image.trim();
  const file = /^https?:\/\/commons\.wikimedia\.org\/wiki\/File:([^?#]+)/i.exec(img);
  if (file) return commons(decodeURIComponent(file[1]).replace(/_/g, ' '));
  if (/^https?:\/\/[^\s]+$/i.test(img)) return img;
  return /^File:\S/i.test(o.commons.trim()) ? commons(o.commons) : null;
};
const linkOf = (o) => {
  const wp = /^([a-z-]{2,8}):(.+)$/.exec(o.wikipedia.trim());
  return site(o.website) || (wp ? 'https://' + wp[1] + '.wikipedia.org/wiki/' + encodeURIComponent(wp[2].trim().replace(/ /g, '_')) : '');
};
const asked = [];
for (const row of rows(input.osm)) {
  const o = { ...row };
  for (const k of ['name', 'label', 'type', 'id', 'hours', 'website', 'operator', 'fee', 'access', 'image', 'commons', 'wikidata', 'wikipedia']) o[k] = String(row[k] || '');
  const lat = Number(o.lat);
  const lng = Number(o.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || !o.name) continue;
  const same = o.unnamed ? -1 : wiki.findIndex((r) => between(r, { lat, lng }) <= 0.3 && ((o.wikidata && r.qid === o.wikidata) || alike(squash(r.name), squash(o.name))));
  const had = same >= 0 ? wiki.splice(same, 1)[0] : null;
  const fee = /^no$/i.test(o.fee) ? 'Free' : /^yes$/i.test(o.fee) ? 'Entry fee' : '';
  const facts = [clock(o.hours), o.operator ? 'run by ' + o.operator : '', fee, /^permit$/i.test(o.access) ? 'Permit needed' : '', o.unnamed ? 'No name on the map' : ''].filter(Boolean).join(' · ');
  asked.push({ name: o.name, kind: o.label || 'Place', about: facts || (had && had.about) || 'Marked on OpenStreetMap', km: away(lat, lng), lat, lng, picture: pictureOf(o) || (had && had.picture) || null, link: linkOf(o) || (had && had.link) || 'https://www.openstreetmap.org/' + o.type + '/' + o.id, langs: had ? had.langs : null, asked: true });
}
asked.sort((a, b) => a.km - b.km);
const places = asked.slice(0, 20).concat(wiki.map((r) => ({ ...r, asked: false }))).slice(0, 40);
if (!places.length) throw new Error('Nothing around it is on Wikipedia, Wikidata or OpenStreetMap: try a larger area, or a nearby town');
// Pictures for those without one, from their Wikipedia articles (all at once).
const need = places.filter((r) => !r.picture && /^[a-z-]{2,8}\.wikipedia\.org$/.test(hostOf(r.link)) && /\/wiki\//.test(String(r.link || '')));
for (const host of [...new Set(need.map((x) => hostOf(x.link)))]) {
  const group = need.filter((x) => hostOf(x.link) === host);
  try {
    const r = await ctx.tool('http_request', { url: 'https://' + host + '/w/api.php?action=query&format=json&formatversion=2&prop=pageimages&piprop=thumbnail&pithumbsize=500&pilimit=max&titles=' + encodeURIComponent(group.map((x) => titleOf(x.link)).join('|')), headers: { 'User-Agent': '${UA}' } }, { title: 'Find their pictures' });
    const got = {};
    for (const pg of ((bodyOf(r) || {}).query || {}).pages || []) if (pg.thumbnail) got[pg.title] = pg.thumbnail.source;
    for (const x of group) x.picture = got[titleOf(x.link)] || null;
  } catch (e) {}
}
return {
  places: places.map(({ fame, langs, asked, qid, aboutEn, ...p }) => p),
  list: places.map((p, i) => i + 1 + '. ' + p.name + ' (' + p.kind + (p.about ? ', ' + p.about : '') + '; ' + p.km + ' km from the centre' + (p.asked ? '; what they asked for' : '') + (p.langs ? '; in ' + p.langs + ' Wikipedias' : '') + ')').join('\n'),
};`,
          outputs: [
            { id: 'places', label: 'Places', type: 'table', columns: [{ id: 'name', label: 'Place', type: 'text' }, { id: 'kind', label: 'Kind', type: 'text' }, { id: 'about', label: 'What it is', type: 'text' }, { id: 'km', label: 'Km from the centre', type: 'number' }, { id: 'lat', label: 'Latitude', type: 'number' }, { id: 'lng', label: 'Longitude', type: 'number' }, { id: 'picture', label: 'Picture', type: 'url' }, { id: 'link', label: 'More about it', type: 'url' }] },
            { id: 'list', label: 'In a list', type: 'markdown' },
          ],
          failed: 'agent',
        },
        {
          id: 'pick',
          title: 'Pick the best for you',
          do: 'model',
          instructions: `Pick the places most worth a visit around {{spot.label}}{{#interests}} for someone who likes: {{interests}}{{/interests}}: six to ten from the numbered list below (none that are not on it), each by its number, with why go in a sentence.

The list puts the best known first and says how far each is from the centre of {{spot.label}}; the places marked "what they asked for" come first. {{#interests}}If the list has places marked that way, pick from them first (all of them when there are only a few, so fewer than six is fine), and keep a famous sight only if it also fits what they like. Otherwise let what they like decide, but keep the sights a first visit should not miss unless what they like rules them out.{{/interests}}{{^interests}}Keep the sights a first visit should not miss, then add variety where the list allows (a museum, a church or monument, a square or market, a park or a view).{{/interests}} Leave out what is no place to visit (a school, an office, a station, an event).

{{sort.list}}

- picks: each its number in the list, and why go, in one sentence a guide would write from what the list says of it (no distances, nothing the list does not say).
- summary: what the place is like and what to see there, in two or three sentences as a guide would write them; say nothing about the list, its distances or what you cannot check.`,
          outputs: [
            { id: 'picks', label: 'Picks', type: 'table', required: true, columns: [{ id: 'n', label: 'Number', type: 'number' }, { id: 'why', label: 'Why go', type: 'text' }] },
            { id: 'summary', label: 'In short', type: 'markdown', required: true },
          ],
        },
        {
          id: 'route',
          title: 'Order stops by distance',
          do: 'code',
          language: 'javascript',
          with: { places: '{{sort.places}}', picks: '{{pick.picks}}', lat: '{{spot.lat}}', lng: '{{spot.lng}}' },
          code:
            LIST +
            String.raw`// From the centre, visit the nearest remaining pick. The legacy walk field sums the straight-line distances.
const places = rows(input.places);
const why = {};
for (const p of rows(input.picks)) if (places[Number(p.n) - 1]) why[Number(p.n) - 1] = String(p.why || '');
const dist = (a, b) => Math.hypot((a.lat - b.lat) * 111.2, (a.lng - b.lng) * 111.2 * Math.cos((a.lat * Math.PI) / 180));
let at = { lat: Number(input.lat), lng: Number(input.lng) };
const left = Object.keys(why).map(Number);
const order = [];
let km = 0;
while (left.length) {
  left.sort((a, b) => dist(at, places[a]) - dist(at, places[b]));
  const i = left.shift();
  km += dist(at, places[i]);
  at = places[i];
  order.push(i);
}
const out = order.map((i, k) => ({ n: k + 1, ...places[i], why: why[i], pick: true })).concat(places.filter((_p, i) => !(i in why)).slice(0, 20).map((p) => ({ n: null, ...p, why: '', pick: false })));
return { places: out, walk: Math.round(km * 10) / 10, stops: order.length };`,
          outputs: [{ id: 'places', label: 'Places', type: 'table', columns: PLACE_COLS }, { id: 'walk', label: 'Straight-line distance, km', type: 'number' }, { id: 'stops', label: 'Stops', type: 'number' }],
          failed: 'agent',
        },
      ],
      outputs: { place: '{{spot.label}}', at: '{{spot.at}}', summary: '{{pick.summary}}', places: '{{route.places}}', walk: '{{route.walk}}', stops: '{{route.stops}}' },
    },
    answer: [
      { id: 'place', label: 'Place', type: 'text', required: true },
      { id: 'at', label: 'Where on a map', type: 'text' },
      { id: 'summary', label: 'In short', type: 'markdown', required: true },
      { id: 'places', label: 'Places', type: 'table', required: true, columns: PLACE_COLS },
      { id: 'walk', label: 'Straight-line distance, km', type: 'number' },
      { id: 'stops', label: 'Stops', type: 'number' },
    ],
    examples: [
      { id: 'thessaloniki', name: 'A whole city', inputs: { place: 'Thessaloniki' }, checks: ['{{answer.stops}} >= 6', '{{answer.places}} contains White Tower', '{{answer.places}} contains Rotunda'] },
      { id: 'alfama', name: 'Alfama, Lisbon', inputs: { place: 'Alfama, Lisbon', interests: 'History and views' }, checks: ['{{answer.stops}} >= 5', '{{answer.walk}} < 15'] },
      { id: 'dog-parks', name: 'One kind of place', inputs: { place: 'Research Triangle Park, NC', interests: 'Dog parks', radius: 'The wider area (10 km)' }, checks: ['{{answer.places[0].kind}} = Dog park', '{{answer.stops}} >= 1'] },
      { id: 'a-landmark', name: 'Around a landmark', inputs: { place: 'Colosseum', radius: 'A short walk (1 km)' }, checks: ['{{answer.places}} is not empty'] },
    ],
  },
];
