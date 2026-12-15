// What an agent knows of the person's other sessions at work, so two of them do not clash in one checkout or do the same
// work twice. With hundreds or thousands of sessions, none is listed whole: the recent ones are the candidates, each is
// scored (rank.ts) and only the few that bear most on this one are told.
//   - With the first message of a session (aboutMessage; Custom with its turn), a short briefing: those sessions, what each
//     does, its plan step, its jobs, the files it changed and has not committed. With a later message, only what is new.
//   - sessions_at_work: the same retrieval on demand (another query, every project, more of them), or one session in detail.
//   - As an agent is about to change a file (Claude Code's hook) or has changed one (Custom's tool, Codex's and ACP agents'
//     steps), a warning when another session at work changed that file and has not committed it.
// Confidential sessions are never told of, nor another person's; a session's own Hydor subagents and its lead are left to
// child_sessions and the brief, but other subagents of the same lead are told of (they share a checkout).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { doingWords } from '../../shared/doing.ts';
import type { SessionSummary, TimelineItem } from '../../shared/types.ts';
import { CONSOLE_ID } from '../agents/acp.ts';
import { childKeys, parentOf } from '../children/family.ts';
import { confidentialKey } from '../confidential/index.ts';
import type { DB } from '../db.ts';
import type { Deps, Feature, RunCtx, RunTool } from '../features/types.ts';
import { Bm25, terms } from '../find/bm25.ts';
import { vectorOfText } from '../find/index.ts';
import { sessionItem } from '../find/sources.ts';
import { git } from '../git.ts';
import { runOf } from '../mcp.ts';
import { projectOfSession, targetsFor } from '../memory/across.ts';
import { requestVector } from '../memory/embed.ts';
import { repoRoot } from '../memory/store.ts';
import { requestText } from '../memory/typed.ts';
import { queryTable, scale, scoreAt } from '../memory/vectors.ts';
import { getPlan } from '../plan/store.ts';
import { getSessionOwner } from '../users/store.ts';
import { awareHookRunOf } from './hook-auth.ts';
import { ago, branchLabels, briefing, isBusy, lineOf, rank, RANK, stateOf, update, type Facts, type Place, type Ranked } from './rank.ts';

const isCustom = (s: { agent?: string; acpAgent?: string } | null | undefined) => s?.agent === 'acp' && s.acpAgent === CONSOLE_ID;
const programOf = (s: SessionSummary) => (isCustom(s) ? 'Custom' : (s.acpName ?? (s.agent === 'claude' ? 'Claude Code' : s.agent === 'codex' ? 'Codex' : s.agent)));
const statusOf = (s: SessionSummary) => s.live?.status ?? s.external?.status ?? 'idle';

/** How many of the newest sessions are looked at: older ones are not at work (busy ones are always among the newest). */
const NEWEST = 400;
/** Files changed this long ago and before do not count. */
const FILES_MS = 24 * 3600_000;
/** A file another session changed counts for the edit warning while that session was active within this long. */
const EDIT_MS = 12 * 3600_000;

// ---- where a folder is -------------------------------------------------------------------------------------------------

/** The top of the working tree a folder is in (the nearest folder above with .git, a worktree's own), or null outside git. */
export function checkoutOf(cwd: string): string | null {
  const home = path.resolve(os.homedir());
  for (let d = path.resolve(cwd); ; ) {
    if (d === home) return null;
    if (fs.existsSync(path.join(d, '.git'))) return d;
    const up = path.dirname(d);
    if (up === d) return null;
    d = up;
  }
}

const inside = (a: string, b: string) => a === b || a.startsWith(b.endsWith(path.sep) ? b : b + path.sep);

/** Where another session works, seen from this one. */
export function placeOf(mine: { cwd: string; project?: string | null }, theirs: { cwd?: string; project?: string | null }): Place {
  if (!theirs.cwd) return mine.project && theirs.project === mine.project ? 'project' : 'other';
  const a = checkoutOf(mine.cwd);
  const b = checkoutOf(theirs.cwd);
  if (a && b && a === b) return 'checkout';
  if (!a && !b && (inside(mine.cwd, theirs.cwd) || inside(theirs.cwd, mine.cwd))) return 'checkout';
  const ra = repoRoot(mine.cwd);
  if (a && b && ra && ra === repoRoot(theirs.cwd)) return 'repo';
  if (mine.project && theirs.project === mine.project) return 'project';
  return 'other';
}

// ---- what is not committed ---------------------------------------------------------------------------------------------

const statusCache = new Map<string, { at: number; files: Promise<Set<string> | null> }>();

/** The files of a checkout that differ from its last commit (changed, new, deleted), absolute; null when git cannot say. */
export function uncommitted(top: string): Promise<Set<string> | null> {
  const hit = statusCache.get(top);
  if (hit && Date.now() - hit.at < 10_000) return hit.files;
  const files = git(top, ['status', '--porcelain', '-z', '--untracked-files=all'], 4000).then((r) => {
    if (!r.ok) return null;
    const out = new Set<string>();
    const parts = r.out.split('\0');
    for (let i = 0; i < parts.length; i++) {
      const e = parts[i];
      if (e.length < 4) continue;
      out.add(path.join(top, e.slice(3)));
      // A rename or copy is followed by its old path.
      if (e[0] === 'R' || e[0] === 'C') i++;
    }
    return out;
  });
  statusCache.set(top, { at: Date.now(), files });
  if (statusCache.size > 50) statusCache.delete(statusCache.keys().next().value!);
  return files;
}

// ---- the files sessions changed ----------------------------------------------------------------------------------------

/** The files each of these sessions changed since `since` (the indexer keeps them as it reads their transcripts), newest first. */
export function filesChanged(db: DB, keys: string[], since: number): Map<string, string[]> {
  const out = new Map<string, string[]>();
  for (let i = 0; i < keys.length; i += 400) {
    const part = keys.slice(i, i + 400);
    const rows = db
      .prepare(`select key, text, max(ts) as at from chunk_text where kind = 'file' and ts >= ? and key in (${part.map(() => '?').join(',')}) group by key, text order by at desc`)
      .all(since, ...part) as { key: string; text: string }[];
    for (const r of rows) {
      const l = out.get(r.key) ?? [];
      if (l.length < 200) l.push(r.text);
      out.set(r.key, l);
    }
  }
  return out;
}

// ---- words for what a session does -------------------------------------------------------------------------------------

/** What a session is doing now, in words (shared/doing.ts doingWords). */
const doingOf = (s: SessionSummary): string | undefined => doingWords(s.live?.doing);

function stepOf(db: DB, s: SessionSummary): string | undefined {
  if (s.step) return `${s.step.n} of ${s.step.of}: ${s.step.text.slice(0, 100)}`;
  try {
    const p = getPlan(db, s.key);
    if (!p) return undefined;
    const at = p.steps.findIndex((x) => x.state === 'working');
    return at >= 0 ? `${at + 1} of ${p.steps.length}: ${p.steps[at].text.slice(0, 100)}` : undefined;
  } catch {
    return undefined;
  }
}

function jobsOf(s: SessionSummary, now: number): string | undefined {
  const w = s.work;
  if (!w || (!w.running && !w.queued)) return s.jobs ? `${s.jobs} job${s.jobs === 1 ? '' : 's'} running` : undefined;
  const what = w.runs ? 'jobs or runs' : 'jobs';
  const parts = [w.running ? `${w.running} ${what} running` : '', w.queued ? `${w.queued} queued` : ''].filter(Boolean).join(', ');
  const end = w.endsAt && w.endsAt > now ? `, the last ends in ~${Math.max(1, Math.round((w.endsAt - now) / 60_000))} min` : w.pct != null ? `, ${w.pct}%` : w.text ? `, ${w.text}` : '';
  return parts + end;
}

// ---- how alike by words ------------------------------------------------------------------------------------------------

/**
 * How much of what the query says each session's title and requests say too, 0 to 1: its BM25 score over the most the
 * query's words could score (the sum of their IDFs; a word no session has counts as the rarest), so a long text, which
 * matches something everywhere, and a short one that shares only its common words ("agent", "session") do not make
 * sessions look alike. Two words matched at least.
 */
export function wordMatch(list: Pick<SessionSummary, 'key' | 'title' | 'firstPrompt' | 'lastPrompt'>[], query: string): Map<string, number> {
  const out = new Map<string, number>();
  const docs = list.map((s) => ({ item: s.key, fields: [s.title ?? '', s.title ?? '', (s.firstPrompt ?? '').slice(0, 1500), (s.lastPrompt ?? '').slice(0, 1500)] }));
  const q = [...new Set(terms(query.slice(0, 1500)))];
  if (q.length < 2 || !docs.length) return out;
  const df = new Map<string, number>();
  for (const d of docs) for (const t of new Set(d.fields.flatMap((f) => terms(f)))) df.set(t, (df.get(t) ?? 0) + 1);
  const n = docs.length;
  const most = q.reduce((sum, t) => sum + Math.log(1 + (n - (df.get(t) ?? 0) + 0.5) / ((df.get(t) ?? 0) + 0.5)), 0);
  if (most <= 0) return out;
  for (const h of new Bm25(docs).searchTerms(q)) if (h.matched >= 2) out.set(h.item, Math.min(1, h.score / most));
  return out;
}

// ---- who may be told of ------------------------------------------------------------------------------------------------

/** Whether `s` may be told of to the session `me`: not itself, not confidential, the same person's, not archived, not inside another session. */
function eligible(db: DB, me: string, s: SessionSummary, family: { lead?: string; kids: Set<string> }): boolean {
  if (s.key === me || s.archived || s.subagentOf || s.external) return false;
  if (family.kids.has(s.key) || s.key === family.lead) return false;
  if (confidentialKey(db, s.key)) return false;
  return getSessionOwner(db, s.key) === getSessionOwner(db, me);
}

const atWork = (s: SessionSummary, now: number, recentMs: number) => isBusy(statusOf(s)) || !!s.jobs || !!s.work?.running || (s.updatedAt ?? 0) >= now - recentMs;

type Branches = { branch: string; lastReportedBranch?: string };
type BranchSession = Pick<Facts, 'key' | 'title' | 'status' | 'updatedAt' | 'doing' | 'jobs'> & Branches;

function activity(s: SessionSummary, now: number) {
  return {
    key: s.key,
    title: s.title?.trim() || 'Untitled session',
    status: statusOf(s),
    updatedAt: s.updatedAt ?? 0,
    doing: doingOf(s),
    jobs: jobsOf(s, now),
  };
}

/** Resolve symlink aliases when comparing session paths with Git's worktree paths. */
function realPath(dir: string): string | null {
  try { return fs.realpathSync.native(dir); } catch { return null; }
}

/** One worktree list for the repository, plus one local-ref lookup when a session reported a different branch. */
async function branchesFor(top: string | null, sessions: SessionSummary[]): Promise<{ byKey: Map<string, Branches>; reportsKnown: boolean } | null> {
  const byKey = new Map<string, Branches>();
  if (!top) return { byKey, reportsKnown: true };
  const trees = await git(top, ['worktree', 'list', '--porcelain', '-z'], 1500).catch(() => null);
  if (!trees?.ok) return null;
  const byCheckout = new Map<string, string>();
  for (const record of trees.out.split('\0\0')) {
    const fields = record.split('\0');
    if (!fields[0].startsWith('worktree ') || fields.some((f) => f === 'detached' || f === 'prunable' || f.startsWith('prunable '))) continue;
    const ref = fields.find((f) => f.startsWith('branch refs/heads/'));
    const dir = ref && realPath(fields[0].slice('worktree '.length));
    if (dir && ref) byCheckout.set(dir, ref.slice('branch refs/heads/'.length));
  }

  const reported = new Map<string, string>();
  const checkouts = new Map<string, string | null>();
  for (const s of sessions) {
    // A managed worktree can be more up to date than the CWD in the transcript. Its path names the checkout root.
    const metadataPath = s.worktree?.path;
    const dir = metadataPath || s.cwd;
    if (!dir) continue;
    if (!checkouts.has(dir)) {
      const checkout = checkoutOf(dir);
      checkouts.set(dir, checkout ? realPath(checkout) : null);
    }
    const canonical = checkouts.get(dir);
    if (metadataPath && canonical !== realPath(metadataPath)) continue;
    const branch = canonical && byCheckout.get(canonical);
    if (!branch) continue;
    byKey.set(s.key, { branch });
    if (s.gitBranch && s.gitBranch !== branch) reported.set(s.key, s.gitBranch);
  }
  if (!reported.size) return { byKey, reportsKnown: true };

  const refs = await git(top, ['for-each-ref', '--format=%(refname:strip=2)', 'refs/heads'], 1000).catch(() => null);
  if (refs?.ok) {
    const local = new Set(refs.out.split('\n'));
    for (const [key, branch] of reported) if (local.has(branch)) byKey.get(key)!.lastReportedBranch = branch;
  }
  return { byKey, reportsKnown: !!refs?.ok };
}

export interface Gathered {
  told: Ranked[];
  branches: BranchSession[];
  branchesKnown: boolean;
  reportedBranchesKnown: boolean;
  /** How many sessions were at work or active lately, in every project. */
  counted: number;
}

/**
 * The sessions that bear most on `me`: its working folder, and what it is about (`query`, else its title and requests).
 * `all` takes every project's at their own worth (else another project's counts only for a task alike enough).
 */
export async function gather(
  d: Pick<Deps, 'db' | 'sessions'>,
  me: { key: string; cwd: string; query?: string },
  o: { k?: number; min?: number; recentMs?: number; vectorWaitMs?: number; all?: boolean; branchesOnly?: boolean } = {},
): Promise<Gathered> {
  const { db } = d;
  const now = Date.now();
  const recentMs = o.recentMs ?? RANK.recentMs;
  const lead = parentOf(db, me.key);
  const family = { lead, kids: new Set(childKeys(db, me.key)) };
  const leadKids = lead ? new Set(childKeys(db, lead)) : new Set<string>();
  const list = d.sessions
    .list({ limit: NEWEST })
    .sessions.filter((s) => atWork(s, now, recentMs) && eligible(db, me.key, s, family));
  if (!list.length) return { told: [], branches: [], branchesKnown: true, reportedBranchesKnown: true, counted: 0 };
  // Where each works.
  const { list: projects, space } = targetsFor(db, me.key, me.cwd);
  const project = projectOfSession(db, projects, me.key, me.cwd);
  const mine = { cwd: me.cwd, project: project?.id ?? null };
  const myTop = checkoutOf(me.cwd);
  const folder = project?.space.folder ?? space?.folder;
  // Start Git while the similarity and uncommitted-file checks run.
  const branchLookup = branchesFor((folder && checkoutOf(folder)) || myTop, list);
  if (o.branchesOnly) {
    // An explicit branch lookup needs no task embeddings, file history, plans or dirty working trees.
    const lookedUp = await branchLookup;
    const branches: BranchSession[] = [];
    for (const s of list) {
      const b = lookedUp?.byKey.get(s.key);
      if (b) branches.push({ ...activity(s, now), ...b });
    }
    return { told: [], branches, branchesKnown: !!lookedUp, reportedBranchesKnown: !!lookedUp?.reportsKnown, counted: list.length };
  }
  const places = new Map(list.map((s) => [s.key, placeOf(mine, { cwd: s.cwd, project: projectOfSession(db, projects, s.key, s.cwd)?.id ?? null })]));
  // What this one is about, and how alike each is: by meaning (the vectors the search box keeps for sessions), and by words.
  const self = d.sessions.summary(me.key);
  const query = (me.query?.trim() || [self?.title, self?.firstPrompt, self?.lastPrompt].filter(Boolean).join('\n')).slice(0, 1500);
  const meaning = new Map<string, number>();
  const words = new Map<string, number>();
  if (query.trim()) {
    const v = await requestVector(db, query, o.vectorWaitMs ?? 1500).catch(() => null);
    if (v) {
      const t = queryTable(v);
      for (const s of list) {
        const c = vectorOfText(db, sessionItem(s).text);
        if (c) meaning.set(s.key, scoreAt(t, c, 0) * scale(c, 0));
      }
    }
    for (const [k, w] of wordMatch(list, query)) words.set(k, w);
  }
  // The files each changed lately, and which of them are not committed, for those in this checkout (or every one's own, with `all`).
  const files = filesChanged(db, [me.key, ...list.map((s) => s.key)], now - FILES_MS);
  const myFiles = new Set(files.get(me.key) ?? []);
  const tops = new Map<string, Promise<Set<string> | null>>();
  const dirtyOf = async (s: SessionSummary): Promise<string[]> => {
    const changed = files.get(s.key);
    if (!changed?.length) return [];
    const place = places.get(s.key);
    if (place !== 'checkout' && !(o.all && s.cwd)) return [];
    const top = place === 'checkout' ? myTop : checkoutOf(s.cwd!);
    if (!top) return changed.filter((f) => s.cwd && inside(f, s.cwd)).slice(0, 50);
    if (!tops.has(top) && tops.size >= 8) return [];
    if (!tops.has(top)) tops.set(top, uncommitted(top).catch(() => null));
    const dirty = await tops.get(top)!;
    return dirty ? changed.filter((f) => dirty.has(f)) : [];
  };
  const shown = (f: string) => (myTop && inside(f, myTop) ? path.relative(myTop, f) : f);
  const facts: Facts[] = await Promise.all(
    list.map(async (s): Promise<Facts> => {
      const dirty = await dirtyOf(s);
      return {
        ...activity(s, now),
        program: programOf(s),
        cwd: s.cwd,
        step: stepOf(db, s),
        place: places.get(s.key) ?? 'other',
        relation: leadKids.has(s.key) ? 'sibling' : undefined,
        dirty: dirty.map(shown),
        overlap: dirty.filter((f) => myFiles.has(f)).map(shown),
        meaning: meaning.get(s.key),
        words: words.get(s.key),
      };
    }),
  );
  const lookedUp = await branchLookup;
  const branches: BranchSession[] = [];
  for (const f of facts) {
    const b = lookedUp?.byKey.get(f.key);
    if (b) branches.push(Object.assign(f, b));
  }
  return {
    told: rank(facts, now, { k: o.k, min: o.min, anyPlace: o.all }),
    branches,
    branchesKnown: !!lookedUp,
    reportedBranchesKnown: !!lookedUp?.reportsKnown,
    counted: list.length,
  };
}

// ---- what each session was told ----------------------------------------------------------------------------------------

/** What each session heard of others: the sessions, with the clashing files told of each. */
const heard = new Map<string, Map<string, Set<string>>>();
const heardBranches = new Map<string, Map<string, Branches>>();
const BRANCH_HEADING = 'Branches in this repository (sessions can share a checkout):';
const BRANCH_ADVICE = 'Coordinate related work via message_session.';
const BRIEFING_BRANCH_LIMIT = 12;

function branchLines(list: BranchSession[], now: number): string[] {
  return list.map((f) => {
    const title = f.title.replace(/\s+/g, ' ').slice(0, 80);
    const activity = [stateOf(f, now), f.jobs].filter(Boolean).join(', ').replace(/\s+/g, ' ').slice(0, 100);
    return `- ${branchLabels(f).join(' · ')} · ${f.key} · “${title}” · ${activity}`;
  });
}

/** New checkout branches or new verified reports since the last briefing. Transient Git failures preserve history. */
function branchNewsFor(key: string, g: Gathered): BranchSession[] {
  if (!g.branchesKnown) return [];
  const previous = heardBranches.get(key);
  const next = new Map<string, Branches>();
  const fresh = g.branches.filter((f) => {
    const was = previous?.get(f.key);
    next.set(f.key, { branch: f.branch, lastReportedBranch: g.reportedBranchesKnown ? f.lastReportedBranch : was?.lastReportedBranch });
    return f.branch !== was?.branch || (!!f.lastReportedBranch && f.lastReportedBranch !== was?.lastReportedBranch);
  });
  if (next.size) {
    heardBranches.set(key, next);
    if (heardBranches.size > 2000) heardBranches.delete(heardBranches.keys().next().value!);
  } else {
    heardBranches.delete(key);
  }
  return fresh;
}

/** Of the sessions found, those `key` has not heard of, or with clashing files it has not heard of; marks them heard. */
export function newsFor(key: string, found: Ranked[]): Ranked[] {
  let h = heard.get(key);
  if (!h) {
    h = new Map();
    heard.set(key, h);
    if (heard.size > 2000) heard.delete(heard.keys().next().value!);
  }
  const out: Ranked[] = [];
  for (const r of found) {
    const was = h.get(r.key);
    const fresh = r.overlap.filter((f) => !was?.has(f));
    if (!was || fresh.length) out.push(r);
    const s = was ?? new Set<string>();
    for (const f of r.overlap) s.add(f);
    h.set(r.key, s);
  }
  return out;
}

export function forgetHeard(key: string) {
  heard.delete(key);
  heardBranches.delete(key);
}

/** The note for a message of `key`'s: the briefing the first time, then only what is new. Never throws; '' for nothing. */
async function noteFor(d: Pick<Deps, 'db' | 'sessions'>, key: string, text: string): Promise<string> {
  try {
    const s = d.sessions.summary(key);
    if (!s?.cwd || confidentialKey(d.db, key)) return '';
    // What was asked: a subagent's reply without its head lines; a notice the app or a program sends (a task ended) asks nothing.
    const asked = requestText(text);
    if (!asked) return '';
    const first = !heard.has(key);
    const g = await withTimeout(gather(d, { key, cwd: s.cwd, query: asked }), 5000);
    if (!g) return '';
    const news = newsFor(key, g.told);
    const fresh = branchNewsFor(key, g);
    const now = Date.now();
    const main = first ? briefing(news, g.counted, now) : update(news, now);
    // A busy shared checkout shouldn't crowd every other branch out of the first message.
    const seen = new Set<string>();
    const firstOnBranch: BranchSession[] = [];
    const shared: BranchSession[] = [];
    for (const f of fresh.sort((a, b) => Number(isBusy(b.status) || !!b.jobs) - Number(isBusy(a.status) || !!a.jobs) || b.updatedAt - a.updatedAt)) {
      (seen.has(f.branch) ? shared : firstOnBranch).push(f);
      seen.add(f.branch);
    }
    const shown = [...firstOnBranch, ...shared].slice(0, BRIEFING_BRANCH_LIMIT);
    const branchNote = shown.length ? [BRANCH_HEADING, ...branchLines(shown, now)] : [];
    if (fresh.length > shown.length) branchNote.push(`${fresh.length - shown.length} more; use sessions_at_work with branches: true.`);
    if (shown.length && !main) branchNote.push(BRANCH_ADVICE);
    return [main, branchNote.join('\n')].filter(Boolean).join('\n\n');
  } catch (e) {
    console.warn(`[aware] ${key}: ${(e as Error).message}`);
    return '';
  }
}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T | null> {
  let t: NodeJS.Timeout | undefined;
  return Promise.race([p, new Promise<null>((r) => (t = setTimeout(() => r(null), ms)))]).finally(() => clearTimeout(t));
}

// ---- the warning about a file ------------------------------------------------------------------------------------------

/** Warnings already given: session, file and the other session, each once. */
const warned = new Set<string>();

/**
 * A warning for `key` about to change (or having changed) `file`, absolute: the other sessions at work lately that changed
 * it and have not committed it. '' when there are none, or each was told of already.
 */
export async function overlapFor(d: Pick<Deps, 'db' | 'sessions'>, key: string, file: string, o: { done?: boolean } = {}): Promise<string> {
  const { db } = d;
  if (confidentialKey(db, key)) return '';
  const now = Date.now();
  const rows = db.prepare("select key, max(ts) as at from chunk_text where kind = 'file' and text = ? and key != ? and ts >= ? group by key order by at desc limit 20").all(file, key, now - FILES_MS) as { key: string; at: number }[];
  if (!rows.length) return '';
  const family = { lead: parentOf(db, key), kids: new Set(childKeys(db, key)) };
  const others: { s: SessionSummary; at: number }[] = [];
  for (const r of rows) {
    if (warned.has(`${key}\u0000${file}\u0000${r.key}`)) continue;
    const s = d.sessions.summary(r.key);
    if (!s || !eligible(db, key, s, family) || !atWork(s, now, EDIT_MS)) continue;
    others.push({ s, at: r.at });
  }
  if (!others.length) return '';
  const top = checkoutOf(path.dirname(file));
  if (top) {
    const dirty = await uncommitted(top).catch(() => null);
    if (dirty && !dirty.has(file)) return '';
  }
  const me = d.sessions.summary(key);
  const name = me?.cwd && top && inside(file, top) ? path.relative(top, file) : file;
  const lines = others.slice(0, 3).map(({ s, at }) => {
    warned.add(`${key}\u0000${file}\u0000${s.key}`);
    const st = statusOf(s);
    const state = st === 'working' || st === 'starting' ? `working now${doingOf(s) ? `: ${doingOf(s)}` : ''}` : st === 'waiting' ? 'waiting for the user' : `idle, last active ${ago(s.updatedAt, now)}`;
    return `- “${s.title?.trim() || 'Untitled session'}” (${s.key}, ${programOf(s)}, ${state}) changed it ${ago(at, now)}`;
  });
  if (warned.size > 20_000) warned.clear();
  const head = o.done
    ? `Careful: you just changed ${name}, which ${others.length === 1 ? 'another session' : 'other sessions'} of the user’s also changed and has not committed:`
    : `Careful: ${name} has uncommitted changes from ${others.length === 1 ? 'another session' : 'other sessions'} of the user’s:`;
  return [
    head,
    ...lines,
    'Keep their changes: change only your own lines, never revert, reformat or overwrite theirs, and commit only your own hunks. If your change would clash with their work, ask first with message_session.',
  ].join('\n');
}

/** Warnings for Codex and ACP agents, found from their steps as they come, waiting for their next chance to hear them. */
const pending = new Map<string, string[]>();

function takePending(key: string): string | null {
  const p = pending.get(key);
  if (!p?.length) return null;
  pending.delete(key);
  return p.join('\n\n');
}

function onItems(d: Deps, key: string, items: readonly TimelineItem[]) {
  const s = d.sessions.summary(key);
  // Claude Code hears before the change (its hook), Custom with its tool's answer (main.ts).
  if (!s || s.agent === 'claude' || isCustom(s) || !s.cwd) return;
  const files = new Set<string>();
  for (const it of items) {
    if (it.kind !== 'tool' || !it.tool.files || it.tool.status === 'error' || it.tool.status === 'declined' || it.tool.status === 'running') continue;
    for (const f of it.tool.files) if (f.op !== 'delete') files.add(path.resolve(s.cwd, f.op === 'move' && f.movePath ? f.movePath : f.path));
  }
  for (const f of [...files].slice(0, 10))
    void overlapFor(d, key, f, { done: true })
      .then((t) => {
        if (!t) return;
        const l = pending.get(key) ?? [];
        if (l.length < 5) l.push(t);
        pending.set(key, l);
      })
      .catch(() => {});
}

// ---- the tool ----------------------------------------------------------------------------------------------------------

function detailOf(d: Deps, me: RunCtx, key: string): string {
  const db = d.db;
  const s = d.sessions.summary(key);
  const family = { lead: parentOf(db, me.key), kids: new Set(childKeys(db, me.key)) };
  if (!s || (s.key !== family.lead && !family.kids.has(s.key) && !eligible(db, me.key, s, family))) return 'No session of the user’s with that key that you may see. sessions_at_work with no key lists them.';
  const now = Date.now();
  const lines = [`“${s.title?.trim() || 'Untitled session'}” (${s.key}, ${programOf(s)}) · ${statusOf(s)}${doingOf(s) ? `: ${doingOf(s)}` : ''} · last active ${ago(s.updatedAt, now)}${s.cwd ? ` · ${s.cwd}` : ''}${s.worktree ? ` · worktree on ${s.worktree.branch}` : ''}`];
  const jobs = jobsOf(s, now);
  if (jobs) lines.push(`Jobs: ${jobs}`);
  if (s.firstPrompt) lines.push(`First request: ${s.firstPrompt.slice(0, 400)}`);
  if (s.lastPrompt && s.lastPrompt !== s.firstPrompt) lines.push(`Latest request: ${s.lastPrompt.slice(0, 400)}`);
  try {
    const p = getPlan(db, s.key);
    if (p?.steps.length) lines.push('Plan:', ...p.steps.slice(0, 30).map((x, i) => `  ${i + 1}. [${x.state}] ${x.text}`));
  } catch {}
  const changed = filesChanged(db, [s.key], now - FILES_MS).get(s.key) ?? [];
  if (changed.length) lines.push(`Files it changed in the last day (newest first): ${changed.slice(0, 30).join(', ')}${changed.length > 30 ? ` (+${changed.length - 30} more)` : ''}`);
  lines.push('read_session gives its conversation; message_session writes to it.');
  return lines.join('\n');
}

export const SESSIONS_AT_WORK: RunTool = {
  name: 'sessions_at_work',
  annotations: { readOnlyHint: true },
  description:
    'The user’s other sessions at work now or lately that bear most on yours, so you do not clash with them or redo their work: for each, what it is doing, its plan step, its jobs, the files it changed and has not committed (those you changed too first), and its branch in this repository when known. Ranked by where it works (the same checkout first), what may clash, whether it is at work now, and how alike its task is to yours or to `query`. Use branches: true to list all eligible sessions with a checked-out branch in the project’s repository (or the working folder’s repository), including any different last-reported branch still present locally. Use it before you commit, restart a service, change shared files or start a big piece of work. With key, one session in detail: its plan, its requests and the files it changed. Confidential sessions are never shown.',
  inputSchema: {
    type: 'object',
    properties: {
      query: { type: 'string', description: 'What to look for: a task or a topic (default: this session’s own task).' },
      all: { type: 'boolean', description: 'Every project at its own worth (default: this checkout and project first; another project’s only for a task alike enough).' },
      branches: { type: 'boolean', description: 'List all eligible sessions on branches in this repository, beyond the briefing cap. Includes distinct last-reported branches that still exist locally.' },
      hours: { type: 'number', description: 'How far back an idle session still counts (default 3, at most 48). Busy ones and those with jobs always count.' },
      limit: { type: 'number', description: 'How many (default 10, at most 25).' },
      key: { type: 'string', description: 'One session in detail, by its key.' },
    },
  },
  async run(a, ctx) {
    const d = ctx.deps;
    if (typeof a.key === 'string' && a.key.trim()) return detailOf(d, ctx, a.key.trim());
    const hours = Math.min(Math.max(Number(a.hours) || 3, 0.1), 48);
    const limit = Math.min(Math.max(Number(a.limit) || 10, 1), 25);
    const g = await gather(d, { key: ctx.key, cwd: ctx.cwd, query: typeof a.query === 'string' ? a.query : undefined }, { k: limit, min: 1.5, recentMs: hours * 3600_000, all: a.all === true, branchesOnly: a.branches === true, vectorWaitMs: 3000 });
    const now = Date.now();
    if (a.branches === true) {
      if (!g.branchesKnown) return 'Git could not verify the worktrees in this repository.';
      return g.branches.length ? [BRANCH_HEADING, ...branchLines(g.branches, now), BRANCH_ADVICE].join('\n') : 'No eligible sessions with a verified checkout branch in this repository.';
    }
    if (!g.told.length) return g.counted ? `None of the ${g.counted} sessions at work or active in the last ${hours} h bears on yours.` : `No other session of the user’s is at work or was active in the last ${hours} h.`;
    return [`${g.told.length} of ${g.counted} sessions at work or active in the last ${hours} h, the most relevant first:`, ...g.told.map((r) => lineOf(r, now, true)), 'key gives one in detail; message_session writes to one.'].join('\n');
  },
};

// ---- the routes for the edit warning -----------------------------------------------------------------------------------

function routes(d: Deps) {
  /**
   * Claude Code's hook before it edits or writes a file (claude.ts). Its bearer is signed for this run's hook alone. Body:
   * `{ session_id, file_path, cwd? }`. Answers `{}`, or `{ hookSpecificOutput: { hookEventName: "PreToolUse", additionalContext } }`.
   */
  d.app.post('/agent/claude/aware-edit', { bodyLimit: 64 * 1024 }, async (req, reply) => {
    const m = /^Bearer ([a-f0-9]{12}\.[A-Za-z0-9_-]{22})$/.exec(String(req.headers.authorization ?? ''));
    const runId = m ? awareHookRunOf(m[1]) : null;
    const live = runId ? d.sessions.liveByRun(runId) : null;
    const b = (req.body ?? {}) as { session_id?: unknown; file_path?: unknown };
    if (!live || live.agent !== 'claude' || typeof b.session_id !== 'string' || live.key !== `claude:${b.session_id}`) return reply.code(403).send({});
    if (typeof b.file_path !== 'string' || !b.file_path || b.file_path.length > 4096) return {};
    try {
      const text = await withTimeout(overlapFor(d, live.key, path.resolve(live.cwd, b.file_path)), 3500);
      return text ? { hookSpecificOutput: { hookEventName: 'PreToolUse', additionalContext: text } } : {};
    } catch (e) {
      console.warn(`[aware] edit check: ${(e as Error).message}`);
      return {};
    }
  });

  /** Custom changed a file (`path`, absolute; server/agent/main.ts): the warning to add to that tool's answer. `{ text }`, '' for most. */
  d.app.get('/agent/run/:token/aware-edit', async (req, reply) => {
    const runId = runOf((req.params as { token: string }).token);
    const live = runId ? d.sessions.liveByRun(runId) : null;
    if (!runId || !live) return reply.code(403).send({ error: 'Not a running agent' });
    const q = req.query as { path?: string };
    const file = typeof q.path === 'string' && path.isAbsolute(q.path) && q.path.length <= 4096 ? q.path : null;
    if (!file) return { text: '' };
    try {
      return { text: (await withTimeout(overlapFor(d, live.key, file, { done: true }), 3000)) ?? '' };
    } catch {
      return { text: '' };
    }
  });
}

export const aware: Feature = {
  id: 'aware',
  routes,
  tools: () => [SESSIONS_AT_WORK],
  spawn(s, d) {
    // A session that starts again hears the briefing anew with its next message.
    if (s.key) forgetHeard(s.key);
    if (s.agent === 'claude' && !confidentialKey(d.db, s.key)) return { env: { HYDOR_AWARE_HOOKS: '1' } };
    return undefined;
  },
  // Custom builds context on every turn. Only an actual spawn should reset the briefing.
  context: () => null,
  aboutMessage(text, key, d) {
    if (isCustom(d.sessions.summary(key))) return null;
    return noteFor(d, key, text);
  },
  async turnNotes(s, d) {
    const parts = [await noteFor(d, s.key, s.query), takePending(s.key) ?? ''].filter(Boolean);
    return parts.length ? parts.join('\n\n') : null;
  },
  beforeMessage(key) {
    return takePending(key);
  },
  aroundTool(_name, ctx) {
    const note = takePending(ctx.key);
    return note ? { note: `\n\n${note}` } : null;
  },
  event(e, _d) {
    if (e.t === 'sessions' && e.remove?.length) for (const k of e.remove) {
      forgetHeard(k);
      pending.delete(k);
    }
  },
  start(d) {
    d.sessions.on('items', (key: string, items: TimelineItem[], _total: number, _reset: boolean, initial?: boolean) => {
      if (initial || !items.length) return;
      try {
        onItems(d, key, items);
      } catch (e) {
        console.warn(`[aware] ${key}: ${(e as Error).message}`);
      }
    });
  },
};
