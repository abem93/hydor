import type { NeedKind } from './doing.ts';
import type { SessionSummary } from './types.ts';

/** Work between turns. A held queue waits for the person, and a scheduled message is future work. */
export function continuing(s: SessionSummary): boolean {
  return !!s.delivering || (!!s.queue?.length && !s.queueHeld && !s.resumeAt) || s.goal?.status === 'active';
}

export type SessionPhase = 'working' | 'idle' | 'done' | 'waiting-person' | 'failed' | 'stopped';
export type DependencyKind = 'session' | 'job' | 'peer';
export type DependencyCondition = 'pending' | 'done' | 'failed' | 'missing' | 'stale';

export interface DependencyRef {
  kind: DependencyKind;
  id: string;
}

export interface SessionDependency extends DependencyRef {
  title?: string;
  href?: string;
  /** The session reached by this edge, including the recipient of a peer message. */
  target?: string;
  needsPerson?: boolean;
  condition: DependencyCondition;
}

export interface PersonWait {
  kind: NeedKind | 'queue' | 'external' | 'unknown';
  href?: string;
}

export interface SessionStateEvidence {
  phase: SessionPhase;
  /** Current waits and their evidence. Replaced or completed waits do not participate in a cycle. */
  dependencies?: SessionDependency[];
  person?: PersonWait;
  /** The recorded outcome if no work remains. */
  ending?: 'done' | 'failed' | 'stopped';
}

export type DependencyIssue = 'missing' | 'stale' | 'failed' | 'cycle';
export type SessionState =
  | { kind: Exclude<SessionPhase, 'waiting-person'> }
  | { kind: 'waiting-person'; person?: PersonWait }
  | { kind: 'waiting-dependency'; dependencies: SessionDependency[]; issues: DependencyIssue[] };

/** A foreground turn or a person's input takes precedence. Follow active wait edges to find reachable cycles. */
export function sessionState(key: string, graph: ReadonlyMap<string, SessionStateEvidence>): SessionState | undefined {
  const evidence = graph.get(key);
  if (!evidence) return undefined;
  if (evidence.phase === 'waiting-person') return { kind: evidence.phase, ...(evidence.person ? { person: evidence.person } : {}) };
  if (evidence.phase !== 'idle') return { kind: evidence.phase };
  const dependencies = (evidence.dependencies ?? []).filter((d) => d.condition !== 'done');
  if (!dependencies.length) return { kind: evidence.ending ?? 'idle' };
  const issues = new Set<DependencyIssue>();
  const visited = new Set<string>();
  const active = new Set<string>();
  // Use an explicit stack so a long wait chain does not use the JavaScript call stack.
  const path = [{ id: key, edges: dependencies.values() }];
  active.add(key);
  while (path.length) {
    const node = path[path.length - 1]!;
    const next = node.edges.next();
    if (next.done) {
      active.delete(node.id);
      visited.add(node.id);
      path.pop();
      continue;
    }
    const dep = next.value;
    if (dep.condition !== 'pending') {
      if (dep.condition !== 'done') issues.add(dep.condition);
      continue;
    }
    const target = dep.target ?? (dep.kind === 'session' ? dep.id : undefined);
    if (!target) continue;
    if (active.has(target)) {
      issues.add('cycle');
      continue;
    }
    const child = graph.get(target);
    if (visited.has(target) || child?.phase !== 'idle' || !child.dependencies?.length) continue;
    active.add(target);
    path.push({ id: target, edges: child.dependencies.values() });
  }
  return { kind: 'waiting-dependency', dependencies, issues: [...issues] };
}

/** A compact status for agent tools that already list sessions. */
export function dependencyStateWords(state: SessionState): string {
  switch (state.kind) {
    case 'waiting-person':
      return `waiting for the user${state.person ? ` (${state.person.kind})` : ''}`;
    case 'waiting-dependency': {
      const reasons = state.dependencies.map((d) => `${d.title ?? d.id} (${d.kind} ${d.id}: ${d.needsPerson ? 'needs the user' : d.condition})`);
      const issues = state.issues.length ? ` [${state.issues.join(', ')}]` : '';
      return `waiting on ${reasons.join(', ')}${issues}`;
    }
    default:
      return state.kind;
  }
}
