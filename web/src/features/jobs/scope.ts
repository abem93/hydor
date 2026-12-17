// The counts and the rows come from the same filtered snapshot. Servers are separate from running jobs.
import type { JobsList } from '@shared/jobs';

export type Scope = 'all' | 'active' | 'running' | 'queued' | 'servers' | 'finished' | 'failed';

export function jobCounts(list: JobsList): Record<Scope, number> {
  const running = list.running.length;
  const queued = list.queued.length;
  const servers = list.servers?.length ?? 0;
  const active = running + queued + servers;
  const finished = list.ended.length;
  const failed = list.ended.filter((job) => job.state === 'failed').length;
  return { all: active + finished, active, running, queued, servers, finished, failed };
}

export function jobsForScope(list: JobsList, scope: Scope) {
  const active = scope === 'active' || scope === 'all';
  return {
    ...list,
    running: active || scope === 'running' ? list.running : [],
    queued: active || scope === 'queued' ? list.queued : [],
    servers: active || scope === 'servers' ? list.servers ?? [] : [],
    ended: scope === 'failed' ? list.ended.filter((job) => job.state === 'failed') : scope === 'finished' || scope === 'all' ? list.ended : [],
  };
}
