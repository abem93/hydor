// Suggestions in the Inbox (shared/suggestions.ts): a few cards a day on what to pick up, what changed, what is new that bears on
// your work, and what you said you would do. A pass runs on weekday mornings at the time you set, and again when you come back
// after more than a day; most of it is code (digest.ts), with one question to the helper model (pass.ts). Off until you turn
// it on. The cards are not Inbox items: those are what waits on you (they count in badges, notifications and what agents read
// of the inbox), a suggestion waits on nobody, so the Inbox page shows them in a section of their own.
//
//   GET  /api/suggestions               the cards, the settings, how each kind did, the last pass
//   GET/PUT /api/suggestions/settings   on, time, kinds, model, cost cap
//   POST /api/suggestions/run           a pass now (Settings → Inbox → Run now)
//   POST /api/suggestions/offer         the one-time offer in the Inbox: accepted or declined
//   POST /api/suggestions/:id/act       complete, reopen, snooze, dismiss or preview a card
import type { SuggestionsState, PassInfo, SuggestionSettings } from '../../shared/suggestions.ts';
import { minutesOf } from '../../shared/suggestions.ts';
import type { ToolInfo } from '../../shared/types.ts';
import { HttpError } from '../auth.ts';
import { visitsOf, type Visits } from '../away/index.ts';
import type { DB } from '../db.ts';
import type { Deps, Feature } from '../features/types.ts';
import { customModel, helper, helperCost } from '../helper.ts';
import { searchService } from '../search/index.ts';
import { allSpaces } from '../spaces/index.ts';
import { buildDigest } from './digest.ts';
import { enrichDigest } from './sources.ts';
import { isDelegating, refreshTasks } from './tracking.ts';
import { runPass, type PassDeps } from './pass.ts';
import { activeCards, answerCard, answerOffer, kindStats, lastPass, offerDeclined, setSuggestionSettings, suggestionSettings, suggestionTables, tidy } from './store.ts';

const DAY = 86_400_000;
/** How often the clock is looked at for a pass that is due. */
const TICK_MS = 60_000;

/**
 * Which pass is due now, if any. The morning's: suggestions are on, it is a weekday, the time you set has come and no pass ran
 * since it (one that ran when you came back counts, a day you were away does not leave two). The return's: a visit began in the last
 * quarter hour after more than a day away (the app tells the server when it is in front, server/away), and no pass ran since.
 */
export function passDue(o: { settings: SuggestionSettings; now: number; last?: PassInfo; visits: Visits }): PassInfo['trigger'] | null {
  const { settings, now, last, visits } = o;
  if (!settings.on) return null;
  const since = last?.at ?? 0;
  const v = visits;
  if (v.start !== undefined && v.before !== undefined && now - v.start <= 15 * 60_000 && v.start - v.before > DAY && since < v.start) return 'return';
  const d = new Date(now);
  const day = d.getDay();
  const at = minutesOf(settings.time);
  // Opt-in background passes look at new activity only, at most once every three hours.
  const activity = settings.continuous && now - since >= 3 * 3_600_000 ? 'activity' : null;
  if (at === null || day === 0 || day === 6) return activity;
  const today = new Date(now);
  today.setHours(Math.floor(at / 60), at % 60, 0, 0);
  return now >= today.getTime() && since < today.getTime() ? 'morning' : activity;
}

/** The pending to-dos a session's last to-do list left, from its transcript. */
function undone(items: { kind: string; tool?: ToolInfo }[]): string[] {
  for (let i = items.length - 1; i >= 0; i--) {
    const t = items[i];
    if (t.kind === 'tool' && t.tool?.category === 'todo' && t.tool.todos) return t.tool.todos.filter((x) => x.status !== 'completed').map((x) => x.text);
  }
  return [];
}

let timer: NodeJS.Timeout | null = null;
let running = false;
let deps: Deps | null = null;

function passDeps(d: Deps, now: () => number, since?: number): PassDeps {
  const db = d.db;
  return {
    db,
    now,
    onState(on) {
      running = on;
      d.broadcast({ t: 'feature', id: 'suggestions', data: { running: on } });
    },
    digest: async () => {
      const settings = suggestionSettings(db);
      let digest = await buildDigest({
        db,
        now: now(),
        spaces: allSpaces(db).map((s) => ({ id: s.id, name: s.name, folder: s.folder })),
        async todos(key) {
          try {
            return undone((await d.sessions.timeline(key)).parser.items as { kind: string; tool?: ToolInfo }[]);
          } catch {
            return [];
          }
        },
      });
      if (settings.kinds.includes('reminder')) digest = await enrichDigest(d, digest, settings.connected);
      if (since !== undefined) digest.items = digest.items.filter((i) => i.at > since && !i.hint.includes('related'));
      return digest;
    },
    ask: (q) => helper(db, { system: q.system, prompt: q.prompt, model: q.model, maxTokens: q.maxTokens, timeoutMs: 120_000, task: 'writing your Inbox suggestions', onCost: q.onCost }),
    async search(query) {
      const s = searchService();
      if (!s) return [];
      const out = await s.searcher.search({ text: query, k: 6, sites: [], excludeSites: [], categories: [], languages: [], fileTypes: [], homepagesOnly: false, snippets: 'plain' }, s.configured());
      return out.results.map((r) => ({ title: r.title, url: r.url, snippet: r.snippet, ...(r.date ? { date: r.date } : {}) }));
    },
    estimate: (tokensIn, tokensOut) => {
      const m = suggestionSettings(db).model;
      return helperCost(db, { tokensIn, tokensOut }, m === 'helper' ? undefined : m);
    },
  };
}

/** What the cost note beside the switch says. */
export function costNote(db: DB): string {
  const s = suggestionSettings(db);
  const c = helperCost(db, { tokensIn: 3_500, tokensOut: 1_000 }, s.model === 'helper' ? undefined : s.model);
  const cap = `$${s.capUsd.toFixed(2)}`;
  const who = s.model === 'helper' && c.model === 'auto' ? 'your helper model (Automatic)' : c.label;
  if (!c.priced) return `One question to ${who} each pass, on your plan’s usage; a pass never costs more than ${cap} where a price is known, and a day with nothing to say asks nothing.`;
  if (c.usd === 0) return `One question to ${who} on this computer each pass: no cost. A day with nothing to say asks nothing.`;
  return `About ${c.usd !== undefined && c.usd < 0.01 ? 'less than $0.01' : `$${(c.usd ?? 0).toFixed(2)}`} a pass with ${who}, never more than ${cap}; a day with nothing to say asks nothing.`;
}

export function suggestionsState(d: Deps, now = Date.now()): SuggestionsState {
  refreshTasks(d, now);
  const settings = suggestionSettings(d.db);
  return {
    settings,
    items: activeCards(d.db, now).map((card) => {
      if (!card.session) return card;
      const linked = d.sessions.summary(card.session);
      if (!linked || linked.extra?.confidential) {
        delete card.session;
        if (card.completion?.path?.startsWith('/s/')) delete card.completion.path;
      }
      return card;
    }),
    stats: kindStats(d.db),
    last: lastPass(d.db),
    offer: !settings.on && !offerDeclined(d.db),
    running,
    costNote: costNote(d.db),
  };
}

/** Runs a pass now (a second one while one runs is refused). */
export async function runNow(d: Deps, trigger: PassInfo['trigger']) {
  if (running) throw new HttpError(409, 'A pass is already running');
  const since = trigger === 'activity' ? (lastPass(d.db)?.at ?? Date.now() - 3 * 3_600_000) : undefined;
  const r = await runPass(passDeps(d, Date.now, since), trigger);
  d.broadcast({ t: 'feature', id: 'suggestions', data: { changed: true } });
  return r;
}

async function tick() {
  if (!deps || running) return;
  try {
    if (refreshTasks(deps)) deps.broadcast({ t: 'feature', id: 'suggestions', data: { changed: true } });
    const trigger = passDue({ settings: suggestionSettings(deps.db), now: Date.now(), last: lastPass(deps.db), visits: visitsOf(deps.db) });
    if (trigger) await runNow(deps, trigger);
  } catch (e) {
    console.error(`[suggestions] pass: ${(e as Error).message}`);
  }
}

export const suggestions: Feature = {
  id: 'suggestions',
  routes(d) {
    suggestionTables(d.db);
    d.app.get('/api/suggestions', async () => suggestionsState(d));
    d.app.get('/api/suggestions/settings', async () => suggestionSettings(d.db));
    d.app.put('/api/suggestions/settings', async (req) => {
      const was = suggestionSettings(d.db);
      const next = setSuggestionSettings(d.db, req.body, (id) => !!customModel(id));
      // Turning suggestions on answers the offer. Existing tasks remain available.
      if (next.on && !was.on) answerOffer(d.db, 'accepted');
      d.broadcast({ t: 'feature', id: 'suggestions', data: { changed: true } });
      return next;
    });
    d.app.get('/api/suggestions/stats', async () => ({ stats: kindStats(d.db), last: lastPass(d.db) }));
    d.app.post('/api/suggestions/run', async () => {
      if (!suggestionSettings(d.db).on) throw new HttpError(400, 'Suggestions are off: turn them on in Settings → Inbox first.');
      return runNow(d, 'manual');
    });
    d.app.post('/api/suggestions/offer', async (req) => {
      const answer = (req.body as { answer?: unknown } | null)?.answer;
      answerOffer(d.db, answer);
      if (answer === 'accepted') setSuggestionSettings(d.db, { on: true });
      d.broadcast({ t: 'feature', id: 'suggestions', data: { changed: true } });
      return suggestionsState(d);
    });
    d.app.post('/api/suggestions/:id/act', async (req) => {
      const b = (req.body ?? {}) as { action?: unknown; until?: unknown; reason?: unknown };
      const id = (req.params as { id: string }).id;
      if (isDelegating(id)) throw new HttpError(409, 'Delegation is in progress.');
      const card = answerCard(d.db, id, b, Date.now());
      d.broadcast({ t: 'feature', id: 'suggestions', data: { changed: true } });
      return { card };
    });
  },
  start(d) {
    deps = d;
    tidy(d.db, Date.now());
    timer = setInterval(() => void tick(), TICK_MS);
    timer.unref();
  },
  stop() {
    if (timer) clearInterval(timer);
    timer = null;
    deps = null;
  },
};
