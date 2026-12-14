import { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, ArrowRight, BookOpen, CircleAlert, FilePen, GitFork, ListVideo, MessageSquare, Pause, Play, SkipBack, SkipForward, Timer, X } from 'lucide-react';
import type { ExecutionReplay, ReplayEvent, ReplayKind, ReplayLane } from '@shared/replay';
import { AgentIcon } from '../../components/AgentIcon';
import { Button, cx, Dialog, IconButton, Throbber } from '../../components/ui';
import { LOCALE } from '../../i18n/locale';
import { tr } from '../../i18n/runtime';
import { api, enc } from '../../lib/api';
import { compact, money } from '../../lib/format';
import { go, sessionPath } from '../../lib/nav';
import { BoardDialog } from '../swarm/Board';

const ROW = 46;
const look = {
  prompt: { label: () => tr('Prompt'), icon: MessageSquare, dot: 'bg-fg-3', text: 'text-fg-3' },
  reply: { label: () => tr('Agent reply'), icon: MessageSquare, dot: 'bg-info', text: 'text-info' },
  delegation: { label: () => tr('Delegation'), icon: GitFork, dot: 'bg-accent', text: 'text-accent' },
  message: { label: () => tr('Agent message'), icon: MessageSquare, dot: 'bg-accent', text: 'text-accent' },
  report: { label: () => tr('Subagent report'), icon: MessageSquare, dot: 'bg-accent', text: 'text-accent' },
  board: { label: () => tr('Team board post'), icon: ListVideo, dot: 'bg-accent', text: 'text-accent' },
  read: { label: () => tr('File read'), icon: BookOpen, dot: 'bg-ok', text: 'text-ok' },
  edit: { label: () => tr('File edit'), icon: FilePen, dot: 'bg-warn', text: 'text-warn' },
  turn: { label: () => tr('Turn ended'), icon: Timer, dot: 'bg-fg-3', text: 'text-fg-3' },
} satisfies Record<ReplayKind, { label: () => string; icon: typeof Play; dot: string; text: string }>;

const isLink = (event: ReplayEvent) => !!event.from && !!event.to && event.from !== event.to;
function elapsed(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const clock = new Intl.NumberFormat(LOCALE, { minimumIntegerDigits: 2, useGrouping: false });
  return `${minutes.toLocaleString(LOCALE, { useGrouping: false })}:${clock.format(seconds % 60)}`;
}

function LanePlot({ lanes, events, index, select, start, end }: {
  lanes: ReplayLane[]; events: ReplayEvent[]; index: number; select: (index: number) => void; start: number; end: number;
}) {
  const positions = useMemo(() => new Map(lanes.map((lane, i) => [lane.key, i])), [lanes]);
  const percent = (at: number) => (at - start) / Math.max(1, end - start) * 100;
  const y = (key: string) => (positions.get(key) ?? 0) * ROW + ROW / 2;
  const selected = events[index];

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg-1">
      <div className="grid grid-cols-[minmax(0,34%)_minmax(0,1fr)] border-b border-line bg-bg-2/65 px-3 py-2 text-[11px] font-medium text-fg-3 sm:grid-cols-[minmax(0,29%)_minmax(0,1fr)]">
        <span>{tr('Agents')}</span>
        <div className="flex min-w-0 items-center justify-between gap-1 pl-2 font-mono tabular-nums" translate="no">
          <span>{elapsed(0)}</span>
          <span>{elapsed(end - start)}</span>
        </div>
      </div>
      <div className="grid max-h-[min(34dvh,420px)] min-h-0 grid-cols-[minmax(0,34%)_minmax(0,1fr)] overflow-y-auto sm:grid-cols-[minmax(0,29%)_minmax(0,1fr)]">
        <div className="min-w-0 border-r border-line">
          {lanes.map((lane) => (
            <div key={lane.key} style={{ height: ROW }} className={cx('flex min-w-0 items-center gap-1.5 border-b border-line/70 px-2 sm:gap-2 sm:px-3', selected?.lane === lane.key && 'bg-accent/8')}>
              <AgentIcon agent={lane.agent} name={lane.acpName} size={14} className="shrink-0" />
              <div className="min-w-0 flex-1">
                <div translate="no" title={lane.title} className="truncate text-[12px] font-medium">{lane.title}</div>
                {lane.historyUnavailable ? <div className="truncate text-[10px] text-fg-3" title={tr('No dated history')}>{tr('No dated history')}</div>
                  : lane.costUsd !== undefined && <div className="truncate text-[10px] text-fg-3" title={tr('Recorded session cost')}>{money(lane.costUsd)}</div>}
              </div>
            </div>
          ))}
        </div>
        {/* The event list and scrubber expose the same events to keyboard and assistive technology. */}
        <div aria-hidden="true" className="relative mr-3 ml-2">
          {lanes.map((lane) => <div key={lane.key} style={{ top: y(lane.key) }} className="pointer-events-none absolute right-0 left-0 border-t border-line" />)}
          {[0, 25, 50, 75, 100].map((p) => <div key={p} style={{ left: p + '%' }} className="pointer-events-none absolute inset-y-0 border-l border-line/60" />)}
          {events.map((e, i) => e.startedAt !== undefined && (
            <div key={i} style={{ top: y(e.lane) - 4, left: percent(e.startedAt) + '%', width: (percent(e.at) - percent(e.startedAt)) + '%' }}
              className={cx('pointer-events-none absolute h-2 rounded-full', i <= index ? 'bg-info/25' : 'bg-fg-3/12')} />
          ))}
          {selected && <div style={{ left: percent(selected.at) + '%' }} className="pointer-events-none absolute inset-y-0 z-10 border-l border-accent/75" />}
          {events.map((e, i) => {
            const link = isLink(e);
            const left = percent(e.at) + '%';
            const chosen = i === index;
            const to = link ? y(e.to!) : y(e.lane);
            const from = link ? y(e.from!) : to;
            return (
              <div key={i} className={cx(i > index && 'opacity-45')}>
                {link && <div style={{ left, top: Math.min(to, from), height: Math.abs(to - from) }} className={cx('pointer-events-none absolute border-l border-accent/65', chosen && 'z-10 border-l-2 border-accent')} />}
                <button type="button" tabIndex={-1} title={look[e.kind].label()} onClick={() => select(i)}
                  style={{ left, top: to }} className={cx('absolute flex size-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center hover:z-20', link && 'z-5', chosen && 'z-20')}>
                  {link ? <span className={cx('size-0 border-x-[4px] border-x-transparent', to > from ? 'border-t-[6px] border-t-accent' : 'border-b-[6px] border-b-accent', chosen && 'drop-shadow-[0_0_3px_var(--accent)]')} />
                    : <span className={cx('size-2 rounded-full', look[e.kind].dot, chosen && 'size-3 ring-2 ring-elevated', e.overlaps?.length && 'outline outline-offset-2 outline-warn')} />}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function EventDetails({ event, names, openSource }: { event: ReplayEvent; names: Map<string, string>; openSource: () => void }) {
  const { icon: Icon, label, text } = look[event.kind];
  const time = new Date(event.at).toLocaleString(LOCALE, { dateStyle: 'medium', timeStyle: 'medium' });
  return (
    <section aria-label={tr('Selected event')} className="min-w-0 rounded-xl border border-line bg-bg-1 p-3 sm:p-4">
      <div className="flex items-center gap-2 text-[13px] font-semibold"><Icon size={15} className={text} />{label()}</div>
      <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[12px] text-fg-2" translate="no">
        <span>{names.get(event.from ?? event.lane)}</span>
        {isLink(event) && <><ArrowRight size={12} /><span>{names.get(event.to!)}</span></>}
      </div>
      <time translate="no" className="mt-0.5 block text-[11px] text-fg-3">{time}</time>
      {event.path && <div translate="no" className="mt-2 font-mono text-[12px] break-all">{event.path}</div>}
      {event.text && <p translate="no" className="mt-2 text-[13px] leading-relaxed break-words text-fg-2">{event.text}</p>}
      {event.status && <p className="mt-2 text-[12px] text-fg-2">{event.status === 'failed' ? tr('Failed') : event.status === 'interrupted' ? tr('Interrupted') : tr('Completed')}</p>}
      {event.tokens && (
        <dl className="mt-2 grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5 text-[11px] text-fg-3">
          <dt>{tr('Input tokens')}</dt><dd className="tabular-nums text-fg-2">{compact(event.tokens.input)}</dd>
          <dt>{tr('Output tokens')}</dt><dd className="tabular-nums text-fg-2">{compact(event.tokens.output)}</dd>
          {!!event.tokens.cacheRead && <><dt>{tr('Cached input tokens')}</dt><dd className="tabular-nums text-fg-2">{compact(event.tokens.cacheRead)}</dd></>}
        </dl>
      )}
      {event.costUsd !== undefined && <p className="mt-2 text-[12px] text-fg-2">{tr('Recorded turn cost')} <span translate="no">{money(event.costUsd)}</span></p>}
      {!!event.overlaps?.length && (
        <div className="mt-3 rounded-lg border border-warn/35 bg-warn/8 px-2.5 py-2 text-[11px] text-warn">
          <div className="flex items-center gap-1.5 font-semibold"><CircleAlert size={13} />{tr('Shared file during overlapping turns')}</div>
          <p translate="no" className="mt-1 break-words">{event.overlaps.map((key) => names.get(key)).join(' · ')}</p>
        </div>
      )}
      <Button size="sm" variant="secondary" className="mt-3" icon={<ArrowDownRight size={14} />} onClick={openSource}>
        {event.source ? tr('Jump to source') : tr('Open session')}
      </Button>
    </section>
  );
}

function Playback({ replay, close, openBoard }: { replay: ExecutionReplay; close: () => void; openBoard: (source: { key: string; post: number }) => void }) {
  const { lanes, events } = replay;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const names = useMemo(() => new Map(lanes.map((l) => [l.key, l.title])), [lanes]);
  const event = events[index];
  const last = events.length - 1;
  const start = useMemo(() => events.reduce((a, e) => Math.min(a, e.startedAt ?? e.at), events[0]?.at ?? 0), [events]);
  const end = events[last]?.at ?? start;
  const select = (i: number) => {
    setPlaying(false);
    setIndex(Math.max(0, Math.min(i, last)));
  };

  // Advance by recorded event, leaving enough time to follow it even after a long idle period.
  useEffect(() => {
    if (!playing) return;
    if (index >= last) {
      setPlaying(false);
      return;
    }
    const tick = window.setTimeout(() => setIndex(index + 1), 780);
    return () => window.clearTimeout(tick);
  }, [index, last, playing]);

  const jump = () => {
    setPlaying(false);
    const source = event.source;
    if (source && 'post' in source) return openBoard(source);
    close();
    go(sessionPath(source?.key ?? event.lane) + (source ? '?at=' + source.seq : ''));
  };
  if (lanes.length <= 1) return <p className="p-4 text-[13px] text-fg-3">{tr('No subagent history is available for this session.')}</p>;
  if (!event) return <p className="p-4 text-[13px] text-fg-3">{tr('This team has no recorded events with timestamps.')}</p>;

  const listStart = Math.max(0, Math.min(index - 1, events.length - 5));
  return (
    <div className="min-h-0 overflow-y-auto px-3 pt-3 pb-[max(16px,var(--safe-bottom))] sm:px-5">
      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(232px,29%)]">
        <div className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-bg-1 px-2 py-1.5 sm:px-3">
            <IconButton label={tr('Previous event')} onClick={() => select(index - 1)} disabled={!index}><SkipBack size={15} /></IconButton>
            <IconButton label={playing ? tr('Pause') : tr('Play')} disabled={last < 1}
              className="bg-accent/14 text-accent" onClick={() => {
                if (!playing && index === last) setIndex(0);
                setPlaying(!playing);
              }}>
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </IconButton>
            <IconButton label={tr('Next event')} onClick={() => select(index + 1)} disabled={index === last}><SkipForward size={15} /></IconButton>
            <input type="range" min={0} max={last} step={1} value={index} disabled={last < 1} aria-label={tr('Replay position')}
              className="min-w-10 flex-1 accent-accent" onChange={(e) => select(e.currentTarget.valueAsNumber)} />
            <span translate="no" className="shrink-0 font-mono text-[11px] tabular-nums text-fg-3">{index + 1} / {events.length}</span>
          </div>
          <LanePlot lanes={lanes} events={events} index={index} select={select} start={start} end={end} />
          <div className="flex flex-wrap gap-x-3 gap-y-1 px-1 text-[11px] text-fg-3">
            <span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded-full bg-info/35" />{tr('Recorded turn')}</span>
            <span className="flex items-center gap-1.5"><ArrowRight size={13} className="text-accent" />{tr('Messages and delegation')}</span>
            <span className="flex items-center gap-1.5"><BookOpen size={12} className="text-ok" />{tr('File read')}</span>
            <span className="flex items-center gap-1.5"><FilePen size={12} className="text-warn" />{tr('File edit')}</span>
          </div>
        </div>
        <EventDetails event={event} names={names} openSource={jump} />
      </div>
      <div className="mt-4 overflow-hidden rounded-xl border border-line bg-bg-1">
        <div className="border-b border-line bg-bg-2/65 px-3 py-2 text-[12px] font-medium text-fg-2">{tr('Events near the playhead')}</div>
        {events.slice(listStart, listStart + 5).map((e, offset) => {
          const i = listStart + offset;
          const { icon: Icon, label, text } = look[e.kind];
          return (
            <button key={i} type="button" onClick={() => select(i)} aria-current={i === index || undefined}
              className={cx('flex min-h-9 w-full items-center gap-2 border-b border-line/65 px-3 py-1.5 text-left text-[12px] last:border-b-0 hover:bg-bg-2', index === i && 'bg-accent/8')}>
              <Icon size={13} className={cx('shrink-0', text)} />
              <span className="shrink-0 font-mono text-[11px] tabular-nums text-fg-3" translate="no">{elapsed(e.at - start)}</span>
              <span className="max-w-[55%] shrink-0 truncate font-medium">{label()}</span>
              {!!e.overlaps?.length && <CircleAlert aria-label={tr('Shared file during overlapping turns')} size={13} className="shrink-0 text-warn" />}
              <span translate="no" className="min-w-0 truncate text-fg-3">{e.path ?? e.text ?? names.get(e.lane)}</span>
            </button>
          );
        })}
      </div>
      {replay.truncated && <p className="mt-2 px-1 text-[11px] text-fg-3">{tr('Showing recent activity. Some older events or agents are outside this replay.')}</p>}
    </div>
  );
}

export function ReplayDialog({ sessionKey, title, onClose }: { sessionKey: string; title: string; onClose: () => void }) {
  const [replay, setReplay] = useState<ExecutionReplay>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [board, setBoard] = useState<{ key: string; post: number }>();
  useEffect(() => {
    const ctl = new AbortController();
    api<ExecutionReplay>(`/api/sessions/${enc(sessionKey)}/replay`, { signal: ctl.signal })
      .then((value) => { if (!ctl.signal.aborted) setReplay(value); })
      .catch(() => { if (!ctl.signal.aborted) setFailed(true); });
    return () => ctl.abort();
  }, [sessionKey, attempt]);
  return (
    <>
      <Dialog open bare width={1000} label={tr('Execution replay')} onClose={onClose}>
        <header className="flex min-w-0 items-center gap-3 border-b border-line px-3 py-3 sm:px-5">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent/12 text-accent"><ListVideo size={19} /></div>
          <div className="min-w-0 flex-1">
            <h2 className="text-[16px] font-semibold">{tr('Execution replay')}</h2>
            <p translate="no" className="truncate text-[12px] text-fg-3">{title}</p>
          </div>
          <IconButton autoFocus label={tr('Close')} onClick={onClose}><X size={17} /></IconButton>
        </header>
        {replay ? <Playback replay={replay} close={onClose} openBoard={setBoard} /> : failed ? (
          <div role="alert" className="flex items-center gap-3 p-4 text-[13px] text-fg-2">
            <span>{tr('Could not load the replay.')}</span>
            <Button size="sm" onClick={() => { setFailed(false); setAttempt((n) => n + 1); }}>{tr('Retry')}</Button>
          </div>
        ) : <div role="status" className="flex items-center gap-2 p-4 text-[13px] text-fg-3"><Throbber />{tr('Loading replay…')}</div>}
      </Dialog>
      {board && <BoardDialog swarm={board.key} postId={board.post} open onClose={() => setBoard(undefined)} />}
    </>
  );
}
