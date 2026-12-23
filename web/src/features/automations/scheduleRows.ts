// Rows are derived from the current responses. Only their keys go into selection state.
// In particular, two occurrences of one schedule (and two schedules of one agent) are distinct.
import type { ScheduledTask, TaskRun } from '@shared/automations';
import type { ScheduleItem, ScheduleWeek, WeekBand } from '@shared/schedules';
import type { SpaceView } from '@shared/spaces';

export type View = 'agenda' | 'agents' | 'history' | 'calendar';
export type Range = 'all' | 'attention' | 'paused' | 'triggers';
export type Source = ScheduleItem['source'] | 'watch' | 'webhook' | 'all';

export interface ScheduleActions {
  edit: (it: ScheduleItem) => void;
  duplicate: (it: ScheduleItem) => void;
  toggle: (it: ScheduleItem) => void;
  remove: (it: ScheduleItem) => void;
  run: (it: ScheduleItem) => void;
  move?: (it: ScheduleItem) => void;
  busy: (it: ScheduleItem) => boolean;
}

export interface Schedule extends ScheduleItem {
  task: ScheduledTask;
  projects: SpaceView[];
}

export type Run = Omit<TaskRun, 'hasInput'> & { hasInput?: boolean };
export interface ScheduleRow {
  key: string;
  item: Schedule;
  at?: number;
  run?: Run;
  band?: WeekBand;
}

export const isTrigger = (it: ScheduleItem) => it.kind === 'watch' || it.kind === 'webhook';
export const failedStart = (it: ScheduleItem) => !!it.lastStatus && it.lastStatus !== 'ok';
export const canCopy = (it: Schedule) => !it.board && !it.app?.daily && it.task.kind !== 'message';

export function inRange(it: Schedule, range: Range) {
  switch (range) {
    case 'all': return true;
    case 'triggers': return isTrigger(it);
    case 'paused': return !it.enabled;
    case 'attention':
      return failedStart(it) || !!it.pausedReason || it.task.check?.ok === false ||
        !!it.last && ['error', 'failed', 'blocked', 'partial'].includes(it.last.status);
  }
}

export function matchesSource(it: Schedule, source: Source) {
  return source === 'all' || (source === 'watch' || source === 'webhook' ? it.kind === source : it.source === source);
}

/** An explicit project takes precedence over the folder. Fall back to the agent's scope
 * for tasks without a project of their own. A scoped agent may work in several projects. */
export function scheduleProjects(task: ScheduledTask, spaces: SpaceView[], scope?: string[]) {
  if (task.extra?.space) return spaces.filter((s) => s.id === task.extra!.space);
  const folder = spaces.find((s) => s.folder === task.cwd);
  if (folder) return [folder];
  return scope?.length ? spaces.filter((s) => scope.includes(s.id)) : [];
}

export function groupSchedules(items: Schedule[]) {
  const groups = new Map<string, Schedule[]>();
  for (const it of items) {
    const id = it.agent ? 'agent:' + it.agent.id : it.app ? 'app:' + it.app.id : it.board ? 'board:' + it.board.id : it.task.kind === 'message' ? 'messages' : 'tasks';
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id)!.push(it);
  }
  return groups;
}

export function agendaRows(data: ScheduleWeek, items: Map<string, Schedule>): ScheduleRow[] {
  const rows: ScheduleRow[] = [];
  for (const { at, task, ...run } of data.runs) {
    const item = items.get(task);
    if (item) rows.push({ key: 'run:' + run.id, item, at, run: { ...run, taskId: task, startedAt: at } });
  }
  for (const { task, at } of data.next) {
    const item = items.get(task);
    if (item) rows.push({ key: 'next:' + task + ':' + at, item, at });
  }
  rows.sort((a, b) => a.at! - b.at!);
  // Event triggers and high-frequency tasks have totals instead of precise timestamps.
  for (const band of data.bands) {
    const item = items.get(band.task);
    if (item) rows.push({ key: 'band:' + item.id + ':' + data.days[band.day].date, item, band });
  }
  return rows;
}

export function historyRows(runs: TaskRun[], items: Map<string, Schedule>, outcome: TaskRun['status'] | 'all'): ScheduleRow[] {
  const rows: ScheduleRow[] = [];
  for (const run of runs) {
    const item = items.get(run.taskId);
    if (item && (outcome === 'all' || run.status === outcome)) rows.push({ key: 'run:' + run.id, item, at: run.startedAt, run });
  }
  return rows.sort((a, b) => b.at! - a.at!);
}

export function selectedRow(rows: ScheduleRow[], key: string | null, agenda: boolean) {
  const picked = rows.find((r) => r.key === key);
  if (picked || !agenda) return picked ?? rows[0];
  return rows.find((r) => r.run?.status === 'running')
    ?? rows.find((r) => !r.run && r.at != null)
    ?? rows.findLast((r) => r.run)
    ?? rows[0];
}
