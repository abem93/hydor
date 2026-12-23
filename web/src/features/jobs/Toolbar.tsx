// The Jobs page's search and filters. The picked tag and project are in the address
// (/jobs?tag=…, /jobs?untagged=1, /jobs?project=<id> or none, together); the words searched for are not.
import { useRef, useState } from 'react';
import { Boxes, ChevronDown, Search, Tag, X } from 'lucide-react';
import { cx, MenuItem, MenuSep, Popover } from '../../components/ui';
import { SpaceMark } from '../spaces/parts';
import { useSpaces } from '../spaces/state';
import { go } from '../../lib/nav';
import { NO_PROJECT, type JobFilter, type projectCounts, type tagChips } from './tags';
import { TagDot } from './TagPill';

type Picked = Pick<JobFilter, 'tag' | 'untagged'> & { project?: string };

/** The page's address for a tag, "No tag" or All (neither), and a project, no project, or all (none given). */
export function jobsHref(pick: Picked): string {
  const q = new URLSearchParams();
  if (pick.project) q.set('project', pick.project);
  if (pick.tag) q.set('tag', pick.tag);
  else if (pick.untagged) q.set('untagged', '1');
  const s = q.toString();
  return s ? `/jobs?${s}` : '/jobs';
}

export const filterButton = 'inline-flex min-h-10 max-w-full min-w-0 items-center gap-1.5 rounded-lg border px-2 text-[13px] sm:px-2.5 leading-5 outline-none focus-visible:ring-2 focus-visible:ring-accent';
const filterTone = (picked: boolean) => picked ? 'border-accent/50 bg-accent-soft text-fg' : 'border-line-2 bg-bg-1 text-fg-2 hover:bg-bg-2 hover:text-fg';

/** Picking a project resets the tag so all of that project's jobs are visible. */
function ProjectMenu({ counts, project }: { counts: ReturnType<typeof projectCounts>; project?: string }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const spaces = useSpaces();
  const space = (id: string) => spaces?.find((s) => s.id === id);
  const none = project === NO_PROJECT;
  // A project from the address that no job in the list has still shows, so it can be let go of.
  const picked = project && !none ? (space(project)?.name ?? counts.projects.find((p) => p.id === project)?.name) : undefined;
  const listed = project && !none && !counts.projects.some((p) => p.id === project) ? [...counts.projects, { id: project, name: picked ?? '', atWork: 0, total: 0 }] : counts.projects;
  const pick = (p?: string) => {
    setOpen(false);
    go(jobsHref({ project: p }));
  };
  const mark = (id: string, name: string) => <SpaceMark s={space(id) ?? { name, color: '' }} size={15} />;
  return (
    <>
      <button
        ref={btn}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cx(
          filterButton,
          filterTone(!!project),
          open && 'bg-bg-2',
        )}
      >
        {picked !== undefined ? mark(project!, picked) : <Boxes size={14} aria-hidden className="hidden shrink-0 text-fg-3 sm:block" />}
        {picked !== undefined ? (
          <span translate="no" className="min-w-0 truncate">
            {picked || '…'}
          </span>
        ) : none ? (
          <span className="min-w-0 truncate">No project</span>
        ) : (
          <span className="min-w-0 truncate">All projects</span>
        )}
        <ChevronDown size={14} aria-hidden className="shrink-0 text-fg-3" />
      </button>
      <Popover anchor={btn} open={open} onClose={() => setOpen(false)} align="end" width={250}>
        {/* Drawn outside the page, so it says whose words it uses ("No project" as the Jobs page means it). */}
        <div data-i18n="jobs" className="contents">
          <MenuItem icon={<Boxes size={15} />} checked={!project} onClick={() => pick()}>
            All projects
          </MenuItem>
          {listed.length > 0 && <MenuSep />}
          {listed.map((p) => (
            <MenuItem key={p.id} icon={mark(p.id, p.name)} checked={project === p.id} hint={p.atWork > 0 ? <span className="tnum">{p.atWork}</span> : undefined} onClick={() => pick(p.id)}>
              <span translate="no">{p.name || '…'}</span>
            </MenuItem>
          ))}
          {(counts.none.total > 0 || none) && (
            <>
              <MenuSep />
              <MenuItem checked={none} hint={counts.none.atWork > 0 ? <span className="tnum">{counts.none.atWork}</span> : undefined} onClick={() => pick(NO_PROJECT)}>
                No project
              </MenuItem>
            </>
          )}
        </div>
      </Popover>
    </>
  );
}

function TagMenu({ tags, tag, untagged, project }: Picked & { tags: ReturnType<typeof tagChips> }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const listed = tag && !tags.tags.some((t) => t.name === tag) ? [...tags.tags, { name: tag, atWork: 0, total: 0, lastAt: 0 }] : tags.tags;
  const pick = (next: Pick<JobFilter, 'tag' | 'untagged'>) => {
    setOpen(false);
    go(jobsHref({ ...next, project }));
  };
  return (
    <>
      <button ref={btn} type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={cx(filterButton, filterTone(!!tag || !!untagged), open && 'bg-bg-2')}>
        {tag ? <TagDot tag={tag} /> : <Tag size={14} aria-hidden className="hidden shrink-0 text-fg-3 sm:block" />}
        <span className="min-w-0 truncate">
          {tag ? <span translate="no">{tag}</span> : untagged ? <span>No tag</span> : <span>All tags</span>}
        </span>
        <ChevronDown size={14} aria-hidden className="shrink-0 text-fg-3" />
      </button>
      <Popover anchor={btn} open={open} onClose={() => setOpen(false)} align="end" width={230}>
        <div data-i18n="jobs" className="contents">
          <MenuItem icon={<Tag size={15} />} checked={!tag && !untagged} onClick={() => pick({})}>All tags</MenuItem>
          {listed.length > 0 && <MenuSep />}
          {listed.map(({ name }) => (
            <MenuItem key={name} icon={<TagDot tag={name} />} checked={tag === name} onClick={() => pick({ tag: name })}>
              <span translate="no">{name}</span>
            </MenuItem>
          ))}
          {(tags.untagged.total > 0 || untagged) && <MenuItem icon={<TagDot tag={null} />} checked={!!untagged} onClick={() => pick({ untagged: true })}>No tag</MenuItem>}
        </div>
      </Popover>
    </>
  );
}

export function Toolbar({ tags, projects, tag, untagged, project, query, onQuery, showProjects }: Picked & {
  tags: ReturnType<typeof tagChips>;
  projects: ReturnType<typeof projectCounts>;
  query: string;
  onQuery: (query: string) => void;
  showProjects: boolean;
}) {
  const input = useRef<HTMLInputElement>(null);
  const hasProjects = showProjects && (projects.projects.length > 0 || !!project);
  const hasTags = tags.tags.length > 0 || tags.untagged.total > 0 || !!tag || !!untagged;
  return (
    <div className="jobs-search">
      <div className="relative min-w-0 flex-1">
        <Search size={17} aria-hidden className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-fg-3" />
        <input
          ref={input}
          type="text"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== 'Escape' || !query) return;
            e.stopPropagation();
            onQuery('');
          }}
          placeholder="Search jobs"
          aria-label="Search jobs"
          enterKeyHint="search"
          className="h-11 w-full rounded-lg border border-line-2 bg-bg-1 pr-10 pl-10 text-[16px] text-fg outline-none placeholder:text-fg-3 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/25 sm:text-[14px]"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              onQuery('');
              input.current?.focus();
            }}
            className="absolute inset-y-1 right-1 grid w-9 place-items-center rounded-md text-fg-3 outline-none hover:bg-bg-2 hover:text-fg focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X size={16} aria-hidden />
          </button>
        )}
      </div>
      {(hasProjects || hasTags) && (
        <div className="jobs-filters">
          {hasProjects && <ProjectMenu counts={projects} project={project} />}
          {hasTags && <TagMenu tags={tags} tag={tag} untagged={untagged} project={project} />}
        </div>
      )}
    </div>
  );
}
