// A project's Sessions view lives under Overview, so existing links to the project and its other tabs stay valid.
import { Fragment } from 'react';
import { ChevronRight, Pin } from 'lucide-react';
import type { SessionSummary } from '@shared/types';
import { AgentIcon, agentName } from '../../components/AgentIcon';
import { timeAgo } from '../../lib/format';
import { openSession, projectHref } from '../../lib/nav';
import { ActivityText } from '../sessions/SessionList';
import { sessionSpaceId } from '../sessions/groups';
import { ChildNest } from '../children/Nest';
import type { projectSessionTree } from './projectSessionTree';

const noOpenPath = new Set<string>();

export const sessionsHref = (id: string) => `${projectHref(id)}?view=sessions`;

/** The same parent tree on All projects, Overview and the full session list. */
export function SessionRows({ tree, limit, names }: { tree: ReturnType<typeof projectSessionTree>; limit?: number; names?: Map<string, string> }) {
  const row = (s: SessionSummary) => <div className="group flex min-h-15 w-full min-w-0 items-center gap-2.5 px-3 py-2.5 text-left transition-colors hover:bg-bg-2 sm:gap-3.5 sm:px-4">
    <AgentIcon agent={s.agent} name={s.acpName} size={17} />
    <span className="min-w-0 flex-1">
      <span translate="no" title={s.title} className="block truncate text-[14px] font-medium tracking-tight">{s.title}</span>
      <span className="mt-0.5 flex min-w-0 items-center gap-1 text-[12px] text-fg-3">
        {s.pinned && <Pin size={12} className="shrink-0" aria-label="Pinned" />}
        <span translate="no" className="truncate">{names?.get(sessionSpaceId(s) ?? '') ?? agentName(s.agent, s.acpName)}</span>
      </span>
    </span>
    <ActivityText s={s} className="max-w-[35%] shrink-0 text-[12px] max-sm:hidden" />
    <span className="tnum shrink-0 text-[12px] text-fg-3">{timeAgo(s.updatedAt)}</span>
    <ChevronRight size={15} className="shrink-0 text-fg-3 group-hover:text-accent" />
  </div>;
  return (
    <div className="divide-y divide-line">
      {tree.roots.slice(0, limit).map((s) => (
        <Fragment key={s.key}>
          <button data-project-session-root={s.key} type="button" onClick={() => openSession(s.key)} className="block w-full min-w-0">{row(s)}</button>
          {tree.byParent.has(s.key) && <ChildNest parent={s.key} kids={tree.byParent.get(s.key)!} byParent={tree.byParent} openPath={noOpenPath} activeKey={null} row={row} />}
        </Fragment>
      ))}
    </div>
  );
}
