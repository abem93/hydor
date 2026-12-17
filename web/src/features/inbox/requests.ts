// The live list and the Outbox's recorded decisions are different feeds. In particular, an approval
// disappearing from the Inbox says nothing about the answer, or even whether anyone answered it.
import { useCallback, useEffect, useRef, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import type { InboxItem } from '@shared/inbox';
import { heldLine, type HeldCall } from '@shared/outbox';
import type { Space } from '@shared/spaces';
import { activityOf } from '../../lib/activity';
import { api } from '../../lib/api';
import { machineBase } from '../../lib/machine';
import { useMachines } from '../../lib/machines';
import { sessionPath } from '../../lib/nav';
import { useSessions } from '../../lib/store';
import { useOutbox } from '../outbox/store';
import { sessionSpaceId } from '../sessions/groups';

export interface Source {
  base: string;
  name?: string;
  items: InboxItem[] | null;
  /** An older machine may report its waiting count but not the requests. */
  waiting?: number;
}

async function listOf(base: string, history: boolean): Promise<InboxItem[] | null> {
  try {
    if (!history) return (await api<{ items: InboxItem[] }>('/api/inbox', { base })).items;
    const { calls } = await api<{ calls: HeldCall[] }>('/api/outbox?all=1', { base });
    return calls
      .filter((c) => c.status === 'sent' || c.status === 'dropped')
      .map((c): InboxItem => ({
        id: 'outbox:' + c.id,
        kind: 'outbox',
        title: heldLine(c),
        key: c.key,
        session: c.session,
        agent: c.agent,
        at: c.decidedAt ?? c.at,
        path: c.key ? sessionPath(c.key) : '/inbox',
        outbox: c,
      }))
      .sort((a, b) => b.at - a.at);
  } catch {
    return null;
  }
}

export function useInbox(history: boolean) {
  const machines = useMachines((s) => s.list);
  const [open, setOpen] = useState<Source[] | null>(null);
  const [past, setPast] = useState<Source[] | null>(null);
  const waitingSig = useSessions((s) =>
    Object.values(s.byKey)
      .filter((x) => !x.subagentOf && activityOf(x)?.status === 'waiting')
      .map((x) => `${x.key}:${x.live?.pendingApprovals ?? 0}`)
      .join(','),
  );
  const machineSig = machines.map((m) => `${m.id}:${m.name}:${m.status.state}:${m.status.waiting}`).join(',');
  const outboxSig = useOutbox((s) => s.version);
  // A slow response from before an answer must not bring its card back.
  const latest = useRef({ open: 0, past: 0 });
  const load = useCallback(async (previous = false) => {
    const feed = previous ? 'past' : 'open';
    const version = ++latest.current[feed];
    const others = useMachines.getState().list.filter((m) => m.status.state === 'online');
    const sources = [{ base: '' }, ...others.map((m) => ({ base: `/m/${m.id}`, name: m.name, waiting: previous ? undefined : m.status.waiting }))];
    const next = await Promise.all(sources.map(async (s) => ({ ...s, items: await listOf(s.base, previous) })));
    if (version === latest.current[feed]) (previous ? setPast : setOpen)(next);
  }, []);

  useEffect(() => {
    void useMachines.getState().load().catch(() => {});
  }, []);
  useEffect(() => {
    void load();
  }, [load, waitingSig, machineSig, outboxSig]);
  useEffect(() => {
    if (history) void load(true);
    else setPast(null);
    return () => { latest.current.past++; };
  }, [load, history, machineSig, outboxSig]);
  // Some requests (a browser, a key) arrive without a session changing.
  useEffect(() => {
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') void load();
    }, 8000);
    return () => clearInterval(timer);
  }, [load]);

  return { open, past, load, many: machines.length > 0 };
}

export interface RequestGroup {
  id: string;
  source: Source;
  project?: Space;
  items: InboxItem[];
}

/** Keep held drafts for one session together, with Send all. History is one row per decision.
 * Session keys and project IDs are local to a machine. Only use the current machine's session list there. */
export function useRequestGroups(sources: Source[] | null, spaces: Space[] | null, history = false) {
  const local = sources?.find((s) => s.base === machineBase);
  // Session activity elsewhere shouldn't repaint all the cards. Subscribe only to these assignments.
  const projectIds = useSessions(useShallow((s) => {
    const ids = new Map<string, string>();
    for (const it of local?.items ?? []) {
      if (!it.key || !s.byKey[it.key]) continue;
      const id = sessionSpaceId(s.byKey[it.key]);
      if (id) ids.set(it.key, id);
    }
    return ids;
  }));
  const projects = new Map(spaces?.map((s) => [s.id, s]));
  const groups: RequestGroup[] = [];
  for (const source of sources ?? []) {
    const held = new Map<string, RequestGroup>();
    const rest: RequestGroup[] = [];
    for (const it of source.items ?? []) {
      const group = !history && it.outbox?.key;
      const existing = group && held.get(group);
      if (existing) {
        existing.items.push(it);
        continue;
      }
      const project = source === local && it.key ? projects.get(projectIds.get(it.key) ?? '') : undefined;
      const id = source.base + (group ? '/held/' + group : '/item/' + it.id);
      const entry = { id, source, project, items: [it] };
      if (!history && it.outbox) held.set(group || it.id, entry);
      else rest.push(entry);
    }
    groups.push(...held.values(), ...rest);
  }
  return groups;
}
