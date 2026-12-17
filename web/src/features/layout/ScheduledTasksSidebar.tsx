import { useEffect, useState } from 'react';
import { ChevronRight, Clock3 } from 'lucide-react';
import type { ScheduleItem, ScheduleWeek } from '@shared/schedules';
import { cx } from '../../components/ui';
import { api, enc } from '../../lib/api';
import { useUI } from '../../lib/store';

export function ScheduledTasksSidebar({ onGo }: { onGo: (path: string) => void }) {
  const open = useUI((s) => s.sidebarSectionFolds.tasks === false);
  const [tasks, setTasks] = useState<ScheduleItem[] | 'error' | null>(null);

  useEffect(() => {
    if (!open) return;
    let request: AbortController | undefined;
    const load = () => {
      request?.abort();
      const controller = new AbortController();
      request = controller;
      void api<Pick<ScheduleWeek, 'items'>>('/api/automations/week?days=1', { signal: controller.signal }).then(
        ({ items }) => {
          if (!controller.signal.aborted) setTasks(items.filter((item) => item.source === 'task'));
        },
        () => {
          if (!controller.signal.aborted) setTasks('error');
        },
      );
    };
    load();
    window.addEventListener('wa:tasks', load);
    return () => {
      request?.abort();
      window.removeEventListener('wa:tasks', load);
    };
  }, [open]);

  const toggle = () => {
    const ui = useUI.getState();
    ui.set({ sidebarSectionFolds: { ...ui.sidebarSectionFolds, tasks: ui.sidebarSectionFolds.tasks === false } });
  };

  return (
    <div className="mx-2 mb-2">
      <button
        type="button"
        aria-expanded={open}
        onClick={toggle}
        className="flex h-8 w-full items-center gap-1.5 rounded-lg px-1 text-left text-[12px] font-medium text-fg-3 hover:bg-bg-2 hover:text-fg-2"
      >
        <ChevronRight size={12} className={cx('shrink-0 transition-transform', open && 'rotate-90')} aria-hidden />
        <Clock3 size={13} className="shrink-0" aria-hidden />
        Scheduled tasks
      </button>
      {open && (
        <div className="ml-2 border-l border-line pl-1.5">
          {Array.isArray(tasks) ? (
            <div className="max-h-64 overflow-y-auto">
              {tasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => onGo(`/settings?s=tasks&task=${enc(task.id)}`)}
                  className="flex min-h-8 w-full items-center gap-2 rounded-lg px-2 text-left text-[13px] text-fg-2 hover:bg-bg-2 hover:text-fg"
                >
                  <span className="min-w-0 flex-1 truncate" title={task.name} translate="no">{task.name}</span>
                  {!task.enabled && <span className="shrink-0 text-[11px] text-fg-3">Paused</span>}
                </button>
              ))}
              {!tasks.length && <p className="px-2 py-1 text-[12px] text-fg-3">No scheduled tasks</p>}
            </div>
          ) : (
            <p className="px-2 py-1 text-[12px] text-fg-3" role="status">
              {tasks === 'error' ? 'Could not load scheduled tasks' : 'Loading scheduled tasks…'}
            </p>
          )}
          <button type="button" className="rounded-lg px-2 py-1.5 text-left text-[12px] text-fg-3 hover:bg-bg-2 hover:text-fg-2" onClick={() => onGo('/agents/schedules')}>
            All schedules
          </button>
        </div>
      )}
    </div>
  );
}
