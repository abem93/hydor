// The work tray: everything this session started (its Hydor subagents, its program's own subagents, and its background
// tasks and jobs) above the message box. The composer controls the tray, each group its own rows.
// Tasks and jobs open in panels, and subagents open as sessions.
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { ChevronRight, CircleStop, Layers, MoreHorizontal } from 'lucide-react';
import type { BackgroundTask, SessionSummary } from '@shared/types';
import { modelLabel, useCatalog } from '../../components/AgentPickers';
import { IconButton, MenuItem, Popover, useConfirm } from '../../components/ui';
import { openSession } from '../../lib/nav';
import { useLive, useSessions, useTimeline } from '../../lib/store';
import { canStopChild, childrenOf, needsLine, programSubs, workItems, workSummary, type WorkItem } from '../../lib/work';
import { stoppable } from '../children/ProgramCard';
import { ChildIcon, ChildStatus, HYDOR_SUBAGENT_HINT, ProgramSubRow, stopEverything, TaskItem, WorkRow } from './WorkRow';
import { agentName } from '../../components/AgentIcon';
import { useTaskPanel } from './TaskLog';
import { WaitReasons, waitLabel } from '../children/WaitReasons';
import { useSessionJobRows } from '../jobs/SessionJobs';
import './WorkTray.css';

function ChildItem({ item }: { item: Extract<WorkItem, { type: 'child' }> }) {
  const s = item.s;
  // Its model by the name the model menu gives it ("Sonnet 5.5"), not its id.
  const cat = useCatalog(s.agent, s.acpAgent);
  const model = s.model ? modelLabel(cat, s.model) : undefined;
  const kind = [agentName(s.agent, s.acpName), model].filter(Boolean).join(' · ');
  return (
    <div>
      <WorkRow
        icon={<ChildIcon s={s} agent={s.agent} />}
        title={s.title}
        kind={
          <span className="truncate" title={HYDOR_SUBAGENT_HINT}>
            <span className="sr-only">Hydor subagent</span>
            <span translate="no">{kind}</span>
          </span>
        }
        status={<ChildStatus s={s} state={item.state} />}
        cost={s.stats?.costUsd}
        onOpen={() => openSession(s.key)}
        onStop={canStopChild(s, item.state) ? () => void stopEverything(s.key) : undefined}
        stopLabel="Stop this subagent"
        compact
      />
      <WaitReasons state={s.workState} personLink={false} className="px-3.5 pb-2 pl-10" />
    </div>
  );
}

/** A subagent of the session's own program: it opens as a session of its own once it has one, and Claude Code's stops from here. */
function SubItem({ item, lead, here, tasks, onStop }: { item: Extract<WorkItem, { type: 'sub' }>; lead: SessionSummary; here: boolean; tasks: BackgroundTask[]; onStop: (t: BackgroundTask) => void }) {
  const sub = item.sub;
  const stop = stoppable(lead, here, sub, tasks);
  return <ProgramSubRow lead={lead} sub={sub} onOpen={sub.key ? () => openSession(sub.key!) : undefined} onStop={stop ? () => onStop(stop) : undefined} />;
}

function WorkGroup({ label, rows, tone = 'text-fg-2', folded = false }: { label: string; rows: ReactNode[]; tone?: string; folded?: boolean }) {
  const id = useId();
  // Follow the live default until the person chooses to open or close this group.
  const [choice, setChoice] = useState<boolean>();
  const expanded = choice ?? !folded;
  if (!rows.length) return null;
  return (
    <div>
      <h3 className="work-heading">
        <button type="button" aria-expanded={expanded} aria-controls={id} onClick={() => setChoice(!expanded)}>
          <ChevronRight size={16} aria-hidden className="work-chevron" />
          <span className={tone}>{label}</span>
          <span className="tnum font-medium text-fg-3">{rows.length}</span>
        </button>
      </h3>
      <div id={id} hidden={!expanded} className="divide-y divide-line">
        {expanded && rows}
      </div>
    </div>
  );
}

function WorkMenu({ sessionKey }: { sessionKey: string }) {
  const anchor = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [confirm, confirmNode] = useConfirm();
  useEffect(() => {
    if (open) menu.current?.querySelector('button')?.focus({ preventScroll: true });
  }, [open]);
  const close = () => {
    if (menu.current?.contains(document.activeElement)) anchor.current?.focus({ preventScroll: true });
    setOpen(false);
  };
  const stop = async () => {
    close();
    const ok = await confirm({
      title: 'Stop all?',
      body: 'This stops the current turn, subagents and supported tasks. Messages will pause. Jobs keep running.',
      confirm: 'Stop all',
      danger: true,
    });
    anchor.current?.focus({ preventScroll: true });
    if (ok) void stopEverything(sessionKey);
  };
  return (
    <>
      <IconButton ref={anchor} type="button" label="More" aria-haspopup="dialog" aria-expanded={open} active={open} onClick={() => setOpen(!open)} className="mr-1">
        <MoreHorizontal size={16} aria-hidden />
      </IconButton>
      <Popover anchor={anchor} open={open} onClose={close} prefer="above" align="end" width={200} title="Background work">
        <div ref={menu}>
          <MenuItem icon={<CircleStop size={16} aria-hidden />} onClick={stop} danger wrap>
            Stop all
          </MenuItem>
        </div>
      </Popover>
      {confirmNode}
    </>
  );
}

export function WorkTray({ s, open, onToggle }: { s: SessionSummary; open: boolean; onToggle: () => void }) {
  const byKey = useSessions((x) => x.byKey);
  const lv = useLive((x) => x.byKey[s.key]);
  const live = lv?.live ?? s.live ?? null;
  // Tasks of a session open elsewhere are listed, not stoppable from here.
  const here = !!live && live.status !== 'exited';
  const running = live?.backgroundTasks;
  const ended = live?.endedTasks;
  const outside = s.external?.backgroundTasks;
  const tasks = useMemo(() => (here ? [...(running ?? []), ...(ended ?? [])] : (outside ?? [])), [here, running, ended, outside]);
  const kids = useMemo(() => childrenOf(byKey, s.key), [byKey, s.key]);
  // The program's own subagents: the calls that started them in the conversation, with the tasks it lists. Alive: it runs
  // here or in another client; otherwise one still running when last seen died with it.
  const timeline = useTimeline((x) => x.byKey[s.key]?.items);
  const alive = (here && live?.status !== 'error') || !!s.external;
  const subs = useMemo(() => programSubs(s.agent, timeline ?? [], tasks, alive), [s.agent, timeline, tasks, alive]);
  const sum = useMemo(() => workSummary(workItems(kids, tasks, subs)), [kids, tasks, subs]);
  const panel = useTaskPanel(s.key, here, tasks);
  // Its jobs (the `job` command, SLURM jobs, runs of Experiments): they count in its "N in background" too.
  const jobs = useSessionJobRows(s.key, (s.jobs ?? 0) > 0);
  const listId = useId();
  const program = agentName(s.agent, s.acpName);
  const inTeam = kids.length > 0 || typeof s.extra?.parent === 'string' || !!s.helpers;
  const waiting = s.workState?.kind === 'waiting-dependency' || (inTeam && s.workState?.kind === 'waiting-person') ? s.workState : undefined;
  const runningCount = sum.active.length - sum.needs - sum.blocked + jobs.running;
  const waitingCount = sum.blocked + jobs.queued;
  const historyOnly = !waiting && !sum.active.length && !jobs.rows.length;
  if (historyOnly && !sum.idle.length && !sum.failed.length && !sum.finished.length) return null;
  // Hydor subagents stop wherever the session is; its own tasks and subagents only while it runs here. Its jobs stop
  // from their own rows (and the Jobs page), not from Stop all.
  const canStopAll = sum.children > 0 || (here && sum.tasks > 0);
  const row = (item: WorkItem) => {
    switch (item.type) {
      case 'child':
        return <ChildItem key={`c:${item.id}`} item={item} />;
      case 'sub':
        return <SubItem key={`s:${item.id}`} item={item} lead={s} here={here} tasks={tasks} onStop={panel.stop} />;
      case 'task':
        return <TaskItem key={`t:${item.id}`} t={item.t} program={program} onOpen={() => panel.open(item.t)} onStop={here && item.state === 'running' ? () => panel.stop(item.t) : undefined} compact />;
    }
  };
  return (
    <div data-tip="tray" className="session-work">
      <div className="flex items-center">
        <button type="button" aria-expanded={open} aria-controls={listId} onClick={onToggle} className="work-toggle">
          <span className="work-summary">
            <span className="work-title"><Layers size={16} aria-hidden className="shrink-0 text-fg-2" />Background work</span>
            <span className="work-counts tnum">
              {waiting && <span className="text-warn">{waitLabel(waiting)}</span>}
              {sum.needs > 0 && <span className="text-warn">{needsLine(sum.needs)}</span>}
              {runningCount > 0 && <span className="text-busy">{`${runningCount} running`}</span>}
              {waitingCount > 0 && <span className="text-warn">{`${waitingCount} waiting`}</span>}
              {sum.failed.length > 0 && <span className="text-err">{`${sum.failed.length} failed`}</span>}
              {historyOnly && sum.idle.length > 0 && <span className="text-fg-3">{`${sum.idle.length} idle`}</span>}
              {historyOnly && sum.finished.length > 0 && <span className="text-fg-3">{`${sum.finished.length} finished`}</span>}
            </span>
          </span>
          <ChevronRight size={16} aria-hidden className="work-chevron" />
        </button>
        {canStopAll && <WorkMenu sessionKey={s.key} />}
      </div>
      <div id={listId} hidden={!open} className="work-groups">
        {open && <>
          {waiting && <WaitReasons state={waiting} className="flex px-3.5 py-2" />}
          <WorkGroup label="Needs you" tone="text-warn" rows={sum.active.filter((item) => item.state === 'needs').map(row)} />
          <WorkGroup label="Failed" tone="text-err" rows={sum.failed.map(row)} />
          <WorkGroup label="Waiting for other work" tone="text-warn" rows={sum.active.filter((item) => item.state === 'blocked').map(row)} />
          <WorkGroup label="Running" tone="text-busy" rows={[...sum.active.filter((item) => item.state === 'running').map(row), ...jobs.rows.slice(0, jobs.running)]} />
          <WorkGroup label="Queued jobs" rows={jobs.rows.slice(jobs.running)} />
          <WorkGroup label="Idle" rows={sum.idle.map(row)} folded={!historyOnly} />
          <WorkGroup label="Finished" rows={sum.finished.map(row)} folded={!historyOnly} />
        </>}
      </div>
      {panel.node}
      {jobs.overlays}
    </div>
  );
}
