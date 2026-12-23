// Read one request at a time. The session's approval and Outbox cards keep their own forms and actions.
import { Activity, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowUpRight, BellRing, Boxes, CheckCheck, ChevronRight, CircleCheck, CircleSlash,
  ClipboardList, Folder, Gauge, Globe, History, Inbox, KeyRound, Library, Lightbulb,
  ListChecks, MessageCircleQuestion, MessageSquare, MonitorSmartphone, PanelLeft,
  Send, Server, ShieldAlert, X, type LucideIcon,
} from 'lucide-react';
import type { InboxItem } from '@shared/inbox';
import { AgentIcon } from '../../components/AgentIcon';
import { Markdown } from '../../components/Markdown';
import { Button, cx, Empty, IconButton, Popover, Tabs, Throbber, useIsMobile, useMediaQuery } from '../../components/ui';
import { api } from '../../lib/api';
import { timeAgo } from '../../lib/format';
import { machineBase } from '../../lib/machine';
import { useMachines } from '../../lib/machines';
import { goFull } from '../../lib/nav';
import { toast, toastError } from '../../lib/store';
import { LOCALE } from '../../i18n/locale';
import { PageHeader } from '../layout/PageHeader';
import { RAIL_WIDTH } from '../layout/Rail';
import { NavPane, useNavWidth } from '../layout/SideColumn';
import { ApprovalCard } from '../session/Approval';
import { useConn } from '../connections/store';
import { OutboxCard } from '../outbox/OutboxCard';
import { useSpaces } from '../spaces/state';
import { useSuggestions } from '../suggestions/state';
import { SuggestionCards } from '../suggestions/SuggestionCards';
import { useInbox, useRequestGroups, type RequestGroup, type Source } from './requests';
import './inbox.css';

type Box = 'open' | 'history' | 'suggestions';
type Kind = 'all' | InboxItem['kind'];

const types: Record<InboxItem['kind'], { label: string; name?: string; icon: LucideIcon }> = {
  question: { label: 'Questions', name: 'Question', icon: MessageCircleQuestion },
  approval: { label: 'Approvals', name: 'Approval', icon: ShieldAlert },
  form: { label: 'Forms', name: 'Form', icon: ClipboardList },
  outbox: { label: 'Outbox', icon: Send },
  browser: { label: 'Browser', icon: Globe },
  key: { label: 'Keys', name: 'Key', icon: KeyRound },
  budget: { label: 'Budgets', name: 'Budget', icon: Gauge },
  skill: { label: 'Skills', name: 'Skill', icon: Library },
  elsewhere: { label: 'Elsewhere', icon: MonitorSmartphone },
  comment: { label: 'Comments', name: 'Comment', icon: MessageSquare },
  watch: { label: 'Watches', name: 'Watch', icon: BellRing },
  checks: { label: 'Checks', icon: ListChecks },
};

/** Something answered elsewhere. Keep the exact destination, including a machine prefix or a deep link. */
function Elsewhere({ it, base, reload }: { it: InboxItem; base: string; reload: () => void }) {
  const [busy, setBusy] = useState(false);
  const dismiss = async () => {
    setBusy(true);
    try {
      await api(it.kind === 'checks' ? '/api/agent-checks/news/dismiss' : `/api/browser/browsing/watches/${encodeURIComponent(it.watch!)}/seen`, { method: 'POST', body: {}, base });
    } catch (e) {
      toastError(e);
      setBusy(false);
    }
    reload();
  };
  return (
    <div className="rounded-xl border border-line bg-panel p-4">
      <h3 className="text-[16px] font-semibold tracking-tight" translate={it.kind === 'comment' || it.kind === 'watch' || it.kind === 'question' || it.kind === 'form' ? 'no' : undefined}>{it.title}</h3>
      {it.detail && <p className="mt-2 text-[13.5px] leading-relaxed whitespace-pre-wrap text-fg-2" translate="no">{it.detail}</p>}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button size="sm" variant="primary" icon={<ArrowUpRight size={14} />} onClick={() => goFull(base + it.path)}>
          Open
        </Button>
        {(it.watch || it.kind === 'checks') && (
          <Button size="sm" variant="ghost" disabled={busy} onClick={() => void dismiss()}>
            Dismiss
          </Button>
        )}
      </div>
    </div>
  );
}

/** One session's (or run's) held calls, with Send all when there are several. */
function OutboxGroup({ items, base, reload }: { items: InboxItem[]; base: string; reload: () => void }) {
  const [busy, setBusy] = useState(false);
  const first = items[0].outbox!;
  const sendAll = async () => {
    setBusy(true);
    try {
      const r = await api<{ calls: { status: string }[] }>('/api/outbox/send-all', { method: 'POST', body: { key: first.key }, base });
      const sent = r.calls.filter((c) => c.status === 'sent').length;
      toast(sent === r.calls.length ? `Sent ${sent}` : `Sent ${sent} of ${r.calls.length}: the others wait with what went wrong`, sent === r.calls.length ? 'ok' : 'error');
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(false);
      reload();
    }
  };
  return (
    <div className="space-y-3">
      <h3 className="flex flex-wrap items-baseline gap-x-1.5 text-[13px] font-medium">
        Outbox
        <span className="font-normal text-fg-3">· held for your OK: change one if you like, then send or drop it</span>
      </h3>
      {items.length > 1 && first.key && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="min-w-0 flex-1 truncate text-[12px] text-fg-3">{first.session ? `${items.length} held in “${first.session}”` : `${items.length} held in one session`}</span>
          <Button size="sm" variant="secondary" icon={<Send size={13} />} disabled={busy} onClick={sendAll}>
            {busy ? 'Sending…' : `Send all ${items.length}`}
          </Button>
        </div>
      )}
      {items.map((it) => (
        <OutboxCard key={it.id} c={it.outbox!} base={base} onDone={reload} />
      ))}
    </div>
  );
}

/** A budget's card: what is asked in the Inbox, with the answers a session's checkpoint has. */
function BudgetCard({ it, base, reload }: { it: InboxItem; base: string; reload: () => void }) {
  const [busy, setBusy] = useState(false);
  const { period, card } = it.budget!;
  const answer = async (decision: string) => {
    setBusy(true);
    try {
      await api(`/api/budget/limits/${period}/answer`, { method: 'POST', base, body: { id: card.id, decision } });
      reload();
    } catch (e) {
      toastError(e);
      setBusy(false);
    }
  };
  return (
    <div className="rounded-xl border border-warn/45 bg-panel">
      <div className="flex items-center gap-2 border-b border-line bg-warn/8 px-3 py-2">
        <Gauge size={15} className="shrink-0 text-warn" />
        <div className="min-w-0 flex-1 text-[13px] font-medium">{card.title}</div>
        <span className="shrink-0 text-[11px] text-fg-3">{timeAgo(it.at)}</span>
      </div>
      <div className="space-y-3 px-3 py-3">
        {card.detail && <Markdown text={card.detail} className="!text-[13.5px] !leading-relaxed" />}
        <div className="flex flex-wrap items-center gap-2">
          {card.options.map((o) => (
            <Button key={o.id} size="sm" variant={o.style === 'primary' ? 'primary' : 'secondary'} disabled={busy} onClick={() => void answer(o.id)}>
              {o.label}
            </Button>
          ))}
          <Button size="sm" variant="ghost" icon={<ArrowUpRight size={14} />} onClick={() => goFull(base + it.path)}>
            Budgets
          </Button>
        </div>
      </div>
    </div>
  );
}

/** The inspector for a settled call is deliberately read-only. A drop may still have an earlier failure. */
function Decision({ it }: { it: InboxItem }) {
  const call = it.outbox!;
  return (
    <div className="space-y-3 rounded-xl border border-line bg-panel p-4">
      <h3 translate="no" className="text-[16px] font-semibold tracking-tight">{it.title}</h3>
      {call.task && <p translate="no" className="text-[13px] text-fg-2">{call.task}</p>}
      <dl className="space-y-2 text-[13px]">
        {Object.entries(call.input).map(([k, v]) => (
          <div className="rounded-lg bg-bg-1 px-3 py-2" key={k} translate="no">
            <dt className="mb-0.5 text-xs text-fg-3">{k}</dt>
            <dd className="whitespace-pre-wrap">{typeof v === 'string' ? v : JSON.stringify(v, null, 2)}</dd>
          </div>
        ))}
        {call.status === 'sent' && call.result && (
          <div>
            <dt className="mb-1 font-medium">Result</dt>
            <dd translate="no" className="whitespace-pre-wrap text-fg-2">{call.result}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}

function statusOf(it: InboxItem) {
  switch (it.outbox?.status) {
    case 'sent': return 'Sent with your OK';
    case 'dropped': return 'Dropped: not sent';
    case 'sending': return 'Being sent';
    case 'failed': return 'Failed';
    case 'held': return 'Held for your OK';
    default: return types[it.kind]?.name ?? types[it.kind]?.label ?? 'Other';
  }
}

function RequestIcon({ it }: { it: InboxItem }) {
  if (it.outbox?.status === 'sent') return <CircleCheck size={16} className="text-ok" />;
  if (it.outbox?.status === 'dropped') return <CircleSlash size={16} />;
  const Icon = types[it.kind]?.icon ?? Inbox;
  return <Icon size={16} aria-hidden />;
}

function Inspector({ group, history, many, reload }: { group: RequestGroup; history?: boolean; many: boolean; reload: () => void }) {
  const { source, items, project } = group;
  const it = items[0];
  const base = source.base;
  const inline = !!(it.approval && it.key && it.agent);
  return (
    <article className="inbox-inspector mx-auto min-w-0 max-w-[800px] p-3 [overflow-wrap:anywhere] sm:p-5 xl:p-6">
      <div className="mb-4 space-y-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-fg-3">
          {inline || it.budget ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-fg-2">
              <span className="size-1.5 rounded-full bg-warn" />Needs you
            </span>
          ) : (
            <span className={cx('flex items-center gap-1.5 font-medium', it.outbox?.status === 'failed' ? 'text-err' : 'text-fg-2')}>
              <RequestIcon it={it} />{statusOf(it)}
            </span>
          )}
          {project && <span className="flex min-w-0 items-center gap-1" translate="no"><Folder size={13} className="shrink-0" />{project.name}</span>}
          {many && <span translate={source.name ? 'no' : undefined}>{source.name ?? 'This machine'}</span>}
          {!inline && !it.budget && (!it.outbox || history) && (
            <time className="ml-auto" title={new Date(it.at).toLocaleString(LOCALE)}>{timeAgo(it.at)}</time>
          )}
        </div>
        {(inline || (history && it.key)) && (
          <h2>
            <button type="button" title="Open session" className="flex max-w-full items-center gap-2 text-left text-[16px] font-semibold tracking-tight hover:text-accent" onClick={() => goFull(base + it.path)}>
              {it.agent && <AgentIcon agent={it.agent} size={17} />}
              <span translate={it.session ? 'no' : undefined}>{it.session || 'Open session'}</span>
              <ArrowUpRight size={15} className="shrink-0 text-fg-3" />
            </button>
          </h2>
        )}
        {!inline && !it.outbox && it.session && (
          <p className="flex items-center gap-1.5 text-[13px] text-fg-2" translate="no">
            {it.agent && <AgentIcon agent={it.agent} size={14} />}{it.session}
          </p>
        )}
      </div>
      {history ? <Decision it={it} /> : it.outbox ? (
        <OutboxGroup items={items} base={base} reload={reload} />
      ) : it.budget ? (
        <BudgetCard it={it} base={base} reload={reload} />
      ) : it.approval && it.key && it.agent ? (
        <ApprovalCard a={it.approval} sessionKey={it.key} agent={it.agent} base={base} onDone={reload} />
      ) : (
        <Elsewhere it={it} base={base} reload={reload} />
      )}
    </article>
  );
}

function RequestRow({ group, selected, choose }: { group: RequestGroup; selected: boolean; choose: () => void }) {
  const { items, project } = group;
  const it = items[0];
  const question = it.approval?.questions?.[0]?.question;
  const title = question || it.title;
  const summary = it.session || it.detail;
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={choose}
      className={cx(
        'flex w-full min-w-0 items-start gap-2.5 rounded-xl border p-3 text-left transition-colors',
        selected ? 'border-accent/40 bg-accent-soft' : 'border-transparent hover:bg-bg-2',
      )}
    >
      <span className={cx('mt-0.5 shrink-0', selected ? 'text-accent' : 'text-fg-3')}><RequestIcon it={it} /></span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-[11.5px] text-fg-3">
          <span className={cx('truncate font-medium', selected && 'text-accent')}>{statusOf(it)}</span>
          {items.length > 1 && <span className="tnum">{items.length}</span>}
          <time className="ml-auto shrink-0" title={new Date(it.at).toLocaleString(LOCALE)}>{timeAgo(it.at)}</time>
        </span>
        <span className="mt-1 line-clamp-2 text-[13.5px] leading-snug font-medium [overflow-wrap:anywhere]" translate={question || it.outbox || it.kind === 'comment' || it.kind === 'watch' ? 'no' : undefined}>{title}</span>
        {summary && <span className="mt-1 flex items-center gap-1.5 text-[12px] text-fg-3">
          {it.agent && <AgentIcon agent={it.agent} size={12} />}
          <span translate="no" className="truncate">{summary}</span>
        </span>}
        {project && <span className="mt-1.5 flex items-center gap-1 text-[11.5px] text-fg-2">
          <Folder size={12} className="shrink-0" /><span translate="no" className="truncate">{project.name}</span>
        </span>}
      </span>
      <ChevronRight size={15} className="shrink-0 self-center text-fg-3 md:hidden" />
    </button>
  );
}

function Filter({ wide, active, icon: Icon, count, children, pick }: { wide: boolean; active: boolean; icon: LucideIcon; count?: number; children: ReactNode; pick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={pick}
      data-nav-row={wide || undefined}
      className={cx('flex items-center text-left',
        !wide && 'min-h-10 w-full gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium md:min-h-9',
        !wide && (active ? 'bg-accent-soft text-accent' : 'text-fg-2 hover:bg-bg-2 hover:text-fg'))}
    >
      <Icon data-nav-icon={wide || undefined} size={16} className="shrink-0" aria-hidden />
      <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{children}</span>
      {count != null && <span data-nav-count={wide || undefined} className={wide ? 'shrink-0' : cx('tnum text-xs font-normal', !active && 'text-fg-3')}>{count}</span>}
    </button>
  );
}

function Machine({ source }: { source: Source }) {
  const host = useMachines((s) => s.self?.host);
  const name = source.name ?? host;
  return (
    <h2 className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-fg-3">
      <Server size={13} className="shrink-0" />
      <span className="truncate" translate={name ? 'no' : undefined}>{name ?? 'This machine'}</span>
      {source.base === machineBase && machineBase && <span className="shrink-0">· shown now</span>}
    </h2>
  );
}

function Offline({ source, history, retry }: { source: Source; history: boolean; retry: () => void }) {
  const n = source.waiting;
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-panel p-3 text-[13px]">
      <span className="min-w-0 flex-1">
        {n ? <>{n} session{n === 1 ? '' : 's'} wait{n === 1 ? 's' : ''} on you there</> : history ? 'Could not load Outbox history.' : 'Could not load the inbox.'}
      </span>
      {source.base ? (
        <Button size="sm" icon={<ArrowUpRight size={14} />} onClick={() => goFull(source.base + '/')}>Open</Button>
      ) : (
        <Button size="sm" onClick={retry}>Retry</Button>
      )}
    </div>
  );
}

export function InboxPage() {
  const mobile = useIsMobile();
  const wide = useMediaQuery('(min-width: 1100px)');
  const { width } = useNavWidth();
  // Beside the filters, leave 256px for requests and 384px for the open form, or put the form below.
  const roomForBoth = useMediaQuery(`(min-width: ${RAIL_WIDTH + width + 640}px)`);
  const stacked = wide && !roomForBoth;
  const [box, setBox] = useState<Box>('open');
  const [scope, setScope] = useState('');
  const [kind, setKind] = useState<Kind>('all');
  const [menu, setMenu] = useState(false);
  const choices = useRef<HTMLElement>(null);
  const anchor = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const reader = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState('');
  const [reading, setReading] = useState(false);
  const spaces = useSpaces();
  const hasSuggestions = useSuggestions((s) => !!(s.state?.items.length || s.state?.offer || s.state?.settings.on));
  const history = box === 'history';
  const suggestions = box === 'suggestions' && hasSuggestions;
  const { open, past, load, many } = useInbox(history);
  const sources = history ? past : open;
  const total = open?.reduce((n, s) => n + (s.items?.length ?? s.waiting ?? 0), 0) ?? 0;
  const pending = useRequestGroups(open, spaces);
  const decisions = useRequestGroups(past, spaces, true);
  const groups = history ? decisions : pending;

  const projectCounts = new Map<string, number>();
  const typeCounts = new Map<Kind, number>();
  const shown = groups.filter(({ project, items }) => {
    const id = project?.id ?? '*';
    projectCounts.set(id, (projectCounts.get(id) ?? 0) + items.length);
    if (scope && scope !== id) return false;
    const type = items[0].kind;
    typeCounts.set('all', (typeCounts.get('all') ?? 0) + items.length);
    typeCounts.set(type, (typeCounts.get(type) ?? 0) + items.length);
    return kind === 'all' || kind === type;
  });
  const current = shown.find((g) => g.id === selected) ?? (mobile ? undefined : shown[0]);
  const focus = !suggestions && (!mobile || reading) ? current : undefined;
  const phoneDetail = !!focus && mobile;
  const unavailable = sources?.some((s) => s.items === null);
  const scopeName = spaces?.find((s) => s.id === scope)?.name;
  const clear = () => {
    setScope('');
    setKind('all');
  };
  const closeMenu = () => {
    if (menu) anchor.current?.focus();
    setMenu(false);
  };
  const switchBox = (next: Box) => {
    clear();
    setBox(next);
    setReading(false);
    closeMenu();
  };
  const filter = (id: string) => {
    setScope(id);
    setKind('all');
    closeMenu();
  };
  const back = () => {
    setReading(false);
    requestAnimationFrame(() => list.current?.querySelector<HTMLElement>('[aria-pressed=true]')?.focus());
  };
  useEffect(() => {
    if (!useConn.getState().connections) void useConn.getState().load();
  }, []);
  useEffect(() => {
    if (wide) setMenu(false);
    else if (menu) choices.current?.querySelector<HTMLElement>('[aria-pressed=true]')?.focus();
  }, [wide, menu]);
  // Pin the selection while new requests arrive. On a phone, return to the list after an answer.
  useLayoutEffect(() => {
    if (current) setSelected(current.id);
    else setReading(false);
  }, [current?.id]);
  useLayoutEffect(() => {
    if (!focus) return;
    reader.current?.scrollTo(0, 0);
    if (mobile) reader.current?.focus();
  }, [focus?.id, mobile]);
  useLayoutEffect(() => {
    if (focus && !mobile) list.current?.querySelector<HTMLElement>('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest' });
  }, [focus?.id, mobile, stacked]);
  const filters = (
    <nav ref={choices} aria-label="Filters" data-nav-list={wide || undefined} className={wide ? '[&>button+button]:mt-0.5' : 'space-y-1 p-2.5'}>
      <Filter wide={wide} icon={Inbox} active={!history && !suggestions} count={total} pick={() => switchBox('open')}>Needs you</Filter>
      <Filter wide={wide} icon={History} active={history} pick={() => switchBox('history')}>History</Filter>
      {hasSuggestions && <Filter wide={wide} icon={Lightbulb} active={suggestions} pick={() => switchBox('suggestions')}>Suggestions</Filter>}
      {!suggestions && (!!groups.length || scope) && (
        <div className={wide ? 'mt-4 grid grid-cols-1 gap-0.5' : 'mt-4 space-y-1 border-t border-line pt-4'}>
          <h2 data-nav-group={wide || undefined} className={wide ? 'mb-0.5 px-2.5' : 'mb-2 px-2.5 text-[13px] font-semibold text-fg-2'}>Projects</h2>
          <Filter wide={wide} icon={Boxes} active={!scope} count={groups.reduce((n, g) => n + g.items.length, 0)} pick={() => filter('')}>All projects</Filter>
          {spaces?.filter((p) => projectCounts.has(p.id) || p.id === scope).map((p) => (
            <Filter key={p.id} wide={wide} icon={Folder} active={scope === p.id} count={projectCounts.get(p.id) ?? 0} pick={() => filter(p.id)}>
              <span translate="no" className="block truncate" title={p.name}>{p.name}</span>
            </Filter>
          ))}
          {(projectCounts.has('*') || scope === '*') && (
            <Filter wide={wide} icon={Folder} active={scope === '*'} count={projectCounts.get('*') ?? 0} pick={() => filter('*')}>Other</Filter>
          )}
        </div>
      )}
    </nav>
  );
  const options = (['all', ...Object.keys(types)] as Kind[])
    .filter((k) => k === 'all' || typeCounts.has(k) || kind === k)
    .map((k) => ({ value: k, label: k === 'all' ? 'All' : types[k].label, count: typeCounts.get(k) ?? 0 }));
  const title = suggestions ? 'Suggestions' : history ? 'Outbox history' : 'Inbox';
  const empty = !shown.length && (!unavailable || !!scope || kind !== 'all');
  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col">
      <PageHeader
        navigation={wide}
        className="max-md:[&>div]:min-h-12"
        title={
          <span className="flex min-w-0 items-center gap-2.5">
            <span className="truncate" title={title}>{title}</span>
            {!history && !suggestions && total > 0 && !phoneDetail && (
              <span className="tnum shrink-0 text-[12px] font-normal tracking-normal text-fg-3">
                {mobile || (wide && width < 240) ? total : `${total} waiting on you`}
              </span>
            )}
          </span>
        }
        back={phoneDetail ? { label: 'Back', onClick: back } : undefined}
        actions={!wide && !phoneDetail && (
          <>
            <IconButton label={history || suggestions ? 'Needs you' : 'History'} onClick={() => switchBox(history || suggestions ? 'open' : 'history')}>
              {history || suggestions ? <Inbox size={17} /> : <History size={17} />}
            </IconButton>
            {hasSuggestions && !suggestions && (
              <IconButton label="Suggestions" className="max-[359px]:hidden" onClick={() => switchBox('suggestions')}><Lightbulb size={17} /></IconButton>
            )}
            <IconButton ref={anchor} label="Filters" aria-expanded={menu} active={menu || !!scope} onClick={() => setMenu(!menu)}>
              <PanelLeft size={18} />
            </IconButton>
            <Popover open={menu} onClose={closeMenu} anchor={anchor} width={264} align="end" title="Filters">
              {filters}
            </Popover>
          </>
        )}
      />
      <div className="flex min-h-0 min-w-0 flex-1">
        {wide && (
          <NavPane>
            <aside className="h-full min-h-0 w-full overflow-y-auto border-r border-line">{filters}</aside>
          </NavPane>
        )}
        <div className={cx('min-h-0 min-w-0 flex-1 flex-col', suggestions ? 'hidden' : 'flex')}>
          {!phoneDetail && (scope || (!history && options.length > 1)) && (
            <div className="flex min-h-12 shrink-0 items-center gap-2 border-b border-line px-2 md:px-4">
              {!!scope && (
                <button type="button" title="Clear filters" onClick={() => filter('')} className="flex h-8 max-w-[40%] items-center gap-1.5 rounded-lg bg-accent-soft px-2 text-xs font-medium text-accent">
                  <span className="sr-only">Clear filters</span>
                  <span className="truncate" translate={scopeName ? 'no' : undefined}>{scopeName ?? 'Other'}</span><X size={13} className="shrink-0" />
                </button>
              )}
              {!history && options.length > 1 && (
                <Tabs<Kind> value={kind} options={options} fold onChange={setKind} className="inbox-types min-w-0 flex-1" />
              )}
            </div>
          )}
          <div className={cx('flex min-h-0 min-w-0 flex-1', stacked && 'flex-col')}>
            <div
              ref={list}
              className={cx(
                'min-h-0 min-w-0 overflow-y-auto p-2',
                phoneDetail && 'hidden',
                !focus ? 'flex-1' : stacked ? 'max-h-[35%] shrink-0 border-b border-line' : 'w-[clamp(256px,26vw,376px)] max-w-[calc(100%-384px)] shrink-0 border-r border-line',
              )}
            >
              {!sources ? (
                <div className="flex justify-center py-10 text-fg-3"><Throbber size={28} /></div>
              ) : (
                <>
                  {sources.map((s) => {
                    const rows = shown.filter((g) => g.source === s);
                    if (!rows.length && s.items !== null) return null;
                    return (
                      <section className="space-y-1" key={s.base}>
                        {many && <Machine source={s} />}
                        {s.items === null && <Offline source={s} history={history} retry={() => void load(history)} />}
                        {rows.map((g) => (
                          <RequestRow key={g.id} group={g} selected={g.id === current?.id} choose={() => { setSelected(g.id); setReading(true); }} />
                        ))}
                      </section>
                    );
                  })}
                  {empty && (scope || kind !== 'all' ? (
                    <Empty icon={<Inbox size={21} />} title="No matches"><Button size="sm" onClick={clear}>Clear filters</Button></Empty>
                  ) : history ? (
                    <Empty icon={<History size={21} />} title="No sent or dropped calls yet">
                      <Button size="sm" onClick={() => switchBox('open')}>Needs you</Button>
                    </Empty>
                  ) : (
                    <Empty icon={<CheckCheck size={22} />} title="Nothing is waiting on you">
                      When an agent asks for your approval, a question or a form, needs you in its browser or asks for a key, or calls a connected account’s tool you set to Ask first, it shows up here, from every session, scheduled task and machine.
                    </Empty>
                  ))}
                </>
              )}
            </div>
            <section ref={reader} tabIndex={-1} aria-label="Details" className={cx('min-h-0 min-w-0 flex-1 overflow-y-auto focus:outline-none', !focus && 'hidden')}>
              {/* Keep unfinished answers and edited calls across filters and the phone's Back button. */}
              {pending.map((g) => (
                <Activity key={g.id} mode={!history && g.id === focus?.id ? 'visible' : 'hidden'}>
                  <Inspector group={g} many={many} reload={() => void load()} />
                </Activity>
              ))}
              {history && focus && <Inspector key={focus.id} group={focus} history many={many} reload={() => void load(true)} />}
            </section>
          </div>
        </div>
        {/* Suggestions load and refresh themselves. They never contribute to the waiting count. */}
        <div className={cx('min-w-0 flex-1 overflow-y-auto', !suggestions && 'hidden')}>
          <div className="mx-auto max-w-5xl p-3 sm:p-5"><SuggestionCards /></div>
        </div>
      </div>
    </div>
  );
}
