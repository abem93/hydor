// What suggestions keep (server/suggestions): the settings, the cards, how each was answered (the feedback the next pass
// learns from) and a record of each pass. All in the app's database; nothing leaves the computer except what one pass
// asks the helper model.
import crypto from 'node:crypto';
import {
  DEFAULT_SUGGESTION_SETTINGS,
  FADE_AFTER_MS,
  isSuggestionKind,
  minutesOf,
  SUGGESTION_KINDS,
  type KindStats,
  type PassInfo,
  type Suggestion,
  type SuggestionKind,
  type SuggestionSettings,
  type SuggestionStatus,
} from '../../shared/suggestions.ts';
import { HttpError } from '../auth.ts';
import { kvGet, kvSet, type DB } from '../db.ts';

const SETTINGS = 'suggestions.settings';
const OFFER = 'suggestions.offer';
/** How long a card's source counts as already suggested: it is not suggested again within this. */
export const REMEMBER_MS = 30 * 24 * 60 * 60 * 1000;

const made = new WeakSet<DB>();
export function suggestionTables(db: DB) {
  if (made.has(db)) return;
  db.exec(`
    create table if not exists suggestions (
      id text primary key, kind text not null, title text not null, why text not null, prompt text, cwd text, space text, path text, link text, about text,
      source text not null, status text not null default 'new', snooze_until integer, created_at integer not null, acted_at integer, action text, reason text, pass text
    );
    create index if not exists suggestions_status on suggestions (status, created_at desc);
    create index if not exists suggestions_source on suggestions (source, created_at);
    create table if not exists suggestion_passes (
      id text primary key, at integer not null, trigger text not null, made integer not null, cost_usd real not null default 0, asked integer not null default 0, note text
    );
  `);
  const columns = new Set((db.prepare('pragma table_info(suggestions)').all() as { name: string }[]).map((c) => c.name));
  for (const name of ['evidence', 'questions', 'session', 'rule', 'attention', 'completion']) {
    if (!columns.has(name)) db.exec(`alter table suggestions add column ${name} text`);
  }
  made.add(db);
}

// ---- settings --------------------------------------------------------------------------------------------------------

export function suggestionSettings(db: DB): SuggestionSettings {
  let v: Partial<SuggestionSettings> = {};
  try {
    const x = JSON.parse(kvGet(db, SETTINGS) ?? '{}');
    if (x && typeof x === 'object' && !Array.isArray(x)) v = x;
  } catch {}
  const d = DEFAULT_SUGGESTION_SETTINGS;
  const kinds = Array.isArray(v.kinds) ? SUGGESTION_KINDS.filter((k) => v.kinds!.includes(k)) : d.kinds;
  return {
    on: v.on === true,
    continuous: v.continuous === true,
    connected: v.connected === true,
    time: typeof v.time === 'string' && minutesOf(v.time) !== null ? v.time : d.time,
    kinds,
    model: typeof v.model === 'string' && v.model ? v.model : d.model,
    capUsd: typeof v.capUsd === 'number' && Number.isFinite(v.capUsd) && v.capUsd >= 0.01 && v.capUsd <= 20 ? Math.round(v.capUsd * 100) / 100 : d.capUsd,
  };
}

/** Changes any of the settings; a 400 with a sentence, and nothing changed, when one is not valid. `knownModel` says whether a model id is one of Custom's. */
export function setSuggestionSettings(db: DB, patch: unknown, knownModel: (id: string) => boolean = () => true): SuggestionSettings {
  if (!patch || typeof patch !== 'object' || Array.isArray(patch)) throw new HttpError(400, 'Send on, time, kinds, model or capUsd.');
  const p = patch as Record<string, unknown>;
  const cur = suggestionSettings(db);
  const next = { ...cur };
  if (p.on !== undefined) {
    if (typeof p.on !== 'boolean') throw new HttpError(400, 'on: true to turn suggestions on, false to turn them off.');
    next.on = p.on;
  }
  for (const flag of ['continuous', 'connected'] as const) {
    if (p[flag] === undefined) continue;
    if (typeof p[flag] !== 'boolean') throw new HttpError(400, `${flag}: true or false`);
    next[flag] = p[flag];
  }
  if (p.time !== undefined) {
    if (typeof p.time !== 'string' || minutesOf(p.time) === null) throw new HttpError(400, 'time: the morning pass’s time of day, like "08:00".');
    const m = minutesOf(p.time)!;
    next.time = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  }
  if (p.kinds !== undefined) {
    if (!Array.isArray(p.kinds) || p.kinds.some((k) => !isSuggestionKind(k))) throw new HttpError(400, `kinds: a list of ${SUGGESTION_KINDS.join(', ')}.`);
    next.kinds = SUGGESTION_KINDS.filter((k) => (p.kinds as unknown[]).includes(k));
  }
  if (p.model !== undefined) {
    if (typeof p.model !== 'string' || !p.model || (p.model !== 'helper' && !knownModel(p.model))) throw new HttpError(400, 'model: "helper", or the id of one of Custom’s models (Settings → Models).');
    next.model = p.model;
  }
  if (p.capUsd !== undefined) {
    if (typeof p.capUsd !== 'number' || !Number.isFinite(p.capUsd) || p.capUsd < 0.01 || p.capUsd > 20) throw new HttpError(400, 'capUsd: the most a pass may cost, from 0.01 to 20 US dollars.');
    next.capUsd = Math.round(p.capUsd * 100) / 100;
  }
  kvSet(db, SETTINGS, JSON.stringify(next));
  return next;
}

/** Whether Suggestions were offered and turned down already (the Inbox asks once). */
export const offerDeclined = (db: DB) => kvGet(db, OFFER) === 'declined';
export function answerOffer(db: DB, answer: unknown) {
  if (answer !== 'declined' && answer !== 'accepted') throw new HttpError(400, 'answer: "accepted" or "declined".');
  kvSet(db, OFFER, answer);
}

// ---- cards -----------------------------------------------------------------------------------------------------------

interface Row {
  id: string;
  kind: string;
  title: string;
  why: string;
  prompt: string | null;
  cwd: string | null;
  space: string | null;
  path: string | null;
  link: string | null;
  about: string | null;
  source: string;
  evidence: string | null;
  questions: string | null;
  session: string | null;
  rule: Suggestion['rule'] | null;
  attention: string | null;
  completion: string | null;
  status: SuggestionStatus;
  snooze_until: number | null;
  created_at: number;
  acted_at: number | null;
  action: string | null;
  reason: string | null;
}

const view = (r: Row): Suggestion => ({
  id: r.id,
  kind: r.kind as SuggestionKind,
  title: r.title,
  why: r.why,
  ...(r.prompt ? { prompt: r.prompt } : {}),
  ...(r.cwd ? { cwd: r.cwd } : {}),
  ...(r.space ? { space: r.space } : {}),
  ...(r.path ? { path: r.path } : {}),
  ...(r.link ? { link: r.link } : {}),
  ...(r.about ? { about: r.about } : {}),
  status: r.status,
  ...(r.evidence ? { evidence: JSON.parse(r.evidence) } : {}),
  ...(r.questions ? { questions: JSON.parse(r.questions) } : {}),
  ...(r.session ? { session: r.session } : {}),
  ...(r.rule ? { rule: r.rule } : {}),
  ...(r.attention ? { attention: r.attention } : {}),
  ...(r.completion ? { completion: JSON.parse(r.completion), completedAt: r.acted_at ?? undefined } : {}),
  at: r.created_at,
  ...(r.snooze_until ? { snoozeUntil: r.snooze_until } : {}),
});

/** A card to keep; `source` says what it is about, so the same thing is not suggested twice. */
export interface NewCard extends Omit<Suggestion, 'id' | 'status' | 'at' | 'snoozeUntil'> {
  source: string;
}

/** Cards left alone for a week fade; snoozed ones whose time came are back. */
export function tidy(db: DB, now: number) {
  suggestionTables(db);
  db.prepare(`update suggestions set status = 'faded' where status in ('new', 'snoozed') and created_at < ?`).run(now - FADE_AFTER_MS);
  db.prepare(`update suggestions set status = 'new', snooze_until = null where status = 'snoozed' and snooze_until <= ?`).run(now);
}

/** Unfinished tasks never expire. Bound the history sent with every refresh. */
export function activeCards(db: DB, now: number): Suggestion[] {
  tidy(db, now);
  const open = db.prepare(`select * from suggestions where status in ('new', 'working', 'attention') order by created_at desc, rowid desc`).all();
  const history = db.prepare(`select * from suggestions where status = 'done' and completion is not null order by acted_at desc limit 50`).all();
  return ([...open, ...history] as Row[]).map(view);
}

export function cardById(db: DB, id: string): Suggestion | null {
  suggestionTables(db);
  const r = db.prepare('select * from suggestions where id = ?').get(id) as Row | undefined;
  return r ? view(r) : null;
}

export function addCards(db: DB, cards: NewCard[], pass: string, now: number): Suggestion[] {
  suggestionTables(db);
  const put = db.prepare(
    `insert into suggestions (id, kind, title, why, prompt, cwd, space, path, link, about, source, status, created_at, pass, evidence, questions) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?, ?, ?)`,
  );
  const out: Suggestion[] = [];
  for (const c of cards) {
    const id = crypto.randomUUID();
    put.run(id, c.kind, c.title, c.why, c.prompt ?? null, c.cwd ?? null, c.space ?? null, c.path ?? null, c.link ?? null, c.about ?? null, c.source, now, pass, c.evidence ? JSON.stringify(c.evidence) : null, c.questions ? JSON.stringify(c.questions) : null);
    out.push(cardById(db, id)!);
  }
  return out;
}

/** The sources suggested within REMEMBER_MS: what a new pass leaves out. */
export function suggestedSources(db: DB, now: number): Set<string> {
  suggestionTables(db);
  return new Set((db.prepare("select source from suggestions where created_at > ? or status in ('working', 'attention')").all(now - REMEMBER_MS) as { source: string }[]).map((r) => r.source));
}

export type CardAction = 'do' | 'open' | 'snooze' | 'dismiss' | 'complete' | 'reopen';
const DAY = 86_400_000;

/** The time a snooze ends: tomorrow at 08:00, next Monday at 08:00, or a given time. */
export function snoozeEnd(now: number, until: unknown): number {
  if (typeof until === 'number' && Number.isFinite(until) && until > now) return Math.min(until, now + 30 * DAY);
  const d = new Date(now);
  d.setHours(8, 0, 0, 0);
  if (until === 'week') {
    d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7));
    return d.getTime();
  }
  if (until === 'tomorrow' || until === undefined) {
    d.setDate(d.getDate() + 1);
    return d.getTime();
  }
  throw new HttpError(400, 'until: "tomorrow", "week", or a time in the future.');
}

/** A draft is only a preview. Finish explicitly or with evidence from the delegated session. */
export function finishCard(db: DB, id: string, proof: NonNullable<Suggestion['completion']>, now: number) {
  db.prepare(`update suggestions set status = 'done', acted_at = ?, action = 'complete', attention = null, completion = ?
    where id = ? and status in ('new', 'working', 'attention')`).run(now, JSON.stringify(proof), id);
}

export function answerCard(db: DB, id: string, a: { action?: unknown; until?: unknown; reason?: unknown }, now: number): Suggestion {
  suggestionTables(db);
  const card = cardById(db, id);
  if (!card) throw new HttpError(404, 'No such suggestion');
  const action = a.action as CardAction;
  if (action === 'do' || action === 'open') return card;
  if (!['snooze', 'dismiss', 'complete', 'reopen'].includes(action)) throw new HttpError(400, 'action: do, open, complete, reopen, snooze or dismiss.');
  if (action === 'complete') {
    if (card.status === 'done') return card;
    if (!['new', 'working', 'attention'].includes(card.status)) throw new HttpError(409, 'This suggestion is no longer active.');
    finishCard(db, id, { text: 'Marked done by you', at: now }, now);
  } else if (action === 'reopen') {
    if (card.status !== 'done') throw new HttpError(409, 'Only completed work can be reopened.');
    // A reopened card must not close itself again on the same signal.
    db.prepare(`update suggestions set status = 'new', acted_at = null, action = null, completion = null,
      attention = null, session = null, rule = null, created_at = ? where id = ?`).run(now, id);
  } else if (card.status !== 'new') {
    throw new HttpError(409, 'This suggestion changed. Refresh the Inbox.');
  } else if (action === 'snooze') {
    db.prepare(`update suggestions set status = 'snoozed', snooze_until = ? where id = ?`).run(snoozeEnd(now, a.until), id);
  } else if (action === 'dismiss') {
    const reason = typeof a.reason === 'string' ? a.reason.replace(/\s+/g, ' ').trim().slice(0, 300) : '';
    db.prepare(`update suggestions set status = 'dismissed', action = 'dismiss', reason = ? where id = ?`).run(reason || null, id);
  }
  return cardById(db, id)!;
}

// ---- what the next pass learns from ---------------------------------------------------------------------------------

export interface Feedback {
  useful: { kind: SuggestionKind; title: string }[];
  notUseful: { kind: SuggestionKind; title: string; reason?: string }[];
  /** Kinds whose cards mostly went unanswered (faded), most ignored first. */
  ignored: SuggestionKind[];
}

/** The latest cards that were acted on, and those marked Not useful with why, for the model to see as examples. */
export function feedback(db: DB, n = 6): Feedback {
  suggestionTables(db);
  const local = "source not like 'mail:%' and source not like 'calendar:%' and source not like 'app-run:%'";
  const useful = db.prepare(`select kind, title from suggestions where status = 'done' and completion is not null and ${local} order by acted_at desc limit ?`).all(n) as { kind: SuggestionKind; title: string }[];
  const notUseful = db.prepare(`select kind, title, reason from suggestions where status = 'dismissed' and ${local} order by created_at desc limit ?`).all(n) as { kind: SuggestionKind; title: string; reason: string | null }[];
  const faded = db.prepare(`select kind, count(*) as n from suggestions where status = 'faded' group by kind order by n desc`).all() as { kind: SuggestionKind; n: number }[];
  return {
    useful,
    notUseful: notUseful.map((r) => ({ kind: r.kind, title: r.title, ...(r.reason ? { reason: r.reason } : {}) })),
    ignored: faded.filter((f) => f.n >= 3).map((f) => f.kind),
  };
}

/** The acted-on rate of each kind, over the cards ever shown (a card is shown from the pass that made it). */
export function kindStats(db: DB): KindStats[] {
  suggestionTables(db);
  const rows = db
    .prepare(`select kind, count(*) as shown, sum(case when status = 'done' and completion is not null then 1 else 0 end) as acted, sum(case when status = 'dismissed' then 1 else 0 end) as dismissed from suggestions group by kind`)
    .all() as { kind: SuggestionKind; shown: number; acted: number; dismissed: number }[];
  return SUGGESTION_KINDS.map((kind) => {
    const r = rows.find((x) => x.kind === kind);
    const shown = r?.shown ?? 0;
    const acted = r?.acted ?? 0;
    return { kind, shown, acted, dismissed: r?.dismissed ?? 0, rate: shown ? acted / shown : null };
  });
}

// ---- passes ----------------------------------------------------------------------------------------------------------

export function recordPass(db: DB, p: PassInfo) {
  suggestionTables(db);
  db.prepare('insert into suggestion_passes (id, at, trigger, made, cost_usd, asked, note) values (?, ?, ?, ?, ?, ?, ?)').run(p.id, p.at, p.trigger, p.made, p.costUsd, p.asked ? 1 : 0, p.note ?? null);
}

export function lastPass(db: DB): PassInfo | undefined {
  suggestionTables(db);
  const r = db.prepare('select * from suggestion_passes order by at desc limit 1').get() as { id: string; at: number; trigger: PassInfo['trigger']; made: number; cost_usd: number; asked: number; note: string | null } | undefined;
  return r ? { id: r.id, at: r.at, trigger: r.trigger, made: r.made, costUsd: r.cost_usd, asked: !!r.asked, ...(r.note ? { note: r.note } : {}) } : undefined;
}

/** When the latest pass of the given triggers ran (0 for none). */
export function lastPassAt(db: DB): number {
  return lastPass(db)?.at ?? 0;
}
