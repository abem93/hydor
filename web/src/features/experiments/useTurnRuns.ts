import { useEffect, useState } from 'react';
import type { RunRecord } from '@shared/experiments';
import { api, enc } from '../../lib/api';
import { useFeatureEvent } from '../../lib/featureEvents';

function runQueue(report: (id: string, run: RunRecord | null) => void) {
  let wanted = new Set<string>();
  const pending = new Set<string>();
  const active = new Map<string, AbortController>();

  async function read(id: string, signal: AbortSignal) {
    let run: RunRecord | null = null;
    try {
      const result = await api<{ run: RunRecord }>(`/api/experiments/runs/${enc(id)}?lines=0`, { signal });
      run = result.run ?? null;
    } catch {
      // A later change to this run will try again.
    }
    active.delete(id);
    // Changes during a read queue one fresh read. Don't publish the superseded result.
    if (!signal.aborted && !pending.has(id)) report(id, run);
    drain();
  }

  function drain() {
    for (const id of pending) {
      if (active.size >= 5) break;
      if (active.has(id)) continue;
      pending.delete(id);
      const controller = new AbortController();
      active.set(id, controller);
      void read(id, controller.signal);
    }
  }

  return {
    sync(next: Set<string>) {
      for (const id of wanted) {
        if (next.has(id)) continue;
        pending.delete(id);
        active.get(id)?.abort();
      }
      for (const id of next) if (!wanted.has(id)) pending.add(id);
      wanted = next;
      if (pending.size) queueMicrotask(drain);
    },
    refresh(ids: string[]) {
      for (const id of ids) if (wanted.has(id)) pending.add(id);
      drain();
    },
  };
}

/** One turn's runs. Missing while loading, null when a read failed. */
export function useTurnRuns(ids: string[]): ReadonlyMap<string, RunRecord | null> {
  const [runs, setRuns] = useState(() => new Map<string, RunRecord | null>());
  const [queue] = useState(() => runQueue((id, run) => setRuns((prev) => new Map(prev).set(id, run))));
  const wanted = new Set(ids);
  useEffect(() => queue.sync(wanted));
  useEffect(() => () => queue.sync(new Set()), [queue]);
  useFeatureEvent('experiments', (e) => {
    const changed = (e.data as { runs?: unknown } | null)?.runs;
    if (Array.isArray(changed)) queue.refresh(changed);
  });

  // Drop removed runs before rendering the turn, even if an ID is later added back.
  if ([...runs.keys()].some((id) => !wanted.has(id))) {
    const kept = new Map([...runs].filter(([id]) => wanted.has(id)));
    setRuns(kept);
    return kept;
  }
  return runs;
}
