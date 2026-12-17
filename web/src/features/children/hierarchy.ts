import type { SessionSummary } from '@shared/types';

export { internalSidebarSession as internalChild } from '@shared/sidebar';
import { internalSidebarSession as internalChild } from '@shared/sidebar';

export function nestChildren(byKey: Record<string, SessionSummary>, listed: (s: SessionSummary) => boolean) {
  const under = new Set<string>();
  const byParent = new Map<string, SessionSummary[]>();
  const parentByChild = new Map<string, string>();
  for (const s of Object.values(byKey)) {
    if (internalChild(s)) under.add(s.key);
    const p = s.subagentOf || (typeof s.extra?.parent === 'string' ? s.extra.parent : s.claudeDesktopParent);
    if (!p) continue;
    // A missing or filtered parent must not promote a helper to a top-level session.
    under.add(s.key);
    if (!byKey[p] || !listed(s) || !listed(byKey[p])) continue;
    let ancestor: string | undefined = p;
    while (ancestor && ancestor !== s.key) ancestor = parentByChild.get(ancestor);
    if (ancestor) {
      if (!internalChild(s)) under.delete(s.key);
      continue;
    }
    parentByChild.set(s.key, p);
    if (internalChild(s)) continue;
    byParent.set(p, [...(byParent.get(p) ?? []), s]);
  }
  return { under, byParent, parentByChild };
}

export function ancestorPath(key: string | null, parents: Map<string, string>) {
  const openPath = new Set<string>();
  let root = key;
  while (root && parents.has(root)) {
    const parent = parents.get(root)!;
    if (openPath.has(parent)) break;
    openPath.add(parent); root = parent;
  }
  return { root, openPath };
}
