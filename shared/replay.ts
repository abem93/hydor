import type { Agent, TokenUsage } from './types.ts';

export interface ReplayLane {
  key: string;
  title: string;
  agent: Agent;
  acpName?: string;
  /** The cost shown by the session itself, when its history supplies a cost. */
  costUsd?: number;
  historyUnavailable?: true;
}

export type ReplayKind = 'prompt' | 'reply' | 'delegation' | 'message' | 'report' | 'board' | 'read' | 'edit' | 'turn';

export interface ReplayEvent {
  at: number;
  lane: string;
  kind: ReplayKind;
  text?: string;
  from?: string;
  to?: string;
  source?: { key: string; seq: number } | { key: string; post: number };
  path?: string;
  /** Other lanes observed at this same path during overlapping turns, with at least one edit. */
  overlaps?: string[];
  startedAt?: number;
  status?: 'completed' | 'failed' | 'interrupted';
  tokens?: TokenUsage;
  costUsd?: number;
}

export interface ExecutionReplay {
  lanes: ReplayLane[];
  events: ReplayEvent[];
  truncated: boolean;
}
