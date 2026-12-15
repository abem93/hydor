// Which of the person's other sessions an agent should hear of, out of hundreds or thousands: pure scoring of the facts
// gathered about each candidate (index.ts gathers them). A session counts for where it works (the same checkout, the same
// repository in another worktree, the same project), for what may clash (files it changed and has not committed, above
// all ones this session changed too), for being at work now (a turn, jobs running) and for how alike its task is (by
// meaning, from the search box's session vectors, and by words). Only the few that score above a bar are told; the rest
// are counted, and sessions_at_work finds them.

export type Place = 'checkout' | 'repo' | 'project' | 'other';

export interface Facts {
  key: string;
  title: string;
  /** Claude Code, Codex, Custom… */
  program: string;
  cwd?: string;
  /** Branch currently checked out in this session's worktree, as reported by git. */
  branch?: string;
  /** A different branch reported by the session that still exists locally. */
  lastReportedBranch?: string;
  /** working, waiting, starting, idle… */
  status: string;
  updatedAt: number;
  /** What its running step does, in a few words ("Running the checks: npm run check"). */
  doing?: string;
  /** The step of its plan it is on ("3 of 7: Write the hook"). */
  step?: string;
  /** Its jobs and runs, in a few words ("2 jobs running, ends in ~40 min"). */
  jobs?: string;
  place: Place;
  /** How it stands to this session: its lead, or another subagent of the same lead. */
  relation?: 'lead' | 'sibling';
  /** Files it changed that are not committed yet, as this session would name them (relative to its checkout when inside). */
  dirty: string[];
  /** Of those, the ones this session changed too. */
  overlap: string[];
  /** How alike its task is to this one, 0 to 1: by meaning (cosine of the two vectors), and by words (share of the query's words). */
  meaning?: number;
  words?: number;
}

export interface Ranked extends Facts {
  score: number;
  /** Why it is told, a few words each, for its line. */
  why: string[];
}

export const RANK = {
  /** Sessions active within this long count as candidates (busy ones and those with jobs always do). */
  recentMs: 3 * 3600_000,
  /** At most this many are told with a message. */
  k: 5,
  /**
   * The bar a session's score must reach to be told: sharing the checkout alone (3, and under 1 for having been active
   * lately) does not reach it; at work there now, or uncommitted files there, or a task alike enough does.
   */
  min: 4,
  /** Meaning at or above this is a task alike enough to say so (and to count from another project). */
  alike: 0.6,
  /** Words: the share of what the query says that a session says too (its BM25 score over the query's most), at or above this. */
  alikeWords: 0.5,
  /** The same, for a session in another project, where words alone are weak evidence of the same work. */
  alikeWordsElsewhere: 0.8,
};

const BUSY = new Set(['working', 'waiting', 'starting']);
export const isBusy = (status: string) => BUSY.has(status);

/** How alike the task is, 0 to 1, from meaning and words together. */
export function relevance(f: Pick<Facts, 'meaning' | 'words'>): number {
  const m = f.meaning != null ? Math.max(0, (f.meaning - 0.3) / 0.7) : 0;
  const w = f.words ?? 0;
  return Math.min(1, Math.max(m, w * 0.8, (m + w) / 1.6));
}

/** Alike enough to say so: by meaning, or by words, which from another project must match nearly all of what was asked. */
const alike = (f: Facts) => (f.meaning ?? 0) >= RANK.alike || (f.words ?? 0) >= (f.place === 'other' ? RANK.alikeWordsElsewhere : RANK.alikeWords);

/** A candidate's score, and why it counts. */
export function scoreOf(f: Facts, now: number): { score: number; why: string[] } {
  const why: string[] = [];
  let score = 0;
  // Where it works.
  if (f.place === 'checkout') {
    score += 3;
    why.push('same checkout');
  } else if (f.place === 'repo') {
    score += 1.5;
    why.push('same repository, another worktree');
  } else if (f.place === 'project') {
    score += 1.5;
    why.push('same project');
  }
  if (f.relation === 'sibling') score += 0.5;
  // What may clash.
  if (f.overlap.length) {
    score += 4 + Math.min(f.overlap.length, 5) * 0.5;
    why.push(`uncommitted changes to files you changed too: ${listOf(f.overlap, 4)}`);
  } else if (f.dirty.length) {
    score += 1.5 + Math.min(f.dirty.length, 10) * 0.1;
    why.push(`uncommitted changes to ${listOf(f.dirty, 4)}`);
  }
  // At work now, or lately.
  if (f.status === 'working' || f.status === 'starting') score += 2;
  else if (f.status === 'waiting') score += 1.5;
  else score += Math.exp(-Math.max(0, now - f.updatedAt) / 3600_000);
  if (f.jobs) score += 1.5;
  // How alike its task is.
  const r = relevance(f);
  score += 4 * r;
  if (alike(f)) {
    score += 1;
    why.push('a task like yours');
  }
  return { score, why };
}

/**
 * The candidates worth telling, best first: at most `k`, each at or above the bar. One from another project counts only
 * for a task alike enough (repeated work); one with nothing in common but being at work never does.
 */
export function rank(list: Facts[], now: number, o: { k?: number; min?: number; anyPlace?: boolean } = {}): Ranked[] {
  const k = o.k ?? RANK.k;
  const min = o.min ?? RANK.min;
  const placeOk = (r: Facts) => (r.place !== 'other' || alike(r)) && (r.place !== 'project' || alike(r) || r.dirty.length > 0 || isBusy(r.status) || !!r.jobs);
  return list
    .map((f) => ({ ...f, ...scoreOf(f, now) }))
    .filter((r) => r.score >= min && (o.anyPlace || placeOk(r)))
    .sort((a, b) => b.score - a.score || b.updatedAt - a.updatedAt)
    .slice(0, k);
}

function listOf(files: string[], n: number): string {
  const shown = files.slice(0, n).join(', ');
  return files.length > n ? `${shown} (+${files.length - n} more)` : shown;
}

export function ago(ts: number | undefined, now = Date.now()): string {
  if (!ts) return 'never';
  const m = Math.round((now - ts) / 60_000);
  return m < 1 ? 'just now' : m < 90 ? `${m} min ago` : m < 48 * 60 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} days ago`;
}

/** Its state in a few words: what it does now, or when it was last active. */
export function stateOf(r: Pick<Facts, 'status' | 'doing' | 'updatedAt'>, now: number): string {
  if (r.status === 'working' || r.status === 'starting') return r.doing ? `working now: ${r.doing}` : 'working now';
  if (r.status === 'waiting') return 'waiting for the user';
  return `idle, last active ${ago(r.updatedAt, now)}`;
}

export function branchLabels(r: Pick<Facts, 'branch' | 'lastReportedBranch'>): string[] {
  const labels: string[] = [];
  if (r.branch) labels.push(`checkout branch ${r.branch}`);
  if (r.lastReportedBranch) labels.push(`last reported branch ${r.lastReportedBranch}`);
  return labels;
}

/** One ranked session. The briefing shows branches in a separate section. */
export function lineOf(r: Ranked, now: number, showBranches = false): string {
  const head = [r.key, r.program, stateOf(r, now), r.relation === 'lead' ? 'your lead session' : r.relation === 'sibling' ? 'another subagent of your lead' : ''].filter(Boolean).join(', ');
  const bits = [...r.why];
  if (showBranches) bits.push(...branchLabels(r));
  if (r.step) bits.push(`plan step ${r.step}`);
  if (r.jobs) bits.push(r.jobs);
  if (r.place !== 'checkout' && r.cwd) bits.push(r.cwd);
  return `- “${r.title}” (${head})${bits.length ? ` · ${bits.join(' · ')}` : ''}`;
}

/** What to do about them: once, under the lines. */
export const ADVICE =
  'Before you change a file one of them has uncommitted changes in, or start work one of them is already doing, coordinate: ask it with message_session, or leave its changes alone (change only your own lines, never revert or reformat its, and commit only your own hunks). Do not stop or restart its processes or jobs.';

/** The briefing that goes with the first message: the sessions told, out of how many at work. */
export function briefing(told: Ranked[], counted: number, now: number): string {
  if (!told.length) return '';
  const more = counted > told.length ? `the ${told.length} that bear most on yours, of ${counted} at work or active lately` : 'those that bear on yours';
  return [`Other sessions of the user’s at work now (${more}; sessions_at_work shows more, or one in detail):`, ...told.map((r) => lineOf(r, now)), ADVICE].join('\n');
}

/** The note with a later message: only sessions not told before, or with new files that clash. */
export function update(told: Ranked[], now: number): string {
  if (!told.length) return '';
  return [`Since you last heard, ${told.length === 1 ? 'another session' : 'other sessions'} of the user’s may bear on your work (sessions_at_work for more):`, ...told.map((r) => lineOf(r, now)), ADVICE].join('\n');
}
