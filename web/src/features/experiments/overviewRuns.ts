import type { RunRecord } from '@shared/experiments';

export type Scope = 'all' | 'running' | 'issue' | 'queued' | 'done';

export function runScope(r: RunRecord): Exclude<Scope, 'all'> {
  switch (r.status) {
    case 'running':
    case 'starting':
      return 'running';
    case 'failed':
    case 'lost':
      return 'issue';
    case 'waiting':
      return r.why?.startsWith('Waits for you: ') ? 'issue' : 'queued';
    case 'queued':
      return 'queued';
    case 'done':
    case 'stopped':
      return 'done';
  }
}

interface Project {
  id: string;
  name: string;
  running: number;
  total: number;
}

/** Project totals cover the whole overview. Status counts follow the project and search, then the scope selects the rows. */
export function overviewRuns(
  runs: RunRecord[],
  projects: Map<string, string>,
  titles: Map<string, string>,
  placeOf: (r: RunRecord) => { name: string },
  project: string,
  query: string,
  scope: Scope,
): { projects: Project[]; counts: Record<Scope, number>; rows: RunRecord[] } {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const byProject = new Map<string, Project>();
  const byScope: Record<Exclude<Scope, 'all'>, RunRecord[]> = { running: [], issue: [], queued: [], done: [] };
  const counts = { all: 0, running: 0, issue: 0, queued: 0, done: 0 };
  for (const r of runs) {
    const id = r.project || '*';
    let p = byProject.get(id);
    if (!p) {
      p = { id, name: id === '*' ? 'No project' : projects.get(id) ?? id, running: 0, total: 0 };
      byProject.set(id, p);
    }
    const status = runScope(r);
    p.total++;
    if (status === 'running') p.running++;
    if (project && project !== id) continue;
    if (words.length) {
      const device = r.gpuIds?.length ? `GPU ${r.gpuIds.join(' ')}` : r.gpus ? 'GPU' : 'CPU';
      const text = [
        r.name, r.note, r.command, r.id, r.group, ...(r.tags ?? []), p.name, titles.get(r.group ?? ''),
        r.status, r.why, ...Object.keys(r.metrics?.last ?? {}), device, r.environment?.GPU, r.hf?.flavor ?? r.flavor, placeOf(r).name,
      ].join(' ').toLowerCase();
      if (!words.every((word) => text.includes(word))) continue;
    }
    counts.all++;
    counts[status]++;
    byScope[status].push(r);
  }
  const list = [...byProject.values()].sort((a, b) =>
    Number(a.id === '*') - Number(b.id === '*') || Number(b.running > 0) - Number(a.running > 0) || a.name.localeCompare(b.name),
  );
  const rows = scope === 'all' ? [...byScope.running, ...byScope.issue, ...byScope.queued, ...byScope.done] : byScope[scope];
  return { projects: list, counts, rows };
}
