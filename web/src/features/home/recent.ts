import type { SessionSummary } from '@shared/types';
import { nestChildren } from '../children/hierarchy';

/** Recent conversations use the sidebar's parent and helper rules before applying its short list. */
export function recentRoots(byKey: Record<string, SessionSummary>, order: string[]): SessionSummary[] {
  const listed = (s: SessionSummary) => !s.archived;
  const { under } = nestChildren(byKey, listed);
  return order.flatMap((key) => {
    const s = byKey[key];
    return s && listed(s) && !under.has(key) ? [s] : [];
  });
}
