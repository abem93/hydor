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
    <div className="xpn-nav" role="group" aria-label="Projects">
      <h2>Projects</h2>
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
              data-run-project={p.id}
              aria-pressed={active}
              onClick={() => onChange(p.id)}
            >
              <span className="xpn-mark" aria-hidden translate="no">
                {p.id === '' ? <Boxes size={17} /> : p.id === '*' ? <Folder size={17} /> :
                  <SpaceMark s={marks.get(p.id) ?? { name, color: '' }} size={17} />}
              </span>
              <span className="xpn-name" translate={p.id && p.id !== '*' ? 'no' : undefined} title={name}>{name}</span>
              <span className="xpn-count" data-running={p.running > 0} title={count}>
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
