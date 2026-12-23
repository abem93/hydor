import { useCallback, useEffect, useState } from 'react';
import type { ScheduledTask, TaskRun } from '@shared/automations';
import type { ScheduleWeek } from '@shared/schedules';
import { api, enc } from '../../lib/api';
import { toastError } from '../../lib/store';

export function useSchedules(query: string) {
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<{ query: string; data: ScheduleWeek; tasks: ScheduledTask[] }>();
  const [error, setError] = useState(false);
  const refresh = useCallback(() => setRevision((r) => r + 1), []);
  useEffect(() => {
    window.addEventListener('wa:tasks', refresh);
    const visible = () => { if (document.visibilityState === 'visible') refresh(); };
    document.addEventListener('visibilitychange', visible);
    const interval = window.setInterval(visible, 60_000);
    return () => {
      window.removeEventListener('wa:tasks', refresh);
      document.removeEventListener('visibilitychange', visible);
      window.clearInterval(interval);
    };
  }, [refresh]);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setError(false);
    Promise.all([
      api<ScheduleWeek>(`/api/automations/week?${query}`, { signal }),
      api<{ tasks: ScheduledTask[] }>('/api/tasks', { signal }),
    ]).then(([data, response]) => {
      if (signal.aborted) return;
      if (!data || !response) return setError(true);
      setResult({ query, data, tasks: response.tasks });
    }, (e) => {
      if (!signal.aborted) {
        setError(true);
        toastError(e);
      }
    });
    return () => controller.abort();
  }, [query, revision]);
  return { result, ready: result?.query === query, error, refresh, revision };
}

// The calendar combines frequent runs and event triggers into daily totals. Only the
// per-task history identifies their sessions. Fetch on demand, with bounded concurrency.
export function useScheduleRuns(ids: string[], revision: number) {
  const key = JSON.stringify(ids);
  const [result, setResult] = useState<{ key: string; runs: TaskRun[]; incomplete: boolean }>();
  useEffect(() => {
    if (!ids.length) return;
    const controller = new AbortController();
    const { signal } = controller;
    const queue = [...ids];
    const runs: TaskRun[] = [];
    let incomplete = false;
    async function worker() {
      while (queue.length && !signal.aborted) {
        const id = queue.shift()!;
        try {
          const r = await api<{ runs: TaskRun[] }>(`/api/automations/tasks/${enc(id)}/runs`, { signal });
          runs.push(...r.runs);
        } catch {
          incomplete = true;
        }
      }
    }
    Promise.all(Array.from({ length: Math.min(4, ids.length) }, worker)).then(() => {
      if (!signal.aborted) setResult({ key, runs, incomplete });
    });
    return () => controller.abort();
    // key is the list of ids, independent of each render's array identity.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, revision]);
  return { runs: !ids.length ? [] : key === result?.key ? result.runs : null, incomplete: key === result?.key && result.incomplete };
}
