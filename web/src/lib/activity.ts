import type { DoingKind, Need } from '@shared/doing';
import type { SessionSummary } from '@shared/types';
import { continuing } from '@shared/session-dependencies';
import { tr, trIn } from '../i18n/runtime';

export interface Activity {
  /** app: run by this console; external: VS Code or a terminal. */
  kind: 'app' | 'external';
  status: 'starting' | 'working' | 'waiting' | 'idle' | 'stopping';
  client?: string;
  detail?: string;
  /** Background tasks still running: commands, monitors, workflows and the program's own subagents, and its jobs (SessionSummary.jobs). */
  background: number;
  /** Of those, how many are the program's own subagents (a Claude Code subagent): they count as subagents, not as background tasks. */
  agents: number;
  /** Hydor subagents it started that are still running (starting, working or waiting, or kept working by subagents of their own). */
  helpers: number;
  /** Its project's memory is being built first: the agent has not had its first message, and the session works on that. */
  memory?: true;
}

export type TaskKind = 'subagent' | 'command' | 'monitor' | 'workflow' | 'task';

/** The kind of a background task, from the CLI's task types (local_bash, local_agent, …). */
export function taskKindOf(kind?: string): TaskKind {
  const k = (kind ?? '').toLowerCase();
  if (k.includes('bash') || k.includes('shell') || k === 'command') return 'command';
  if (k.includes('agent')) return 'subagent';
  if (k.includes('monitor')) return 'monitor';
  if (k.includes('workflow')) return 'workflow';
  return 'task';
}

const agentsIn = (tasks?: { kind?: string }[]) => (tasks ?? []).filter((t) => taskKindOf(t.kind) === 'subagent').length;

/** Whether (and how) a session is running right now, here or elsewhere. */
export function activityOf(s: SessionSummary | undefined | null): Activity | null {
  if (!s) return null;
  const l = s.live;
  const helpers = s.helpers ?? 0;
  // Jobs it started that wait or run (the `job` command, runs of Experiments): background tasks too, also once its process is gone.
  const jobs = s.jobs ?? 0;
  if (l && l.status !== 'exited' && l.status !== 'error') {
    const background = (l.backgroundTasks?.length ?? 0) + jobs + (l.status === 'idle' ? l.openCommands ?? 0 : 0);
    // A live update can precede the matching summary. Keep the last known work until both agree it ended.
    const busy = continuing(s) || (s.workState?.kind === 'working' && !background && !helpers);
    const status = l.status === 'idle' && busy ? 'working' : l.status;
    return { kind: 'app', status, background, agents: agentsIn(l.backgroundTasks), helpers, ...(l.memory === 'building' ? { memory: true as const } : {}) };
  }
  const e = s.external;
  if (e) return { kind: 'external', status: e.status, client: e.client, detail: e.detail, background: (e.backgroundTasks?.length ?? 0) + jobs, agents: agentsIn(e.backgroundTasks), helpers };
  if (continuing(s)) return { kind: 'app', status: 'working', background: jobs, agents: 0, helpers };
  // Its own process has stopped between turns, but its Hydor subagents or its jobs still run: it is not done.
  if (helpers > 0 || jobs > 0) return { kind: 'app', status: 'idle', background: jobs, agents: 0, helpers };
  return null;
}

/** A turn is running. */
export const isBusy = (a: Activity | null) => !!a && (a.status === 'working' || a.status === 'starting');

/**
 * Between turns, but background tasks or subagents still run: the agent picks up again when they finish.
 * It takes your messages all the same: its own turn is over.
 */
export const inBackground = (a: Activity | null) => !!a && a.status === 'idle' && (a.background > 0 || a.helpers > 0);

/** Not done yet: a turn is running, or background tasks or subagents are. */
export const isWorking = (a: Activity | null) => isBusy(a) || inBackground(a);

/** Subagents (Hydor's and the program's own) and the other background tasks of an activity. */
const counts = (a: Activity) => ({ subs: a.helpers + a.agents, tasks: a.background - a.agents });

/** Between turns, as one short line for a list: "Working · 2 in background", "Working · 1 subagent", or both. */
export function backgroundLine(a: Activity): string {
  const where = a.kind === 'external' ? ` in ${a.client}` : '';
  const { subs, tasks } = counts(a);
  if (tasks && subs) return `Working${where} · ${subs} subagent${subs === 1 ? '' : 's'}, ${tasks} in background`;
  if (subs) return `Working${where} · ${subs} subagent${subs === 1 ? '' : 's'}`;
  return `Working${where} · ${tasks} in background`;
}

export function activityLabel(a: Activity): string {
  const where = a.kind === 'external' ? ` in ${a.client}` : '';
  switch (a.status) {
    case 'working':
      return a.memory ? 'Building memory' : `Working${where}`;
    case 'starting':
      return 'Starting';
    case 'waiting':
      return a.kind === 'external' ? `Waiting for you${where}` : 'Waiting for you';
    case 'stopping':
      return 'Stopping';
    default: {
      const { subs, tasks } = counts(a);
      if (subs && tasks) return `Working${where} · ${subs} subagent${subs === 1 ? '' : 's'} and ${tasks} background task${tasks === 1 ? '' : 's'} running`;
      if (subs) return `Working${where} · ${subs} subagent${subs === 1 ? '' : 's'} running`;
      if (tasks) return `Working${where} · ${tasks} background task${tasks === 1 ? '' : 's'} running`;
      return a.kind === 'external' ? `Open${where}` : 'Running, idle';
    }
  }
}

/**
 * Sessions open in VS Code or a terminal are detected by the server and can't be resumed
 * here (two writers on one transcript corrupt it). This only asks when the server knows
 * nothing yet but the transcript was written to seconds ago, i.e. a client that just started.
 */
export async function confirmResume(s: SessionSummary): Promise<boolean> {
  if (s.external) return false;
  const age = Date.now() - (s.updatedAt ?? 0);
  if (age > 15_000 || s.createdByApp) return true;
  // The browser's own dialog, which the page's translation does not reach.
  return window.confirm(
    tr(`This session was written to ${Math.max(1, Math.round(age / 1000))} s ago, maybe from VS Code or a terminal. Resuming it here while it runs elsewhere can corrupt its history. Resume anyway?`),
  );
}

/**
 * A Claude Code session open in VS Code or a terminal can be ended there and continued here.
 * Codex can't: one app-server process serves every thread in its window.
 */
export const canTakeOver = (s: SessionSummary) => !!s.external && s.agent === 'claude';

export function takeoverDialog(s: SessionSummary) {
  const e = s.external!;
  return {
    title: 'Continue in the browser?',
    body: `This ends the session in ${e.client} (process ${e.pid})${e.status === 'working' ? ', stopping what it is doing right now,' : ''} and resumes it here with its full history. ${e.client} will show it as ended; you can reopen it there later.`,
    confirm: 'Continue here',
  };
}

// ---- the sidebar's status line -------------------------------------------------------------------------------------

/** The words for what a session is doing (shared/doing.ts has the kinds). */
export function doingLabel(kind: DoingKind): string {
  switch (kind) {
    case 'thinking':
      return tr('Thinking');
    case 'writing':
      return trIn('status', 'Writing');
    case 'reading':
      return trIn('status', 'Reading');
    case 'searching-code':
      return tr('Searching code');
    case 'editing':
      return trIn('status', 'Editing');
    case 'running':
      return tr('Running');
    case 'testing':
      return tr('Testing');
    case 'checking':
      return tr('Checking');
    case 'building':
      return trIn('status', 'Building');
    case 'installing':
      return tr('Installing');
    case 'shipping':
      return tr('Shipping');
    case 'web-search':
      return tr('Searching the web');
    case 'reading-pages':
      return tr('Reading pages');
    case 'reading-papers':
      return tr('Reading papers');
    case 'browser':
      return tr('Using the browser');
    case 'delegating':
      return tr('Delegating');
    case 'waiting':
      return trIn('status', 'Waiting');
    default:
      return tr('Using');
  }
}

/** What a waiting session needs, as words that go after "Needs you · ": "approve", then the command. */
function needWords(n: Need): string {
  switch (n.kind) {
    case 'approve':
      return tr('approve');
    case 'answer':
      return tr('answer:');
    case 'plan':
      return tr('approve the plan');
    case 'form':
      return tr('fill in');
    case 'sign-in':
      return n.detail ? tr('sign in on') : tr('sign in');
    case 'spending':
      return tr('spending check');
    default:
      return tr('memory question');
  }
}

/** "1st", "2nd", "3rd", "4th"… */
export function ordinal(n: number): string {
  const v = n % 100;
  if (v >= 11 && v <= 13) return `${n}th`;
  return `${n}${['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`;
}

/** "3rd try": each English ending is a whole phrase, so another language writes its own ordinal ("3. Versuch"). */
export function tryWords(n: number): string {
  const v = n % 100;
  if (v >= 11 && v <= 13) return tr(`${n}th try`);
  switch (n % 10) {
    case 1:
      return tr(`${n}st try`);
    case 2:
      return tr(`${n}nd try`);
    case 3:
      return tr(`${n}rd try`);
    default:
      return tr(`${n}th try`);
  }
}

/** A metric's value in a few digits: 0.412, 12.5, 1234. */
export function metricValue(v: number): string {
  if (!Number.isFinite(v)) return String(v);
  if (Math.abs(v) >= 1000) return String(Math.round(v));
  if (Math.abs(v) >= 100) return String(Math.round(v * 10) / 10);
  return String(Number(v.toPrecision(3)));
}

/** How long is left, in the words a line has room for: "38 min left", "2h 5m left", "under a minute left". */
export function leftWords(ms: number): string {
  const m = Math.round(ms / 60_000);
  if (m < 1) return tr('under a minute left');
  if (m < 60) return tr(`${m} min left`);
  return tr(`${Math.floor(m / 60)}h ${m % 60}m left`);
}

/**
 * One piece of a status line. `own`: words an agent or a person wrote (never translated, shortened by the width); `strong`:
 * the kind; `weak`: said only when there is room (the runs and subagents after the time).
 */
export type LinePiece =
  | { k: 'strong' | 'plain' | 'own'; text: string; sep?: boolean; weak?: boolean }
  | { k: 'time'; since?: number; before?: number }
  | { k: 'left'; endsAt: number; sep?: boolean };

export type LineIcon = DoingKind | 'needs' | 'alert' | 'clock';

export interface StatusLine {
  tone: 'busy' | 'warn' | 'muted';
  icon?: LineIcon;
  pieces: LinePiece[];
  /** Between turns with runs or jobs left: how far the last one is (a whole percent), for a 2-px bar under the line. */
  bar?: number;
  /** The hover: the plan step it is on and the whole of what it does. */
  title?: string;
  /** Changes when the line's kind does, so the line cross-fades then and not when its words change. */
  id: string;
}

/** The count of runs or jobs a session has going, in words: "2 runs", "1 job". */
function workCount(s: SessionSummary): string | null {
  const w = s.work;
  const n = w ? w.running + w.queued : (s.jobs ?? 0);
  if (!n) return null;
  if (w?.runs) return n === 1 ? tr('1 run') : tr(`${n} runs`);
  // "{0} jobs" is the dictionary's for job postings; a background job's word is the status part's own.
  return n === 1 ? tr('1 job') : `${n} ${trIn('status', 'jobs')}`;
}

/**
 * What the sidebar says under a session's title while it is at work: what it is doing (testing, reading…) with a few of
 * the agent's own words, how long the turn has run, the runs, jobs and subagents it has going; what it needs from you;
 * a warning; or, between turns with only runs or jobs left, what it waits for. `confidential`: the kind only, none of
 * the words an agent wrote. Null when nothing is at work.
 */
export function statusLine(s: SessionSummary, o: { confidential?: boolean } = {}): StatusLine | null {
  const a = activityOf(s);
  if (!a) return null;
  const hide = !!o.confidential;
  const client = a.kind === 'external' ? a.client : '';
  const l = s.live;
  const step = !hide && s.step ? `${tr(`Step ${s.step.n} of ${s.step.of}`)} · ${s.step.text}` : '';
  const hover = (...lines: (string | undefined | false)[]) => lines.filter(Boolean).join('\n') || undefined;

  if (isBusy(a)) {
    const since = a.kind === 'external' ? s.external?.since : l?.turnStartedAt;
    const tail: LinePiece[] = [];
    const runs = workCount(s);
    if (runs) tail.push({ k: 'plain', text: runs, sep: true, weak: true });
    const subs = a.helpers + a.agents;
    if (subs) tail.push({ k: 'plain', text: subs === 1 ? tr('1 subagent') : tr(`${subs} subagents`), sep: true, weak: true });
    const alert = a.kind === 'app' ? l?.alert : undefined;
    if (alert && !a.memory) {
      const mins = Math.max(1, Math.round((Date.now() - alert.since) / 60_000));
      const head = alert.kind === 'quiet' ? tr(`No output for ${mins} min`) : tr('Failing again');
      const pieces: LinePiece[] = [{ k: 'strong', text: head }];
      if (!hide) pieces.push({ k: 'own', text: alert.detail, sep: true });
      if (alert.kind === 'retrying' && alert.count) pieces.push({ k: 'plain', text: tryWords(alert.count + (alert.running ? 1 : 0)), sep: true });
      return { tone: 'warn', icon: 'alert', pieces, title: hover(head + (hide ? '' : ` · ${alert.detail}`), step), id: `alert:${alert.kind}` };
    }
    const d = a.kind === 'app' && !a.memory ? l?.doing : undefined;
    if (d && a.status === 'working') {
      const label = doingLabel(d.kind);
      // The time right after the kind, so the agent's words (which give way to the width) never push it out of sight.
      const pieces: LinePiece[] = [{ k: 'strong', text: label }, { k: 'time', since, before: s.stats?.workMs }];
      if (d.detail && !hide) pieces.push({ k: 'own', text: d.detail, sep: true });
      pieces.push(...tail);
      return { tone: 'busy', icon: d.kind, pieces, title: hover(step, d.detail && !hide ? `${label} · ${d.detail}` : label), id: `doing:${d.kind}` };
    }
    const label = a.memory ? tr('Building memory') : a.status === 'starting' ? tr('Starting') : client ? tr(`Working in ${client}`) : tr('Working');
    return { tone: 'busy', pieces: [{ k: 'strong', text: label }, { k: 'time', since, before: s.stats?.workMs }, ...tail], title: hover(step), id: 'working' };
  }
  if (a.status === 'waiting') {
    const n = a.kind === 'app' ? l?.need : undefined;
    const pieces: LinePiece[] = [{ k: 'strong', text: client ? tr(`Needs you in ${client}`) : tr('Needs you') }];
    let full = '';
    if (n) {
      pieces.push({ k: 'plain', text: needWords(n), sep: true });
      if (n.detail && !hide) pieces.push({ k: 'own', text: n.detail });
      full = `${needWords(n)}${n.detail && !hide ? ` ${n.detail}` : ''}`;
    }
    return { tone: 'warn', icon: 'needs', pieces, title: hover(step, full && `${client ? tr(`Needs you in ${client}`) : tr('Needs you')} · ${full}`), id: 'waiting' };
  }
  if (a.status === 'stopping') return { tone: 'muted', pieces: [{ k: 'plain', text: tr('Stopping…') }], id: 'stopping' };
  if (inBackground(a)) {
    const { subs } = counts(a);
    // Only runs or jobs are left (no subagent, no command of its own): what they are at, and how long they have.
    if (a.kind === 'app' && !subs && (s.jobs ?? 0) > 0 && a.background - (s.jobs ?? 0) <= 0) {
      const w = s.work;
      const n = w ? w.running + w.queued : (s.jobs ?? 0);
      const waiting = w?.runs ? (n === 1 ? tr('Waiting on 1 run') : tr(`Waiting on ${n} runs`)) : n === 1 ? tr('Waiting on 1 job') : tr(`Waiting on ${n} jobs`);
      const pieces: LinePiece[] = [{ k: 'strong', text: waiting }];
      if (w?.metric && !hide) pieces.push({ k: 'own', text: `${w.metric.name} ${metricValue(w.metric.value)}${w.metric.trend === 'up' ? ' ↑' : w.metric.trend === 'down' ? ' ↓' : ''}`, sep: true, weak: true });
      else if (w?.text && !hide) pieces.push({ k: 'own', text: /^\d+\/\d+$/.test(w.text) ? tr(`step ${w.text}`) : w.text, sep: true, weak: true });
      else if (w?.pct !== undefined) pieces.push({ k: 'own', text: `${w.pct}%`, sep: true, weak: true });
      if (w?.endsAt) pieces.push({ k: 'left', endsAt: w.endsAt, sep: true });
      return { tone: 'busy', icon: 'clock', pieces, ...(w?.pct !== undefined ? { bar: w.pct } : {}), id: 'background:work' };
    }
    return { tone: 'busy', pieces: [{ k: 'strong', text: backgroundLine(a) }], id: 'background' };
  }
  return { tone: 'muted', pieces: [{ k: 'plain', text: a.kind === 'external' ? client ? tr(`Open in ${client}`) : tr('Open') : tr('Ready') }], id: 'ready' };
}
