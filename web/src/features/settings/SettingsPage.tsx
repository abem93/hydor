// Settings, in one place: the app (theme, notifications, password) and the agents (their accounts,
// instruction files, MCP servers, skills and plugins). On a computer the sections are the rows of the column
// beside the rail (the same kind of column as the sessions' and the Apps page's), grouped, the open one on the
// right under its title; on phones a list, each section on its own page.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useSearch } from 'wouter';
import { Bell, Blocks, Bot, Cable, CalendarClock, ChevronDown, ChevronRight, CircleHelp, Cpu, GitPullRequest, KeyRound, Languages, ListChecks, LogOut, MessagesSquare, Palette, Plug, ScrollText, Search, Server, Signature, SlidersHorizontal, Smartphone, Sparkles, Type, UserRound, Users, Waves, X, type LucideIcon } from 'lucide-react';
import { featureSections } from '../registry';
import { OPTIONS, SECTION_TOPIC } from '@shared/find-catalog';
import { matchItem, queryWords } from '@shared/find';
import type { Agent } from '@shared/types';
import { go } from '../../lib/nav';
import { isAdminUser, toast, toastError, useApp, useIsAdmin, useUI } from '../../lib/store';
import { api, post } from '../../lib/api';
import { usd } from '../../lib/format';
import { tr, trIn } from '../../i18n/runtime';
import { UsersSettings } from './UsersSettings';
import { Group, HeaderSlot, Row, Select, Stack } from './kit';
import { ThemeMode, ThemePicker } from './Themes';
import { isLang, LANGS } from '@shared/i18n';
import { currentLang, setLang } from '../../i18n';
import { FolderChip } from '../../components/FolderPicker';
import { Badge, Button, cx, IconButton, inputCls, useIsMobile } from '../../components/ui';
import { ColumnScroll } from '../layout/ColumnScroll';
import { PageHeader } from '../layout/PageHeader';
import { SideColumn } from '../layout/SideColumn';
import { programUsable } from '@shared/programs';
import { InstructionsSettings, McpSettings } from './AgentSettings';
import { SkillsSettings } from '../skillpack/SkillsPage';
import { PluginsSettings } from '../plugins/PluginsSettings';
import type { TipId } from '@shared/tips';
import { TasksSettings } from './TasksSettings';
import { ModelsSettings } from './ModelsSettings';
import { ScmSettings } from './ScmSettings';
import { ChatAppsSettings } from './ChatAppsSettings';
import { ConnectSettings } from './ConnectSettings';
import { AcpSettings } from './AcpSettings';
import { AgentChecksSettings } from './AgentChecksSettings';
import { machineId } from '../../lib/machine';
import { pointAt } from '../../lib/pointAt';
import { MachineSettings } from './MachineSettings';
import { GuidelinesSettings } from '../guidelines/parts';
import { SignatureSettings } from '../signatures/SignatureSettings';
import { GeneralSettings } from './GeneralSettings';
import { NotificationSettings } from './NotificationSettings';
import { PhoneSettings } from './PhoneSettings';
import { SecuritySettings } from './SecuritySettings';
import { AccountSettings } from './AccountSettings';

/** A built-in section, or one of a capability's (registry.tsx) by its id. */
export type SettingsSection = string;

interface SectionDef {
  id: SettingsSection;
  label: string;
  icon: LucideIcon;
  sub: string;
  /** The part of the app whose words the label is in (a capability's own: "goal::Goals"). */
  part?: string;
  /** Shown for one working folder at a time (project servers and instruction files). */
  folder?: boolean;
}

const GROUPS: { label: string; items: SectionDef[] }[] = [
  {
    label: 'App',
    items: [
      { id: 'general', label: 'General', icon: SlidersHorizontal, sub: 'Theme, and what Enter does while an agent works' },
      { id: 'notifications', label: 'Notifications', icon: Bell, sub: 'When a session finishes, fails or needs your answer' },
      { id: 'phone', label: 'Use on your phone', icon: Smartphone, sub: 'Open the app on your own phone, privately with Tailscale, and get its notifications there' },
      { id: 'chat', label: 'Chat apps', icon: MessagesSquare, sub: 'Talk to your agents from Telegram, Discord, Slack or Matrix: start sessions, send photos, files and voice messages, get their replies, answer what they ask' },
      { id: 'security', label: 'Password', icon: KeyRound, sub: 'The password for browsers and phones, and signing out' },
      { id: 'users', label: 'Users', icon: Users, sub: 'Accounts, roles, permissions and monthly AI budgets for people using this Hydor' },
      { id: 'signatures', label: 'Signatures', icon: Signature, sub: 'Your signature and initials, drawn once and kept encrypted, for the documents you sign' },
      { id: 'scm', label: 'Source control', icon: GitPullRequest, sub: 'GitHub and Gitea accounts for opening pull requests' },
      { id: 'connect', label: 'Connect other agents', icon: Cable, sub: 'Give outside agents session access or read-only access to one project’s memory through MCP' },
      { id: 'machines', label: 'Machines', icon: Server, sub: 'Other machines running Hydor, to use from here, and access to this one' },
    ],
  },
  {
    label: 'Agents',
    items: [
      { id: 'accounts', label: 'Accounts', icon: UserRound, sub: 'Link your Claude, ChatGPT, Grok and Google AI (Gemini) subscriptions' },
      { id: 'agents', label: 'More agents', icon: Bot, sub: 'Gemini CLI, Antigravity CLI, Grok Build, OpenCode, Goose and other agents that speak ACP' },
      { id: 'agentchecks', label: 'Check agents', icon: ListChecks, sub: 'Run every agent program through the same short checks and see where one differs from what Hydor expects, weekly if you like' },
      { id: 'models', label: 'Models', icon: Cpu, sub: 'Models for Custom, the app’s own agent: your Claude, ChatGPT and Grok plans, models on this computer, and OpenRouter or other providers in the cloud' },
      { id: 'guidelines', label: 'Agent Guidelines', icon: ScrollText, sub: 'What every agent follows: in every session, in a project, or in one session' },
      { id: 'mcp', label: 'MCP servers', icon: Plug, sub: 'Tools the agents can call', folder: true },
      { id: 'skills', label: 'Skills', icon: Sparkles, sub: 'Written methods agents load when a task calls for one: built in, yours, from plugins and the agents’ own' },
      { id: 'plugins', label: 'Plugins', icon: Blocks, sub: 'Add-ons that bring skills, tools and instructions to every agent' },
      { id: 'tasks', label: 'Scheduled tasks', icon: CalendarClock, sub: 'Agent work that starts by itself: on a schedule, once, or when a webhook calls' },
    ],
  },
];

// Another machine's MCP server is reached at its own address, not through this one.
if (machineId) for (const g of GROUPS) g.items = g.items.filter((d) => d.id !== 'connect');

/** The built-in groups, then the capabilities' sections (search, browser, memory…), read when first needed. */
let all: { label: string; items: SectionDef[] }[] | null = null;
const groups = () => (all ??= [...GROUPS, { label: 'Capabilities', items: featureSections().map(({ id, label, icon, sub, part }): SectionDef => ({ id, label, icon, sub, part })) }].filter((g) => g.items.length));
const sections = () => groups().flatMap((g) => g.items);
export const isSettingsSection = (s: string | null): s is SettingsSection => sections().some((d) => d.id === s);
/** Every section with its tab, for the search box (admins only; non-admins only see My Account). */
export const settingsSections = () =>
  isAdminUser(useApp.getState().authInfo)
    ? groups().flatMap((g) => g.items.map((d) => ({ id: d.id, label: d.label, sub: d.sub, icon: d.icon, group: g.label })))
    : [];

/** Settings sections with a tip that says what they are for, the first time they open (features/tips). */
const SECTION_TIPS: Partial<Record<string, TipId>> = { tasks: 'tasks', memory: 'memory', guidelines: 'guidelines', skills: 'skills', rules: 'rules' };

function SectionBody({ id, cwd, agent, onAgent, onCwd }: { id: SettingsSection; cwd: string; agent: Agent; onAgent: (a: Agent) => void; onCwd: (c: string) => void }) {
  switch (id) {
    case 'general':
      return <GeneralSettings />;
    case 'notifications':
      return <NotificationSettings />;
    case 'phone':
      return <PhoneSettings />;
    case 'chat':
      return <ChatAppsSettings />;
    case 'security':
      return <SecuritySettings />;
    case 'users':
      return <UsersSettings />;
    case 'signatures':
      return <SignatureSettings />;
    case 'scm':
      return <ScmSettings />;
    case 'connect':
      return <ConnectSettings />;
    case 'machines':
      return <MachineSettings />;
    case 'accounts':
      return <AccountSettings />;
    case 'agents':
      return <AcpSettings />;
    case 'agentchecks':
      return <AgentChecksSettings />;
    case 'models':
      return <ModelsSettings />;
    case 'guidelines':
      // CLAUDE.md and AGENTS.md, for those who keep them, folded away under the guidelines every agent follows.
      return (
        <GuidelinesSettings
          files={
            <div className="space-y-3">
              <FolderScope cwd={cwd} onChange={onCwd} />
              <InstructionsSettings cwd={cwd} agent={agent} onAgent={onAgent} />
            </div>
          }
        />
      );
    case 'mcp':
      return <McpSettings cwd={cwd} />;
    case 'skills':
      return <SkillsSettings />;
    case 'plugins':
      return <PluginsSettings />;
    case 'tasks':
      return <TasksSettings />;
    default: {
      const f = featureSections().find((d) => d.id === id);
      return f ? <f.Body /> : null;
    }
  }
}

/** Which folder's servers and instruction files are shown. */
function FolderScope({ cwd, onChange }: { cwd: string; onChange: (c: string) => void }) {
  return (
    <div className="flex min-w-0 max-w-full items-center gap-1.5 text-[12.5px] text-fg-3">
      <span>Folder</span>
      <FolderChip value={cwd} onChange={onChange} />
    </div>
  );
}

/** Where the guide explains the open section. */
function LearnMore({ id }: { id: SettingsSection }) {
  const topic = SECTION_TOPIC[id];
  if (!topic) return null;
  const href = `/guide/${topic}`;
  return (
    <a
      href={href}
      aria-label="Learn more"
      title="Learn more"
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        go(href);
      }}
      className="inline-flex h-8.5 min-w-8.5 items-center justify-center gap-1.5 rounded-lg px-2 text-[13px] text-fg-2 transition-colors hover:bg-bg-2 hover:text-fg"
    >
      <CircleHelp size={16} aria-hidden />
      <span className="hidden lg:inline">Learn more</span>
    </a>
  );
}

type OpenSetting = (id: SettingsSection, find?: string) => void;
type DirectoryProps = { current: SettingsSection | null; onOpen: OpenSetting; column?: boolean };

/** These are links to the real preferences. Values follow this device, including changes made by an agent. */
function PreferenceLinks({ onOpen, column }: Pick<DirectoryProps, 'onOpen' | 'column'>) {
  const theme = useUI((s) => s.theme);
  const motion = useUI((s) => s.motion);
  const size = useUI((s) => s.textSize);
  const links = [
    { label: 'Appearance', icon: Palette, value: { dark: 'Dark', light: 'Light', system: 'System' }[theme] },
    { label: 'Language', icon: Languages, value: LANGS.find((l) => l.id === currentLang())?.name, literal: true },
    { label: 'Motion', icon: Waves, value: { full: 'Full', calm: 'Calm', off: 'Off' }[motion], part: 'motion' },
    { label: 'Text size', icon: Type, value: { default: 'Default', large: 'Large', larger: 'Larger' }[size], part: 'textsize' },
  ];
  return (
    <div className={column ? '@container/preferences space-y-0.5' : 'grid grid-cols-2 gap-2'}>
      {links.map(({ label, icon: Icon, value, literal, part }) => (
        <button
          key={label}
          type="button"
          data-nav-row={column}
          onClick={() => onOpen('general', label)}
          className={column ? 'flex min-w-0 items-center text-left' : 'flex min-h-9 min-w-0 flex-col items-start gap-1 rounded-xl border border-line bg-sidebar p-3 text-left text-[13.5px] text-fg-2 transition-colors hover:bg-bg-2 hover:text-fg'}
        >
          <span className={cx('flex min-w-0 items-center wrap-anywhere', column ? 'gap-2.5' : 'gap-2 font-medium')}>
            <Icon data-nav-icon={column} size={16} className={column ? undefined : 'shrink-0 text-accent'} aria-hidden />
            {label}
          </span>
          <span data-i18n={part} translate={literal ? 'no' : undefined} className={cx('max-w-full truncate text-fg-3', column ? 'ml-auto text-[12px] @max-[215px]/preferences:sr-only' : 'pl-6 text-[12.5px]')}>{value}</span>
        </button>
      ))}
    </div>
  );
}

/** One directory on phones and in the desktop column. Keep the catalog's order, including feature sections. */
function DirectoryGroup({ group, current, onOpen, column }: DirectoryProps & { group: { label: string; items: SectionDef[] } }) {
  const [expanded, setExpanded] = useState(true);
  const active = group.items.some((d) => d.id === current);
  useEffect(() => {
    if (active) setExpanded(true);
  }, [current, active]);
  return (
    <div className={column ? undefined : 'pt-3'}>
      <h2>
        <button
          type="button"
          data-nav-group={column}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className={cx('flex w-full items-center gap-2 rounded-lg text-left hover:bg-bg-2', column ? 'min-h-6 px-2.5' : 'min-h-11 px-1 text-[15px] font-semibold tracking-tight')}
        >
          <span className="min-w-0 wrap-anywhere">{group.label}</span>
          <span data-nav-count={column} className={column ? 'ml-auto' : 'ml-auto text-[12px] font-normal text-fg-3 tabular-nums'}>{group.items.length}</span>
          <ChevronDown size={15} className={cx('shrink-0 text-fg-3', !expanded && '-rotate-90')} aria-hidden />
        </button>
      </h2>
      {expanded && (
        <div className={column ? 'mt-1 space-y-0.5' : 'divide-y divide-line rounded-xl border border-line bg-sidebar'}>
          {group.items.map((d) => {
            const selected = current === d.id;
            return (
              <button
                key={d.id}
                type="button"
                data-nav-row={column}
                onClick={() => onOpen(d.id)}
                aria-current={selected ? 'page' : undefined}
                className={column ? 'flex items-center text-left' : cx(
                  'flex min-h-9.5 w-full items-center gap-3 px-3 py-3 text-left text-[14px] transition-colors first:rounded-t-[11px] last:rounded-b-[11px]',
                  selected ? 'bg-accent-soft font-medium text-fg ring-1 ring-accent/20 ring-inset' : 'text-fg hover:bg-bg-2 hover:text-fg',
                )}
              >
                <d.icon data-nav-icon={column} size={16} className={column ? undefined : 'shrink-0 text-accent'} aria-hidden />
                <span className="min-w-0 flex-1 wrap-anywhere">
                  <span data-i18n={d.part} className="block">{d.label}</span>
                  <span className="mt-0.5 line-clamp-2 text-[12.5px] text-fg-3 md:hidden">{d.sub}</span>
                </span>
                <ChevronRight size={15} className="shrink-0 text-fg-3 md:hidden" aria-hidden />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/** Match translated labels as well as English synonyms, restricted to the sections this machine shows. */
function searchIndex() {
  const entries: { section: SectionDef; find?: string; title: string; keywords: string; text: string }[] = [];
  const byId = new Map(sections().map((section) => [section.id, section]));
  for (const section of byId.values()) {
    const title = section.part ? trIn(section.part, section.label) : tr(section.label);
    entries.push({ section, title, keywords: section.label, text: tr(section.sub) });
  }
  for (const [id, find, keywords, text, alias] of OPTIONS) {
    const section = byId.get(id);
    if (section) entries.push({ section, find, title: tr(find), keywords: [find, alias, keywords].join(' '), text });
  }
  return entries;
}

function SettingsDirectory({ current, onOpen, column }: DirectoryProps) {
  const [query, setQuery] = useState('');
  const field = useRef<HTMLInputElement>(null);
  const nav = useRef<HTMLElement>(null);
  const entries = useMemo(searchIndex, []);
  const q = query.trim();
  const words = queryWords(q);
  const results = q
    ? entries
        .map((entry) => ({ entry, score: matchItem(entry, words, q).score }))
        .filter((hit) => hit.score > 0)
        .sort((a, b) => b.score - a.score)
    : [];
  const choose = ({ section, find }: (typeof entries)[number]) => {
    setQuery('');
    field.current?.blur();
    onOpen(section.id, find);
  };
  useLayoutEffect(() => {
    if (q) nav.current?.scrollIntoView({ block: 'start' });
    else if (current && !nav.current?.closest('[inert]')) nav.current?.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
  }, [current, q]);
  return (
    <>
      <div data-nav-search={column} className={cx(
        'flex shrink-0 items-center gap-2 pr-1 text-fg-3 focus-within:ring-2 focus-within:ring-accent/15',
        column ? 'mx-2.5 mt-2 pl-2.5' : 'm-3 h-11 rounded-[10px] border border-line-2 bg-panel pl-3 focus-within:border-accent',
      )}>
        <Search size={15} className="shrink-0" aria-hidden />
        <input
          ref={field}
          value={query}
          type="search"
          autoComplete="off"
          aria-label="Search settings"
          placeholder="Search settings"
          className={cx('h-full min-w-0 flex-1 bg-transparent text-fg outline-none placeholder:text-fg-3 [&::-webkit-search-cancel-button]:hidden', !column && 'text-[16px]')}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === 'Escape') {
              e.preventDefault();
              setQuery('');
            } else if (e.key === 'Enter' && results.length) choose(results[0].entry);
          }}
        />
        {query && (
          <IconButton
            size="sm"
            label="Clear search"
            onClick={() => {
              setQuery('');
              field.current?.focus();
            }}
          >
            <X size={15} />
          </IconButton>
        )}
      </div>
      <ColumnScroll className={column ? undefined : 'px-3 pb-8'}>
        <nav aria-label="Settings sections" ref={nav} data-nav-list={column}>
          {q ? (
            <div className={column ? 'space-y-0.5' : undefined}>
              {results.length === 0 && <p role="status" className="px-2 py-5 text-center text-[13px] text-fg-3">No matches</p>}
              {results.map(({ entry }, i) => (
                <button
                  key={entry.section.id + ':' + (entry.find ?? '')}
                  type="button"
                  data-nav-row={column}
                  data-nav-active={i === 0 ? column : undefined}
                  className={column ? 'flex items-center text-left' : cx('flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left hover:bg-bg-2', i === 0 && 'bg-accent-soft')}
                  onClick={() => choose(entry)}
                >
                  <entry.section.icon data-nav-icon={column} size={16} className={column ? undefined : 'shrink-0 text-accent'} aria-hidden />
                  <span className={cx('min-w-0 flex-1 wrap-anywhere', !column && 'text-[13.5px]')}>
                    <span translate="no" className="block">{entry.title}</span>
                    {entry.find && <span data-i18n={entry.section.part} className="block text-[12px] text-fg-3">{entry.section.label}</span>}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className={column ? 'space-y-4' : undefined}>
              <PreferenceLinks column={column} onOpen={onOpen} />
              {groups().map((group) => <DirectoryGroup key={group.label} column={column} group={group} current={current} onOpen={onOpen} />)}
            </div>
          )}
        </nav>
      </ColumnScroll>
    </>
  );
}

function HostSettings({ section, cwd: cwdParam, agent: agentParam }: { section: SettingsSection | null; cwd: string | null; agent: Agent | null }) {
  const mobile = useIsMobile();
  const boot = useApp((s) => s.boot);
  const root = useUI((s) => s.explorerRoot);
  const cwd = cwdParam || root || boot?.defaultCwd || boot?.home || '/';
  // The instruction files shown first: Claude Code's while it is signed in, else AGENTS.md (Codex's, which Custom reads too).
  const agent = agentParam ?? (programUsable(boot?.programs, 'claude') ? 'claude' : 'codex');
  // Wide screens always show a section; phones start at the list.
  const current = section ?? (mobile ? null : 'general');
  const group = groups().find((g) => g.items.some((d) => d.id === current));
  const page = group?.items.find((d) => d.id === current);
  const url = (p: { s?: SettingsSection | null; find?: string; cwd?: string | null; agent?: Agent | null }) => {
    const q = new URLSearchParams();
    const s = p.s === undefined ? section : p.s;
    const c = p.cwd === undefined ? cwdParam : p.cwd;
    const a = p.agent === undefined ? agentParam : p.agent;
    if (s) q.set('s', s);
    if (p.find) q.set('find', p.find);
    if (c) q.set('cwd', c);
    if (a) q.set('agent', a);
    const qs = q.toString();
    return `/settings${qs ? `?${qs}` : ''}`;
  };
  // On a phone, opening a section is a step the back button undoes; elsewhere it replaces.
  const scroller = useRef<HTMLDivElement>(null);
  const open: OpenSetting = (id, find) => {
    if (id === current && !find && scroller.current) scroller.current.scrollTop = 0;
    go(url({ s: id, find }), !mobile);
  };
  // The section's own switch or button beside its title (kit.tsx, SectionActions), as soon as the title is there.
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const body = page && (
    <HeaderSlot.Provider value={slot}>
      <div data-settings-body>
        <SectionBody id={page.id} cwd={cwd} agent={agent} onAgent={(a) => go(url({ agent: a }), true)} onCwd={(c) => go(url({ cwd: c }), true)} />
      </div>
    </HeaderSlot.Provider>
  );
  const folder = page?.folder ? <FolderScope cwd={cwd} onChange={(c) => go(url({ cwd: c }), true)} /> : null;
  // Each section opens at its top.
  useLayoutEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0;
  }, [current]);
  // From the search box (`find=`): the option that says those words (in the section, or its switch beside the title), scrolled to and lit up.
  const findWords = new URLSearchParams(useSearch()).get('find');
  useEffect(() => {
    if (!findWords || !current) return;
    let live = true;
    // Names of tasks, skills and other user content must stay literal.
    const label = OPTIONS.some(([id, find]) => id === current && find === findWords) ? tr(findWords) : findWords;
    void pointAt(() => document.querySelector('[data-settings-section]'), label).then(() => live && go(url({}), true));
    return () => {
      live = false;
    };
  }, [findWords, current]); // eslint-disable-line react-hooks/exhaustive-deps

  const directory = <SettingsDirectory column={!mobile || undefined} current={current} onOpen={open} />;
  const title = page ? (
    <span className="inline-flex max-w-full items-center gap-2 align-middle">
      {!mobile && (
        <>
          <span className="shrink-0 text-[13.5px] font-medium text-fg-3">{group?.label}</span>
          <ChevronRight size={14} className="shrink-0 text-fg-3" aria-hidden />
        </>
      )}
      <span data-i18n={page.part} className="truncate">{page.label}</span>
    </span>
  ) : 'Settings';
  return (
    <div className="flex h-full min-h-0">
      {!mobile && <SideColumn label="Settings">{directory}</SideColumn>}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <PageHeader
          title={title}
          tip={page && SECTION_TIPS[page.id]}
          back={mobile && page ? { label: 'All settings', onClick: () => go(url({ s: null })) } : undefined}
          actions={page && <LearnMore id={page.id} />}
          className="[&>div]:min-h-[46px]"
        />
        <div className="relative min-h-0 flex-1">
          {/* Keep the phone list mounted so Back returns to its scroll position. */}
          {mobile && <div inert={!!page} className="absolute inset-0 flex flex-col">{directory}</div>}
          {page && (
            <div ref={scroller} key={page.id} className="absolute inset-0 overflow-y-auto bg-bg">
              <div data-settings-section className="mx-auto w-full max-w-[940px] space-y-5 px-3 pt-4 pb-14 wrap-anywhere sm:px-5 md:pt-5 lg:px-8">
                {page.id !== 'general' && (
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="min-w-[min(100%,15rem)] flex-1 text-[13.5px] leading-relaxed text-fg-3">{page.sub}</p>
                    {folder}
                    <div ref={setSlot} className="flex max-w-full flex-wrap items-center gap-2 empty:hidden" />
                  </div>
                )}
                {body}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** What a non-admin account sees in Settings: its own account and the look of the app; never the host's settings. */
function MyAccount() {
  const user = useApp((s) => s.authInfo.user);
  const [spend, setSpend] = useState<number | null>(null);
  const [cur, setCur] = useState('');
  const [next, setNext] = useState('');
  const [again, setAgain] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api<{ monthSpendUsd?: number }>('/api/users/me').then((r) => setSpend(r.monthSpendUsd ?? 0), () => {});
  }, []);
  if (!user) return null;
  const caps = user.capabilities;
  const limit = caps.monthlyBudgetUsd;
  const can: [boolean | undefined, string][] = [
    [caps.canCreateProjects, 'Create projects'],
    [caps.canUseAgents, 'Use sandboxed agents'],
    [caps.canRunCommands, 'Run sandboxed commands'],
  ];
  const ready = !busy && !!cur && next.length >= 10 && next === again;
  const change = async () => {
    setBusy(true);
    try {
      await post('/api/users/me/password', { current: cur, next });
      setCur('');
      setNext('');
      setAgain('');
      toast('Password changed', 'ok');
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(false);
    }
  };
  return (
    <Stack>
      <Group title="My account">
        <Row
          icon={<UserRound size={16} />}
          label={
            <span className="inline-flex flex-wrap items-center gap-1.5">
              <span translate="no" className="font-medium">{user.displayName}</span>
              <span translate="no" className="text-[12.5px] text-fg-3">@{user.username}</span>
              <Badge tone="neutral">{user.role === 'viewer' ? 'Viewer' : 'Member'}</Badge>
            </span>
          }
          hint={spend === null ? undefined : limit == null ? tr(`${usd(spend)} this month · Unlimited budget`) : tr(`${usd(spend)} / ${usd(limit)} this month`)}
        />
        <div className="space-y-1 px-4 py-3 text-[13px]">
          <div className="text-[12.5px] font-medium text-fg-2">What you can do</div>
          {can.map(([on, label]) => (
            <div key={label} className="flex items-center justify-between gap-3">
              <span className={on ? 'text-fg' : 'text-fg-3'}>{label}</span>
              <Badge tone={on ? 'ok' : 'neutral'}>{on ? 'Allowed' : 'Not allowed'}</Badge>
            </div>
          ))}
        </div>
      </Group>
      <Group title="Change password" hint="At least 10 characters">
        <form
          className="space-y-2.5 px-4 py-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (ready) void change();
          }}
        >
          <input className={inputCls} type="password" placeholder="Current password" aria-label="Current password" autoComplete="current-password" value={cur} onChange={(e) => setCur(e.target.value)} />
          <input className={inputCls} type="password" placeholder="New password" aria-label="New password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} />
          <input className={inputCls} type="password" placeholder="Repeat new password" aria-label="Repeat new password" autoComplete="new-password" value={again} onChange={(e) => setAgain(e.target.value)} />
          {again.length > 0 && next !== again && <div className="text-[12px] text-err">The new passwords differ</div>}
          <Button variant="secondary" size="sm" icon={<KeyRound size={14} />} disabled={!ready}>{busy ? 'Saving…' : 'Change password'}</Button>
        </form>
      </Group>
      <Group title="This browser">
        <Row
          icon={<LogOut size={16} />}
          label="Sign out"
          control={
            <Button
              size="sm"
              variant="secondary"
              onClick={async () => {
                await post('/api/auth/logout').catch(() => {});
                location.reload();
              }}
            >
              Sign out
            </Button>
          }
        />
      </Group>
      <Group title="Appearance" actions={<ThemeMode />} bare>
        <ThemePicker />
      </Group>
      <Group title="Preferences">
        <Row
          label="Language"
          hint="Shown in the app"
          control={<Select label="Language" width={220} value={currentLang()} options={LANGS.map((l) => ({ value: l.id, label: <span translate="no">{l.name}</span> }))} onChange={(v) => isLang(v) && setLang(v)} />}
        />
      </Group>
    </Stack>
  );
}

export function SettingsPage(props: { section: SettingsSection | null; cwd: string | null; agent: Agent | null }) {
  const admin = useIsAdmin();
  if (admin) return <HostSettings {...props} />;
  return (
    <div className="flex h-full min-h-0 flex-col">
      <PageHeader title="Settings" className="[&>div]:min-h-[46px]" />
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div data-settings-body className="mx-auto max-w-[940px] min-w-0 px-3 pt-4 pb-10 sm:px-5 lg:px-8">
          <MyAccount />
        </div>
      </div>
    </div>
  );
}
