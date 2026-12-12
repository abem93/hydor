// The inbox: everything waiting on you, on this machine and the others (Settings → Machines), newest
// first. Approvals, questions and forms are answered right here; the rest open where they wait. On top, the
// Outbox: calls to connected accounts held for your OK, each a draft to change and send, or drop.
import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, BellRing, Gauge, Globe, Inbox, KeyRound, Library, ListChecks, MessageSquare, MonitorSmartphone, Send, Server } from 'lucide-react';
import type { InboxItem } from '@shared/inbox';
import { AgentIcon } from '../../components/AgentIcon';
import { Markdown } from '../../components/Markdown';
import { Button, Empty, Throbber } from '../../components/ui';
import { api } from '../../lib/api';
import { timeAgo } from '../../lib/format';
import { machineBase } from '../../lib/machine';
import { useMachines } from '../../lib/machines';
import { goFull } from '../../lib/nav';
import { useSessions } from '../../lib/store';
import { activityOf } from '../../lib/activity';
import { PageHeader } from '../layout/PageHeader';
import { ApprovalCard } from '../session/Approval';
import { useConn } from '../connections/store';
import { OutboxCard } from '../outbox/OutboxCard';
import { useOutbox } from '../outbox/store';
import { toast, toastError } from '../../lib/store';
import { useSuggestions } from '../suggestions/state';
import { SuggestionCards } from '../suggestions/SuggestionCards';

/** One machine's list: '' is this server's own, "/m/<id>" another (null: it could not say, an older version). */
interface Source {
  base: string;
  name?: string;
  items: InboxItem[] | null;
  /** What its status says waits there, for a machine that cannot list it. */
  waiting?: number;
}

const ICONS: Partial<Record<InboxItem['kind'], React.ReactNode>> = {
  browser: <Globe size={16} />,
  key: <KeyRound size={16} />,
  skill: <Library size={16} />,
  elsewhere: <MonitorSmartphone size={16} />,
  // Someone a project is shared with commented on one of its documents.
  comment: <MessageSquare size={16} />,
  // A page you watch changed the way you asked.
  watch: <BellRing size={16} />,
  // A daily or monthly budget asks (Settings → Usage → Budgets).
  budget: <Gauge size={16} />,
  // The weekly agent check found something different from last time (Settings → Agents → Check agents).
  checks: <ListChecks size={16} />,
};

async function listOf(base: string): Promise<InboxItem[] | null> {
  try {
    return (await api<{ items: InboxItem[] }>('/api/inbox', { base })).items;
  } catch {
    return null;
  }
}

/** Something waiting that is answered where it waits: what, in which session, since when, and the way there. */
function Row({ it, base, reload }: { it: InboxItem; base: string; reload: () => void }) {
  // A watch's note is only news: it can be put away without opening it.
  const dismiss = async () => {
    try {
      await api(it.kind === 'checks' ? '/api/agent-checks/news/dismiss' : `/api/browser/browsing/watches/${encodeURIComponent(it.watch!)}/seen`, { method: 'POST', body: {}, base });
    } catch (e) {
      toastError(e);
    }
    reload();
  };
  return (
    <div className="flex items-start gap-3 rounded-xl border border-line bg-panel px-3.5 py-3">
      <span className="mt-0.5 shrink-0 text-fg-3">{ICONS[it.kind] ?? <Inbox size={16} />}</span>
      <div className="min-w-0 flex-1">
        <div className="text-[13.5px] font-medium">{it.title}</div>
        {it.detail && <div className={`mt-0.5 text-[12.5px] text-fg-2 ${it.kind === 'checks' ? 'line-clamp-6 whitespace-pre-line' : 'line-clamp-2'}`}>{it.detail}</div>}
        <Where it={it} />
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1.5 sm:flex-row">
        <Button size="sm" variant="secondary" icon={<ArrowUpRight size={14} />} onClick={() => goFull(base + it.path)}>
          Open
        </Button>
        {(it.watch || it.kind === 'checks') && (
          <Button size="sm" variant="ghost" onClick={() => void dismiss()}>
            Dismiss
          </Button>
        )}
      </div>
    </div>
  );
}

/** The session an item waits in, and since when. */
function Where({ it }: { it: InboxItem }) {
  return (
    <div className="mt-1 flex min-w-0 items-center gap-1.5 text-[12px] text-fg-3">
      {it.agent && <AgentIcon agent={it.agent} size={12} />}
      {it.session && <span className="min-w-0 truncate">{it.session}</span>}
      <span className="shrink-0">
        {it.session ? '· ' : ''}
        {timeAgo(it.at)}
      </span>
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
    <div className="space-y-2">
      {items.length > 1 && first.key && (
        <div className="flex items-center gap-2 px-1">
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

/** The Outbox: held calls, grouped by the session that made them, newest group first. */
function Outbox({ items, base, reload }: { items: InboxItem[]; base: string; reload: () => void }) {
  const groups = new Map<string, InboxItem[]>();
  for (const it of items) {
    const k = it.outbox?.key ?? it.id;
    groups.set(k, [...(groups.get(k) ?? []), it]);
  }
  return (
    <div className="space-y-3">
      <h3 className="flex items-center gap-1.5 px-1 text-[13px] font-medium">
        <Send size={14} className="text-warn" />
        Outbox
        <span className="font-normal text-fg-3">· held for your OK: change one if you like, then send or drop it</span>
      </h3>
      {[...groups.values()].map((g) => (
        <OutboxGroup key={g[0].id} items={g} base={base} reload={reload} />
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
        <div className="min-w-0 flex-1 truncate text-[13px] font-medium">{card.title}</div>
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

function Item({ it, base, reload }: { it: InboxItem; base: string; reload: () => void }) {
  if (it.budget) return <BudgetCard it={it} base={base} reload={reload} />;
  if (!it.approval || !it.key || !it.agent) return <Row it={it} base={base} reload={reload} />;
  return (
    <div>
      <button type="button" onClick={() => goFull(base + it.path)} className="flex w-full min-w-0 items-center gap-1.5 px-1 text-left text-[12px] text-fg-3 hover:text-fg">
        <AgentIcon agent={it.agent} size={12} />
        <span className="min-w-0 truncate">{it.session ?? 'A session'}</span>
        <ArrowUpRight size={12} className="shrink-0" />
      </button>
      <ApprovalCard a={it.approval} sessionKey={it.key} agent={it.agent} base={base} onDone={reload} />
    </div>
  );
}

export function InboxPage() {
  const machines = useMachines((s) => s.list);
  const [sources, setSources] = useState<Source[] | null>(null);
  // Sessions starting or stopping to wait: the list is asked again.
  const waitingSig = useSessions((s) =>
    Object.values(s.byKey)
      .filter((x) => !x.subagentOf && activityOf(x)?.status === 'waiting')
      .map((x) => `${x.key}:${x.live?.pendingApprovals ?? 0}`)
      .join(','),
  );
  const machineSig = machines.map((m) => `${m.id}:${m.status.state}:${m.status.waiting}`).join(',');
  // A call held or settled: the list is asked again.
  const outboxSig = useOutbox((s) => s.version);

  const load = useCallback(async () => {
    const others = useMachines.getState().list.filter((m) => m.status.state === 'online');
    const [own, ...rest] = await Promise.all([listOf(''), ...others.map((m) => listOf(`/m/${m.id}`))]);
    setSources([{ base: '', items: own ?? [] }, ...others.map((m, i) => ({ base: `/m/${m.id}`, name: m.name, items: rest[i], waiting: m.status.waiting }))]);
  }, []);

  useEffect(() => {
    useMachines.getState().load().catch(() => {});
    // The accounts' icons, for held calls.
    if (!useConn.getState().connections) void useConn.getState().load();
  }, []);
  useEffect(() => {
    void load();
  }, [load, waitingSig, machineSig, outboxSig]);
  // Things that wait without a session changing (a browser's ask, a key asked for) are picked up every few seconds.
  useEffect(() => {
    const t = setInterval(() => document.visibilityState === 'visible' && void load(), 8000);
    return () => clearInterval(t);
  }, [load]);

  const many = (sources ?? []).filter((s) => s.items?.length || s.waiting).length > 1 || machines.length > 0;
  const total = (sources ?? []).reduce((n, s) => n + (s.items?.length ?? s.waiting ?? 0), 0);
  const hasTasks = useSuggestions((s) => !!s.state?.items.length);
  const ownName = useMachines((s) => s.self?.host);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <PageHeader title="Inbox" sub={total ? `${total} waiting on you` : 'Everything waiting on you, across sessions, tasks and machines'} />
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[760px] space-y-6 px-3 py-5 sm:px-6">
          {!sources ? (
            <div className="flex justify-center py-10 text-fg-3">
              <Throbber size={28} />
            </div>
          ) : !total && hasTasks ? null : !total ? (
            <Empty icon={<Inbox size={22} />} title="Nothing is waiting on you">
              When an agent asks for your approval, a question or a form, needs you in its browser or asks for a key, or calls a connected account’s tool you set to Ask first, it shows up here, from every session, scheduled task and machine.
            </Empty>
          ) : (
            sources.map((s) =>
              !s.items?.length && !(s.items === null && s.waiting) ? null : (
                <section key={s.base} className="space-y-3">
                  {many && (
                    <h2 className="flex items-center gap-1.5 px-1 text-[12px] font-medium tracking-wide text-fg-3 uppercase">
                      <Server size={12} />
                      {s.base ? s.name : (ownName ?? 'This machine')}
                      {s.base === machineBase && machineBase && <span className="normal-case">· shown now</span>}
                    </h2>
                  )}
                  {s.items === null ? (
                    <div className="flex items-center gap-3 rounded-xl border border-line bg-panel px-3.5 py-3">
                      <span className="min-w-0 flex-1 text-[13.5px]">
                        {s.waiting} session{s.waiting === 1 ? '' : 's'} wait{s.waiting === 1 ? 's' : ''} on you there
                      </span>
                      <Button size="sm" variant="secondary" icon={<ArrowUpRight size={14} />} onClick={() => goFull(`${s.base}/`)}>
                        Open
                      </Button>
                    </div>
                  ) : (
                    <>
                      {s.items.some((it) => it.outbox) && <Outbox items={s.items.filter((it) => it.outbox)} base={s.base} reload={() => void load()} />}
                      {s.items
                        .filter((it) => !it.outbox)
                        .map((it) => (
                          <Item key={it.id} it={it} base={s.base} reload={() => void load()} />
                        ))}
                    </>
                  )}
                </section>
              ),
            )
          )}
          {/* Only actual requests count toward approval badges. */}
          {sources && <SuggestionCards />}
        </div>
      </div>
    </div>
  );
}
