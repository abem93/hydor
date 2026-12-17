// The Projects index and its switcher. On a wide screen the same list stays beside the selected
// project's own page. On a phone the back arrow returns to the searchable summaries.
import { useEffect, useMemo, useRef, useState, type DragEvent, type ReactNode } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { ArrowUpDown, ArrowUpRight, Boxes, ChevronDown, FileText, FlaskConical, Folder, Layers, Plus, Search, SquarePen, X } from 'lucide-react';
import type { SpaceActivity, SpacesActivity, SpaceView, FoundIn } from '@shared/spaces';
import { isGroup, spaceColor } from '@shared/spaces';
import { AgentIcon } from '../../components/AgentIcon';
import { Button, cx, IconButton, MenuItem, Popover, Throbber, useMediaQuery } from '../../components/ui';
import { api } from '../../lib/api';
import { activityOf, isWorking } from '../../lib/activity';
import { basename, compact, inside, tildify, timeAgo, usd } from '../../lib/format';
import { go, openProject, openSession, useFilePeek } from '../../lib/nav';
import { useApp, useCanUseAgents, useIsAdmin, useSessions } from '../../lib/store';
import { LOCALE } from '../../i18n/locale';
import { tr, trIn } from '../../i18n/runtime';
import { dropInto } from '../files/actions';
import { useFilesPrefs } from '../files/prefs';
import { PageHeader } from '../layout/PageHeader';
import { NavPane } from '../layout/SideColumn';
import { dragsFiles, dropMoves } from '../pages/uploads';
import { DropHint } from '../pages/UploadTray';
import { sessionSpaceId } from '../sessions/groups';
import { unreadOf } from '../sessions/SessionList';
import { memberNames, NewSpaceDialog, startInSpace, useSpaceSuggestions } from './parts';
import { SpaceMenu } from './ProjectMenu';
import { SyncBadge } from './SyncMark';
import { SessionRows, sessionsHref } from './ProjectSessions';
import { useSpaces } from './state';

// ---- what the page keeps ----------------------------------------------------------------------------------------

type Sort = 'recent' | 'name' | 'sessions';
const SORTS: { value: Sort; label: string }[] = [
  { value: 'recent', label: 'Recent activity' },
  { value: 'name', label: 'Name' },
  { value: 'sessions', label: 'Most sessions' },
];
const SORT_KEY = 'wa.projects.sort';

const readSort = (): Sort => {
  try {
    const s = localStorage.getItem(SORT_KEY);
    return s === 'name' || s === 'sessions' ? s : 'recent';
  } catch {
    return 'recent';
  }
};

function sorted(list: SpaceView[], sort: Sort): SpaceView[] {
  const byName = (a: SpaceView, b: SpaceView) => a.name.localeCompare(b.name, LOCALE, { sensitivity: 'base' });
  const copy = [...list];
  if (sort === 'name') return copy.sort(byName);
  if (sort === 'sessions') return copy.sort((a, b) => b.sessions - a.sessions || (b.lastAt ?? 0) - (a.lastAt ?? 0) || byName(a, b));
  return copy.sort((a, b) => (b.lastAt ?? 0) - (a.lastAt ?? 0) || byName(a, b));
}

/** The order the cards show in: one quiet button and its menu. */
function SortMenu({ value, onChange }: { value: Sort; onChange: (s: Sort) => void }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button ref={btn} size="sm" variant="ghost" icon={<ArrowUpDown size={15} />} className="w-8.5 px-0!" title="Sort the projects" aria-label="Sort the projects" aria-expanded={open} onClick={() => setOpen((o) => !o)} />
      <Popover anchor={btn} open={open} onClose={() => setOpen(false)} align="end" width={190}>
        {SORTS.map((s) => (
          <MenuItem key={s.value} checked={s.value === value} onClick={() => (setOpen(false), onChange(s.value))}>
            {s.label}
          </MenuItem>
        ))}
      </Popover>
    </>
  );
}

// ---- how each project's sessions are doing ----------------------------------------------------------------------

/** What the sidebar's sessions say of a project: how many work now, and whether one finished since you looked. */
interface Doing {
  working: number;
  unread: boolean;
}

/**
 * Each project's sessions at work and finished since you looked, by the rule that puts a session under a project in the
 * sidebar (the project its own record names; not an archived session, nor a subagent's). Read as one small string, so the
 * page redraws only when one of these changes, not with every word a session streams.
 */
function useDoing(): Map<string, Doing> {
  const line = useSessions((st) => {
    const by = new Map<string, [number, number]>();
    for (const s of Object.values(st.byKey)) {
      const id = sessionSpaceId(s);
      if (!id || s.archived || s.subagentOf) continue;
      const w = isWorking(activityOf(s)) ? 1 : 0;
      const u = unreadOf(s) ? 1 : 0;
      if (!w && !u) continue;
      const was = by.get(id) ?? [0, 0];
      by.set(id, [was[0] + w, was[1] + u]);
    }
    return [...by].map(([id, [w, u]]) => `${id}\t${w}\t${u}`).join('\n');
  });
  return useMemo(() => {
    const out = new Map<string, Doing>();
    for (const row of line ? line.split('\n') : []) {
      const [id, w, u] = row.split('\t');
      out.set(id, { working: Number(w), unread: Number(u) > 0 });
    }
    return out;
  }, [line]);
}

/** A project's work over the last four weeks (messages a day, oldest first, tokens and API cost), by project id. */
function useWeeks(spaces: SpaceView[] | null): Map<string, SpaceActivity> | null {
  const [act, setAct] = useState<SpacesActivity | null>(null);
  const count = spaces?.length ?? 0;
  const admin = useIsAdmin();
  useEffect(() => {
    if (!count || !admin) return;
    let alive = true;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    api<SpacesActivity>(`/api/projects/activity?days=28&tz=${encodeURIComponent(tz)}`).then(
      (r) => alive && setAct(r),
      () => {},
    );
    return () => {
      alive = false;
    };
  }, [count, admin]);
  return useMemo(() => (act ? new Map(act.projects.map((p) => [p.id, p])) : null), [act]);
}

/** The last four weeks as small bars in the project's colour, a bar for each day (none when it did nothing in them). */
function Weeks({ days, color }: { days?: number[]; color: string }) {
  const total = days?.reduce((n, d) => n + d, 0) ?? 0;
  if (!days || !total) return null;
  const top = Math.max(...days);
  const w = 2.5;
  const gap = 1;
  const h = 16;
  const label = total === 1 ? tr(`1 message in the last 4 weeks`) : tr(`${total} messages in the last 4 weeks`);
  return (
    <svg width={days.length * (w + gap) - gap} height={h} viewBox={`0 0 ${days.length * (w + gap) - gap} ${h}`} role="img" aria-label={label} className="shrink-0 max-[380px]:w-17">
      <title>{label}</title>
      {days.map((d, i) => {
        const bar = d ? Math.max(2, Math.round((d / top) * h)) : 1;
        return <rect key={i} x={i * (w + gap)} y={h - bar} width={w} height={bar} rx={0.8} fill={color} opacity={d ? 0.85 : 0.22} />;
      })}
    </svg>
  );
}

// ---- the cards --------------------------------------------------------------------------------------------------

const sessionsText = (n: number) => (n === 1 ? tr(`${n} session`) : tr(`${n} sessions`));
const skillsText = (n: number) => (n === 1 ? tr(`${n} skill`) : tr(`${n} skills`));
const peopleText = (n: number) => (n === 1 ? tr(`Shared with ${n} person`) : tr(`Shared with ${n} people`));

/** The chip on a project Hydor found for a folder you work in: the programs it found it for (Claude Code first), its text and title. */
function foundChip(found: FoundIn[]) {
  const agents = (['claude', 'codex'] as const).filter((a) => found.includes(a));
  if (agents.length === 2) return { agents, text: 'From Claude Code and Codex', title: 'Hydor made this project for a folder you work in with Claude Code and Codex' };
  if (agents[0] === 'claude') return { agents, text: 'From Claude Code', title: 'Hydor made this project for a folder you work in with Claude Code' };
  return { agents, text: 'From Codex', title: 'Hydor made this project for a folder you work in with Codex' };
}

// Only the selected project loads its folder and wiki. The index uses the counts returned for all
// projects together, and links to the corresponding collection (documents are one part of Memory).
function Stat({ value, label, onClick }: { value: number; label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="relative flex min-w-0 flex-col items-start gap-0.5 rounded-lg px-1.5 py-1 text-left text-[12px] text-fg-3 hover:bg-accent-soft hover:text-accent">
      <strong className="tnum text-[21px] leading-tight font-semibold tracking-tight text-fg">{value.toLocaleString(LOCALE)}</strong>
      <span className="max-w-full [overflow-wrap:anywhere]">{label}</span>
    </button>
  );
}

function ProjectCard({ s, spaces, doing, weeks }: { s: SpaceView; spaces: SpaceView[]; doing?: Doing; weeks?: SpaceActivity }) {
  const canAgents = useCanUseAgents();
  const home = useApp((x) => x.boot?.home);
  const c = spaceColor(s);
  const group = isGroup(s);
  const found = s.found?.length ? foundChip(s.found) : undefined;
  const last = s.lastAt ? (timeAgo(s.lastAt) === 'just now' ? 'Last at work just now' : tr(`Last at work ${timeAgo(s.lastAt)} ago`)) : 'No sessions yet';
  const [over, setOver] = useState(false);
  // Files of yours dropped on a project go into its folder (a group has no folder of its own to fill).
  const takes = !group;
  const onDragOver = (e: DragEvent) => {
    if (!dragsFiles(e.dataTransfer)) return;
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = !takes ? 'none' : dropMoves() ? 'move' : 'copy';
    if (takes && !over) setOver(true);
  };
  const onDrop = (e: DragEvent) => {
    if (!dragsFiles(e.dataTransfer)) return;
    e.preventDefault();
    e.stopPropagation();
    setOver(false);
    if (takes) void dropInto(e, s.folder);
  };
  return (
    <article
      onDragOver={onDragOver}
      onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setOver(false)}
      onDrop={onDrop}
      className={cx(
        'relative flex min-w-0 flex-col rounded-[14px] border bg-panel px-4 pt-3 pb-3.5 transition-colors sm:px-5',
        over ? 'border-accent ring-2 ring-accent/40' : 'border-line hover:border-line-2',
      )}
    >
      {over && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-[14px] bg-accent/10 p-3">
          <DropHint name={s.name} className="px-3.5 py-1.5 text-[13px]" />
        </div>
      )}
      <div className="flex items-center gap-1">
        <h2 className="min-w-0 flex-1">
          <button type="button" onClick={() => openProject(s.id)} translate="no" title={s.name} className="flex min-h-9 max-w-full items-center gap-2 rounded-md text-left text-[17px] font-semibold tracking-tight after:absolute after:inset-0 after:rounded-[14px] hover:text-accent">
            <span translate="no" className="truncate">{s.name}</span>
            <ArrowUpRight size={16} className="shrink-0 text-fg-3" />
          </button>
        </h2>
        {doing?.unread && !doing.working && <span className="size-2 shrink-0 rounded-full bg-accent" title="Finished since you last looked" />}
        <div className="relative flex items-center">
          {canAgents && <IconButton label={tr(`New session in ${s.name}`)} onClick={() => startInSpace(s)}><SquarePen size={15} /></IconButton>}
          <SpaceMenu s={s} />
        </div>
      </div>
      <div className="truncate text-[13px] text-fg-3">
        {group ? tr(`Brings together ${memberNames(s, spaces)}`) : <span translate="no" title={s.description || s.folder}>{s.description || tildify(s.folder, home)}</span>}
      </div>
      <div className="-mx-1.5 my-2 grid grid-cols-3">
        <Stat value={s.sessions} label="Sessions" onClick={() => go(sessionsHref(s.id))} />
        <Stat value={s.library} label="Kept files" onClick={() => openProject(s.id, 'files')} />
        <Stat value={s.docs} label="Documents" onClick={() => openProject(s.id, 'memory', { part: 'documents' })} />
      </div>
      <div className="relative mb-2 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-fg-3 empty:hidden">
        {!group && s.description && (
          <button type="button" translate="no" className="flex min-h-6 min-w-0 items-center gap-1.5 rounded hover:text-accent" title={s.folder} onClick={() => openProject(s.id, 'files')}>
            <Folder size={13} className="shrink-0" />
            <span translate="no" className="truncate">{tildify(s.folder, home)}</span>
          </button>
        )}
        {group && <span className="inline-flex items-center gap-1"><Layers size={13} /> Group</span>}
        {found && (
          <span className="inline-flex items-center gap-1" title={found.title}>
            {found.agents.map((a) => <AgentIcon key={a} agent={a} size={12} />)}
            {found.text}
          </span>
        )}
        {!!s.skills && <button type="button" className="min-h-6 rounded hover:text-accent" onClick={() => openProject(s.id, 'skills')}>{skillsText(s.skills)}</button>}
        {!!s.people && <button type="button" className="min-h-6 rounded hover:text-accent" onClick={() => openProject(s.id, 'overview', { share: true })}>{peopleText(s.people)}</button>}
        {s.sync && <SyncBadge s={s} className="max-w-full" />}
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line pt-2.5 text-[12px] text-fg-3">
        {!!doing?.working && (
          <span className="inline-flex items-center gap-1.5 font-medium text-busy">
            <span className="breathe size-1.5 rounded-full bg-busy" />
            {tr(`${doing.working} working`)}
          </span>
        )}
        <span className="min-w-0 flex-1 basis-24 [overflow-wrap:anywhere]" title={last}>{last}</span>
        {!!weeks && weeks.cost >= 0.01 && (
          <span className="tnum relative shrink-0" title={tr(`API cost (est.) of the last 4 weeks: what its ${compact(weeks.tokensIn + weeks.tokensCached + weeks.tokensOut)} tokens would cost at API prices`)}>
            {usd(weeks.cost)}
          </span>
        )}
        <Weeks days={weeks?.byDay} color={c} />
      </div>
    </article>
  );
}

// ---- folders you work in ----------------------------------------------------------------------------------------

/** Folders sessions worked in lately, or changed files in, that no project has: each a tap from a project of its own. */
function Suggestions({ onMake }: { onMake: (folder: string) => void }) {
  const home = useApp((s) => s.boot?.home);
  const [list, hide] = useSpaceSuggestions();
  if (!list?.length) return null;
  return (
    <section>
      <h2 className="text-[15px] font-semibold tracking-tight">Folders you work in</h2>
      <div className="mb-3 text-[13px] text-fg-3">Where your sessions ran or changed files lately, not in a project yet: each could be one</div>
      <div className="grid gap-2 @min-[840px]:grid-cols-2">
        {list.map((x) => (
          <div key={x.path} className="flex min-w-0 flex-wrap items-center gap-2 rounded-xl border border-line bg-panel px-3 py-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-bg-2 text-fg-3">
              <Folder size={16} />
            </span>
            <div className="min-w-0 flex-1 basis-30">
              <div translate="no" className="truncate text-[13.5px] font-medium" title={x.path}>
                {basename(x.path)}
              </div>
              <div className="truncate text-[12px] text-fg-3">
                <span translate="no">{tildify(x.path, home)}</span>
                {' · '}
                {sessionsText(x.sessions)}
                {' · '}
                {timeAgo(x.lastAt)}
              </div>
            </div>
            <Button size="sm" variant="secondary" icon={<Plus size={14} />} onClick={() => onMake(x.path)}>
              Make a project
            </Button>
            <button type="button" aria-label={tr(`Not a project: ${basename(x.path)}`)} title="Not a project: stop suggesting it" onClick={() => hide(x.path)} className="shrink-0 rounded p-1.5 text-fg-3 hover:bg-bg-3 hover:text-fg">
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---- the page ---------------------------------------------------------------------------------------------------

/** New project, and a way to make a group of projects beside it. */
function NewMenu({ onProject, onGroup, canGroup }: { onProject: () => void; onGroup: () => void; canGroup: boolean }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  return (
    <>
      <div className="flex">
        <Button size="sm" variant="primary" icon={<Plus size={14} />} className="rounded-r-none max-[380px]:w-10" aria-label="New project" onClick={onProject}>
          <span className="max-[380px]:hidden">New project</span>
        </Button>
        <Button ref={btn} size="sm" variant="primary" aria-label="More ways to make a project" aria-expanded={open} className="rounded-l-none border-l border-accent-fg/25 px-2" onClick={() => setOpen((o) => !o)}>
          <ChevronDown size={14} />
        </Button>
      </div>
      <Popover anchor={btn} open={open} onClose={() => setOpen(false)} align="end" width={270}>
        <MenuItem icon={<Plus size={15} />} onClick={() => (setOpen(false), onProject())}>
          New project
        </MenuItem>
        <MenuItem icon={<Layers size={15} />} disabled={!canGroup} hint={canGroup ? undefined : 'Needs two projects'} onClick={() => (setOpen(false), onGroup())}>
          New group of projects…
        </MenuItem>
      </Popover>
    </>
  );
}

/** With no projects yet: what one is for, and the button that makes the first. */
function Intro({ onMake }: { onMake: () => void }) {
  return (
    <section className="rounded-3xl border border-line bg-panel px-5 py-8 text-center sm:px-8">
      <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
        <Boxes size={20} />
      </span>
      <h2 className="mt-3 text-[18px] font-semibold tracking-tight">Keep each project together</h2>
      <p className="mx-auto mt-1 max-w-[460px] text-[14px] leading-relaxed text-fg-2">A project holds one piece of work: a thesis, your taxes, a website. Its sessions, files, documents and what the agents remember stay with it.</p>
      <Button className="mt-4" variant="primary" icon={<Plus size={15} />} onClick={onMake}>
        New project
      </Button>
    </section>
  );
}

/** Pinned sessions and files opened on this machine, scoped to the selected project when there is one. */
function Shortcuts({ spaces }: { spaces: SpaceView[] }) {
  const ids = useMemo(() => new Set(spaces.map((s) => s.id)), [spaces]);
  const pinned = useSessions(useShallow((st) => st.order.map((k) => st.byKey[k])
    .filter((x) => x.pinned && !x.archived && !x.subagentOf && ids.has(sessionSpaceId(x) ?? ''))));
  const recent = useFilesPrefs((s) => s.recent);
  const roots = useMemo(() => spaces.flatMap((s) => [s.folder, ...(s.folders ?? [])]), [spaces]);
  const files = recent.filter((p) => roots.some((dir) => inside(p, dir))).slice(0, 4);
  return (
    <>
      {!!pinned.length && (
        <NavGroup label="Pinned">
          {pinned.map((x) => (
            <NavItem key={x.key} name={x.title} icon={<AgentIcon agent={x.agent} name={x.acpName} size={15} />} onClick={() => openSession(x.key)} />
          ))}
        </NavGroup>
      )}
      {!!files.length && (
        <NavGroup label="Recent files">
          {files.map((path) => (
            <NavItem key={path} name={basename(path)} title={path} icon={<FileText size={15} />} onClick={() => useFilePeek.setState({ file: { path } })} />
          ))}
        </NavGroup>
      )}
    </>
  );
}

function NavGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="mt-4 space-y-0.5 border-t border-line pt-4">
      <h2 className="px-2 pb-1 text-[13.5px] font-semibold tracking-tight text-fg-2">{label}</h2>
      {children}
    </section>
  );
}

function NavItem({ name, title, icon, count, active, onClick }: { name: string; title?: string; icon: ReactNode; count?: number; active?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      translate="no"
      title={title ?? name}
      aria-current={active ? 'page' : undefined}
      onClick={onClick}
      className={cx('flex min-h-10 w-full items-center gap-2.5 rounded-[9px] px-2 text-left text-[13.5px] transition-colors',
        active ? 'bg-accent-soft font-semibold text-accent' : 'text-fg-2 hover:bg-bg-2 hover:text-fg')}
    >
      <span className="shrink-0">{icon}</span>
      <span className="min-w-0 flex-1 truncate">{name}</span>
      {count != null && <span className={cx('tnum text-[12px]', !active && 'text-fg-3')}>{count.toLocaleString(LOCALE)}</span>}
    </button>
  );
}

function RecentSessions({ spaces }: { spaces: SpaceView[] }) {
  const names = useMemo(() => new Map(spaces.map((s) => [s.id, s.name])), [spaces]);
  const sessions = useSessions(useShallow((st) => Object.values(st.byKey)
    .filter((x) => !x.archived && !x.subagentOf && names.has(sessionSpaceId(x) ?? ''))
    .sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0)).slice(0, 5)));
  if (!sessions.length) return null;
  return (
    <section>
      <h2 className="mb-3 text-[16px] font-semibold tracking-tight">Recent sessions</h2>
      <div className="overflow-hidden rounded-[14px] border border-line bg-panel">
        <SessionRows sessions={sessions} names={names} />
      </div>
    </section>
  );
}

export function ProjectsPage({ selected, children }: { selected?: string; children?: ReactNode }) {
  const spaces = useSpaces();
  const home = useApp((s) => s.boot?.home);
  const doing = useDoing();
  const weeks = useWeeks(selected ? null : spaces);
  const wide = useMediaQuery('(min-width: 1024px)');
  const [made, setMade] = useState<false | 'space' | 'group'>(false);
  // A suggested folder the new project starts with.
  const [from, setFrom] = useState<string | undefined>();
  const [find, setFind] = useState('');
  const [sort, setSortState] = useState<Sort>(readSort);
  const setSort = (s: Sort) => {
    setSortState(s);
    try {
      localStorage.setItem(SORT_KEY, s);
    } catch {}
  };
  const plain = (spaces ?? []).filter((s) => !isGroup(s)).length;
  const make = () => {
    setFrom(undefined);
    setMade('space');
  };
  const words = find.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = useMemo(
    () =>
      sorted(
        (spaces ?? []).filter((s) => {
          const text = `${s.name} ${s.description ?? ''} ${s.folder} ${tildify(s.folder, home)}`.toLowerCase();
          return words.every((w) => text.includes(w));
        }),
        sort,
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [spaces, find, sort, home],
  );
  // A file dropped beside the cards does nothing, rather than the browser opening it in the app's place.
  const refuse = (e: DragEvent) => {
    if (!dragsFiles(e.dataTransfer)) return;
    e.preventDefault();
    if (e.type === 'dragover') e.dataTransfer.dropEffect = 'none';
  };
  const research = shown.filter((s) => s.research);
  const filter = (
    <>
      <div className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-[10px] border border-line bg-bg px-2.5 focus-within:border-accent lg:h-8.5 @max-[224px]/project-nav:order-last @max-[224px]/project-nav:col-span-2">
        <Search size={14} className="shrink-0 text-fg-3" />
        <input
          value={find}
          onChange={(e) => setFind(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && find && (e.preventDefault(), setFind(''))}
          placeholder="Find a project"
          aria-label="Find a project"
          enterKeyHint="search"
          className="min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-fg-3 sm:text-[13px]"
        />
        {find && <IconButton size="sm" className="-mr-2" onClick={() => setFind('')} label="Clear"><X size={13} /></IconButton>}
      </div>
      <SortMenu value={sort} onChange={setSort} />
    </>
  );
  const empty = <div role="status" className="px-2 py-6 text-center text-[13px] text-fg-3 [overflow-wrap:anywhere]">{tr(`No project matches “${find.trim()}”`)}</div>;
  const showNav = wide && !!spaces?.length;
  const nav = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (showNav) nav.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' });
  }, [showNav, selected, sort]);
  return (
    <div className="flex h-full min-h-0" onDragOver={selected ? undefined : refuse} onDrop={selected ? undefined : refuse}>
      {showNav && (
        <NavPane className="@container/project-nav">
          <nav aria-label="Projects" className="flex h-full min-h-0 w-full flex-col border-r border-line bg-sidebar">
            {/* At the narrow end Sort sits by the heading, leaving the whole next row for search. */}
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1 px-3 py-2 @min-[224px]/project-nav:pt-4">
              <h2 className="px-2 text-[14px] font-semibold tracking-tight @min-[224px]/project-nav:col-span-2 @min-[224px]/project-nav:pb-2">Projects</h2>
              {filter}
            </div>
            <div ref={nav} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-5">
              <div className="space-y-0.5">
                <NavItem name={tr('All projects')} active={!selected} icon={<Boxes size={16} />} count={spaces.length} onClick={() => { setFind(''); if (selected) go('/projects'); }} />
                {shown.map((s) => (
                  <NavItem key={s.id} name={s.name} active={selected === s.id} icon={isGroup(s) ? <Layers size={16} /> : <Folder size={16} />} count={s.sessions} onClick={() => openProject(s.id)} />
                ))}
                {!shown.length && selected && empty}
              </div>
              {!!research.length && (
                <NavGroup label={trIn('research', 'Research')}>
                  {research.map((s) => <NavItem key={s.id} name={s.name} icon={<FlaskConical size={15} />} onClick={() => openProject(s.id, 'research')} />)}
                </NavGroup>
              )}
              {!words.length && <Shortcuts spaces={selected ? spaces.filter((s) => s.id === selected) : spaces} />}
            </div>
          </nav>
        </NavPane>
      )}
      <div className={cx('flex min-w-0 flex-1 flex-col', showNav && '@container/project')}>
        {selected ? children : (
          <>
            <PageHeader
              title={
                <>
                  {showNav ? 'All projects' : 'Projects'}
                  {!!spaces?.length && <span className="tnum ml-2 text-[13px] font-normal text-fg-3">{spaces.length}</span>}
                </>
              }
              tip="spaces"
              actions={<NewMenu onProject={make} onGroup={() => setMade('group')} canGroup={plain >= 2} />}
            />
            <div className="@container min-h-0 flex-1 overflow-y-auto">
              <div className="mx-auto max-w-[1260px] space-y-6 px-3 pt-3 pb-[calc(24px+var(--safe-bottom))] sm:px-5 sm:pt-5 xl:px-7 xl:pt-6">
                {!spaces ? (
                  <div className="flex justify-center py-10 text-fg-3"><Throbber size={28} /></div>
                ) : !spaces.length ? (
                  <Intro onMake={make} />
                ) : (
                  <section className="space-y-3">
                    {!showNav && <div className="flex items-center gap-1">{filter}</div>}
                    {shown.length ? (
                      <div className="grid grid-cols-1 gap-3 @min-[700px]:grid-cols-2 @min-[840px]:gap-4">
                        {shown.map((s) => (
                          <ProjectCard key={s.id} s={s} spaces={spaces} doing={doing.get(s.id)} weeks={weeks?.get(s.id)} />
                        ))}
                      </div>
                    ) : empty}
                  </section>
                )}
                {!!shown.length && <RecentSessions spaces={shown} />}
                {spaces && !words.length && <Suggestions onMake={(f) => { setFrom(f); setMade('space'); }} />}
              </div>
            </div>
            <NewSpaceDialog open={!!made} group={made === 'group'} folder={made === 'space' ? from : undefined} onClose={() => setMade(false)} onMade={(s) => openProject(s.id)} />
          </>
        )}
      </div>
    </div>
  );
}
