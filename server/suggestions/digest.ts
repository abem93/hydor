// The digest a suggestion pass starts from, worked out in code with no model: what in the app's own records looks unfinished,
// changed, or promised. Each item is a short line with an id ("s3") that the model refers to, and the way back to what it is
// about (the page, the folder, the project); the model never writes a path, so a card can only point at something here.
//
// Left out, always: confidential sessions (and the jobs and runs they started), sessions of subagents, runs of apps and
// scheduled tasks (their own tasks tell of them), archived and hidden sessions. Nothing from the browser is read at all, so
// private tabs cannot appear. What was suggested within the last 30 days is not offered again.
import type { SuggestionKind } from '../../shared/suggestions.ts';
import type { DB } from '../db.ts';
import { parseExtra } from '../sessionExtra.ts';
import { suggestedSources } from './store.ts';

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const enc = encodeURIComponent;

export interface DigestItem {
  /** What the model refers to: s1, r2, j3, t4, p5, m6, q7. */
  id: string;
  /** What the card is about, for telling it from one made before. */
  source: string;
  /** The kinds a card from this item may be. */
  hint: SuggestionKind[];
  /** One or two lines for the model. */
  text: string;
  path?: string;
  cwd?: string;
  space?: string;
  /** When it happened: the more recent come first when the digest is cut to fit. */
  at: number;
  /** How much it matters, 0 to 3: what is cut first when the digest is too long. */
  weight: number;
  /** Short, attributable excerpts; paths are Hydor routes and links are verified source URLs. */
  evidence?: { text: string; at: number; path?: string; link?: string }[];
  /** This item contains data from an opted-in connected source. */
  connected?: boolean;
}

export interface Digest {
  now: number;
  items: DigestItem[];
}

export interface DigestSources {
  db: DB;
  now: number;
  /** The pending to-dos of a session, from its transcript, when it left some. */
  todos?: (key: string) => Promise<string[]> | string[];
  /** The projects, to say which one a session belongs to and to search for news about. */
  spaces?: { id: string; name: string; folder: string }[];
  /** How far back sessions and runs are looked at. */
  days?: number;
}

const has = (db: DB, table: string) => !!db.prepare(`select 1 from sqlite_master where type = 'table' and name = ?`).get(table);
const parse = <T>(s: string | null | undefined): T | undefined => {
  if (!s) return undefined;
  try {
    return JSON.parse(s) as T;
  } catch {
    return undefined;
  }
};
const clip = (s: string, n: number) => {
  const t = s.replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n - 1)}…` : t;
};
/** Words people use for what they will do later. */
const REMINDER = /\b(remind me|remember to|i['’]ll (?:check|do|look|get back|finish|send|review|call|try)|i will (?:check|do|look|get back|finish|send|review|call|try)|after the deadline|before the deadline|get back to (?:this|it)|come back to (?:this|it)|on (?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)|next (?:week|month|monday|tuesday|wednesday|thursday|friday)|tomorrow)\b/i;
/** Notes about plans and dates. */
const PLAN = /\b(deadline|due (?:on|by|date)|remind|tomorrow|next (?:week|month)|monday|tuesday|wednesday|thursday|friday|plans? to|will (?:check|finish|submit|send|call|review|decide)|by the end of|submission|camera.?ready|\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*|\d{4}-\d{2}-\d{2})\b/i;

const sentenceWith = (text: string, re: RegExp): string | undefined => {
  for (const s of text.split(/(?<=[.!?\n])\s+/)) if (re.test(s)) return clip(s, 200);
  return undefined;
};

/** The sentence of a message that says what the person will do later, or nothing. */
export const reminderIn = (text: string): string | undefined => sentenceWith(text, REMINDER);

/** Whether a session (by its key) is confidential, from its stored settings. */
function confidentialKeys(db: DB): Set<string> {
  const out = new Set<string>();
  for (const r of db.prepare(`select key, extra from app_sessions where extra like '%confidential%'`).all() as { key: string; extra: string | null }[]) if (parseExtra(r.extra).confidential === true) out.add(r.key);
  return out;
}

interface SessionRow {
  key: string;
  a_cwd: string | null;
  a_title: string | null;
  a_first: string | null;
  extra: string | null;
  ended: string | null;
  ended_at: number | null;
  end_line: string | null;
  worktree: string | null;
  pr: string | null;
  title: string | null;
  cwd: string | null;
  first_prompt: string | null;
  last_prompt: string | null;
  updated_at: number | null;
  a_updated: number | null;
  files_changed: number | null;
}

/** Builds the digest. Nothing here calls a model, the network or another program. */
export async function buildDigest(src: DigestSources): Promise<Digest> {
  const { db, now } = src;
  const since = now - (src.days ?? 14) * DAY;
  const secret = confidentialKeys(db);
  const known = suggestedSources(db, now);
  const items: DigestItem[] = [];
  const n: Record<string, number> = {};
  const add = (letter: string, it: Omit<DigestItem, 'id'>) => {
    if (known.has(it.source)) return;
    n[letter] = (n[letter] ?? 0) + 1;
    items.push({ ...it, id: `${letter}${n[letter]}` });
  };

  // Sessions: how each ended, what it left open, a branch without a pull request, what the person said they would do.
  const own = [has(db, 'task_runs') ? 'and not exists (select 1 from task_runs r where r.key = a.key)' : '', has(db, 'app_runs') ? 'and not exists (select 1 from app_runs x where x.key = a.key)' : ''].join(' ');
  const rows = db
    .prepare(
      `select a.key, a.cwd as a_cwd, a.title as a_title, a.first_prompt as a_first, a.extra, a.ended, a.ended_at, a.end_line, a.worktree, a.pr,
         s.title, s.cwd, s.first_prompt, s.last_prompt, s.updated_at, a.updated_at as a_updated, s.files_changed
       from app_sessions a left join sessions s on s.key = a.key
       where coalesce(a.archived, 0) = 0 and coalesce(s.hidden, 0) = 0 and s.parent_key is null
         and coalesce(a.ended_at, s.updated_at, a.updated_at, 0) > ? ${own}
       order by coalesce(a.ended_at, s.updated_at, a.updated_at) desc limit 120`,
    )
    .all(since) as SessionRow[];
  const spaceOf = (extra: ReturnType<typeof parseExtra>, cwd?: string) => {
    const id = typeof extra.space === 'string' ? extra.space : undefined;
    if (id && src.spaces?.some((s) => s.id === id)) return id;
    return cwd ? src.spaces?.find((s) => cwd === s.folder || cwd.startsWith(`${s.folder.replace(/[\\/]+$/, '')}/`))?.id : undefined;
  };
  const recent = new Map<string, string[]>();
  let todoLooks = 0;
  for (const r of rows) {
    if (secret.has(r.key)) continue;
    const extra = parseExtra(r.extra);
    if (extra.confidential === true || extra.parent) continue;
    const title = clip(r.a_title || r.title || r.first_prompt || r.a_first || 'A session', 90);
    const cwd = r.cwd ?? r.a_cwd ?? undefined;
    const space = spaceOf(extra, cwd);
    const at = r.ended_at ?? r.updated_at ?? r.a_updated ?? now;
    const path = `/s/${enc(r.key)}`;
    const where = { path, ...(cwd ? { cwd } : {}), ...(space ? { space } : {}), at };
    if (space) recent.set(space, [...(recent.get(space) ?? []), title].slice(0, 4));
    const ago = `${Math.max(1, Math.round((now - at) / HOUR))} h ago`;
    if (r.ended === 'failed') add('s', { ...where, source: `session:${r.key}:failed:${r.ended_at ?? ''}`, hint: ['pickup'], weight: 3, text: `Session "${title}": its last turn failed (${ago})${r.end_line ? `: ${clip(r.end_line, 140)}` : ''}` });
    else if (r.ended === 'done' && r.end_line && /\?\s*$/.test(r.end_line.trim()))
      add('s', { ...where, source: `session:${r.key}:question:${r.ended_at ?? ''}`, hint: ['pickup'], weight: 3, text: `Session "${title}" ended on a question (${ago}): ${clip(r.end_line, 160)}` });
    else if (r.ended === 'done' && src.todos && todoLooks < 8 && now - at < 7 * DAY) {
      todoLooks++;
      const left = (await src.todos(r.key)).filter((t) => t.trim());
      if (left.length) add('s', { ...where, source: `session:${r.key}:todos:${left.length}:${r.ended_at ?? ''}`, hint: ['pickup'], weight: 2, text: `Session "${title}" ended with ${left.length} to-do${left.length === 1 ? '' : 's'} undone (${ago}): ${left.slice(0, 3).map((t) => clip(t, 70)).join('; ')}` });
    }
    const wt = parse<{ branch?: string; base?: string }>(r.worktree);
    const pr = parse<{ url?: string; number?: number; title?: string; state?: string; checks?: string; updatedAt?: number }>(r.pr);
    if (wt?.branch && !pr && (r.files_changed ?? 0) > 0)
      add('s', { ...where, source: `session:${r.key}:branch:${wt.branch}`, hint: ['pickup'], weight: 2, text: `Session "${title}": branch ${wt.branch} has changes and no pull request yet (${ago})` });
    if (pr && pr.state !== 'merged' && pr.state !== 'closed' && pr.checks === 'failure')
      add('p', { ...where, source: `pr:${r.key}:${pr.number}:failing`, hint: ['heads-up', 'pickup'], weight: 3, text: `Pull request #${pr.number} "${clip(pr.title ?? '', 80)}" of session "${title}": its checks are failing` });
    else if (pr?.state === 'merged' && (pr.updatedAt ?? 0) > now - 2 * DAY)
      add('p', { ...where, source: `pr:${r.key}:${pr.number}:merged`, hint: ['heads-up'], weight: 1, text: `Pull request #${pr.number} "${clip(pr.title ?? '', 80)}" of session "${title}" was merged` });
    for (const text of [r.last_prompt, r.first_prompt]) {
      const said = text ? reminderIn(text) : undefined;
      if (said) {
        add('q', { ...where, source: `session:${r.key}:said:${said.slice(0, 60)}`, hint: ['reminder'], weight: 2, text: `In session "${title}" you wrote: "${said}"` });
        break;
      }
    }
  }

  // Runs in Experiments that ended lately.
  if (has(db, 'exp_runs')) {
    const runs = db.prepare(`select id, name, grp, status, cwd, ended_at, spec, info from exp_runs where ended_at > ? and status in ('done', 'failed', 'lost') order by ended_at desc limit 12`).all(now - 3 * DAY) as {
      id: string;
      name: string | null;
      grp: string | null;
      status: string;
      cwd: string;
      ended_at: number;
      spec: string;
      info: string | null;
    }[];
    for (const r of runs) {
      type Provenance = { session?: string; startedBy?: { session?: string; for?: string }; confidential?: boolean };
      const spec = parse<Provenance>(r.spec);
      const info = parse<Provenance>(r.info);
      if ([info, spec].some(data => data?.confidential === true ||
        [data?.session, data?.startedBy?.session, data?.startedBy?.for].some(key => key && secret.has(key)))) continue;
      const failed = r.status !== 'done';
      add('r', {
        source: `run:${r.id}:${r.status}`,
        hint: ['heads-up'],
        weight: failed ? 3 : 2,
        at: r.ended_at,
        path: `/experiments/${enc(r.id)}`,
        cwd: r.cwd,
        text: `Experiment run "${clip(r.name || r.id, 60)}"${r.grp ? ` (${clip(r.grp, 40)})` : ''} ${failed ? (r.status === 'lost' ? 'was lost' : 'failed') : 'finished'} ${Math.max(1, Math.round((now - r.ended_at) / HOUR))} h ago`,
      });
    }
  }

  // Jobs that ended lately.
  if (has(db, 'bg_jobs')) {
    const jobs = db.prepare(`select id, state, name, cwd, ended_at, data from bg_jobs where mine = 1 and hidden = 0 and ended_at > ? and state in ('done', 'failed') order by ended_at desc limit 12`).all(now - 2 * DAY) as {
      id: string;
      state: string;
      name: string;
      cwd: string | null;
      ended_at: number;
      data: string;
    }[];
    for (const j of jobs) {
      const data = parse<{ session?: string | { key?: string }; metadata?: { session?: string | { key?: string }; confidential?: boolean }; confidential?: boolean }>(j.data);
      const keys = [data?.session, data?.metadata?.session].map(s => typeof s === 'string' ? s : s?.key);
      if (data?.confidential === true || data?.metadata?.confidential === true || keys.some(by => by && secret.has(by))) continue;
      add('j', {
        source: `job:${j.id}:${j.state}`,
        hint: ['heads-up'],
        weight: j.state === 'failed' ? 3 : 1,
        at: j.ended_at,
        path: '/jobs',
        ...(j.cwd ? { cwd: j.cwd } : {}),
        text: `Job "${clip(j.name, 70)}" ${j.state === 'failed' ? 'failed' : 'finished'} ${Math.max(1, Math.round((now - j.ended_at) / HOUR))} h ago`,
      });
    }
  }

  // Scheduled tasks that failed twice running, and sessions waiting for a usage limit to reset.
  if (has(db, 'tasks')) {
    const cols = new Set((db.prepare('pragma table_info(tasks)').all() as { name: string }[]).map((c) => c.name));
    const extra = cols.has('extra') ? 'extra' : 'null as extra';
    if (cols.has('fails')) {
      const bad = db.prepare(`select id, name, cwd, fails, last_at, paused_reason, target, last_key, ${extra} from tasks where fails >= 2 and coalesce(last_at, 0) > ? order by last_at desc limit 6`).all(now - 7 * DAY) as {
        id: string;
        name: string;
        cwd: string;
        fails: number;
        last_at: number;
        paused_reason: string | null;
        target: string | null;
        last_key: string | null;
        extra: string | null;
      }[];
      for (const t of bad) {
        if (parseExtra(t.extra).confidential === true || [t.target, t.last_key].some(key => key && secret.has(key))) continue;
        add('t', {
          source: `task:${t.id}:${t.last_at}`,
          hint: ['heads-up'],
          weight: 3,
          at: t.last_at,
          path: '/settings?s=tasks',
          cwd: t.cwd,
          text: `Scheduled task "${clip(t.name, 70)}" failed ${t.fails} times running${t.paused_reason ? ` and is paused: ${clip(t.paused_reason, 100)}` : ''}`,
        });
      }
    }
    if (cols.has('resume')) {
      const back = db.prepare(`select id, name, cwd, next_at, target, ${extra} from tasks where resume = 1 and enabled = 1 and next_at > ? and next_at <= ? order by next_at limit 4`).all(now, now + 36 * HOUR) as {
        id: string;
        name: string;
        cwd: string;
        next_at: number;
        target: string | null;
        extra: string | null;
      }[];
      for (const t of back) {
        if (parseExtra(t.extra).confidential === true || (t.target && secret.has(t.target))) continue;
        add('t', {
          source: `resume:${t.id}:${t.next_at}`,
          hint: ['heads-up'],
          weight: 1,
          at: now,
          path: t.target ? `/s/${enc(t.target)}` : '/settings?s=tasks',
          cwd: t.cwd,
          text: `A usage limit resets in about ${Math.max(1, Math.round((t.next_at - now) / HOUR))} h: "${clip(t.name, 70)}" goes on then`,
        });
      }
    }
  }

  // Memory notes about plans and dates.
  if (has(db, 'memory_entries')) {
    const notes = db.prepare(`select id, text, updated_at, session from memory_entries where status = 'active' and updated_at > ? order by updated_at desc limit 80`).all(now - 45 * DAY) as {
      id: number;
      text: string;
      updated_at: number;
      session: string | null;
    }[];
    let kept = 0;
    for (const m of notes) {
      if (kept >= 6) break;
      if (m.session && secret.has(m.session)) continue;
      if (!PLAN.test(m.text)) continue;
      kept++;
      add('m', { source: `note:${m.id}:${m.updated_at}`, hint: ['reminder', 'pickup'], weight: 1, at: m.updated_at, text: `Memory note: "${clip(m.text, 200)}"` });
    }
  }

  // The projects with recent work: what Related cards are about.
  for (const s of src.spaces ?? []) {
    const titles = recent.get(s.id);
    if (titles?.length) add('c', { source: `project:${s.id}`, hint: ['related'], weight: 0, at: now, space: s.id, cwd: s.folder, text: `Project "${clip(s.name, 60)}" (recent work: ${titles.map((t) => clip(t, 60)).join('; ')})` });
  }
  return { now, items };
}

/**
 * The items cut to fit `chars` (about four to a token): the least important and the oldest go first, so a long list of
 * finished jobs never pushes out a failed run. Returns the items in their order of id.
 */
export function fitDigest(items: DigestItem[], chars: number): DigestItem[] {
  const ranked = [...items].sort((a, b) => b.weight - a.weight || b.at - a.at);
  const kept: DigestItem[] = [];
  let used = 0;
  for (const it of ranked) {
    const cost = it.text.length + it.id.length + 4;
    if (used + cost > chars) continue;
    used += cost;
    kept.push(it);
  }
  return kept.sort((a, b) => items.indexOf(a) - items.indexOf(b));
}

/** The digest as the model reads it: one line per item. */
export const renderDigest = (items: DigestItem[]): string => items.map((i) => `[${i.id}] (${i.hint.join('|')}) ${i.text}`).join('\n');
