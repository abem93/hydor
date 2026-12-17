import { useLayoutEffect, useRef } from 'react';
import { Boxes, Folder } from 'lucide-react';
import { SpaceMark } from '../spaces/parts';
import { useSpaces } from '../spaces/state';
import './ProjectNav.css';

type Project = { id: string; name: string; running: number; total: number };

const projectName = (p: Project) => p.id === '*' ? 'No project' : p.name;

export function ProjectNav({ projects, value, onChange, narrow }: {
  projects: Project[];
  value: string;
  onChange: (id: string) => void;
  narrow: boolean;
}) {
  const spaces = useSpaces();
  const selected = useRef<HTMLButtonElement>(null);
  const index = projects.findIndex((p) => p.id === value);
  useLayoutEffect(() => {
    selected.current?.scrollIntoView({ block: 'nearest' });
  }, [value, index, narrow]);

  if (narrow) {
    return (
      <select className="xpn-select" aria-label="Filter by project" value={value} onChange={(e) => onChange(e.currentTarget.value)}>
        <option value="">All projects</option>
        {projects.map((p) => (
          <option key={p.id} value={p.id} translate={p.id === '*' ? undefined : 'no'}>{projectName(p)}</option>
        ))}
      </select>
    );
  }

  const marks = new Map(spaces?.map((s) => [s.id, s]));
  const all = { id: '', name: 'All projects', running: 0, total: 0 };
  for (const p of projects) {
    all.running += p.running;
    all.total += p.total;
  }

  return (
    <div className="min-w-0 shrink-0" role="group" aria-label="Projects">
      <h2 data-nav-group className="mb-1 px-2.5">Projects</h2>
      <div className="xpn-list">
        {[all, ...projects].map((p) => {
          const active = p.id === value;
          const name = projectName(p);
          const count = p.running > 0 ? `${p.running} running` : p.total === 1 ? '1 run' : `${p.total} runs`;
          return (
            <button
              key={p.id}
              ref={active ? selected : undefined}
              type="button"
              data-nav-row
              className="flex min-w-0 items-center text-start"
              data-run-project={p.id}
              aria-pressed={active}
              onClick={() => onChange(p.id)}
            >
              <span data-nav-icon className="flex text-fg-3" aria-hidden translate="no">
                {p.id === '' ? <Boxes size={16} /> : p.id === '*' ? <Folder size={16} /> :
                  <SpaceMark s={marks.get(p.id) ?? { name, color: '' }} size={16} />}
              </span>
              <span className="truncate" translate={p.id && p.id !== '*' ? 'no' : undefined} title={name}>{name}</span>
              <span data-nav-count className="ms-auto flex shrink-0 items-center gap-1.5" title={count}>
                {p.running > 0 && <span aria-hidden className="size-1.5 rounded-full bg-ok" />}
                <span aria-hidden>{p.running || p.total}</span>
                <span className="sr-only">{count}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
