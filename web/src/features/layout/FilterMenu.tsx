import { useMemo, useState, type ReactNode } from 'react';
import { FolderPlus, Folders, Plus } from 'lucide-react';
import { useApp, useSessions, useUI } from '../../lib/store';
import { cx, MenuItem, MenuLabel, MenuSep, Switch, useSheets } from '../../components/ui';
import { SpaceMark } from '../spaces/parts';
import { useSpaces } from '../spaces/state';
import { useAssistantsState } from '../assistants/state';
import { AssistantIcon } from '../assistants/icons';
import { assistantTranslate } from '../assistants/language';
import { Chip } from '../spaces/memory/ui';
import { openNewFolder } from '../sessions/FolderDialog';
import { filterCounts, programName, programOf, type Program } from '../sessions/programs';
import { ProgramIcon } from '../sessions/ProgramIcon';
import { tr } from '../../i18n/runtime';

/** A section lists this many options at most before the rest are folded into "+N more"; a folded one shows one fewer, to make room for that chip. */
const MANY = 10;

/** One choice in a section: what it is called and drawn as, how many sessions match it with the other sections' picks, and how many it has at all (its place in the row). */
interface Choice {
  key: string;
  name: string;
  icon: ReactNode;
  /** The name is the user's or an agent's own words: not translated. */
  own?: boolean;
  count: number;
  total: number;
}

/**
 * A section of the filter menu: its label, then a wrapping row of chips: All, and one per choice with its icon, name and
 * count. One chip is picked at a time. Past ten choices the first nine show (and the picked one), then a "+N more" chip
 * that shows the rest. A chip nothing matches is dimmed, not hidden, so the row stays as it is while the others are picked.
 */
function Section({ label, choices, picked, all, onPick }: { label: string; choices: Choice[]; picked: string | null; all: number; onPick: (key: string | null) => void }) {
  const [open, setOpen] = useState(false);
  let list = choices;
  if (!open && choices.length > MANY) {
    list = choices.slice(0, MANY - 1);
    const cur = picked ? choices.find((c) => c.key === picked) : undefined;
    if (cur && !list.includes(cur)) list = [...list, cur];
  }
  const hidden = choices.length - list.length;
  return (
    <>
      <MenuLabel>{label}</MenuLabel>
      <div className="flex flex-wrap gap-1 px-2 pb-1.5">
        <Chip small on={!picked} onClick={() => onPick(null)} className={cx(!all && picked && 'opacity-50')}>
          All
        </Chip>
        {list.map((c) => (
          <Chip key={c.key} small on={picked === c.key} onClick={() => onPick(c.key)} count={c.count} className={cx('max-w-full min-w-0', 'shrink!', !c.count && picked !== c.key && 'opacity-50')}>
            {c.icon}
            <span className="min-w-0 truncate" title={c.name} translate={c.own ? 'no' : undefined}>
              {c.name}
            </span>
          </Chip>
        ))}
        {hidden > 0 && (
          <Chip small on={false} onClick={() => setOpen(true)}>
            {tr(`+${hidden} more`)}
          </Chip>
        )}
      </div>
    </>
  );
}

/**
 * The sessions sidebar's filter menu: the agent each session started as, the program it runs on and its project, as three
 * rows of chips, then grouping and new projects and folders. A pick applies at once and the menu stays open, so the three
 * combine. The options come from all the sessions of the list (they never come and go while picking); each chip's count
 * is how many match it together with the other two sections' picks, and a chip with none is dimmed. On a phone the menu
 * is a sheet from the bottom, with a button that closes it on the sessions it narrowed the list to.
 * It is only mounted while the menu is open, so the counting costs nothing otherwise.
 */
export function FilterMenu({ onClose, onNewProject }: { onClose: () => void; onNewProject: () => void }) {
  const sheet = useSheets();
  const byKey = useSessions((s) => s.byKey);
  const defs = useApp((s) => s.boot?.acpAgents);
  const spaces = useSpaces();
  const assistants = useAssistantsState()?.assistants;
  const agent = useUI((s) => s.assistantFilter);
  const program = useUI((s) => s.agentFilter);
  const space = useUI((s) => s.spaceFilter);
  const byFolder = useUI((s) => s.groupByFolder);
  const hideScheduled = useUI((s) => s.hideScheduledRunsInActive);
  const set = useUI.getState().set;
  const filtered = program !== 'all' || !!agent || !!space;

  // The sessions the list could show: not archived, and not a subagent's. The names of the options come from them.
  const base = useMemo(() => Object.values(byKey).filter((s) => !s.archived && !s.subagentOf), [byKey]);
  // How many sessions each option has, and each section's counts with the other two sections' picks.
  const counts = useMemo(() => filterCounts(Object.values(byKey), { agent, program, space }), [byKey, agent, program, space]);

  const sections = useMemo(() => {
    const { agent: fa, program: fp, space: fs } = counts;
    // Which options there are: those with sessions at all, most first (with the picked one, which may have none).
    const byTotal = (total: Map<string, number>) => (a: { key: string; name: string }, b: { key: string; name: string }) => (total.get(b.key) ?? 0) - (total.get(a.key) ?? 0) || a.name.localeCompare(b.name);

    const agents: Choice[] = (assistants ?? [])
      .filter((a) => fa.total.has(a.id) || a.id === agent)
      .map((a) => ({
        key: a.id,
        name: a.name,
        own: assistantTranslate(a) === 'no',
        icon: <AssistantIcon icon={a.icon} size={12} plain />,
        count: fa.count.get(a.id) ?? 0,
        total: fa.total.get(a.id) ?? 0,
      }))
      .sort(byTotal(fa.total));

    // The name a session of an agent carries, for one no longer in Settings.
    const seen = new Map<string, string>();
    for (const s of base) if (s.agent === 'acp' && s.acpName && !seen.has(programOf(s))) seen.set(programOf(s), s.acpName);
    const keys = new Set<string>([...fp.total.keys(), ...(program !== 'all' ? [program] : [])]);
    const programs: Choice[] = [...keys].map((k) => {
      const name = programName(k as Program, defs, seen.get(k));
      return { key: k, name, icon: <ProgramIcon program={k as Exclude<Program, 'all'>} name={name} />, count: fp.count.get(k) ?? 0, total: fp.total.get(k) ?? 0, own: k.startsWith('acp:') };
    });
    // Claude Code first, Codex second, then the other agents by how many sessions they have.
    const rank = (c: { key: string }) => (c.key === 'claude' ? 0 : c.key === 'codex' ? 1 : 2);
    programs.sort((a, b) => rank(a) - rank(b) || byTotal(fp.total)(a, b));

    const projects: Choice[] = (spaces ?? [])
      .filter((sp) => fs.total.has(sp.id) || sp.id === space)
      .map((sp) => ({ key: sp.id, name: sp.name, own: true, icon: <SpaceMark s={sp} size={12} />, count: fs.count.get(sp.id) ?? 0, total: fs.total.get(sp.id) ?? 0 }))
      .sort(byTotal(fs.total));
    // How many sessions "All" would show with the other two sections' picks: none dims it.
    return { agents, programs, projects, allAgent: fa.all, allProgram: fp.all, allSpace: fs.all };
  }, [base, counts, assistants, defs, spaces, agent, program, space]);

  const matching = counts.matching;
  const toggleGroup = () => set({ groupByFolder: !byFolder });

  return (
    <>
      {/* While a filter is on: how many sessions it leaves, and Clear all. No total: the list holds only the latest sessions (the store loads 600), so one would mislead. */}
      {filtered && (
        <div className="flex min-h-7 items-center justify-between gap-2 px-2.5 pt-1">
          <span className="tnum text-[12px] text-fg-3">{matching === 0 ? 'No sessions match' : matching === 1 ? 'One session matches' : tr(`${matching} sessions match`)}</span>
          <button type="button" onClick={() => set({ agentFilter: 'all', assistantFilter: null, spaceFilter: null })} className="rounded-md px-1.5 py-0.5 text-[12px] text-accent hover:bg-accent/10">
            Clear all
          </button>
        </div>
      )}
      {/* The agent each session started as (General, Researcher, yours), then the program it runs on, then the project. */}
      {sections.agents.length > 0 && <Section label="Agent" choices={sections.agents} picked={agent} all={sections.allAgent} onPick={(k) => set({ assistantFilter: k })} />}
      <Section label="Runs on" choices={sections.programs} picked={program === 'all' ? null : program} all={sections.allProgram} onPick={(k) => set({ agentFilter: (k ?? 'all') as Program })} />
      {!!spaces?.length && <Section label="Project" choices={sections.projects} picked={space} all={sections.allSpace} onPick={(k) => set({ spaceFilter: k })} />}
      <MenuSep />
      {/* The whole row toggles; the switch's own click reaches it too. */}
      <div onClick={toggleGroup} className="flex h-8.5 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 text-[13.5px] transition-colors hover:bg-bg-2">
        <span className="flex w-4 shrink-0 items-center justify-center text-fg-3">
          <Folders size={14} />
        </span>
        <span className="min-w-0 flex-1 truncate">Group by folder or project</span>
        <Switch on={byFolder} onChange={() => {}} label="Group by folder or project" />
      </div>
      <div className="flex min-h-9 w-full items-center gap-2.5 rounded-lg px-2.5 py-1 text-[13px]">
        <span className="min-w-0 flex-1">Hide scheduled runs in Active</span>
        <Switch on={hideScheduled} onChange={(on) => set({ hideScheduledRunsInActive: on })} label="Hide scheduled runs in Active" />
      </div>
      <MenuItem icon={<Plus size={14} />} onClick={() => (onClose(), onNewProject())}>
        New project…
      </MenuItem>
      {/* Folders show while the list is grouped. */}
      {byFolder && (
        <MenuItem icon={<FolderPlus size={14} />} onClick={() => (onClose(), openNewFolder())}>
          New folder…
        </MenuItem>
      )}
      {sheet && (
        <div className="sticky bottom-0 -mx-2 mt-1 bg-elevated px-2 pt-2 pb-1">
          <button type="button" onClick={onClose} className="h-10 w-full rounded-xl bg-accent text-[14px] font-medium text-accent-fg transition-opacity active:opacity-80">
            {!filtered ? 'Show all sessions' : matching === 1 ? 'Show one session' : tr(`Show ${matching} sessions`)}
          </button>
        </div>
      )}
    </>
  );
}
