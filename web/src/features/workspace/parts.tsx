import { useMemo, type CSSProperties, type ReactNode } from 'react';
import { CircleCheck, Plus } from 'lucide-react';
import { DEFAULT_ASSISTANT } from '@shared/assistants';
import type { SessionSummary } from '@shared/types';
import { spaceColor, type SpaceView } from '@shared/spaces';
import { Button, Throbber } from '../../components/ui';
import { tr } from '../../i18n/runtime';
import { go } from '../../lib/nav';
import { useApp, useSessions, useStops } from '../../lib/store';
import { AssistantIcon } from '../assistants/icons';
import { assistantTranslate } from '../assistants/language';
import { assistantIn, useAssistantsState } from '../assistants/state';
import { NavButton } from '../layout/PageHeader';
import { ProgramIcon } from '../sessions/ProgramIcon';
import { programName, programOf } from '../sessions/programs';
import { useSpaces } from '../spaces/state';
import { sessionStatus, type Status } from './handoffs';
import './workspace.css';

export const statusLabels = {
  working: () => tr('Working'),
  waiting: () => tr('Waiting'),
  needs: () => tr('Needs you'),
  ready: () => tr('Ready'),
  stopping: () => tr('Stopping'),
  stopped: () => tr('Stopped'),
  failed: () => tr('Failed'),
};

export function StatusMark({ status, children }: { status: Status; children?: ReactNode }) {
  return (
    <span className="ws-status" data-status={status}>
      {status === 'ready' && <CircleCheck size={13} aria-hidden />}
      {children ?? statusLabels[status]()}
    </span>
  );
}

export function useWorkspace() {
  const spaces = useSpaces();
  const projects = useMemo(() => new Map(spaces?.map((p) => [p.id, p])), [spaces]);
  const loaded = useSessions((s) => s.loaded);
  const byKey = useSessions((s) => s.byKey);
  const stops = useStops((s) => s.byKey);
  const sessions = useMemo(() => Object.values(byKey)
    .filter((s) => !s.archived && (!s.snoozedUntil || s.snoozedUntil <= Date.now() || sessionStatus(s) === 'needs'))
    .map((s) => stops[s.key]?.turn ? { ...s, workState: { kind: 'stopped' as const } } : s)
    .sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0)), [byKey, stops]);
  return { loaded, sessions, projects };
}

export function Workspace({ title, count, sub, actions, loading, children }: {
  title: string;
  count?: number;
  sub?: ReactNode;
  actions?: ReactNode;
  loading: boolean;
  children: ReactNode;
}) {
  return (
    <div className="h-full min-h-0 overflow-y-auto pt-[var(--safe-top)] pb-[var(--safe-bottom)]">
      <div className="ws-content mx-auto">
        <header className="ws-header flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <NavButton />
            <h1 className="font-semibold">{title}</h1>
            {sub && <span className="text-xs text-fg-3">{sub}</span>}
            {!!count && <span className="rounded-md bg-warn/10 px-1.5 text-[12px] font-semibold text-warn tnum">{count}</span>}
          </div>
          <div className="ws-actions flex min-w-0 flex-wrap items-center gap-2">
            {actions}
            <Button size="sm" variant="primary" icon={<Plus size={15} />} onClick={() => go('/')}>New session</Button>
          </div>
        </header>
        {loading ? <div className="flex justify-center py-12" role="status"><Throbber size={26} /><span className="sr-only">Loading…</span></div> : children}
      </div>
    </div>
  );
}

export const projectStyle = (p?: SpaceView) => ({ '--ws-project': p ? spaceColor(p) : 'var(--accent)' } as CSSProperties);

// Keep the same agent's tint across request cards, activity rows, and handoffs, including on custom themes.
const hues = ['accent', 'busy', 'ok', 'claude', 'codex', 'warn'];
export function agentStyle(s?: SessionSummary) {
  const id = s?.extra?.assistant || s?.subagentType || DEFAULT_ASSISTANT;
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  return { '--ws-agent': `var(--${hues[hash % hues.length]})` } as CSSProperties;
}

export function Identity({ s }: { s: SessionSummary }) {
  const defs = useApp((x) => x.boot?.acpAgents);
  const assistant = assistantIn(useAssistantsState(), s.extra?.assistant);
  const program = programOf(s);
  const name = programName(program, defs, s.acpName) || 'ACP';
  const external = !!s.external && !s.extra?.assistant;
  const agentName = s.subagentType || (external ? s.external?.client : assistant?.name) || s.extra?.assistant || tr('Agent');
  return (
    <span className="ws-who flex min-w-0 items-center gap-2.5" style={agentStyle(s)}>
      <span className="ws-avatar" aria-hidden>
        <AssistantIcon plain icon={s.subagentOf || external ? 'bot' : assistant?.icon ?? 'bot'} size={17} />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[13.5px] font-semibold text-fg" translate={assistant && !s.subagentType && !external ? assistantTranslate(assistant) : 'no'}>{agentName}</span>
        <span translate="no" className="flex items-center gap-1.5 text-[11.5px] text-fg-2">
          <span aria-hidden><ProgramIcon program={program} name={name} size={12} /></span>
          <span className="truncate">{name}</span>
        </span>
      </span>
    </span>
  );
}
