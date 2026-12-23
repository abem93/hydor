import { useState } from 'react';
import {
  Activity, ArrowUpRight, CalendarClock, ChevronDown, ChevronUp, Clock3, Copy, Folder, History, MonitorUp, Pause, Pencil, Play, Trash2,
} from 'lucide-react';
import { TRIGGER_LABEL, type TaskRun } from '@shared/automations';
import { Button, Throbber } from '../../components/ui';
import { enc } from '../../lib/api';
import { useApp } from '../../lib/store';
import { duration, money, tildify } from '../../lib/format';
import { go, openSession } from '../../lib/nav';
import { Notepad, RunRow } from './History';
import { Avatar, Owner, Program, Status } from './ScheduleLists';
import { canCopy, failedStart, isTrigger, type ScheduleActions, type ScheduleRow } from './scheduleRows';
import { localTime, RunDots } from './parts';

export function ScheduleInspector({ row, tz, runs, actions, refresh, viewSchedule }: {
  row: ScheduleRow;
  tz: string;
  runs: TaskRun[] | null;
  actions: ScheduleActions;
  refresh: () => void;
  viewSchedule: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const home = useApp((s) => s.boot?.home);
  const [all, setAll] = useState(false);
  const { item: it, run, at, band } = row;
  const { task, last } = it;
  const message = task.kind === 'message';
  const link = run ?? last;
  const open = link?.appRun ? () => go(`/apps/runs/${enc(link.appRun!)}`) : link?.key ? () => openSession(link.key!) : undefined;
  const active = last?.status === 'running';
  const older = run && run.startedAt !== last?.at;
  const showRun = !!run || !at && !!last && !['done', 'silent'].includes(last.status);
  const primaryLink = older || active || link?.status === 'blocked' ? open : undefined;
  const busy = actions.busy(it);
  const kind = !it.enabled ? 'Paused' : isTrigger(it) ? 'Event trigger' : it.kind === 'once' ? 'One-time schedule' : 'Recurring schedule';
  const started = last?.at ?? task.lastAt;
  const recent = runs?.slice(0, all ? undefined : 6);
  return (
    <div className="scInspector">
      <div className="scLine">
        <span className="scHint">
          {run ? <History size={16} /> : isTrigger(it) ? <Activity size={16} /> : <CalendarClock size={16} />}
          {at ? localTime(at, tz) : kind}
        </span>
        <button type="button" className="scLink" onClick={() => actions.edit(it)}>
          <Pencil size={14} />{message ? 'Open the session' : it.board ? 'Open board' : it.app?.daily ? 'Open app' : 'Edit'}
        </button>
      </div>
      <h2 translate="no">{it.name}</h2>
      <div className="scOwner">
        <Avatar item={it} />
        {it.agent || it.app || it.board ? (
          <button type="button" className="text-left hover:underline" onClick={() => go(it.edit)}><b><Owner item={it} /></b></button>
        ) : <b><Owner item={it} /></b>}
        <Program item={it} />
      </div>
      <div className="scActions">
        {primaryLink ? (
          <Button variant="primary" onClick={primaryLink}>{link?.appRun ? 'Open its run' : 'Open session'} <ArrowUpRight size={14} /></Button>
        ) : !it.board && (
          <Button variant="primary" disabled={busy || active} onClick={() => actions.run(it)} icon={busy ? <Throbber /> : <Play size={14} />}>
            {message ? 'Send now' : active ? 'Running' : 'Run now'}
          </Button>
        )}
        <Button disabled={busy} onClick={() => actions.toggle(it)} icon={it.enabled ? <Pause size={14} /> : <Play size={14} />}>
          {it.enabled ? 'Pause' : 'Resume'}
        </Button>
      </div>
      {run && <button type="button" className="scLink mt-2" onClick={viewSchedule}>View schedule</button>}
      {showRun && link && (
        <div className="scSummary" data-state={link.status}>
          <div className="scLine">
            <Status status={link.status} />
            <small>{run ? <>
              {run.dry ? 'Test without sending' : TRIGGER_LABEL[run.trigger]}
              {run.endedAt && <> · {duration(run.endedAt - run.startedAt)}</>}
              {!!run.costUsd && <> · {money(run.costUsd)}</>}
            </> : last && localTime(last.at, tz)}</small>
          </div>
          {(link.summary || run?.error) && <p translate="no">{link.summary ?? run?.error}</p>}
          {open && !primaryLink && <button type="button" className="scLink" onClick={open}>{link.appRun ? 'Open its run' : 'Open session'} <ArrowUpRight size={14} /></button>}
        </div>
      )}
      {band && (
        <div className="scSummary">
          <div>{band.runs} ran · {band.planned} to come {!!band.costUsd && <> · {money(band.costUsd)}</>}</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {Object.entries(band.by).map(([s, count]) => <span className="inline-flex gap-1" key={s}>{count} <Status status={s as TaskRun['status']} /></span>)}
          </div>
        </div>
      )}
      {!it.enabled && it.pausedReason && <p className="mt-3 text-warn" translate="no">{it.pausedReason}</p>}
      {failedStart(it) && <p className="mt-3 text-err">Could not start: <span translate="no">{it.lastStatus}</span></p>}
      {task.check && <p className="mt-3 text-fg-3">Last check · {localTime(task.check.at, tz)} <span translate="no">{task.check.note}</span></p>}
      <div className="scTimes">
        <div><CalendarClock size={16} /><span>When</span><b>{it.when}</b></div>
        <div>
          <Clock3 size={16} /><span>{it.kind === 'watch' ? 'Next check' : it.kind === 'webhook' ? 'Source' : 'Next run'}</span>
          <b>{!it.enabled ? 'Paused' : it.kind === 'webhook' ? 'Incoming request' : it.nextAt ? localTime(it.nextAt, tz) : 'No upcoming run'}</b>
        </div>
        <div>
          <History size={16} /><span>Last run</span>
          <b>
            <RunDots recent={it.recent} />{' '}
            {started ? localTime(started, tz) : 'No runs yet'}
          </b>
        </div>
        {it.projects.length ? (
          <div><Folder size={16} /><span>Project</span><b translate="no">{it.projects.map((s) => s.name).join(', ')}</b></div>
        ) : !!task.cwd && !it.app && <div><Folder size={16} /><span>Folder</span><b translate="no" title={task.cwd}>{tildify(task.cwd, home)}</b></div>}
        {!!task.until && <div><Clock3 size={16} /><span>Until</span><b>{localTime(task.until, tz)}</b></div>}
      </div>
      {task.target && !message && <button type="button" className="scLink mb-3" onClick={() => openSession(task.target!)}>Open the session <ArrowUpRight size={14} /></button>}
      {task.prompt && !task.app && !it.board && (
        <div className="scInstructions">
          <h3 className="scSection">{message ? 'Message' : run ? 'Current instructions' : 'Instructions'}</h3>
          <p translate="no">{task.prompt}</p>
        </div>
      )}
      {!message && (
        <div className="scLatest">
          <h3 className="scSection">Recent runs <span>{runs?.length}</span></h3>
          {!runs ? <Throbber /> : !runs.length ? <p className="text-fg-3">No runs yet</p> : recent?.map((r) => (
            <div className="scHist" key={r.id}>
              <button type="button" aria-expanded={expanded === r.id} onClick={() => setExpanded(expanded === r.id ? null : r.id)}>
                <span>{localTime(r.startedAt, tz)}</span>
                <Status status={r.status} />
                {expanded === r.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              {expanded === r.id && <RunRow r={r} tz={tz} onRerun={refresh} />}
            </div>
          ))}
          {runs && runs.length > 6 && <button type="button" className="scLink" onClick={() => setAll(!all)}>{all ? 'Show less' : 'Show all'}</button>}
          <Notepad taskId={it.id} />
        </div>
      )}
      <div className="scFootActions">
        {canCopy(it) && <button type="button" className="scLink" onClick={() => actions.duplicate(it)}><Copy size={14} />Duplicate</button>}
        {actions.move && !it.board && !it.posts && <button type="button" className="scLink" onClick={() => actions.move!(it)}><MonitorUp size={14} />Move to another machine…</button>}
        {it.board ? (
          <button type="button" className="scLink" onClick={() => go(it.edit)}>Stop it on its board</button>
        ) : (
          <button type="button" className="scLink" disabled={busy} onClick={() => actions.remove(it)}><Trash2 size={14} />Delete</button>
        )}
      </div>
    </div>
  );
}
