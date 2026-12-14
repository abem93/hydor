// The work tray: everything this session started (its Hydor subagents, its program's own subagents, and its background
// tasks and jobs) above the message box. The summary opens to current work first, with finished work tucked away
// while anything else is listed. Tasks and jobs open in panels, and subagents open as sessions.
import { useId, useMemo, useState } from 'react';
import { ChevronRight, History } from 'lucide-react';
import type { BackgroundTask, SessionSummary } from '@shared/types';
import { modelLabel, useCatalog } from '../../components/AgentPickers';
import { cx } from '../../components/ui';
import { openSession } from '../../lib/nav';
import { useLive, useSessions, useTimeline } from '../../lib/store';
import { canStopChild, childrenOf, needsLine, programSubs, workItems, workSummary, type WorkItem } from '../../lib/work';
import { stoppable } from '../children/ProgramCard';
import { ChildIcon, ChildStatus, HYDOR_SUBAGENT_HINT, ProgramSubRow, stopEverything, TaskItem, WorkRow } from './WorkRow';
import { agentName } from '../../components/AgentIcon';
import { useTaskPanel } from './TaskLog';
import { WaitReasons, waitLabel } from '../children/WaitReasons';
import { useSessionJobRows } from '../jobs/SessionJobs';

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

export function WorkTray({ s }: { s: SessionSummary }) {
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
  const [open, setOpen] = useState(false);
  const [finishedOpen, setFinishedOpen] = useState(false);
  const listId = useId();
  const finishedId = useId();
  const program = agentName(s.agent, s.acpName);
  const inTeam = kids.length > 0 || typeof s.extra?.parent === 'string' || !!s.helpers;
  const waiting = s.workState?.kind === 'waiting-dependency' || (inTeam && s.workState?.kind === 'waiting-person') ? s.workState : undefined;
  const quiet = inTeam && (s.workState?.kind === 'idle' || s.workState?.kind === 'done') ? s.workState.kind : undefined;
  const runningCount = sum.active.length - sum.needs - sum.blocked + jobs.running;
  const going = sum.active.length + jobs.running + jobs.queued > 0;
  const showFinishedToggle = sum.finished.length > 0 && (going || sum.failed.length > 0);
  const showFinished = !showFinishedToggle || finishedOpen;
  if (!waiting && !going && !sum.idle.length && !sum.failed.length && !sum.finished.length) return null;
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
    <div data-tip="tray" className="mb-2 overflow-hidden rounded-2xl border border-line bg-panel">
      <div className="flex items-center">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => {
            if (open) setFinishedOpen(false);
            setOpen(!open);
          }}
          className="flex min-h-11 min-w-0 flex-1 items-center gap-2 px-3 py-2 text-left transition-colors hover:bg-bg-2 focus-visible:outline-offset-[-2px]"
        >
          <ChevronRight size={14} aria-hidden className={cx('shrink-0 text-fg-3 transition-transform duration-200 motion-reduce:transition-none', open && 'rotate-90')} />
          <span className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <span className="text-[13px] font-semibold text-fg">Subagents and tasks</span>
            <span className="flex min-w-0 flex-wrap gap-x-2.5 gap-y-0.5 text-[12px]">
              {waiting && <span className="font-medium text-warn">{waitLabel(waiting)}</span>}
              {quiet && <span className="text-fg-3">{quiet === 'idle' ? 'Idle' : 'Done'}</span>}
              {sum.needs > 0 && <span className="font-medium text-warn">{needsLine(sum.needs)}</span>}
              {sum.blocked > 0 && <span className="font-medium text-warn">{`${sum.blocked} waiting on dependencies`}</span>}
              {sum.idle.length > 0 && <span className="text-fg-3">{`${sum.idle.length} idle`}</span>}
              {runningCount > 0 && <span className="font-medium text-busy">{`${runningCount} running`}</span>}
              {jobs.queued > 0 && <span className="font-medium text-fg-2">{jobs.queued === 1 ? '1 job waiting' : `${jobs.queued} jobs waiting`}</span>}
              {sum.failed.length > 0 && <span className="font-medium text-err">{`${sum.failed.length} failed`}</span>}
              {sum.finished.length > 0 && (!open || !showFinishedToggle) && <span className="text-fg-3">{`${sum.finished.length} finished`}</span>}
            </span>
          </span>
        </button>
        {canStopAll && (
          <button
            type="button"
            onClick={() => void stopEverything(s.key)}
            className="mr-1.5 min-h-8 shrink-0 rounded-md px-2 text-[12.5px] font-medium text-fg-2 transition-colors hover:bg-err/10 hover:text-err"
          >
            Stop all
          </button>
        )}
      </div>
      <div id={listId} hidden={!open} className="max-h-[min(290px,40dvh)] divide-y divide-line overflow-y-auto border-t border-line">
        {open && <>
          {waiting && <WaitReasons state={waiting} className="flex px-3.5 py-2" />}
          {sum.active.map(row)}
          {sum.idle.map(row)}
          {jobs.rows}
          {sum.failed.map(row)}
          {showFinishedToggle && (
            <button type="button" aria-expanded={finishedOpen} aria-controls={finishedId} onClick={() => setFinishedOpen((o) => !o)} className="flex min-h-11 w-full items-center gap-2.5 px-3.5 py-2 text-left text-[12.5px] font-medium text-fg-2 transition-colors hover:bg-bg-2 focus-visible:outline-offset-[-2px]">
              <History size={16} aria-hidden className="shrink-0 text-fg-3" />
              <span className="min-w-0 flex-1">{`${sum.finished.length} finished`}</span>
              <ChevronRight size={15} aria-hidden className={cx('shrink-0 text-fg-3 transition-transform duration-200 motion-reduce:transition-none', finishedOpen && 'rotate-90')} />
            </button>
          )}
          {sum.finished.length > 0 && (
            <div id={finishedId} hidden={!showFinished} className="divide-y divide-line">
              {showFinished && sum.finished.map(row)}
            </div>
          )}
        </>}
      </div>
      {panel.node}
      {jobs.overlays}
    </div>
  );
}
