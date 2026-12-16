import type { SessionSummary } from '@shared/types';
import type { SessionDependency } from '@shared/session-dependencies';

export type Status = 'needs' | 'working' | 'waiting' | 'ready' | 'stopping' | 'stopped' | 'failed';

/** A reported wait takes precedence over background activity (the helpers or jobs the session is waiting for). */
export function sessionStatus(s: SessionSummary): Status {
  const state = s.workState?.kind;
  const live = s.live?.status;
  if (live === 'stopping') return 'stopping';
  if (state === 'waiting-person' || live === 'waiting' || s.live?.pendingApprovals) return 'needs';
  if (state === 'waiting-dependency') return 'waiting';
  if (state === 'working' || live === 'working' || live === 'starting') return 'working';
  if (state === 'failed' || state === 'stopped') return state;
  if (!state) {
    if (s.external?.status === 'waiting' || (s.queueHeld && s.queue?.length)) return 'needs';
    if (live === 'error') return 'failed';
    if (s.external?.status === 'working' || s.helpers || s.jobs || s.live?.backgroundTasks?.length) return 'working';
  }
  return s.resumeAt ? 'waiting' : 'ready';
}

export interface Source {
  id: string;
  session?: SessionSummary;
  dependency?: SessionDependency;
  handedOff?: boolean;
}

export interface Handoff {
  lead: SessionSummary;
  sources: Source[];
}

/**
 * Direct inputs to each session, using only the summaries already loaded. The server omits settled waits,
 * but a subagent's parent and a conversation's handoff are still recorded. Match either end of a handoff,
 * and fold a child and its explicit session wait into one input. Keep separate requests for peer replies.
 * One hop per diagram also means cycles can't recurse.
 */
export function handoffs(sessions: SessionSummary[]): Handoff[] {
  const byKey = new Map(sessions.map((s) => [s.key, s]));
  const inputs = new Map<string, Map<string, Source>>();
  for (const s of sessions) {
    const parent = s.extra?.parent ?? s.subagentOf;
    const next = s.handoffTo;
    if (parent && byKey.has(parent)) add(parent, { id: s.key, session: s });
    if (next && byKey.has(next)) add(next, { id: s.key, session: s, handedOff: true });
    const prev = s.handoffFrom && byKey.get(s.handoffFrom);
    if (prev) add(s.key, { id: prev.key, session: prev, handedOff: true });
    if (s.workState?.kind !== 'waiting-dependency') continue;
    for (const d of s.workState.dependencies) {
      // A missing reference has no authorized target. Never infer one by looking up its raw id.
      const session = d.target ? byKey.get(d.target) : undefined;
      const id = d.kind === 'session' && session ? session.key : `${d.kind}:${d.id}`;
      add(s.key, { id, session, dependency: d });
    }
  }
  function add(key: string, input: Source) {
    const group = inputs.get(key) ?? new Map<string, Source>();
    group.set(input.id, { ...group.get(input.id), ...input });
    inputs.set(key, group);
  }
  const flows: Handoff[] = [];
  for (const lead of sessions) {
    const sources = [...(inputs.get(lead.key)?.values() ?? [])];
    if (sources.length || (lead.step && !lead.extra?.confidential)) flows.push({ lead, sources });
  }
  return flows;
}
