// Settings, in one place: the app (theme, notifications, password) and the agents (their accounts,
// instruction files, MCP servers, skills and plugins). On a computer the sections are the rows of the column
// beside the rail (the same kind of column as the sessions' and the Apps page's), grouped, the open one on the
// right under its title; on phones a list, each section on its own page.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useSearch } from 'wouter';
import { Bell, Blocks, Bot, Cable, CalendarClock, ChevronRight, Cpu, GitPullRequest, KeyRound, ListChecks, LogOut, MessagesSquare, Plug, ScrollText, Server, Signature, SlidersHorizontal, Smartphone, Sparkles, type LucideIcon, UserRound, Users } from 'lucide-react';
import { featureSections } from '../registry';
import { SECTION_TOPIC } from '@shared/find-catalog';
import type { Agent } from '@shared/types';
import { go } from '../../lib/nav';
import { isAdminUser, toast, toastError, useApp, useIsAdmin, useUI } from '../../lib/store';
import { api, post } from '../../lib/api';
import { usd } from '../../lib/format';
import { tr } from '../../i18n/runtime';
import { UsersSettings } from './UsersSettings';
import { Group, HeaderSlot, Row, Select, Stack } from './kit';
import { ThemeMode, ThemePicker } from './Themes';
import { isLang, LANGS } from '@shared/i18n';
import { currentLang, setLang } from '../../i18n';
import { FolderChip } from '../../components/FolderPicker';
import { Badge, Button, cx, inputCls, useIsMobile } from '../../components/ui';
import { ColumnScroll } from '../layout/ColumnScroll';
import { NavButton, PageHeader } from '../layout/PageHeader';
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
    <div className="flex shrink-0 items-center gap-1.5 text-[12.5px] text-fg-3">
      <span>Folder</span>
      <FolderChip value={cwd} onChange={onChange} />
    </div>
  );
}

/** Where the guide explains a section, after the line under its title. */
function LearnMore({ id }: { id: SettingsSection }) {
  const topic = SECTION_TOPIC[id];
  if (!topic) return null;
  const href = `/guide/${topic}`;
  return (
    <a
      href={href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        go(href);
      }}
      className="whitespace-nowrap text-fg-2 underline decoration-fg-3/40 underline-offset-2 transition-colors hover:text-fg hover:decoration-fg/60"
    >
      Learn more
    </a>
  );
}

/** Phones: every section as a row; each opens on its own page. */
function SectionList({ onOpen }: { onOpen: (id: SettingsSection) => void }) {
  return (
    <div className="space-y-5 px-4 pt-4 pb-8">
      {groups().map((g) => (
        <div key={g.label}>
          <div className="px-1 pb-1.5 text-[12px] font-medium text-fg-3">{g.label}</div>
          <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-panel">
            {g.items.map((d) => (
              <button key={d.id} onClick={() => onOpen(d.id)} className="flex w-full items-center gap-3 px-3.5 py-3 text-left transition-colors active:bg-bg-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-bg-2 text-fg-2">
                  <d.icon size={16} />
                </span>
                <span className="min-w-0 flex-1">
                  <span data-i18n={d.part} className="block text-[14.5px] text-fg">{d.label}</span>
                  <span className="block truncate text-[12.5px] text-fg-3">{d.sub}</span>
                </span>
                <ChevronRight size={16} className="shrink-0 text-fg-3" />
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** A computer: every section as a row of the column, under its group's name; the rows look as the Apps page's places do. */
function SectionRows({ current, onOpen }: { current: SettingsSection | null; onOpen: (id: SettingsSection) => void }) {
  return (
    <ColumnScroll className="px-3 pt-1 pb-4">
      <nav aria-label="Settings sections" className="space-y-0.5">
        {groups().map((g, i) => (
          <div key={g.label} className="space-y-0.5">
            <div className={cx('px-2.5 pb-1 text-[11.5px] font-medium tracking-wide text-fg-3 uppercase', i ? 'pt-4' : 'pt-1')}>{g.label}</div>
            {g.items.map((d) => {
              const on = d.id === current;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => onOpen(d.id)}
                  aria-current={on ? 'page' : undefined}
                  className={cx('flex h-9 w-full min-w-0 items-center gap-2.5 rounded-lg px-2.5 text-left text-[13.5px] transition-colors', on ? 'bg-bg-2 font-medium text-fg' : 'text-fg-2 hover:bg-bg-1 hover:text-fg')}
                >
                  <span className="flex w-5 shrink-0 justify-center">
                    <d.icon size={15} className="text-fg-3" />
                  </span>
                  <span data-i18n={d.part} className="min-w-0 flex-1 truncate">{d.label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>
    </ColumnScroll>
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
  const def = sections().find((d) => d.id === current);
  // Phones: a section opens over the list at once, and Back (or the browser's) shows the list again.
  const page = def;
  const url = (p: { s?: SettingsSection | null; cwd?: string | null; agent?: Agent | null }) => {
    const q = new URLSearchParams();
    const s = p.s === undefined ? section : p.s;
    const c = p.cwd === undefined ? cwdParam : p.cwd;
    const a = p.agent === undefined ? agentParam : p.agent;
    if (s) q.set('s', s);
    if (c) q.set('cwd', c);
    if (a) q.set('agent', a);
    const qs = q.toString();
    return `/settings${qs ? `?${qs}` : ''}`;
  };
  // On a phone, opening a section is a step the back button undoes; elsewhere it replaces.
  const open = (id: SettingsSection) => go(url({ s: id }), !mobile);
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
  const scroller = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0;
  }, [current]);
  // From the search box (`find=`): the option that says those words (in the section, or its switch beside the title), scrolled to and lit up.
  const findWords = new URLSearchParams(useSearch()).get('find');
  useEffect(() => {
    if (!findWords || !current) return;
    let live = true;
    void pointAt(() => document.querySelector('[data-settings-section]'), findWords).then(() => live && go(url({}), true));
    return () => {
      live = false;
    };
  }, [findWords, current]); // eslint-disable-line react-hooks/exhaustive-deps

  if (mobile) {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <PageHeader title={def ? <span data-i18n={def.part}>{def.label}</span> : 'Settings'} back={def ? { label: 'All settings', onClick: () => go(url({ s: null })) } : undefined} />
        {/* The list stays built under an open section, so it keeps its place; each section opens at its top. */}
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <div inert={!!def} className="absolute inset-0 overflow-y-auto">
            <SectionList onOpen={open} />
          </div>
          {page && (
            <div key={page.id} className="absolute inset-0 overflow-y-auto bg-bg">
              <div data-settings-section className="space-y-5 px-4 pt-4 pb-10">
                <div className="flex items-start gap-3">
                  <p data-tip={SECTION_TIPS[page.id]} className="min-w-0 flex-1 text-[13.5px] leading-snug text-fg-3">
                    {page.sub} <LearnMore id={page.id} />
                  </p>
                  <div ref={setSlot} className="flex shrink-0 items-center gap-2 empty:hidden" />
                </div>
                {folder}
                {body}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // The sections are the column's rows, and the open one fills the rest under its title, with one scroll for the page.
  return (
    <div className="flex h-full min-h-0">
      <SideColumn label="Settings">
        <SectionRows current={current} onOpen={open} />
      </SideColumn>
      <div ref={scroller} className="min-h-0 min-w-0 flex-1 overflow-y-auto">
        {def && (
          <div key={def.id} data-settings-section className="mx-auto max-w-[808px] min-w-0 px-6 pt-7 pb-14">
            <header className="mb-7 flex flex-wrap items-start gap-x-3 gap-y-3">
              <span className="-ml-2 mt-px empty:hidden">
                <NavButton />
              </span>
              <div className="min-w-0 flex-1">
                <h1 className="text-[22px] leading-tight font-semibold tracking-tight">
                  <span data-tip={SECTION_TIPS[def.id]} data-i18n={def.part}>{def.label}</span>
                </h1>
                <p className="mt-1 text-[13.5px] leading-snug text-fg-3">
                  {def.sub} <LearnMore id={def.id} />
                </p>
              </div>
              {folder}
              <div ref={setSlot} className="flex shrink-0 items-center gap-2 pt-0.5 empty:hidden" />
            </header>
            {body}
          </div>
        )}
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
      <Group title="Appearance" actions={<ThemeMode />}>
        <ThemePicker />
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
  const mobile = useIsMobile();
  if (admin) return <HostSettings {...props} />;
  if (mobile) {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <PageHeader title="Settings" />
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[808px] min-w-0 px-4 pt-4 pb-10">
            <MyAccount />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="h-full min-h-0 overflow-y-auto">
      <div className="mx-auto max-w-[808px] min-w-0 px-4 pt-7 pb-14 sm:px-6">
        <h1 className="mb-6 text-[22px] leading-tight font-semibold tracking-tight">Settings</h1>
        <MyAccount />
      </div>
    </div>
  );
}
