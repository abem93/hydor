import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Folder, History, ListFilter, LockKeyhole, MessagesSquare, Pin, Search, X } from 'lucide-react';
import { isConfidential } from '@shared/confidential';
import type { InboxItem } from '@shared/inbox';
import type { SpaceView } from '@shared/spaces';
import type { SessionSummary } from '@shared/types';
import { Button, IconButton, Throbber } from '../../components/ui';
import { tr } from '../../i18n/runtime';
import { api, enc } from '../../lib/api';
import { ago, timeAgo, untilText } from '../../lib/format';
import { useApp, useIsAdmin, useUI } from '../../lib/store';
import { waitLabel } from '../children/WaitReasons';
import { useOutbox } from '../outbox/store';
import { DoneLine } from '../sessions/DoneLine';
import { ProgramIcon } from '../sessions/ProgramIcon';
import { sessionSpaceId } from '../sessions/groups';
import { programName, programOf, type Program } from '../sessions/programs';
import { ActivityText } from '../sessions/SessionList';
import { sessionStatus, type Status } from '../workspace/handoffs';
import { Identity, projectStyle, StatusMark, statusLabels, useWorkspace } from '../workspace/parts';
import { ApprovalCard } from './Approval';
import { plainText } from './outline';
import './ReviewPane.css';

const filters = ['all', 'needs', 'working', 'waiting', 'ready', 'pinned', 'stopping', 'stopped', 'failed'] as const;
type Filter = typeof filters[number];
const filterName = (f: Filter) => f === 'all' ? tr('All sessions') : f === 'pinned' ? tr('Pinned') : statusLabels[f]();
const matches = (row: Row, f: Filter) => f === 'all' || (f === 'pinned' ? row.s.pinned : row.status === f);

interface Row {
  s: SessionSummary;
  status: Status;
  project?: SpaceView;
  program: Exclude<Program, 'all'>;
  name: string;
  request?: InboxItem;
}

// The Inbox is an owner route. A scoped account can still review its own visible sessions.
// Browser and key requests can arrive without a session update, as on Team.
function useReviewRequests(sessions: SessionSummary[]) {
  const admin = useIsAdmin();
  const version = useOutbox((s) => s.version);
  const waits = sessions.filter((s) => sessionStatus(s) === 'needs').map((s) => `${s.key}:${s.live?.pendingApprovals ?? 0}`).sort().join(',');
  const [requests, setRequests] = useState<Map<string, InboxItem>>();
  const [failed, setFailed] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    if (!admin) return;
    const controller = new AbortController();
    let pending = false;
    async function load() {
      pending = true;
      try {
        const { items } = await api<{ items: InboxItem[] }>('/api/inbox', { signal: controller.signal });
        if (controller.signal.aborted) return;
        // Only one active card per session. QuestionForm listens for number keys on window.
        const byKey = new Map<string, InboxItem>();
        for (const item of items) {
          if (item.key && (!byKey.has(item.key) || item.approval)) byKey.set(item.key, item);
        }
        setRequests(byKey);
        setFailed(false);
      } catch {
        if (!controller.signal.aborted) {
          setRequests(undefined);
          setFailed(true);
        }
      } finally {
        pending = false;
      }
    }
    void load();
    const timer = window.setInterval(() => { if (!pending && document.visibilityState === 'visible') void load(); }, 8000);
    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, [admin, waits, version, revision]);
  return { requests: admin ? requests : undefined, failed: admin && failed, reload: () => setRevision((n) => n + 1) };
}

function LatestReply({ s }: { s: SessionSummary }) {
  const [reply, setReply] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    api<{ text: string }>(`/api/sessions/${enc(s.key)}/last-reply`, { signal: controller.signal }).then(
      ({ text }) => {
        if (controller.signal.aborted) return;
        // Show the prose before a table. Full conversation keeps the formatted table and any cards.
        setReply(plainText(text.slice(0, 6000).split(/^[ \t]*\|/m, 1)[0]));
        setFailed(false);
      },
      () => { if (!controller.signal.aborted) setFailed(true); },
    );
    return () => controller.abort();
  }, [s.key, s.endedAt, s.doneAt, s.stats?.assistantMessages]);
  if (failed) return <p className="text-sm text-fg-3">Couldn’t load the latest reply.</p>;
  if (reply === null) return <Throbber size={18} />;
  if (!reply) return null;
  return (
    <div>
      <h3 className="mb-1 text-xs font-medium text-fg-3">Latest reply</h3>
      <p className="line-clamp-8 text-[15px] leading-relaxed" translate="no">{reply}</p>
    </div>
  );
}

function Brief({ row, reload, onFocus }: { row: Row; reload: () => void; onFocus: () => void }) {
  const { s, status, request } = row;
  const hidden = isConfidential(s.extra);
  const wait = s.workState && waitLabel(s.workState);
  const model = s.live?.model || s.model;
  const prompt = s.firstPrompt || s.lastPrompt;
  const step = status === 'working' && s.step;
  const detail = request?.detail || s.live?.need?.detail;
  return (
    <div className="review-brief">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Identity s={s} />
        <StatusMark status={status} />
      </div>
      <div className="mt-1 ml-[42px] flex flex-wrap gap-x-2 text-xs text-fg-3">
        {model && <span translate="no">{model}</span>}
        <span>{ago(s.updatedAt || s.createdAt)}</span>
      </div>
      {hidden ? (
        <div className="mt-6 flex items-center gap-2 text-sm text-fg-2"><LockKeyhole size={16} aria-hidden />Confidential</div>
      ) : (
        <div className="mt-6 space-y-5">
          {request?.approval ? (
            <div className="ws-answer">
              <ApprovalCard key={request.id} a={request.approval} sessionKey={s.key} agent={s.agent} onDone={reload} />
            </div>
          ) : status === 'needs' ? (
            <div>
              <h2 translate={request ? 'no' : undefined}>{request?.title || wait || tr('Needs you')}</h2>
              {detail && <p className="mt-2 text-sm text-fg-2" translate="no">{detail}</p>}
            </div>
          ) : step ? (
            <div>
              <span className="text-xs font-medium text-busy">{tr(`Step ${step.n} of ${step.of}`)}</span>
              <h2 translate="no">{step.text}</h2>
              <progress className="mt-3 block h-1.5 w-full accent-[var(--busy)]" aria-label={step.text} value={step.n} max={step.of} />
            </div>
          ) : s.workState?.kind === 'waiting-dependency' ? (
            <div>
              <h2>{wait}</h2>
              {s.workState.dependencies.map((d) => <p className="mt-1 text-sm text-fg-2" key={`${d.kind}:${d.id}`} translate="no">{d.title ?? d.id}</p>)}
            </div>
          ) : status === 'waiting' && s.resumeAt ? (
            <p className="text-sm">{untilText(s.resumeAt)}</p>
          ) : status === 'working' || s.external ? (
            <ActivityText s={s} className="text-sm" />
          ) : status === 'ready' && s.doneAt && s.receipt ? (
            <DoneLine s={s} />
          ) : null}
          {s.lastPrompt && s.lastPrompt !== prompt && (
            <div>
              <h3 className="mb-1 text-xs font-medium text-fg-3">Your message</h3>
              <p className="line-clamp-3 text-sm text-fg-2" translate="no">{s.lastPrompt}</p>
            </div>
          )}
          <LatestReply s={s} />
          {prompt && (
            <details className="review-original">
              <summary><History size={15} aria-hidden />Original request<ChevronDown size={14} aria-hidden /></summary>
              <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap text-fg-2" translate="no">{prompt}</p>
            </details>
          )}
        </div>
      )}
      <Button size="sm" variant="ghost" className="mt-4 -ml-3" icon={<MessagesSquare size={15} />} onClick={onFocus}>
        Full conversation <ArrowUpRight size={14} aria-hidden />
      </Button>
    </div>
  );
}

export function ReviewPane({ sessionKey, onSelect, onFocus }: { sessionKey: string; onSelect: (key: string) => void; onFocus: () => void }) {
  const sideOpen = useUI((s) => s.sideOpen);
  const { loaded, sessions, projects } = useWorkspace();
  const defs = useApp((x) => x.boot?.acpAgents);
  const { requests, failed, reload } = useReviewRequests(sessions);
  const [filter, setFilter] = useState<Filter>('all');
  const [program, setProgram] = useState<Program>('all');
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState(sessionKey);
  const [single, setSingle] = useState(true);
  const [detail, setDetail] = useState(false);
  const pane = useRef<HTMLDivElement>(null);
  const current = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);

  // Never mount a hidden question on phones.
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSingle(entry.contentRect.width < 660));
    observer.observe(pane.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => { setPicked(sessionKey); }, [sessionKey]);

  const rows = useMemo(() => sessions.filter((s) => !s.subagentOf).map((s): Row => {
    const request = requests?.get(s.key);
    const program = programOf(s);
    return {
      s, request, program, name: programName(program, defs, s.acpName) || 'ACP',
      status: request ? 'needs' : sessionStatus(s),
      project: projects.get(sessionSpaceId(s) ?? ''),
    };
  }), [sessions, projects, requests, defs]);
  const programs = new Map(rows.map((r) => [r.program, r.name]));
  const counts = new Map(filters.map((f) => [f, rows.filter((r) => matches(r, f)).length]));
  const q = query.trim().toLowerCase();
  const visible = rows.filter((row) => {
    if (!matches(row, filter) || (program !== 'all' && program !== row.program)) return false;
    if (!q) return true;
    const { s, name, status, project, request } = row;
    const words = [s.title, project?.name, name, statusLabels[status](), s.extra?.assistant];
    if (!isConfidential(s.extra)) words.push(s.firstPrompt, s.lastPrompt, request?.title, request?.approval?.questions?.[0]?.question, s.step?.text);
    return words.join(' ').toLowerCase().includes(q);
  });
  const groups = new Map<string, Row[]>();
  for (const row of visible) {
    const id = row.project?.id ?? '';
    const group = groups.get(id);
    if (group) group.push(row);
    else groups.set(id, [row]);
  }
  const selected = visible.find((r) => r.s.key === picked) ?? visible[0];
  const listOnly = single && (!detail || !selected);
  const hideList = single ? !listOnly : !sideOpen && !!selected;
  useLayoutEffect(() => { onSelect(selected?.s.key ?? sessionKey); }, [selected?.s.key, sessionKey, onSelect]);
  // Advance through the full queue, including requests outside the current filter.
  const waiting = rows.filter((r) => r.status === 'needs');
  const index = listOnly || !selected ? -1 : waiting.indexOf(selected);
  const next = waiting[index + 1] ?? waiting.find((r) => r !== selected);

  useLayoutEffect(() => {
    current.current?.scrollIntoView({ block: 'nearest' });
  }, [selected?.s.key, listOnly, filter, program, query]);

  function reset() {
    setQuery('');
    setFilter('all');
    setProgram('all');
  }
  function choose(row: Row) {
    if (!visible.includes(row)) reset();
    setPicked(row.s.key);
    setDetail(true);
    if (single) requestAnimationFrame(() => back.current?.focus());
  }
  const advance = (
    <button type="button" className="review-next" disabled={!next} title={next?.s.title} onClick={() => next && choose(next)}>
      <span aria-hidden />Next request<ArrowRight size={14} aria-hidden />
    </button>
  );

  return (
    <div className="ws-content review-pane" ref={pane}>
      <section className="review-list" hidden={hideList} aria-label="Sessions">
        <div className="review-tools">
          <div className="flex items-center justify-between gap-2">
            <label className="review-pick">
              <span className="truncate">{filterName(filter)}</span>
              <span className="text-xs font-normal text-fg-3 tnum">{counts.get(filter)}</span>
              <ChevronDown size={14} aria-hidden />
              <select aria-label="Status" value={filter} onChange={(e) => setFilter(e.target.value as Filter)}>
                {filters.map((f) => <option key={f} value={f}>{filterName(f)} · {counts.get(f)}</option>)}
              </select>
            </label>
            {advance}
          </div>
          <div className="review-search">
            <Search size={15} aria-hidden />
            <input ref={search} type="text" role="searchbox" aria-label="Filter sessions" placeholder="Filter sessions" autoComplete="off" value={query}
              onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') setQuery(''); }} />
            {query && <IconButton size="sm" label="Clear search" onClick={() => { setQuery(''); search.current?.focus(); }}><X size={14} /></IconButton>}
            <label className="review-pick" title={tr('Program')}>
              <ListFilter size={15} aria-hidden />
              {program !== 'all' && <span translate="no" className="truncate">{programs.get(program) || programName(program, defs)}</span>}
              <select aria-label="Program" value={program} onChange={(e) => setProgram(e.target.value as Program)}>
                <option value="all">All programs</option>
                {[...programs].map(([id, name]) => <option key={id} value={id} translate="no">{name}</option>)}
              </select>
            </label>
          </div>
        </div>
        {failed && <div className="flex flex-wrap items-center gap-1 px-4 py-2 text-xs text-warn" role="alert">
          Couldn’t refresh requests. <Button size="sm" onClick={reload}>Retry</Button>
        </div>}
        <div className="review-rows scroll-shown">
          {!loaded ? <div className="flex justify-center py-8" role="status"><Throbber size={24} /><span className="sr-only">Loading…</span></div>
            : !visible.length ? <div className="space-y-3 px-2 py-8 text-center text-sm text-fg-3">
              <p role="status">{rows.length ? tr('No matching sessions') : tr('No sessions yet')}</p>
              {rows.length ? <Button size="sm" onClick={reset}>Show all sessions</Button>
                : <Button size="sm" onClick={onFocus}>Full conversation</Button>}
            </div> : [...groups].map(([id, group]) => {
              const project = group[0].project;
              return (
                <section key={id}>
                  <h2 className="review-group" style={projectStyle(project)}>
                    <Folder size={15} aria-hidden />
                    <span className="truncate" translate={project ? 'no' : undefined}>{project?.name ?? tr('No project')}</span>
                    <span className="text-[11px] font-normal text-fg-3 tnum">{group.length}</span>
                  </h2>
                  {group.map((row) => (
                    <button type="button" key={row.s.key} className="review-row" aria-pressed={row === selected}
                      ref={row === selected ? current : undefined} title={row.s.title} onClick={() => choose(row)}>
                      <span className="flex items-center gap-2 text-[13.5px] font-semibold tracking-tight">
                        <span className="truncate" translate="no">{row.s.title}</span>
                        {row.s.pinned && <Pin size={12} aria-label="Pinned" className="text-accent" />}
                        <span className="ml-auto shrink-0 text-[11px] font-normal text-fg-3 tnum">{timeAgo(row.s.updatedAt ?? row.s.createdAt)}</span>
                      </span>
                      <span className="flex items-center justify-between gap-2 text-xs text-fg-2">
                        <span className="flex min-w-0 items-center gap-1.5" translate="no" title={row.name}>
                          <span aria-hidden><ProgramIcon program={row.program} name={row.name} /></span><span className="truncate">{row.name}</span>
                        </span>
                        <StatusMark status={row.status} />
                      </span>
                    </button>
                  ))}
                </section>
              );
            })}
        </div>
      </section>
      {!listOnly && selected && (
        <section className="review-detail" data-session-canvas>
          {single && <div className="flex items-center justify-between gap-2 border-b border-line px-3">
            <Button ref={back} variant="ghost" icon={<ArrowLeft size={16} />} onClick={() => {
              setDetail(false);
              requestAnimationFrame(() => current.current?.focus());
            }}>Sessions</Button>
            {advance}
          </div>}
          <header className="review-title" style={projectStyle(selected.project)}>
            {selected.project && <>
              <Folder size={15} aria-hidden />
              <span className="max-w-[30%] truncate text-[13px] text-fg-3" translate="no" title={selected.project.name}>{selected.project.name}</span>
              <span className="review-slash text-fg-3" aria-hidden>/</span>
            </>}
            <h1 className="min-w-0 flex-1 truncate text-base font-semibold tracking-tight" translate="no" title={selected.s.title}>{selected.s.title}</h1>
            <IconButton label="Open session" onClick={onFocus}><ArrowUpRight size={17} /></IconButton>
          </header>
          <div key={selected.s.key} className="min-h-0 flex-1 overflow-y-auto">
            <Brief row={selected} onFocus={onFocus} reload={reload} />
          </div>
        </section>
      )}
    </div>
  );
}
