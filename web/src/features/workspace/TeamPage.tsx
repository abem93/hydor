import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, CircleCheck, ListChecks, MessageSquare, Square, UserRoundPlus } from 'lucide-react';
import { DEFAULT_ASSISTANT } from '@shared/assistants';
import { isConfidential } from '@shared/confidential';
import type { InboxItem } from '@shared/inbox';
import { spaceColor, type SpaceView } from '@shared/spaces';
import type { SessionSummary } from '@shared/types';
import { Button, cx, IconButton } from '../../components/ui';
import { tr } from '../../i18n/runtime';
import { api } from '../../lib/api';
import { ago, timeAgo, untilText } from '../../lib/format';
import { go, openProject, openSession } from '../../lib/nav';
import { stopSession } from '../../lib/store';
import { waitLabel } from '../children/WaitReasons';
import { useOutbox } from '../outbox/store';
import { usePlanUi } from '../plan/state';
import { ApprovalCard } from '../session/Approval';
import { ActivityText } from '../sessions/SessionList';
import { DoneLine } from '../sessions/DoneLine';
import { sessionStatus, type Status } from './handoffs';
import { agentStyle, Identity, StatusMark, statusLabels, useWorkspace, Workspace } from './parts';

// Ask this machine's inbox once for all its sessions, including sessions outside the sidebar window.
// Keep form state while refreshing. A key or browser prompt can arrive without a session status change.
function useRequests(waiting: SessionSummary[]) {
  const signature = waiting.map((s) => `${s.key}:${s.live?.pendingApprovals ?? 0}`).sort().join(',');
  const version = useOutbox((s) => s.version);
  const [items, setItems] = useState<InboxItem[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const reload = () => setRefresh((n) => n + 1);
  useEffect(() => {
    const controller = new AbortController();
    let pending = false;
    async function load() {
      pending = true;
      try {
        const r = await api<{ items: InboxItem[] }>('/api/inbox', { signal: controller.signal });
        if (controller.signal.aborted) return;
        setItems(r.items.filter((i) => i.key));
        setFailed(false);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      } finally {
        pending = false;
      }
    }
    void load();
    const timer = setInterval(() => { if (!pending && document.visibilityState === 'visible') void load(); }, 8000);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, [signature, version, refresh]);
  const covered = new Set(items?.map((i) => i.key));
  return { items, failed, reload, extra: waiting.filter((s) => !covered.has(s.key)) };
}

function Request({ s, item, project, reload, inline }: { s?: SessionSummary; item?: InboxItem; project?: SpaceView; reload: () => void; inline?: boolean }) {
  const key = s?.key ?? item?.key;
  if (!key) return null;
  const agent = s?.agent ?? item?.agent;
  const title = s?.title ?? item?.session ?? tr('A session');
  const hidden = isConfidential(s?.extra);
  const detail = !hidden && (item?.approval?.questions?.[0]?.question || item?.detail || s?.live?.need?.detail);
  const question = (s?.workState && waitLabel(s.workState)) || tr('Needs you');
  return (
    <article className="ws-request" style={agentStyle(s)}>
      <button type="button" className="flex w-full min-w-0 items-center gap-3 rounded-lg text-left hover:text-accent" onClick={() => openSession(key)} aria-label={`Open session · ${title}`}>
        <span className="min-w-0 flex-1">
          {s && <Identity s={s} />}
          <span translate="no" className="mt-1 block truncate text-[12.5px] text-fg-2" title={title}>
            {project && <>{project.name} · </>}{title}
          </span>
        </span>
        {item && !item.approval && <span className="shrink-0 text-xs text-fg-3">{timeAgo(item.at)}</span>}
        <ArrowUpRight size={16} className="shrink-0" aria-hidden />
      </button>
      {inline && item?.approval && agent && !hidden ? (
        <div className="ws-answer">
          <ApprovalCard a={item.approval} sessionKey={key} agent={agent} onDone={reload} />
        </div>
      ) : (
        <>
          <h2 className="mt-3 mb-1 text-[16px] font-semibold tracking-tight" translate={item && !hidden ? 'no' : undefined}>{item && !hidden ? item.title : question}</h2>
          {detail && <p translate="no" className="mb-2 line-clamp-3 max-w-[72ch] text-[13px] text-fg-2">{detail}</p>}
          <div className="mt-auto pt-2">
            <Button variant="primary" size="sm" onClick={() => item ? go(item.path) : openSession(key)}>{item ? 'Open' : 'Open session'}</Button>
          </div>
        </>
      )}
    </article>
  );
}

function Summary({ s, status }: { s: SessionSummary; status: Status }) {
  if (s.workState?.kind === 'waiting-dependency') return <>{waitLabel(s.workState)}</>;
  if (status === 'waiting' && s.resumeAt) return <>{untilText(s.resumeAt)}</>;
  if (status === 'working' && s.step && !isConfidential(s.extra)) return <>{tr(`Step ${s.step.n} of ${s.step.of}`)} · <span translate="no" title={s.step.text}>{s.step.text}</span></>;
  if (status === 'working' || s.external) return <ActivityText s={s} />;
  if (s.workState?.kind === 'done' && s.doneAt && !isConfidential(s.extra)) return <DoneLine s={s} />;
  const model = s.live?.model || s.model;
  return <>{model && <span translate="no">{model} · </span>}{ago(s.updatedAt || s.createdAt)}</>;
}

function ActivityRow({ s, status, project, split }: { s: SessionSummary; status: Status; project?: SpaceView; split: boolean }) {
  const stop = s.live?.status === 'working' && !s.live.memory && !s.subagentOf;
  const plan = !!s.step && !isConfidential(s.extra);
  return (
    <li className={cx('ws-row', split && 'ws-split')}>
      <button type="button" className="ws-open" onClick={() => openSession(s.key)}>
        <Identity s={s} />
        <span className="ws-summary min-w-0">
          <span translate="no" title={s.title} className="block truncate text-[13.5px] font-medium">{s.title}</span>
          <span className="block truncate text-xs text-fg-3"><Summary s={s} status={status} /></span>
          {project && <span translate="no" className="ws-small-project truncate text-xs text-fg-3">{project.name}</span>}
        </span>
      </button>
      {project ? (
        <button type="button" translate="no" title={project.name} onClick={() => openProject(project.id)} className="ws-project flex min-w-0 items-center gap-2 text-xs text-fg-3 hover:text-accent">
          <span aria-hidden className="size-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: spaceColor(project) }} />
          <span className="truncate">{project.name}</span>
        </button>
      ) : <span className="ws-project text-xs text-fg-3">No project</span>}
      <StatusMark status={status} />
      <div className="ws-row-actions flex items-center justify-end gap-1">
        {stop ? (
          <IconButton label={`Stop turn · ${s.title}`} onClick={() => void stopSession(s.key, 'turn')}><Square size={14} /></IconButton>
        ) : plan && (
          <IconButton label={`Show the plan · ${s.title}`} onClick={() => { usePlanUi.getState().toggle(s.key, true); openSession(s.key); }}><ListChecks size={16} /></IconButton>
        )}
        <IconButton label={`Open session · ${s.title}`} onClick={() => openSession(s.key)}><MessageSquare size={16} /></IconButton>
      </div>
    </li>
  );
}

const filters = ['all', 'working', 'waiting', 'ready', 'stopping', 'stopped', 'failed'] as const;
type Filter = typeof filters[number];
const pageSize = 30;
const rank: Record<Status, number> = { needs: 0, working: 1, waiting: 2, stopping: 3, stopped: 3, failed: 4, ready: 5 };

export function TeamPage() {
  const { loaded, sessions, projects } = useWorkspace();
  const [filter, setFilter] = useState<Filter>('all');
  const [limit, setLimit] = useState(pageSize);
  const { byKey, waiting, rows, agents, projectCount } = useMemo(() => {
    const list = sessions.filter((s) => !s.subagentOf);
    const all = list.map((s) => ({ s, status: sessionStatus(s) }));
    return {
      byKey: new Map(list.map((s) => [s.key, s])),
      waiting: all.filter((r) => r.status === 'needs').map((r) => r.s),
      rows: all.filter((r) => r.status !== 'needs').sort((a, b) => rank[a.status] - rank[b.status]),
      agents: new Set(list.map((s) => s.extra?.assistant ?? DEFAULT_ASSISTANT)).size,
      projectCount: new Set(list.map((s) => s.extra?.space).filter(Boolean)).size,
    };
  }, [sessions]);
  const { items, failed, reload, extra } = useRequests(waiting);
  // QuestionForm listens for 1–9 on window. Keep the oldest question inline until answered so
  // a keystroke only picks one answer. Other questions open in their own conversations.
  const question = items?.findLast((i) => i.kind === 'question' && !isConfidential(byKey.get(i.key!)?.extra));
  const count = (items?.length ?? 0) + extra.length;
  const loading = !loaded || (!items && !failed);
  const matching = rows.filter((r) => filter === 'all' || filter === r.status);
  const title = count || failed || loading ? tr('Needs you') : tr('You’re caught up');
  return (
    <Workspace title={title} count={count} loading={loading} actions={
      <>
        {!loading && sessions.length > 0 && <span className="ws-totals text-xs text-fg-3">
          {agents === 1 ? '1 agent' : `${agents} agents`}{' · '}{projectCount === 1 ? '1 project' : `${projectCount} projects`}
        </span>}
        <Button size="sm" icon={<UserRoundPlus size={15} />} onClick={() => go('/agents?new=1')}>New agent</Button>
      </>
    }>
      {failed && <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-warn" role="alert">
        Couldn’t refresh requests. <Button size="sm" onClick={reload}>Retry</Button>
      </div>}
      {count ? (
        <div className="ws-requests">
          {items?.map((item) => {
            const s = byKey.get(item.key!);
            return <Request key={item.id} item={item} s={s} project={projects.get(s?.extra?.space ?? '')} reload={reload} inline={item.kind !== 'question' || item === question} />;
          })}
          {extra.map((s) => <Request key={s.key} s={s} project={projects.get(s.extra?.space ?? '')} reload={reload} />)}
        </div>
      ) : !failed && <div className="flex items-center gap-2 text-[13px] text-fg-2"><CircleCheck className="text-ok" size={16} />No decisions waiting.</div>}
      <div className="mt-6 mb-2 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[17px] font-semibold tracking-tight">Session activity</h2>
        <div className="ws-filters flex flex-wrap items-center gap-1" role="group" aria-label="Filter sessions">
          {filters.map((f) => {
            const n = f === 'all' ? rows.length : rows.filter((r) => r.status === f).length;
            if (!n && filter !== f && (f === 'stopping' || f === 'stopped' || f === 'failed')) return null;
            return <button type="button" key={f} aria-pressed={filter === f} onClick={() => { setFilter(f); setLimit(pageSize); }}>
              {f === 'all' ? tr('All') : statusLabels[f]()} <span className="tnum">{n}</span>
            </button>;
          })}
        </div>
      </div>
      <ul>
        {matching.slice(0, limit).map(({ s, status }, i) => <ActivityRow key={s.key} s={s} status={status} project={projects.get(s.extra?.space ?? '')} split={i > 0 && matching[i - 1].status !== status} />)}
      </ul>
      {!matching.length && <p className="border-t border-line py-6 text-sm text-fg-3">{sessions.length ? 'No sessions in this group.' : 'Start a new session to see its activity here.'}</p>}
      {matching.length > limit && <Button className="mt-3" size="sm" onClick={() => setLimit(limit + pageSize)}>Show more</Button>}
    </Workspace>
  );
}
