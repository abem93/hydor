// Activity stats: per-hour rows from the indexer, grouped into the viewer's local
// days, ISO weeks, months or years; for every agent or one (each ACP agent by name: Custom, Gemini CLI…),
// and every model or one. The totals and breakdowns cover the whole window, or one period of it: the page asks
// for the one that holds now (today, this week…), compared with the period before up to the same point.
import { ACP_PRESETS, acpAgents, CONSOLE_ID } from './agents/acp.ts';
import { rateFor } from './prices.ts';
import { ACTIVE_ACP, sessionFacts } from './sessionFacts.ts';
import { allSpaces } from './spaces/index.ts';
import type { Agent, ModelUsage, ProjectUsage, PullRequestInfo, PullRequestStats, StatsBucket, StatsGranularity, StatsResponse, StatsTotals, StatsUsageRow } from '../shared/types.ts';
import type { DB } from './db.ts';

interface Row {
  key: string;
  root: string;
  agent: Agent;
  hour: number;
  prompts: number;
  turns: number;
  messages: number;
  tool_calls: number;
  commands: number;
  file_edits: number;
  lines_added: number;
  lines_removed: number;
  tokens_in: number;
  tokens_cached: number;
  tokens_out: number;
  gen_ms: number;
  work_ms: number;
  typed: number;
}

const DEFAULT_COUNT: Record<StatsGranularity, number> = { day: 30, week: 26, month: 12, year: 10 };
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function emptyTotals(): StatsTotals {
  return {
    sessions: 0,
    prompts: 0,
    turns: 0,
    messages: 0,
    toolCalls: 0,
    commands: 0,
    fileEdits: 0,
    linesAdded: 0,
    linesRemoved: 0,
    tokensIn: 0,
    tokensCached: 0,
    tokensOut: 0,
    genMs: 0,
    workMs: 0,
    typed: 0,
  };
}

function add(t: StatsTotals, r: Row, cost = 0) {
  if (cost) t.cost = (t.cost ?? 0) + cost;
  t.prompts += r.prompts;
  t.turns += r.turns;
  t.messages += r.messages;
  t.toolCalls += r.tool_calls;
  t.commands += r.commands;
  t.fileEdits += r.file_edits;
  t.linesAdded += r.lines_added;
  t.linesRemoved += r.lines_removed;
  t.tokensIn += r.tokens_in;
  t.tokensCached += r.tokens_cached;
  t.tokensOut += r.tokens_out;
  t.genMs += r.gen_ms;
  t.workMs += r.work_ms;
  t.typed += r.typed;
}

/** A cost of zero is meaningful. An unknown model keeps its null cost at every level. */
function addModelUsage(t: ModelUsage | StatsUsageRow, r: Row, cost: number) {
  t.prompts = (t.prompts ?? 0) + r.prompts;
  t.tokensIn += r.tokens_in;
  t.tokensCached += r.tokens_cached;
  t.tokensOut += r.tokens_out;
  if (t.cost !== null) t.cost += cost;
}

/** Local calendar date and hour (y, m 1-12, d, h 0-23) of an instant in `tz`. */
function localDate(fmt: Intl.DateTimeFormat, ms: number): [number, number, number, number] {
  let y = 0;
  let m = 0;
  let d = 0;
  let h = 0;
  for (const p of fmt.formatToParts(ms)) {
    if (p.type === 'year') y = Number(p.value);
    else if (p.type === 'month') m = Number(p.value);
    else if (p.type === 'day') d = Number(p.value);
    else if (p.type === 'hour') h = Number(p.value) % 24;
  }
  return [y, m, d, h];
}

const dateFormat = (timeZone: string) => new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23' });

const pad = (n: number) => String(n).padStart(2, '0');

/** Calendar arithmetic on plain dates (UTC midnight stands in for a local date). */
function civil(y: number, m: number, d: number) {
  return Date.UTC(y, m - 1, d);
}

function keyFor(g: StatsGranularity, y: number, m: number, d: number): string {
  if (g === 'year') return String(y);
  if (g === 'month') return `${y}-${pad(m)}`;
  if (g === 'day') return `${y}-${pad(m)}-${pad(d)}`;
  // ISO week: the Monday of the week.
  const t = civil(y, m, d);
  const dow = (new Date(t).getUTCDay() + 6) % 7;
  const mon = new Date(t - dow * 86400_000);
  return `${mon.getUTCFullYear()}-${pad(mon.getUTCMonth() + 1)}-${pad(mon.getUTCDate())}`;
}

function labelFor(g: StatsGranularity, key: string): string {
  const [y, m, d] = key.split('-').map(Number);
  if (g === 'year') return key;
  if (g === 'month') return `${MONTHS[m - 1]} ${y}`;
  return `${MONTHS[m - 1]} ${d}`;
}

/** Bucket keys, oldest first, ending with the bucket that holds `now`. */
function bucketKeys(g: StatsGranularity, n: number, today: [number, number, number], firstYear: number): string[] {
  const [y, m, d] = today;
  const keys: string[] = [];
  if (g === 'year') {
    for (let yy = Math.min(firstYear, y); yy <= y; yy++) keys.push(String(yy));
    return keys.slice(-Math.max(n, 1));
  }
  if (g === 'month') {
    for (let i = n - 1; i >= 0; i--) {
      const dt = new Date(Date.UTC(y, m - 1 - i, 1));
      keys.push(`${dt.getUTCFullYear()}-${pad(dt.getUTCMonth() + 1)}`);
    }
    return keys;
  }
  const step = g === 'week' ? 7 : 1;
  const anchor = civil(y, m, d);
  for (let i = n - 1; i >= 0; i--) {
    const dt = new Date(anchor - i * step * 86400_000);
    keys.push(keyFor(g, dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate()));
  }
  return [...new Set(keys)];
}

function keyStart(g: StatsGranularity, key: string): number {
  const [y, m, d] = key.split('-').map(Number);
  if (g === 'year') return civil(y, 1, 1);
  if (g === 'month') return civil(y, m, 1);
  return civil(y, m, d);
}

/** A period's key as the buckets name it ("2026", "2026-11", "2026-11-18"; any day of a week names its Monday), or null. */
export function periodKey(g: StatsGranularity, s: string): string | null {
  const match = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(s.trim());
  if (!match) return null;
  const [y, m, d] = [Number(match[1]), Number(match[2] ?? 0), Number(match[3] ?? 0)];
  if (g === 'year') return m ? null : String(y);
  if (m < 1 || m > 12) return null;
  if (g === 'month') return d ? null : `${y}-${pad(m)}`;
  const t = new Date(civil(y, m, d));
  if (!d || t.getUTCMonth() + 1 !== m || t.getUTCDate() !== d) return null;
  return keyFor(g, y, m, d);
}

/** The key of the period just before. */
function prevKeyOf(g: StatsGranularity, key: string): string {
  const [y, m, d] = key.split('-').map(Number);
  if (g === 'year') return String(y - 1);
  if (g === 'month') return m === 1 ? `${y - 1}-12` : `${y}-${pad(m - 1)}`;
  const t = new Date(civil(y, m, d) - (g === 'week' ? 7 : 1) * 86400_000);
  return keyFor(g, t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
}

/** Local hours from the start of a period to an hour in it: how far into it the hour is. */
function hoursInto(g: StatsGranularity, key: string, y: number, m: number, d: number, h: number): number {
  return Math.round((civil(y, m, d) - keyStart(g, key)) / 86400_000) * 24 + h;
}

/** An agent's name in the stats: Claude Code, Codex, or an ACP agent's ("acp:console" is Custom). */
function agentName(db: DB, id: string): string {
  if (id === 'claude') return 'Claude Code';
  if (id === 'codex') return 'Codex';
  const acp = id.startsWith('acp:') ? id.slice(4) : '';
  if (!acp || acp === '?') return 'Other agents';
  if (acp === CONSOLE_ID) return 'Custom';
  return [...acpAgents(db), ...ACP_PRESETS].find((a) => a.id === acp)?.name ?? acp;
}


const median = (xs: number[]): number | null => {
  if (!xs.length) return null;
  const v = [...xs].sort((a, b) => a - b);
  const m = v.length >> 1;
  return v.length % 2 ? v[m] : Math.round((v[m - 1] + v[m]) / 2);
};

/** The pull requests of sessions (the app's own links to them) as stats counts them: only those the host dated when the app read them. */
function pullRequestStats(opened: number[], ended: { at: number; merged: boolean; ms?: number }[]): PullRequestStats {
  const merged = ended.filter((e) => e.merged);
  return {
    opened: opened.length,
    merged: merged.length,
    closed: ended.length - merged.length,
    mergedShare: ended.length ? merged.length / ended.length : null,
    medianMergeMs: median(merged.flatMap((e) => (e.ms != null ? [e.ms] : []))),
  };
}

/**
 * `period`: "current" (the period that holds now) or a period's key (periodKey) makes the totals, the breakdowns and
 * `previous` cover that period alone rather than the whole window; `previous` is then the period before it, up to the
 * same point while the period is still running (Monday to Wednesday 15:00 of last week, on a Wednesday at 15:00).
 * `now` is for tests.
 */
export function computeStats(db: DB, q: { granularity: StatsGranularity; tz?: string; agent?: string; model?: string; project?: string; count?: number; period?: string; now?: number }): StatsResponse {
  const g = q.granularity;
  let tz = q.tz || 'UTC';
  let fmt: Intl.DateTimeFormat;
  try {
    fmt = dateFormat(tz);
  } catch {
    tz = 'UTC';
    fmt = dateFormat(tz);
  }
  // All agents, one kind (claude, codex, acp), or one ACP agent (acp:console is Custom).
  const agent = q.agent === 'claude' || q.agent === 'codex' || q.agent === 'acp' || /^acp:(?:[\w.-]{1,64}|\?)$/.test(q.agent ?? '') ? q.agent! : 'all';
  const kind = agent.startsWith('acp') ? 'acp' : agent;
  const onlyModel = q.model?.trim() || undefined;
  // One project's sessions: its id, or "none" for the sessions in no project.
  const onlyProject = q.project?.trim() || undefined;
  const n = Math.max(1, Math.min(q.count ?? DEFAULT_COUNT[g], 400));
  const now = q.now ?? Date.now();
  const [ty, tm, td, th] = localDate(fmt, now);
  const today: [number, number, number] = [ty, tm, td];
  // The one period asked for, and the one before it (to the same point while it runs).
  const nowKey = keyFor(g, ty, tm, td);
  const pKey = q.period === 'current' ? nowKey : q.period ? periodKey(g, q.period) : null;
  const pPrev = pKey ? prevKeyOf(g, pKey) : null;
  const running = pKey === nowKey;
  const nowInto = hoursInto(g, nowKey, ty, tm, td, th);

  const first = db.prepare('select min(hour) as h from activity').get() as { h: number | null };
  const firstYear = first.h != null ? localDate(fmt, first.h * 3_600_000)[0] : today[0];
  // When each agent's history starts (Claude Code deletes its conversations after 30 days).
  const firstByAgent: Partial<Record<Agent, number>> = {};
  for (const r of db.prepare('select agent, min(hour) as h from activity group by agent').all() as { agent: Agent; h: number }[]) firstByAgent[r.agent] = r.h * 3_600_000;

  // Current window plus the same number of buckets before it, for the comparison.
  const all = bucketKeys(g, n * 2, today, g === 'year' ? firstYear - n : firstYear);
  let keys = g === 'year' ? bucketKeys(g, n, today, firstYear) : all.slice(-n);
  // Months start where the history does, rather than with a run of empty ones.
  if (g === 'month' && first.h != null && !q.count) {
    const [fy, fm] = localDate(fmt, first.h * 3_600_000);
    const firstKey = keyFor(g, fy, fm, 1);
    if (firstKey > keys[0]) keys = keys.filter((k) => k >= firstKey);
  }
  const prevKeys = new Set(g === 'year' ? [] : all.slice(0, all.length - keys.length));
  const startKey = g === 'year' ? keys[0] : all[0];
  // From the window's start, or the start of the period before the one asked for when that is earlier.
  const from = Math.min(keyStart(g, startKey), pPrev ? keyStart(g, pPrev) : Infinity);
  // Two days of slack either side of the local-midnight boundary.
  const fromHour = Math.floor((from - 2 * 86400_000) / 3_600_000);

  const { cwdOf, modelOf } = sessionFacts(db);
  // Which project each session belongs to: its own record's, else its lead's (a subagent's); an unknown project counts as none.
  const knownProjects = new Map(allSpaces(db).map((s) => [s.id, s.name] as const));
  const spaceOf = new Map<string, string>();
  for (const r of db.prepare("select key, json_extract(extra, '$.space') as space from app_sessions where json_extract(extra, '$.space') is not null").all() as { key: string; space: string }[])
    spaceOf.set(r.key, r.space);
  const projectOf = (r: Row): string | null => {
    const id = spaceOf.get(r.key) ?? spaceOf.get(r.root) ?? null;
    return id && knownProjects.has(id) ? id : null;
  };
  // Activity uses native transcript keys. Prefer the program that wrote each transcript, even after a switch.
  const acpOf = new Map<string, string>();
  const programs = db.prepare(`
    ${ACTIVE_ACP}
    union all select key, acp_agent from retired where acp_agent is not null
    union all select key, acp_agent from sessions where key glob 'acp:*' and acp_agent is not null`);
  for (const r of programs.all() as { key: string; acp_agent: string }[]) acpOf.set(r.key, r.acp_agent);
  const agentOfRow = (r: Row) => (r.agent === 'acp' ? `acp:${acpOf.get(r.key) ?? acpOf.get(r.root) ?? '?'}` : r.agent);

  const rows = (
    db.prepare(`select * from activity where hour >= ?${kind === 'all' ? '' : ' and agent = ?'}`).all(...(kind === 'all' ? [fromHour] : [fromHour, kind])) as Row[]
  ).filter(
    (r) =>
      (!agent.startsWith('acp:') || agentOfRow(r) === agent) &&
      (!onlyModel || (modelOf.get(r.key) ?? '(unknown)') === onlyModel) &&
      (!onlyProject || projectOf(r) === (onlyProject === 'none' ? null : onlyProject)),
  );
  const rates = new Map<string, ReturnType<typeof rateFor>>();
  const rate = (m: string) => {
    if (!rates.has(m)) rates.set(m, rateFor(db, m));
    return rates.get(m)!;
  };
  // Usage needs the same work grouped three ways in each bucket. Keep only the last 24 hours at hourly
  // resolution, and avoid adding detail to Activity's period queries and the start page's single-day poll.
  const currentHour = Math.floor(now / 3_600_000);
  const usage = g === 'day' && !pKey && n >= 2 && n <= 30 ? new Map<string, StatsUsageRow>() : null;
  const byModel = new Map<string, ModelUsage & { roots: Set<string> }>();
  const byAgentId = new Map<string, StatsTotals & { roots: Set<string> }>();
  // Each project's totals and models (null: the sessions in no project).
  const byProject = new Map<string | null, StatsTotals & { roots: Set<string>; models: Map<string, ModelUsage & { roots: Set<string> }> }>();

  const buckets = new Map<string, StatsBucket & { roots: Set<string> }>();
  for (const k of keys) buckets.set(k, { key: k, label: labelFor(g, k), start: keyStart(g, k), ...emptyTotals(), roots: new Set() });
  const totals = emptyTotals();
  const totalRoots = new Set<string>();
  const previous = emptyTotals();
  const prevRoots = new Set<string>();
  const byAgent: Record<Agent, StatsTotals & { roots?: Set<string> }> = { claude: emptyTotals(), codex: emptyTotals(), acp: emptyTotals() };
  const agentRoots: Record<Agent, Set<string>> = { claude: new Set(), codex: new Set(), acp: new Set() };
  const projects = new Map<string, StatsTotals & { cwd: string; roots: Set<string> }>();
  // The whole window's totals, when the rest covers one period.
  const win = emptyTotals();
  const winRoots = new Set<string>();
  // Each agent with activity in the window, with its output there: what the page's agent filter offers.
  const winAgents = new Map<string, number>();
  // Each hour's period, and how far into it the hour is.
  const hourKey = new Map<number, { k: string; into: number }>();
  const slot = (hour: number) => {
    let hk = hourKey.get(hour);
    if (hk === undefined) {
      const [y, m, d, h] = localDate(fmt, hour * 3_600_000);
      const key = keyFor(g, y, m, d);
      hk = { k: key, into: hoursInto(g, key, y, m, d, h) };
      hourKey.set(hour, hk);
    }
    return hk;
  };
  // What the totals and breakdowns count, and what they are compared with: the window and the same number of
  // periods before it, or the period asked for and the one before it.
  const isCounted = (k: string) => (pKey ? k === pKey : buckets.has(k));
  const isBefore = (k: string, into: number) => (pKey ? k === pPrev && (!running || into <= nowInto) : prevKeys.has(k));

  for (const r of rows) {
    const hk = slot(r.hour);
    const k = hk.k;
    const b = buckets.get(k);
    const counted = isCounted(k);
    const before = isBefore(k, hk.into);
    if (!b && !counted && !before) continue;
    const model = modelOf.get(r.key) ?? '(unknown)';
    const rt = rate(model);
    const cost = rt ? (r.tokens_in * rt.input + r.tokens_cached * (rt.cacheRead ?? rt.input) + r.tokens_out * rt.output) / 1e6 : 0;
    if (b) {
      add(b, r, cost);
      b.roots.add(r.root);
      const wa = agentOfRow(r);
      winAgents.set(wa, (winAgents.get(wa) ?? 0) + r.tokens_out);
      if (pKey) {
        add(win, r, cost);
        winRoots.add(r.root);
      }
    }
    if (counted) {
      add(totals, r, cost);
      totalRoots.add(r.root);
      add(byAgent[r.agent], r, cost);
      agentRoots[r.agent].add(r.root);
      const aid = agentOfRow(r);
      let ag = byAgentId.get(aid);
      if (!ag) byAgentId.set(aid, (ag = { ...emptyTotals(), roots: new Set() }));
      add(ag, r, cost);
      ag.roots.add(r.root);
      const cwd = cwdOf.get(r.root) ?? cwdOf.get(r.key) ?? '(unknown)';
      let p = projects.get(cwd);
      if (!p) projects.set(cwd, (p = { cwd, ...emptyTotals(), roots: new Set() }));
      add(p, r, cost);
      p.roots.add(r.root);
      let mu = byModel.get(model);
      if (!mu) byModel.set(model, (mu = { model, sessions: 0, prompts: 0, tokensIn: 0, tokensCached: 0, tokensOut: 0, cost: rt ? 0 : null, price: rt, roots: new Set() }));
      mu.roots.add(r.root);
      addModelUsage(mu, r, cost);
      const pid = projectOf(r);
      if (usage && (r.prompts || r.tokens_in || r.tokens_cached || r.tokens_out)) {
        const hour = r.hour > currentHour - 24 && r.hour <= currentHour ? r.hour * 3_600_000 : undefined;
        const key = JSON.stringify([k, hour, aid, model, pid]);
        let u = usage.get(key);
        if (!u) {
          u = { day: k, hour, agent: aid, model, project: pid, prompts: 0, tokensIn: 0, tokensCached: 0, tokensOut: 0, cost: rt ? 0 : null };
          usage.set(key, u);
        }
        addModelUsage(u, r, cost);
      }
      let pj = byProject.get(pid);
      if (!pj) byProject.set(pid, (pj = { ...emptyTotals(), roots: new Set(), models: new Map() }));
      add(pj, r, cost);
      pj.roots.add(r.root);
      let pm = pj.models.get(model);
      if (!pm) pj.models.set(model, (pm = { model, sessions: 0, prompts: 0, tokensIn: 0, tokensCached: 0, tokensOut: 0, cost: rt ? 0 : null, price: rt, roots: new Set() }));
      pm.roots.add(r.root);
      addModelUsage(pm, r, cost);
    } else if (before) {
      add(previous, r, cost);
      prevRoots.add(r.root);
    }
  }

  // Pull requests opened from sessions (the app's links to them: server/pullrequests.ts), by the time their host dated them.
  // The same filters as the rest; one linked from two sessions counts once; one the app read before it kept dates is left out.
  const prOpened = { totals: [] as number[], previous: [] as number[] };
  const prEnded = { totals: [] as { at: number; merged: boolean; ms?: number }[], previous: [] as { at: number; merged: boolean; ms?: number }[] };
  let prKnown = 0;
  const seenPr = new Set<string>();
  const place = (ms: number): 'totals' | 'previous' | null => {
    const hk = slot(Math.floor(ms / 3_600_000));
    return isCounted(hk.k) ? 'totals' : isBefore(hk.k, hk.into) ? 'previous' : null;
  };
  for (const r of db.prepare('select key, pr from app_sessions where pr is not null').all() as { key: string; pr: string }[]) {
    let pr: PullRequestInfo;
    try {
      pr = JSON.parse(r.pr);
    } catch {
      continue;
    }
    if (!pr?.url || !pr.createdAt || seenPr.has(pr.url)) continue;
    const pid = spaceOf.get(r.key) ?? null;
    if (
      (kind !== 'all' && !r.key.startsWith(`${kind}:`)) ||
      (agent.startsWith('acp:') && `acp:${acpOf.get(r.key) ?? '?'}` !== agent) ||
      (onlyModel && (modelOf.get(r.key) ?? '(unknown)') !== onlyModel) ||
      (onlyProject && (pid && knownProjects.has(pid) ? pid : null) !== (onlyProject === 'none' ? null : onlyProject))
    )
      continue;
    seenPr.add(pr.url);
    prKnown++;
    const o = place(pr.createdAt);
    if (o) prOpened[o].push(pr.createdAt);
    const endAt = pr.state === 'merged' ? pr.mergedAt : pr.state === 'closed' ? pr.closedAt : undefined;
    const e = endAt ? place(endAt) : null;
    if (e && endAt) prEnded[e].push({ at: endAt, merged: pr.state === 'merged', ms: pr.state === 'merged' ? Math.max(0, endAt - pr.createdAt) : undefined });
  }
  // Agent time and typed messages are known from when the app first read them (older history was indexed before it kept them).
  const workFirst = (db.prepare(`select min(hour) as h from activity where work_ms > 0${kind === 'all' ? '' : ' and agent = ?'}`).get(...(kind === 'all' ? [] : [kind])) as { h: number | null }).h;

  totals.sessions = totalRoots.size;
  previous.sessions = prevRoots.size;
  for (const a of ['claude', 'codex', 'acp'] as const) byAgent[a].sessions = agentRoots[a].size;
  // Claude Code, Codex, then the rest by their output.
  const agentOrder = (a: { id: string; tokensOut: number }, b: { id: string; tokensOut: number }) =>
    (a.id === 'claude' ? -2 : a.id === 'codex' ? -1 : 0) - (b.id === 'claude' ? -2 : b.id === 'codex' ? -1 : 0) || b.tokensOut - a.tokensOut;
  return {
    granularity: g,
    tz,
    agent,
    model: onlyModel,
    project: onlyProject,
    firstAt: first.h != null ? first.h * 3_600_000 : undefined,
    firstByAgent,
    workFrom: workFirst != null ? workFirst * 3_600_000 : undefined,
    pullRequests: prKnown ? { totals: pullRequestStats(prOpened.totals, prEnded.totals), previous: pullRequestStats(prOpened.previous, prEnded.previous) } : undefined,
    period: pKey ? { key: pKey, label: labelFor(g, pKey), start: keyStart(g, pKey), current: running } : undefined,
    window: pKey ? { ...win, sessions: winRoots.size } : undefined,
    buckets: [...buckets.values()].map(({ roots, ...b }) => ({ ...b, sessions: roots.size })),
    usage: usage ? { currentHour: currentHour * 3_600_000, rows: [...usage.values()] } : undefined,
    totals,
    previous,
    byAgent,
    agents: [...byAgentId.entries()].map(([id, { roots, ...t }]) => ({ ...t, id, name: agentName(db, id), sessions: roots.size })).sort(agentOrder),
    windowAgents: [...winAgents.entries()]
      .map(([id, tokensOut]) => ({ id, tokensOut }))
      .sort(agentOrder)
      .map(({ id }) => ({ id, name: agentName(db, id) })),
    projects: [...projects.values()]
      .map(({ roots, ...p }) => ({ ...p, sessions: roots.size }))
      .sort((a, b) => b.linesAdded + b.linesRemoved - (a.linesAdded + a.linesRemoved) || b.tokensOut - a.tokensOut)
      .slice(0, 12),
    byModel: [...byModel.values()]
      .map(({ roots, ...m }) => ({ ...m, sessions: roots.size }))
      .filter((m) => m.tokensIn + m.tokensCached + m.tokensOut > 0 || (m.prompts ?? 0) > 0)
      .sort((a, b) => (b.cost ?? -1) - (a.cost ?? -1) || b.tokensOut - a.tokensOut),
    byProject: [...byProject.entries()]
      .map(([id, { roots, models, ...t }]): ProjectUsage => ({
        ...t,
        id,
        ...(id === null ? {} : { name: knownProjects.get(id) }),
        sessions: roots.size,
        models: [...models.values()]
          .map(({ roots, ...m }) => ({ ...m, sessions: roots.size }))
          .filter((m) => m.tokensIn + m.tokensCached + m.tokensOut > 0 || (m.prompts ?? 0) > 0)
          .sort((a, b) => (b.cost ?? -1) - (a.cost ?? -1) || b.tokensOut - a.tokensOut),
      }))
      .filter((p) => p.tokensIn + p.tokensCached + p.tokensOut > 0 || (p.prompts ?? 0) > 0)
      .sort((a, b) => {
        if (a.id === null || b.id === null) return a.id === null ? 1 : -1;
        const tok = (p: ProjectUsage) => p.tokensIn + p.tokensCached + p.tokensOut;
        return (b.cost ?? 0) - (a.cost ?? 0) || tok(b) - tok(a);
      }),
  };
}
