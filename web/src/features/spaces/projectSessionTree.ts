import type { SessionSummary } from '@shared/types';
import { nestChildren } from '../children/hierarchy';

/** Build the complete tree before limiting roots, so a recent child cannot displace its parent. */
export function projectSessionTree(sessions: SessionSummary[]) {
  const byKey = Object.fromEntries(sessions.map(s => [s.key, s]));
  const tree = nestChildren(byKey, () => true);
  const roots = sessions.filter(s => !tree.under.has(s.key));
  const seen = new Set<string>();
  const remaining = [...roots];
  while (remaining.length) {
    const s = remaining.pop()!;
    if (seen.has(s.key)) continue;
    seen.add(s.key);
    remaining.push(...(tree.byParent.get(s.key) ?? []));
  }
  const count = seen.size;
  return { roots, byParent: tree.byParent, count };
}
