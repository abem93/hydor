import { Fragment, memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useRoute } from 'wouter';
import { AlarmClock, AppWindow, Archive, Ban, Bell, BellMinus, BellOff, BookOpen, Boxes, Brain, Check, CheckCheck, ChevronRight, CircleAlert, Clock, Download, Ellipsis, FileText, FlaskConical, Globe, GraduationCap, Hammer, Hourglass, PenLine, Rocket, ShieldCheck, SquareTerminal, TriangleAlert, Users, Wrench, Folder, FolderInput, FolderOpen, FolderOutput, FolderPen, FolderPlus, Info, Lock, Pencil, Pin, PinOff, Plus, RotateCcw, Search, SquareCheck, SquarePen, Target, Trash2 } from 'lucide-react';
import {
  closestCenter,
  DndContext,
  DragOverlay,
  MouseSensor,
  pointerWithin,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type CollisionDetection,
  type DragEndEvent,
  type Modifier,
} from '@dnd-kit/core';
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { AgentAccount, SearchHit, SessionSummary } from '@shared/types';
import { DEFAULT_ASSISTANT, type Assistant } from '@shared/assistants';
import { isConfidential } from '@shared/confidential';
import type { TipId } from '@shared/tips';
import type { Space } from '@shared/spaces';
import { api, enc, patch, post } from '../../lib/api';
import { basename, markRuns, tildify, timeAgo } from '../../lib/format';
import { filePath, go, openSession, sessionPath } from '../../lib/nav';
import { isStartingKey, startingRows, useStarting } from '../../lib/starting';
import { activityOf, inBackground, isBusy, isWorking, leftWords, statusLine, type LineIcon, type LinePiece, type StatusLine } from '../../lib/activity';
import { toastError, useApp, useCanUseAgents, useSessions, useUI } from '../../lib/store';
import { folderName, givenName, namedFolders, renameFolder, translatable, useFolderNames } from '../../lib/folderNames';
import type { FolderSource } from '../../lib/origin';
import { AgentIcon, agentName } from '../../components/AgentIcon';
import { DiffStat } from '../../components/DiffView';
import { Button, cx, Dialog, IconButton, Throbber, MenuItem, MenuLabel, MenuSep, Popover, useConfirm, useMediaQuery } from '../../components/ui';
import { WorkTime } from '../session/items';
import { newSessionIn } from '../files/actions';
import { NewSpaceDialog, SpaceMark, startInSpace } from '../spaces/parts';
import { openProject } from '../spaces/ProjectDialog';
import { loadSpaces, useSpaces, useSpacesStore } from '../spaces/state';
import { ACTIVE_MS, GROUP_ROWS, groupCount, groupItems, groupSessions, hasBackgroundWork, isFolded, isPlaceKind, lastActivityAt, sessionFolderId, sessionSpaceId, unpickedFolders, type GroupKind, type SessionGroup } from './groups';
import { deleteSessionFolder, moveToFolder, renameSessionFolder, startInFolder, useSessionFolders } from './folders';
import { moveToProject } from './projects';
import { FIND_PAST } from '../spaces/SpacePick';
import { openNewFolder } from './FolderDialog';
import { programOf } from './programs';
import { deleteSession, setFlags, settle, subagentSessionCount } from '../../lib/flags';
import { SnoozeItems } from './SnoozeMenu';
import { levelName, NotifyItems, projectNotify, setProjectNotify, setSessionNotify, untilText } from './NotifyMenu';
import { rowClicked, selectRow, setRows, toggleRow, useSelection } from './selection';
import { PrBadge } from '../session/PullRequest';
import { WaitReasons } from '../children/WaitReasons';
import { ChildNest, nestChildren } from '../children/Nest';
import { ancestorPath } from '../children/hierarchy';
import { AreaTouchSensor, MOUSE_DRAG, TOUCH_DRAG, touchDragArea } from '../../lib/dragTouch';
import { setPlaceOrder, useToolOrder } from '../layout/toolOrder';
import { useAssistants, useAssistantsState } from '../assistants/state';
import { AssistantIcon } from '../assistants/icons';
import { assistantTranslate } from '../assistants/language';
import { Swap } from '../../components/Swap';
import { useFlip } from '../../lib/flip';
import { tr } from '../../i18n/runtime';
import { markTitle } from '../goal/words';
import { useFoldMotion } from './foldMotion';
import { DoneLine } from './DoneLine';

/**
 * Active sessions keep their places: newest to become active on top, then fixed. Working,
 * waiting and finishing a turn never reorder them.
 */
const activeSince = new Map<string, number>();
export function sortActive(list: SessionSummary[]): SessionSummary[] {
  const now = Date.now();
  for (const s of list) if (!activeSince.has(s.key)) activeSince.set(s.key, s.live?.startedAt ?? s.external?.since ?? now);
  return [...list].sort((a, b) => activeSince.get(b.key)! - activeSince.get(a.key)! || (b.createdAt ?? 0) - (a.createdAt ?? 0) || a.key.localeCompare(b.key));
}
/** Forget sessions that stopped, so becoming active again puts them back on top. */
function pruneActive(active: Set<string>) {
  for (const k of activeSince.keys()) if (!active.has(k)) activeSince.delete(k);
}

// What folders are called (a name you gave one, its Codex project's, or its own), shared with the rest of the app.
export { CHATGPT_PROJECT, folderName, HOME_FOLDER } from '../../lib/folderNames';

/** The mark before a status line: what kind of work it is. */
const LINE_ICON: Record<LineIcon, typeof Brain> = {
  thinking: Brain,
  writing: PenLine,
  reading: BookOpen,
  'searching-code': Search,
  editing: Pencil,
  running: SquareTerminal,
  testing: FlaskConical,
  checking: ShieldCheck,
  building: Hammer,
  installing: Download,
  shipping: Rocket,
  'web-search': Globe,
  'reading-pages': FileText,
  'reading-papers': GraduationCap,
  browser: AppWindow,
  delegating: Users,
  waiting: Hourglass,
  tool: Wrench,
  needs: CircleAlert,
  alert: TriangleAlert,
  clock: Clock,
};

/** How long a run or job has left, counting down. */
function TimeLeft({ endsAt }: { endsAt: number }) {
  const [, tick] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => tick((x) => x + 1), 15_000);
    return () => window.clearInterval(t);
  }, []);
  return <span className="tnum shrink-0">{leftWords(Math.max(0, endsAt - Date.now()))}</span>;
}

const Dot = ({ className }: { className?: string }) => (
  <span className={cx('shrink-0', className)} aria-hidden>
    ·
  </span>
);

/**
 * In a sidebar row (`row`) the time in all and the runs and subagents after the turn's time need room: they show only when the
 * row is wide enough (the row is a container, see RowBody), so the words on what it does keep theirs on a narrow sidebar or a phone.
 */
const TOTAL_ROOM = 'hidden shrink-0 @min-[19rem]/row:inline';
const WEAK_ROOM = 'hidden @min-[23rem]/row:inline';

function Piece({ p, warn, row }: { p: LinePiece; warn: boolean; row: boolean }) {
  if (p.k === 'time') return <WorkTime since={p.since} before={p.before} totalClass={row ? TOTAL_ROOM : undefined} />;
  const hide = 'weak' in p && p.weak && row ? (p.k === 'plain' ? WEAK_ROOM : TOTAL_ROOM) : undefined;
  const sep = p.sep ? <Dot className={hide} /> : null;
  if (p.k === 'left') return (
    <>
      {sep}
      <TimeLeft endsAt={p.endsAt} />
    </>
  );
  // The kind is the strong word; what the agent said of it is muted (it keeps the warning's colour in a warning) and gives way to the width.
  if (p.k === 'strong') return <span className={cx('font-medium', p.text.length > 28 ? 'min-w-0 truncate' : 'shrink-0 whitespace-nowrap')}>{p.text}</span>;
  if (p.k === 'own')
    return (
      <>
        {sep}
        <span className={cx('min-w-0 truncate', !warn && 'text-fg-3', hide)} translate="no">
          {p.text}
        </span>
      </>
    );
  return (
    <>
      {sep}
      <span className={cx('shrink-0 whitespace-nowrap', hide)}>{p.text}</span>
    </>
  );
}

/** A status line drawn: a mark, the kind in bold, a few words on it, the time. */
function LineView({ line, className, row }: { line: StatusLine; className?: string; row: boolean }) {
  const Icon = line.icon ? LINE_ICON[line.icon] : null;
  return (
    <span className={cx('flex min-w-0 items-center gap-1 overflow-hidden', line.tone === 'busy' ? 'text-busy' : line.tone === 'warn' ? 'text-warn' : 'text-fg-3', className)} title={line.title}>
      {Icon && <Icon size={12} className="shrink-0" aria-hidden />}
      {line.pieces.map((p, i) => (
        <Piece key={i} p={p} warn={line.tone === 'warn'} row={row} />
      ))}
    </span>
  );
}

/**
 * One line on what a session is doing: "Testing · 2m 10s · npm test", "Needs you · approve git push origin main",
 * "Waiting on 3 runs · nDCG@10 0.412 ↑ · 38 min left", "Ready", "Open in VS Code" (lib/activity.ts statusLine words it).
 */
export function ActivityText({ s, className, row }: { s: SessionSummary; className?: string; row?: boolean }) {
  const line = statusLine(s, { confidential: isConfidential(s.extra) });
  return line ? <LineView line={line} className={className} row={!!row} /> : null;
}

/** A coloured dot for sessions that are running: blue working, amber waiting, green ready. */
export function StatusDot({ s, className }: { s: SessionSummary; className?: string }) {
  const a = activityOf(s);
  const reported = s.workState?.kind;
  const waiting = reported === 'waiting-dependency' || reported === 'waiting-person';
  const child = typeof s.extra?.parent === 'string';
  const still = child && (reported === 'idle' || reported === 'done' || reported === 'failed' || reported === 'stopped');
  const kind = waiting ? 'waiting' : still ? reported : !a ? '' : isWorking(a) ? 'working' : a.status === 'waiting' ? 'waiting' : a.kind === 'external' ? 'external' : 'ready';
  const flash = useStatusFlash(kind);
  if (!a && !waiting && !still) return null;
  // A turn with a warning (a command gone quiet or failing again) is amber but still breathes: it is working, not waiting.
  const tone = kind === 'waiting' || (kind === 'working' && s.live?.alert) ? 'bg-warn' : kind === 'working' ? 'bg-busy' : kind === 'failed' ? 'bg-err' : kind === 'idle' || kind === 'stopped' || kind === 'external' ? 'bg-fg-3' : 'bg-ok';
  return <span className={cx('status-dot inline-block h-2 w-2 shrink-0 rounded-full', tone, kind === 'working' && 'breathe', flash, className)} aria-hidden />;
}

/**
 * What a dot does once, when its session's status changes while you look (never on first sight): from working to ready
 * it turns green with one ring spreading; to needing you it pulses twice, then holds still (styles.css, .status-ready
 * and .status-needs). Working keeps its soft breathing.
 */
function useStatusFlash(kind: string): string {
  const was = useRef(kind);
  const [flash, setFlash] = useState('');
  useEffect(() => {
    const before = was.current;
    was.current = kind;
    if (before === kind) return;
    const next = kind === 'ready' && before === 'working' ? 'status-ready' : kind === 'waiting' ? 'status-needs' : '';
    setFlash(next);
    if (!next) return;
    const t = window.setTimeout(() => setFlash(''), 1200);
    return () => window.clearTimeout(t);
  }, [kind]);
  return flash;
}

/** Rows of these groups keep the order you drag them into; the others go newest first. */
const orderable = (kind: GroupKind) => kind === 'active' || kind === 'pinned';
/** A space's or a folder's group: under Projects, with a heading that folds it, and dragged by that heading. */
const isPlace = (g: SessionGroup) => isPlaceKind(g.kind);
const PIN_ZONE = 'zone:pin';
/** A project's heading, as a place to drop a session: "proj:<project id>". */
const PROJ = 'proj:';
/**
 * The second row of an active session, in Pinned or in its folder or project (it shows there too, beside its row in
 * Active), has this in front of its key for dragging, so no id is in the list twice; Active's row keeps the key.
 */
const DUP = 'dup:';
const keyOf = (id: string) => (id.startsWith(DUP) ? id.slice(DUP.length) : id);
/** A folder you made, as a place to drop a session: its group's id ("box:<folder id>"). */
const BOX = 'box:';
/** Rows under a project's, a folder's heading: set in from it, along a line that runs down from its arrow. */
const NEST = 'ml-[10px] border-l border-line pl-[3px]';
/** A heading's name fades out under its buttons, which show over its end while the pointer is on it (or its menu is open). */
const HEAD_FADE = 'group-hover/head:[mask-image:linear-gradient(to_left,transparent_50px,black_78px)] group-has-[:focus-visible]/head:[mask-image:linear-gradient(to_left,transparent_50px,black_78px)]';
const HEAD_FADE_ON = '[mask-image:linear-gradient(to_left,transparent_50px,black_78px)]';
const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
/** A space's or a folder's group being dragged: its id after this. */
const PLACE = 'place:';
/** Where the group picked up was as the pointer took it, before the groups folded to their headings. */
let pickedAt: { left: number; top: number } | null = null;
/** The copy that follows the pointer stays under it, though the list closes up as a group is picked up (the groups
 * fold to their headings, which moves it): it is placed by where the group is now, and moved by the pointer since. */
const stayUnderPointer: Modifier = ({ transform, active, activeNodeRect }) =>
  pickedAt && activeNodeRect && String(active?.id).startsWith(PLACE)
    ? { ...transform, x: transform.x + pickedAt.left - activeNodeRect.left, y: transform.y + pickedAt.top - activeNodeRect.top }
    : transform;
/** A drop ends with a click on the row under the pointer; that click is ignored. */
let lastDragEnd = 0;

/** Rows you dragged keep their places; ones never dragged come first, in their usual order. */
function byManualOrder(list: SessionSummary[], usual: (l: SessionSummary[]) => SessionSummary[]): SessionSummary[] {
  const ranked = list.filter((s) => s.order != null).sort((a, b) => a.order! - b.order! || a.key.localeCompare(b.key));
  return [...usual(list.filter((s) => s.order == null)), ...ranked];
}

function RenameInput({ s, onDone }: { s: SessionSummary; onDone: () => void }) {
  const [v, setV] = useState(s.title);
  const done = useRef(false);
  const finish = (save: boolean) => {
    if (done.current) return;
    done.current = true;
    onDone();
    const t = v.trim();
    if (!save || !t || t === s.title) return;
    useSessions.getState().upsert([{ ...s, title: t }]);
    post(`/api/sessions/${enc(s.key)}/rename`, { title: t }).catch(toastError);
  };
  const stop = (e: { stopPropagation: () => void }) => e.stopPropagation();
  return (
    <input
      autoFocus
      value={v}
      maxLength={200}
      aria-label="Session title"
      onChange={(e) => setV(e.target.value)}
      onFocus={(e) => e.currentTarget.select()}
      onBlur={() => finish(true)}
      onKeyDown={(e) => {
        e.stopPropagation();
        if (e.key === 'Enter') finish(true);
        else if (e.key === 'Escape') finish(false);
      }}
      onClick={stop}
      onMouseDown={stop}
      onTouchStart={stop}
      className="h-6 min-w-0 flex-1 rounded-md border border-accent/60 bg-bg-1 px-1.5 text-[13.5px] text-fg outline-none"
    />
  );
}

interface RowProps {
  s: SessionSummary;
  active: boolean;
  home?: string;
  renaming: boolean;
  onRename: (key: string | null) => void;
  /** A right-click on the row (on a computer). */
  onMenu: (s: SessionSummary, el: HTMLElement) => void;
  /** The row's ⋯: its menu, by the button. */
  onMore: (s: SessionSummary, el: HTMLElement) => void;
  /** Its menu is open. */
  menuOpen: boolean;
  /** A touch screen: the ⋯ always shows at the row's end (on a computer, only while the pointer is on the row). */
  touch: boolean;
  /** Near the top: always drawn, so the list is ready the moment it shows (the drawer opening). */
  eager?: boolean;
  /** In a space's or a folder's group, which names the folder. */
  place?: boolean;
  /** In the Pinned group, which says so: no pin mark. */
  inPinned?: boolean;
  /** The row of an active session in Pinned or in its place (it has one in Active too): its own id to drag by. */
  dup?: boolean;
  /** What the list glides the row by when it is not the session's key (the Active row of a session that shows in Pinned or its place too). */
  flip?: string;
}

/**
 * Asking before a session is deleted: its transcript goes, for every app that shows it. `subagents`: how many of its
 * subagent sessions go with it (subagentSessionCount; 0 when there are none or the server could not say).
 */
export const deleteDialog = (s: SessionSummary, subagents = 0) => ({
  title: 'Delete this session?',
  body: (
    <>
      <>The transcript is removed from disk ({agentName(s.agent, s.acpName)} history included), so it disappears from the CLI and VS Code too. This cannot be undone.</>
      {subagents > 0 && <> {subagents === 1 ? tr('Its subagent session is deleted with it.') : tr(`Its ${subagents} subagent sessions are deleted with it.`)}</>}
    </>
  ),
  confirm: 'Delete',
  danger: true,
});

/** The end of a row's text fades out under its ⋯ (on a computer, while it shows). */
/**
 * A row's title. One that changes while the row shows (the name the agent gave a new session, in place of its
 * first words) comes in word by word; a row that appears shows its title as it is.
 */
function TitleText({ title }: { title: string }) {
  const first = useRef(title);
  const changed = title !== first.current;
  if (!changed) return <>{title}</>;
  return (
    <span key={title} className="title-in">
      {title.split(/(\s+)/).map((w, i) => (/^\s+$/.test(w) ? w : <span key={i} style={{ '--i': Math.min(i >> 1, 12) } as CSSProperties}>{w}</span>))}
    </span>
  );
}

/**
 * The agent a session started as, named in its row when it is not the usual one: for a session in a project, the
 * project's own agent (while there is one), otherwise General. Most rows then name none: the sessions that started as
 * something else stand out. None either for a session started outside Hydor, or for an agent since deleted.
 */
function useRowAgent(s: SessionSummary): Assistant | undefined {
  const id = s.extra?.assistant;
  const sp = s.extra?.space;
  const own = useSpacesStore((x) => (typeof sp === 'string' ? x.list?.find((v) => v.id === sp)?.assistant : undefined));
  return useAssistants((x) => {
    const list = x.state?.assistants;
    if (typeof id !== 'string' || !list) return undefined;
    const usual = own && list.some((a) => a.id === own) ? own : DEFAULT_ASSISTANT;
    return id === usual ? undefined : list.find((a) => a.id === id);
  });
}

/**
 * A row that says what its session is doing (a turn running, work in the background, waiting for you, stopping) says
 * it on a line of its own under the title, wherever the row is: beside the title it took the title's room.
 */
const saysDoing = (s: SessionSummary) => {
  if (s.workState?.kind === 'waiting-dependency' || (s.workState && typeof s.extra?.parent === 'string')) return true;
  const a = activityOf(s);
  return !!a && (isBusy(a) || inBackground(a) || a.status === 'waiting' || a.status === 'stopping');
};

/** A row's agent, at the start of its second line: its mark and its name ("Researcher · web-agent · 2h"). */
function AgentTag({ a }: { a: Assistant }) {
  return (
    <>
      <span title={`Agent: ${a.name}`} className="flex max-w-[45%] min-w-0 shrink-0 items-center gap-1 text-fg-2">
        <AssistantIcon icon={a.icon} size={11} plain className="text-fg-3" />
        <span className="truncate" translate={assistantTranslate(a)}>
          {a.name}
        </span>
      </span>
      <span className="shrink-0" aria-hidden>
        ·
      </span>
    </>
  );
}

const FADE = '[mask-image:linear-gradient(to_left,transparent_26px,black_54px)]';
const HOVER_FADE = 'group-hover:[mask-image:linear-gradient(to_left,transparent_26px,black_54px)] group-focus-within:[mask-image:linear-gradient(to_left,transparent_26px,black_54px)]';

/** A row's box: a real checkbox over its icon, which toggles that row alone and never opens the session. */
function SelectBox({ s, picked, show, touch }: { s: SessionSummary; picked: boolean; show: boolean; touch: boolean }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={picked}
      aria-label={`Select ${s.title}`}
      tabIndex={show ? 0 : -1}
      // Its own press: not the row's (open it, or pick it up to drag), and not the drawer's (a tap on a button closes it).
      onPointerDown={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        toggleRow(s.key);
      }}
      className={cx(
        'absolute -inset-1.5 flex items-center justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-accent/50',
        show ? 'opacity-100' : cx('pointer-events-none opacity-0', !touch && 'group-hover/ico:pointer-events-auto group-hover/ico:opacity-100'),
      )}
    >
      <span className={cx('flex h-[15px] w-[15px] items-center justify-center rounded-[4px] border transition-colors', picked ? 'border-accent bg-accent text-white' : 'border-fg-3 bg-bg-1 hover:border-fg-2')}>
        {picked && <Check size={11} strokeWidth={3} />}
      </span>
    </button>
  );
}

/**
 * What a row shows; also the floating copy while it is dragged. Two lines: the title, then the agent it started as
 * (unless the usual one: useRowAgent), and what it is doing, or the folder and when it was last active. In a space's
 * or a folder's group, which names the folder, one line: the title, then the time; a session that is doing something
 * (saysDoing) or names its agent keeps the second line there, so what it is doing always shows under its title.
 */
const RowBody = memo(function RowBody({
  s,
  active,
  home,
  renaming,
  onRename,
  onMore,
  menuOpen,
  touch,
  lifted,
  place,
  inPinned,
  selectable,
}: Pick<RowProps, 's' | 'active' | 'home' | 'place' | 'inPinned'> & {
  /** A row of the list itself (not a subagent's, a starting session's or the one being dragged): it can be picked with others (selection.ts). */
  selectable?: boolean;
  renaming?: boolean;
  onRename?: RowProps['onRename'];
  onMore?: RowProps['onMore'];
  menuOpen?: boolean;
  touch?: boolean;
  lifted?: boolean;
}) {
  const a = activityOf(s);
  const running = !!a;
  const reported = s.workState;
  const child = typeof s.extra?.parent === 'string';
  const wait = reported?.kind === 'waiting-dependency' || (child && reported?.kind === 'waiting-person') ? reported : undefined;
  const childState = child && (reported?.kind === 'idle' || reported?.kind === 'done' || reported?.kind === 'stopped' || reported?.kind === 'failed') ? reported.kind : undefined;
  // What it is doing (lib/activity.ts): the line cross-fades when its kind changes, not its words.
  const line = a ? statusLine(s, { confidential: isConfidential(s.extra) }) : null;
  const agent = useRowAgent(s);
  const oneLine = place && !agent && !saysDoing(s);
  const picked = useSelection((x) => !!selectable && x.keys.includes(s.key));
  const picking = useSelection((x) => !!selectable && x.keys.length > 0);
  // A turn finished since the session was last looked at.
  const unread = !active && !wait && unreadOf(s) && !(a && (isWorking(a) || a.status === 'waiting'));
  // A folder renamed anywhere shows its new name at once.
  useFolderNames((x) => x.mine);
  const where = folderName(s.cwd, home);
  // On a computer the ⋯ shows over the row's end while the pointer is on the row, or while its menu is open.
  const overlay = !!onMore && !touch && !renaming;
  const fade = overlay && (menuOpen ? FADE : HOVER_FADE);
  const title =
    renaming && onRename ? (
      <RenameInput s={s} onDone={() => onRename(null)} />
    ) : (
      <span
        onDoubleClick={(e) => {
          e.stopPropagation();
          onRename?.(s.key);
        }}
        className={cx('min-w-0 flex-1 truncate text-[13.5px]', active || unread ? 'font-[550] text-fg' : 'font-[450] text-fg-2')}
        translate="no"
      >
        <TitleText title={s.title} />
      </span>
    );
  const marks = !renaming && (
    <>
      {isConfidential(s.extra) && (
        <span title="Confidential: only models on this computer, nothing leaves it" className="shrink-0">
          <Lock size={11} className="text-ok" />
        </span>
      )}
      {unread && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" title="Finished since you last looked" />}
      {s.notify && (
        <span
          data-i18n="muted"
          title={tr(`Notifications: ${levelName(s.notify.level)} ${untilText(s.notify.until)}${s.notify.from === 'project' ? ' (set for its project)' : ''}`)}
          className="shrink-0"
        >
          {s.notify.level === 'none' ? <BellOff size={11} className="text-fg-3" /> : <BellMinus size={11} className="text-fg-3" />}
        </span>
      )}
      {s.pr && <PrBadge pr={s.pr} />}
      {s.goal && (
        <span data-i18n="goal" title={markTitle(s.goal.objective, s.goal.app)} className="shrink-0">
          <Target size={11} className={s.goal.status === 'active' ? 'text-accent' : 'text-warn'} />
        </span>
      )}
      {/* In the Pinned group, which says so already, it needs no mark. */}
      {s.pinned && !inPinned && <Pin size={11} className="shrink-0 text-fg-3" />}
    </>
  );
  const more = onMore && !renaming && (
    <button
      type="button"
      aria-label="Session menu"
      title="Session menu"
      aria-haspopup="menu"
      aria-expanded={!!menuOpen}
      // Its own press: not the row's (open it, or pick it up to drag).
      onPointerDown={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        onMore(s, e.currentTarget);
      }}
      className={cx(
        'flex shrink-0 items-center justify-center rounded-lg text-fg-3 transition-colors',
        touch
          ? cx('-my-1 -mr-1.5 h-9 w-9 self-center active:bg-bg-3 active:text-fg', menuOpen && 'bg-bg-3 text-fg')
          : cx('absolute top-1/2 right-1.5 h-7 w-7 -translate-y-1/2 hover:bg-fg/10 hover:text-fg focus-visible:opacity-100', menuOpen ? 'text-fg opacity-100' : 'opacity-0 group-hover:opacity-100'),
      )}
    >
      <Ellipsis size={touch ? 17 : 15} />
    </button>
  );
  const icon = (
    <span className={cx('relative shrink-0', !oneLine && 'mt-[3px]', selectable && 'group/ico')}>
      {/* While any session is picked, every icon is a box; otherwise one turns into a box under the pointer (on a computer). */}
      <AgentIcon agent={s.agent} name={s.acpName} size={16} className={cx(selectable && (picking ? 'invisible' : !touch && 'group-hover/ico:invisible'))} />
      {selectable && <SelectBox s={s} picked={picked} show={picking} touch={!!touch} />}
      <StatusDot s={s} className={cx('absolute -right-0.5 -bottom-0.5 ring-2', active ? 'ring-bg-3' : menuOpen ? 'ring-bg-2' : 'ring-sidebar group-hover:ring-bg-2')} />
    </span>
  );
  const row = cx(
    'group relative flex w-full gap-2.5 rounded-lg px-2.5 text-left transition-colors',
    lifted ? 'bg-bg-2 shadow-lg ring-1 ring-line-2' : picked ? 'bg-accent/10 ring-1 ring-accent/40 ring-inset' : active ? 'bg-accent-soft' : menuOpen ? 'bg-bg-2' : 'hover:bg-bg-2',
  );

  if (oneLine) {
    // Ready, or stopped: the time (its dot says it is ready). Working, waiting or stopping took the second line (saysDoing).
    return (
      <span className={cx(row, 'items-center py-2')}>
        {icon}
        <span className={cx('flex min-w-0 flex-1 items-center gap-1.5', fade)}>
          {title}
          {marks}
          {!renaming && (
            <span className="ml-1 flex shrink-0 items-center gap-1 text-[12px] text-fg-3">
              {/* A worktree's branch says which copy of the folder. */}
              {s.worktree && (
                <>
                  <span className="max-w-[90px] truncate" translate="no">
                    {s.worktree.branch}
                  </span>
                  <span aria-hidden>·</span>
                </>
              )}
              <span>{timeAgo(s.updatedAt)}</span>
            </span>
          )}
        </span>
        {more}
      </span>
    );
  }

  return (
    <span className={cx(row, 'items-start py-[7px]')}>
      {icon}
      <span className={cx('@container/row min-w-0 flex-1', fade)}>
        <span className="flex items-center gap-1.5">
          {title}
          {marks}
        </span>
        <span className="mt-0.5 flex items-center gap-1 text-[12px] leading-4 text-fg-3">
          {/* The agent it works as stays put; the words after it cross-fade when the status changes: working, waiting, done, or the folder and time. */}
          {agent && <AgentTag a={agent} />}
          {wait ? <WaitReasons state={wait} compact className="flex-1" /> : childState ? (
            <span className={cx('min-w-0 truncate', childState === 'failed' && 'text-err')}>
              {childState === 'idle' ? 'Idle' : childState === 'done' ? 'Done' : childState === 'stopped' ? 'Stopped' : 'Failed'}
            </span>
          ) : <Swap id={unread && a && !isWorking(a) && !inBackground(a) ? 'done' : running ? (line?.id ?? 'running') : 'idle'}>
            {unread && a && !isWorking(a) && !inBackground(a) ? (
              <DoneLine s={s} />
            ) : running ? (
              <ActivityText s={s} className="min-w-0" row />
            ) : (
              <>
                {/* In a project's or a folder's group, which names the folder: a worktree's branch, if any, in its place. */}
                {!place ? (
                  <>
                    <span className="min-w-0 truncate" translate={translatable(where) ? undefined : 'no'}>
                      {where || '—'}
                    </span>
                    <span className="shrink-0" aria-hidden>
                      ·
                    </span>
                  </>
                ) : (
                  s.worktree && (
                    <>
                      <span className="min-w-0 truncate" translate="no">
                        {s.worktree.branch}
                      </span>
                      <span className="shrink-0" aria-hidden>
                        ·
                      </span>
                    </>
                  )
                )}
                <span className="shrink-0">{timeAgo(s.updatedAt)}</span>
              </>
            )}
          </Swap>}
          {!wait && <span className="flex-1" />}
          {!running && <DiffStat added={s.stats.linesAdded} removed={s.stats.linesRemoved} className="text-[11px] opacity-70" compact />}
        </span>
        {/* Between turns with runs or jobs left: how far the last of them is, in a bar of 2 px under the line. */}
        {!wait && line?.bar !== undefined && !(unread && a && !isWorking(a) && !inBackground(a)) && (
          <span className="block h-[2px] overflow-hidden rounded-full bg-fg/10" aria-hidden>
            <span className="block h-full rounded-full bg-busy transition-[width] duration-500" style={{ width: `${Math.min(100, Math.max(2, line.bar))}%` }} />
          </span>
        )}
      </span>
      {more}
    </span>
  );
});

interface DragBits {
  ref: (el: HTMLElement | null) => void;
  style?: CSSProperties;
  attrs: HTMLAttributes<HTMLDivElement>;
  lifted: boolean;
}

function RowShell({ s, active, home, renaming, onRename, onMenu, onMore, menuOpen, touch, eager, place, inPinned, flip, drag }: RowProps & { drag: DragBits }) {
  // One line in a project's or a folder's group, unless it says what it is doing or names its agent (RowBody).
  const oneLine = place && !useRowAgent(s) && !saysDoing(s);
  const picked = useSelection((x) => x.keys.includes(s.key));
  return (
    <div
      ref={drag.ref}
      style={drag.style}
      {...drag.attrs}
      data-flip={flip ?? s.key}
      data-select-key={s.key}
      role="button"
      aria-selected={picked}
      tabIndex={0}
      onClick={(e) => {
        if (renaming || Date.now() - lastDragEnd < 300) return;
        // Ctrl/⌘, Shift, or a tap while some are picked, pick rows; a plain click lets them go and opens the session.
        if (rowClicked(s.key, e, touch)) return;
        openSession(s.key);
      }}
      onKeyDown={(e) => {
        if (renaming) return;
        if (e.key === 'Enter') (rowClicked(s.key, {}, false), openSession(s.key));
        else if (e.key === ' ') (e.preventDefault(), toggleRow(s.key));
        else if (e.key === 'F2') onRename(s.key);
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        onMenu(s, e.currentTarget);
      }}
      className={cx(
        // Rows further down are drawn only as they come near (a long list scrolls without that work);
        // the first ones always are, or they would appear a moment late when the closed drawer opens.
        // Their stand-in is a row's exact height, so drawing one never changes the list's height (Safari
        // keeps no scroll anchor: rows above that grew as they were drawn moved what was on screen).
        'press cursor-default rounded-[10px] outline-none select-none [-webkit-touch-callout:none] focus-visible:ring-2 focus-visible:ring-accent/50',
        !eager && (oneLine ? '[contain-intrinsic-size:auto_36.25px] [content-visibility:auto]' : '[contain-intrinsic-size:auto_52.25px] [content-visibility:auto]'),
        drag.lifted && 'opacity-40',
      )}
    >
      <RowBody s={s} active={active} home={home} renaming={renaming} onRename={onRename} onMore={onMore} menuOpen={menuOpen} touch={touch} place={place} inPinned={inPinned} selectable />
    </div>
  );
}

const SortableRow = memo(function SortableRow(p: RowProps) {
  const id = p.dup ? DUP + p.s.key : p.s.key;
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id, disabled: p.renaming });
  // Renaming is of this row alone (Pinned's row of an active session has Active's beside it).
  const rename = p.onRename;
  const onRename = useCallback((k: string | null) => rename(k === null ? null : id), [rename, id]);
  return (
    <RowShell
      {...p}
      onRename={onRename}
      drag={{ ref: setNodeRef, style: { transform: CSS.Transform.toString(transform), transition }, attrs: { ...attributes, ...(listeners as HTMLAttributes<HTMLDivElement>) }, lifted: isDragging }}
    />
  );
});

/** A session still starting: it opens its page, and has no menu and no drag until it has started. */
const StartingRow = memo(function StartingRow({ s, active, home, touch, place, flip }: RowProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => go(sessionPath(s.key))}
      onKeyDown={(e) => e.key === 'Enter' && go(sessionPath(s.key))}
      data-flip={flip ?? s.key}
      className="press cursor-default rounded-[10px] outline-none select-none [-webkit-touch-callout:none] focus-visible:ring-2 focus-visible:ring-accent/50"
    >
      <RowBody s={s} active={active} home={home} touch={touch} place={place} />
    </div>
  );
});

/** A dated row: it can be dropped on Pinned to pin it, but dated groups keep their order. */
const DraggableRow = memo(function DraggableRow(p: RowProps) {
  const id = p.dup ? DUP + p.s.key : p.s.key;
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id, disabled: p.renaming });
  // Renaming is of this row alone: the list keeps the row's id, not the session's key.
  const rename = p.onRename;
  const onRename = useCallback((k: string | null) => rename(k === null ? null : id), [rename, id]);
  return <RowShell {...p} onRename={onRename} drag={{ ref: setNodeRef, attrs: { ...attributes, ...(listeners as HTMLAttributes<HTMLDivElement>) }, lifted: isDragging }} />;
});

/**
 * The Active and Pinned headings: a click (a tap) folds the section away and opens it again, as each computer keeps it.
 * Folded, it says how many sessions it holds, with a dot when one finished since you last looked.
 */
function SectionHead({ label, folded, count, unread, onFold }: { label: string; folded: boolean; count: number; unread: boolean; onFold: () => void }) {
  return (
    <button
      type="button"
      aria-expanded={!folded}
      onClick={onFold}
      data-nav-group
      className="sticky top-0 z-[1] flex w-full items-center gap-1.5 bg-sidebar px-1 pt-1.5 pb-1 text-left text-[12px] font-medium text-fg-3 hover:text-fg-2"
    >
      <ChevronRight size={12} className={cx('shrink-0 transition-transform duration-200', !folded && 'rotate-90')} />
      {label}
      {folded && <span data-nav-count className="tnum ml-0.5 font-normal">{count}</span>}
      {folded && unread && <span className="ml-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" title="Finished since you last looked" />}
    </button>
  );
}

function PinZone({ hot }: { hot: boolean }) {
  const { setNodeRef } = useDroppable({ id: PIN_ZONE });
  return (
    <div
      ref={setNodeRef}
      className={cx(
        'anim-expand mx-2 mb-3 flex h-11 items-center justify-center gap-1.5 rounded-xl border border-dashed text-[12.5px] transition-colors',
        hot ? 'border-accent/60 bg-accent/10 text-accent' : 'border-line-2 text-fg-3',
      )}
    >
      <Pin size={13} /> Drop here to pin
    </div>
  );
}

function SearchResults({ q }: { q: string }) {
  const [hits, setHits] = useState<SearchHit[] | null>(null);
  const [busy, setBusy] = useState(false);
  const home = useApp((s) => s.boot?.home);
  useEffect(() => {
    const ctl = new AbortController();
    setBusy(true);
    const t = setTimeout(() => {
      api<{ hits: SearchHit[] }>(`/api/search?q=${encodeURIComponent(q)}`, { signal: ctl.signal })
        .then((r) => setHits(r.hits))
        .catch(() => {})
        .finally(() => setBusy(false));
    }, 180);
    return () => {
      clearTimeout(t);
      ctl.abort();
    };
  }, [q]);
  if (!hits) return <div className="flex justify-center py-8 text-fg-3">{busy && <Throbber />}</div>;
  if (!hits.length) return <div className="px-3 py-8 text-center text-[13px] text-fg-3">No sessions match “{q}”.</div>;
  return (
    <div className="space-y-0.5 px-2 pb-3">
      <div className="px-2.5 pt-1 pb-1.5 text-[12px] text-fg-3">{hits.length} results</div>
      {hits.map((h) => (
        <button key={h.key + h.kind} onClick={() => openSession(h.key)} className="flex w-full items-start gap-2.5 rounded-[10px] px-2.5 py-2 text-left hover:bg-bg-2">
          <AgentIcon agent={h.agent} size={15} className="mt-[3px]" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13.5px]">{h.title}</span>
            {h.snippet ? (
              <span className="mt-0.5 line-clamp-2 text-[12.5px] text-fg-3">
                {markRuns(h.snippet).map((r, i) =>
                  r.hit ? (
                    <mark key={i} className="rounded bg-accent/20 px-0.5 text-fg">
                      {r.text}
                    </mark>
                  ) : (
                    <span key={i}>{r.text}</span>
                  ),
                )}
              </span>
            ) : (
              <span className="mt-0.5 block truncate text-[12px] text-fg-3">
                {folderName(h.cwd, home)} · {timeAgo(h.updatedAt)}
              </span>
            )}
          </span>
        </button>
      ))}
    </div>
  );
}

/** A turn finished since the session was last looked at; a session whose notifications are on Only when it needs me or None has no unread dot. */
export const unreadOf = (s: SessionSummary) => !s.notify && !!s.doneAt && s.doneAt > (s.seenAt ?? 0);
/** Space and folder groups showing all their sessions, kept while the list redraws. */
const shownWhole = new Set<string>();

/** What picks a space's or a folder's group up: its heading. */
interface PlaceHandle {
  ref: (el: HTMLElement | null) => void;
  attrs: HTMLAttributes<HTMLButtonElement>;
}

/** A folder's name, changed from a session's menu: what the app calls the folder, here and on every device. */
function FolderNameDialog({ dir, home, onClose }: { dir: string; home?: string; onClose: () => void }) {
  const own = basename(dir) || '/';
  const [v, setV] = useState(() => givenName(dir) ?? '');
  const save = () => {
    renameFolder(dir, v);
    onClose();
  };
  return (
    <Dialog
      open
      onClose={onClose}
      title="Rename folder"
      width={420}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={save}>
            Save
          </Button>
        </>
      }
    >
      <div className="space-y-2">
        <input
          autoFocus
          value={v}
          maxLength={80}
          aria-label="Folder name"
          placeholder={own}
          onChange={(e) => setV(e.target.value)}
          onFocus={(e) => e.currentTarget.select()}
          onKeyDown={(e) => e.key === 'Enter' && save()}
          className="h-9 w-full rounded-lg border border-line bg-bg-1 px-3 text-[14px] text-fg outline-none focus:border-accent/60"
        />
        <p className="text-[12.5px] text-fg-3">
          <span translate="no">{tildify(dir, home)}</span>
          <br />
          The sidebar and the folder menus show this name, on every device. Leave it empty for the folder's own.
        </p>
      </div>
    </Dialog>
  );
}

/** Renames a project (its name for everyone) or a folder (what the app calls it here, on every device). */
function renamePlace(g: SessionGroup, name: string) {
  const n = name.trim();
  if (g.box) {
    if (n && n !== g.box.name) renameSessionFolder(g.box.id, n).catch(toastError);
  } else if (g.space) {
    if (!n || n === g.space.name) return;
    patch(`/api/projects/${enc(g.space.id)}`, { name: n })
      .then(() => loadSpaces())
      .catch(toastError);
  } else if (g.path && n !== g.label) renameFolder(g.path, n);
}

/** The heading's name being changed in place: Enter keeps it, Escape leaves it. An empty one gives a folder its own back. */
function PlaceRename({ g, onDone }: { g: SessionGroup; onDone: () => void }) {
  const [v, setV] = useState(g.label);
  const done = useRef(false);
  const finish = (save: boolean) => {
    if (done.current) return;
    done.current = true;
    onDone();
    if (save) renamePlace(g, v);
  };
  const stop = (e: { stopPropagation: () => void }) => e.stopPropagation();
  return (
    <div className="flex h-7 min-w-0 flex-1 items-center gap-2 pr-2.5 pl-6 max-md:h-8">
      <span className="flex w-[15px] shrink-0 justify-center">{g.space && !g.box ? <SpaceMark s={g.space} size={14} /> : <Folder size={14} className="text-fg-3" />}</span>
      <input
        autoFocus
        value={v}
        maxLength={g.box ? 60 : 80}
        aria-label={g.space && !g.box ? 'Project name' : 'Folder name'}
        placeholder={g.path ? basename(g.path) : undefined}
        onChange={(e) => setV(e.target.value)}
        onFocus={(e) => e.currentTarget.select()}
        onBlur={() => finish(true)}
        onKeyDown={(e) => {
          e.stopPropagation();
          if (e.key === 'Enter') finish(true);
          else if (e.key === 'Escape') finish(false);
        }}
        onClick={stop}
        onMouseDown={stop}
        onTouchStart={stop}
        onPointerDown={stop}
        className="h-6 min-w-0 flex-1 rounded-md border border-accent/60 bg-bg-1 px-1.5 text-[13px] font-medium text-fg outline-none"
      />
    </div>
  );
}

/** The agent a folder's sessions came from, and the account they are in when it is one added in Settings → Accounts: "Claude Code (Work)". */
function sourceName(f: FolderSource, accounts?: AgentAccount[]) {
  const account = f.account ? accounts?.find((a) => a.id === f.account)?.name : undefined;
  return account ? `${agentName(f.agent)} (${account})` : agentName(f.agent);
}

/** Where a folder's sessions came from, for its tooltips: one line for each agent ("From Codex: VS Code, Terminal"). */
function sourceLines(from: FolderSource[], accounts?: AgentAccount[]) {
  const lines = from.map((f) => (f.apps.length ? `From ${sourceName(f, accounts)}: ${f.apps.join(', ')}` : sourceName(f, accounts)));
  return ['Started outside Hydor', ...lines].join('\n');
}

type FoldFromHeading = (trigger: HTMLButtonElement, animate?: boolean) => void;

/**
 * A space's or a folder's heading, which drags it to another place among them; its pen starts a new session there, and
 * its ⋯ (or a right-click) renames it. A project's name (with its mark) opens its details in a window, on a phone as on
 * a computer, and the arrow beside it folds its sessions away; a folder's name folds it (a double-click renames it),
 * and its ⋯ can make it a project. A folder whose work began outside Hydor shows the marks of the agents its sessions
 * came from after its name, and its tooltip and ⋯ say which apps they were started in.
 */
function PlaceHead({ g, folded, home, onFold, handle, lifted, touch, hot }: { g: SessionGroup; folded: boolean; home?: string; onFold?: FoldFromHeading; handle?: PlaceHandle; lifted?: boolean; touch?: boolean; hot?: boolean }) {
  const canAgents = useCanUseAgents();
  // A project's heading takes a session dropped on it (not the copy that follows the pointer).
  const { setNodeRef: dropRef } = useDroppable({ id: PROJ + (g.space?.id ?? ''), disabled: !g.space || !!lifted });
  const unread = folded && groupItems(g).some(unreadOf);
  const [renaming, setRenaming] = useState(false);
  const [menu, setMenu] = useState(false);
  /** The project's menu shows its notification choices. */
  const [notifying, setNotifying] = useState(false);
  // A folder being made a project (its dialog).
  const [making, setMaking] = useState(false);
  const more = useRef<HTMLButtonElement>(null);
  // A folder you named: its own name can come back.
  const mine = useFolderNames((x) => (g.path ? x.mine[g.path] : undefined));
  const accounts = useApp((x) => x.boot?.accounts);
  const from = g.from && sourceLines(g.from, accounts);
  // A project's details: its name opens them (the drawer closes on a phone, the window takes the screen).
  const details = (sp: Space) => {
    useUI.getState().set({ drawerOpen: false });
    openProject(sp.id);
  };
  const project = g.space;
  const shown = <span className="flex w-[15px] shrink-0 justify-center">{project ? <SpaceMark s={project} size={14} /> : <Folder size={14} className="text-fg-3" />}</span>;
  const chevron = <ChevronRight data-fold-chevron="" size={12} className={cx('shrink-0 text-fg-3', !folded && 'rotate-90')} />;
  return (
    <div
      ref={dropRef}
      data-tip="groups"
      data-fold-heading=""
      className={cx('group/head relative flex items-center py-0.5', lifted ? 'rounded-lg bg-bg-2 shadow-lg ring-1 ring-line-2' : cx('sticky top-0 z-[1] transition-colors', hot ? 'rounded-lg bg-bg-2 ring-1 ring-accent/60 ring-inset' : 'bg-sidebar'))}
    >
      {renaming ? (
        <PlaceRename g={g} onDone={() => setRenaming(false)} />
      ) : (
        // The arrow first, as on every heading of the list; then the mark and the name; how many it holds at the end.
        <div className={cx('flex min-w-0 flex-1 items-center', !touch && !lifted && (menu ? HEAD_FADE_ON : HEAD_FADE))}>
          {/* A project's arrow folds its sessions away (its name opens its details). */}
          {project && (
            <button
              type="button"
              aria-expanded={!folded}
              aria-label={folded ? tr(`Show the sessions of ${project.name}`) : tr(`Hide the sessions of ${project.name}`)}
              title={folded ? 'Show its sessions' : 'Hide its sessions'}
              onClick={(e) => (e.stopPropagation(), onFold?.(e.currentTarget))}
              className="flex h-7 w-5 shrink-0 items-center justify-center rounded-md hover:bg-bg-2 max-md:h-8 max-md:w-6"
            >
              {chevron}
            </button>
          )}
          <button
            type="button"
            ref={handle?.ref}
            {...handle?.attrs}
            {...(project ? { 'aria-haspopup': 'dialog' as const } : { 'aria-expanded': !folded })}
            title={project ? tr(`${project.name}: its details, sessions, files and memory, in ${tildify(project.folder, home)}`) : from ? `${tildify(g.path, home)}\n${from}` : tildify(g.path, home)}
            onClick={(e) => {
              // On a phone a tap on a button in the list closes the drawer (it opened a session); a folder's stays.
              e.stopPropagation();
              // A drop ends with a click on the heading under the pointer.
              if (Date.now() - lastDragEnd < 300) return;
              if (project) return details(project);
              // The second click of a double-click renames instead (the first one folded it: it opens again).
              if (e.detail === 2) {
                onFold?.(e.currentTarget, false);
                setRenaming(true);
                return;
              }
              onFold?.(e.currentTarget);
            }}
            onContextMenu={(e) => {
              if (lifted) return;
              e.preventDefault();
              setMenu(true);
            }}
            className={cx(
              'flex h-7 min-w-0 items-center rounded-lg pr-2 text-left text-[13px] font-medium text-fg-2 transition-colors select-none [-webkit-touch-callout:none] hover:bg-bg-2 hover:text-fg max-md:h-8 md:h-8 md:text-[13.5px]',
              project ? 'cursor-pointer gap-2 pl-1' : 'flex-1 cursor-default',
            )}
          >
            {!project && <span className="mr-1 flex w-5 shrink-0 justify-center max-md:w-6">{chevron}</span>}
            {shown}
            <span className={cx('flex min-w-0 items-center gap-1.5', !project && 'ml-2')}>
              <span className="min-w-0 truncate" translate={translatable(g.label) ? undefined : 'no'}>
                {g.label}
              </span>
              {projectNotify(project) && (
                <span data-i18n="muted" title={tr(`Notifications: ${levelName(projectNotify(project)!.level)} ${untilText(projectNotify(project)!.until)}`)} className="shrink-0">
                  {projectNotify(project)!.level === 'none' ? <BellOff size={11} className="text-fg-3" /> : <BellMinus size={11} className="text-fg-3" />}
                </span>
              )}
              {g.from && (
                <span className="flex shrink-0 items-center gap-0.5" title={from}>
                  {[...new Set(g.from.map((f) => f.agent))].map((a) => (
                    <AgentIcon key={a} agent={a} size={12} />
                  ))}
                </span>
              )}
              {unread && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" title="Finished since you last looked" />}
            </span>
          </button>
          <span className="min-w-0 flex-1" />
          {folded && <span data-nav-count className="tnum mr-2.5 ml-1 shrink-0 text-[11.5px] text-fg-3">{groupCount(g)}</span>}
        </div>
      )}
      {!lifted && !renaming && (
        <>
          {/* Over the heading's end while the pointer is on it (or the keyboard is in it); always there on touch screens. */}
          <div className={cx('flex shrink-0 items-center', !touch && cx('absolute top-1/2 right-0.5 -translate-y-1/2 transition-opacity', menu ? 'opacity-100' : 'opacity-0 group-hover/head:opacity-100 group-has-[:focus-visible]/head:opacity-100'))}>
            <IconButton ref={more} size="sm" label={`More for “${g.label}”`} active={menu} onClick={(e) => (e.stopPropagation(), setMenu(true))}>
              <Ellipsis size={13} />
            </IconButton>
            {canAgents && <IconButton size="sm" label={`New session in ${g.label}`} onClick={() => (g.space ? startInSpace(g.space) : newSessionIn(g.path!))}>
              <SquarePen size={13} />
            </IconButton>}
          </div>
          <Popover anchor={more} open={menu} onClose={() => (setMenu(false), setNotifying(false))} width={notifying ? 240 : 210} align="end">
            {notifying && project && (
              <NotifyItems
                now={projectNotify(project)}
                onBack={() => setNotifying(false)}
                onPick={(c) => {
                  void setProjectNotify(project, c);
                  setMenu(false);
                  setNotifying(false);
                }}
              />
            )}
            {!notifying && g.from && (
              <>
                <MenuLabel>Started outside Hydor</MenuLabel>
                {g.from.map((f) => (
                  <div key={`${f.agent}:${f.account ?? ''}`} className="flex gap-2.5 px-2.5 pb-1.5 text-[12.5px] leading-[17px]">
                    <span className="flex h-[17px] w-4 shrink-0 items-center justify-center">
                      <AgentIcon agent={f.agent} size={13} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-fg-2" translate="no">
                        {sourceName(f, accounts)}
                      </span>
                      {f.apps.length > 0 && <span className="block text-fg-3">{f.apps.join(' · ')}</span>}
                    </span>
                  </div>
                ))}
                <MenuSep />
              </>
            )}
            {!notifying && g.space && (
              <MenuItem icon={<Info size={14} />} onClick={() => (setMenu(false), details(g.space!))}>
                Project details
              </MenuItem>
            )}
            {!notifying && (
              <MenuItem icon={<Pencil size={14} />} onClick={() => (setMenu(false), setRenaming(true))}>
                Rename
              </MenuItem>
            )}
            {!notifying && g.space && (
              <MenuItem icon={<FolderPlus size={14} />} onClick={() => (setMenu(false), openNewFolder({ space: g.space }))}>
                New folder
              </MenuItem>
            )}
            {!notifying && g.space && (
              <MenuItem
                icon={projectNotify(g.space)?.level === 'none' ? <BellOff size={14} /> : projectNotify(g.space) ? <BellMinus size={14} /> : <Bell size={14} />}
                submenu
                onClick={() => setNotifying(true)}
              >
                Notifications
              </MenuItem>
            )}
            {!notifying && mine && (
              <MenuItem icon={<RotateCcw size={14} />} onClick={() => (setMenu(false), renameFolder(g.path!, ''))}>
                Use the folder's own name
              </MenuItem>
            )}
            {!notifying && !g.space && (
              <MenuItem icon={<Boxes size={14} />} onClick={() => (setMenu(false), setMaking(true))}>
                Make it a project
              </MenuItem>
            )}
            {!notifying && !g.space && (
              <MenuItem icon={<FolderOpen size={14} />} onClick={() => (setMenu(false), go(filePath(g.path!)))}>
                Open in Files
              </MenuItem>
            )}
          </Popover>
          {/* Only while it is asked for: each folder's heading has one, and the dialog looks up suggestions as it mounts. */}
          {!g.space && making && <NewSpaceDialog open folder={g.path} onClose={() => setMaking(false)} onMade={details} />}
        </>
      )}
    </div>
  );
}

/**
 * A folder you made for sessions: its heading folds it (a double-click renames it), takes a session dropped on it, and
 * its ⋯ (or a right-click) renames or deletes it. Deleted, its sessions stay in the list.
 */
function BoxHead({ g, folded, hot, touch, onFold }: { g: SessionGroup; folded: boolean; hot: boolean; touch: boolean; onFold: FoldFromHeading }) {
  const canAgents = useCanUseAgents();
  const { setNodeRef } = useDroppable({ id: g.id });
  const [renaming, setRenaming] = useState(false);
  const [menu, setMenu] = useState(false);
  const more = useRef<HTMLButtonElement>(null);
  const [confirm, confirmNode] = useConfirm();
  const unread = folded && g.items.some(unreadOf);
  const remove = async () => {
    // An empty one goes without asking.
    if (g.items.length && !(await confirm({ title: tr(`Delete the folder ${g.label}?`), body: 'Its sessions stay: they go back to where they were in the list.', confirm: 'Delete', danger: true }))) return;
    deleteSessionFolder(g.box!.id).catch(toastError);
  };
  return (
    <div ref={setNodeRef} data-fold-heading="" className={cx('group/head relative flex items-center rounded-lg py-0.5 transition-colors', hot && 'bg-accent/10 ring-1 ring-accent/50 ring-inset')}>
      {renaming ? (
        <PlaceRename g={g} onDone={() => setRenaming(false)} />
      ) : (
        <div className={cx('flex min-w-0 flex-1 items-center', !touch && (menu ? HEAD_FADE_ON : HEAD_FADE))}>
          <button
            type="button"
            aria-expanded={!folded}
            title={g.space ? tr(`A folder in ${g.space.name}`) : 'A folder for sessions'}
            onClick={(e) => {
              e.stopPropagation();
              if (Date.now() - lastDragEnd < 300) return;
              // The second click of a double-click renames instead (the first one folded it: it opens again).
              if (e.detail === 2) {
                onFold(e.currentTarget, false);
                setRenaming(true);
                return;
              }
              onFold(e.currentTarget);
            }}
            onContextMenu={(e) => {
              e.preventDefault();
              setMenu(true);
            }}
            className="flex h-7 min-w-0 flex-1 cursor-default items-center rounded-lg pr-2 text-left text-[13px] font-medium text-fg-2 transition-colors select-none [-webkit-touch-callout:none] hover:bg-bg-2 hover:text-fg max-md:h-8 md:h-8 md:text-[13.5px]"
          >
            <span className="mr-1 flex w-5 shrink-0 justify-center max-md:w-6">
              <ChevronRight data-fold-chevron="" size={12} className={cx('shrink-0 text-fg-3', !folded && 'rotate-90')} />
            </span>
            <span className="flex w-[15px] shrink-0 justify-center text-fg-3">{folded ? <Folder size={14} /> : <FolderOpen size={14} />}</span>
            <span className="ml-2 min-w-0 truncate" translate="no">
              {g.label}
            </span>
            {unread && <span className="ml-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" title="Finished since you last looked" />}
          </button>
          {folded && <span data-nav-count className="tnum mr-2.5 ml-1 shrink-0 text-[11.5px] text-fg-3">{g.items.length}</span>}
        </div>
      )}
      {!renaming && (
        <div className={cx('flex shrink-0 items-center', !touch && cx('absolute top-1/2 right-0.5 -translate-y-1/2 transition-opacity', menu ? 'opacity-100' : 'opacity-0 group-hover/head:opacity-100 group-has-[:focus-visible]/head:opacity-100'))}>
          <IconButton ref={more} size="sm" label={`More for “${g.label}”`} active={menu} onClick={(e) => (e.stopPropagation(), setMenu(true))}>
            <Ellipsis size={13} />
          </IconButton>
          {canAgents && <IconButton size="sm" label={`New session in ${g.label}`} onClick={() => startInFolder(g.box!)}>
            <SquarePen size={13} />
          </IconButton>}
        </div>
      )}
      <Popover anchor={more} open={menu} onClose={() => setMenu(false)} width={190} align="end">
        {canAgents && <MenuItem icon={<SquarePen size={14} />} onClick={() => (setMenu(false), startInFolder(g.box!))}>
          New session
        </MenuItem>}
        <MenuItem icon={<Pencil size={14} />} onClick={() => (setMenu(false), setRenaming(true))}>
          Rename
        </MenuItem>
        <MenuSep />
        <MenuItem danger icon={<Trash2 size={14} />} onClick={() => (setMenu(false), void remove())}>
          Delete folder
        </MenuItem>
      </Popover>
      {confirmNode}
    </div>
  );
}

/**
 * A session's menu, on Move to folder: the folders it can go in (its project's, or those outside any project for a
 * session in none), the one it is in ticked, taking it out again, and a new one made for it.
 */
function FolderItems({ s, onDone }: { s: SessionSummary; onDone: () => void }) {
  const spaces = useSpaces();
  const folders = useSessionFolders();
  const sid = sessionSpaceId(s);
  const space = sid ? spaces?.find((x) => x.id === sid) : undefined;
  const here = folders.filter((f) => (f.space ?? null) === (space?.id ?? null)).sort(byName);
  const cur = here.find((f) => f.id === sessionFolderId(s));
  return (
    <>
      <MenuLabel>{space ? tr(`Folders in ${space.name}`) : 'Move to folder'}</MenuLabel>
      {here.map((f) => (
        <MenuItem key={f.id} icon={<Folder size={14} />} checked={f.id === cur?.id} onClick={() => (f.id !== cur?.id && moveToFolder(s, f.id), onDone())}>
          <span translate="no">{f.name}</span>
        </MenuItem>
      ))}
      {!here.length && <div className="px-2.5 pb-1.5 text-[12.5px] text-fg-3">No folders yet.</div>}
      {cur && (
        <MenuItem icon={<FolderOutput size={14} />} onClick={() => (moveToFolder(s, null), onDone())}>
          Take out of the folder
        </MenuItem>
      )}
      <MenuSep />
      <MenuItem icon={<FolderPlus size={14} />} onClick={() => (onDone(), openNewFolder({ space, moving: s }))}>
        New folder…
      </MenuItem>
    </>
  );
}

/**
 * A session's menu, on Move to project: the projects, the session's own ticked (a search box past a few, as the
 * project pickers have), and No project. Only its project changes: it keeps working in its folder.
 */
function ProjectItems({ s, onDone }: { s: SessionSummary; onDone: () => void }) {
  const spaces = useSpaces();
  const [q, setQ] = useState('');
  const list = spaces ?? [];
  const own = sessionSpaceId(s);
  const cur = own && list.some((x) => x.id === own) ? own : null;
  const low = q.trim().toLowerCase();
  const shown = list.filter((x) => !low || x.name.toLowerCase().includes(low));
  const pick = (id: string | null) => (id !== cur && moveToProject(s, id), onDone());
  return (
    <>
      <MenuLabel>Move to project</MenuLabel>
      {list.length > FIND_PAST && (
        <label className="mx-1 mb-1 flex h-8 items-center gap-2 rounded-lg bg-bg-2 px-2.5">
          <Search size={13} className="shrink-0 text-fg-3" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a project" className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-fg-3" />
        </label>
      )}
      <div className={cx(list.length > FIND_PAST && 'max-h-[260px] overflow-y-auto')}>
        {shown.map((x) => (
          <MenuItem key={x.id} icon={<SpaceMark s={x} size={16} />} checked={x.id === cur} onClick={() => pick(x.id)}>
            <span translate="no">{x.name}</span>
          </MenuItem>
        ))}
        {!shown.length && <div className="px-3 py-2 text-[12.5px] text-fg-3">No project’s name has that in it</div>}
      </div>
      <MenuSep />
      <MenuItem icon={<Ban size={15} />} checked={cur === null} onClick={() => pick(null)}>
        No project
      </MenuItem>
      <div className="px-2.5 pt-1 pb-1.5 text-[12px] leading-4 text-fg-3">It keeps working in its folder: only its project changes.</div>
    </>
  );
}

/** The Folders and Projects headings: a click folds the section, and the + beside it makes one (always in sight: it is how they are made). */
function ListHead({ label, folded, onFold, tip, action, first }: { label: string; folded: boolean; onFold: () => void; tip?: TipId; action: ReactNode; first: boolean }) {
  return (
    <div className={cx('flex items-center pr-2', !first && 'mt-2')}>
      <button type="button" data-nav-group data-tip={tip} aria-expanded={!folded} onClick={onFold} className="flex min-w-0 flex-1 items-center gap-1.5 px-3 pt-1.5 pb-1 text-left text-[12px] font-medium text-fg-3 hover:text-fg-2">
        <ChevronRight size={12} className={cx('shrink-0 transition-transform duration-200', !folded && 'rotate-90')} />
        {label}
      </button>
      {action}
    </div>
  );
}

/** A space's or a folder's group, which its heading drags to another place among the others. */
function SortablePlace({ id, className, children }: { id: string; className?: string; children: (handle: PlaceHandle) => ReactNode }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id: PLACE + id });
  return (
    <div ref={setNodeRef} data-place={id} style={{ transform: CSS.Translate.toString(transform), transition }} className={cx(className, isDragging && 'opacity-40')}>
      {children({ ref: setActivatorNodeRef, attrs: { ...attributes, ...(listeners as HTMLAttributes<HTMLButtonElement>) } })}
    </div>
  );
}

/**
 * Sessions grouped Pinned, Active, then by space and by folder (./groups.ts), the rest by day; a search
 * query shows matching sessions instead. Active and Pinned keep the order you drag them into; a session
 * from the other groups dropped on Pinned is pinned there. A space's or a folder's group shows its newest
 * few until asked for more, and folds away from its heading. Double-click a title (or F2, or right-click →
 * Rename) to rename it.
 */
export function SessionList({ query }: { query: string }) {
  const { byKey, order, loaded } = useSessions();
  // Sessions sent from the start page and still starting: listed at once.
  const startingById = useStarting((x) => x.byId);
  const standIns = useMemo(() => startingRows(startingById, byKey), [startingById, byKey]);
  const filter = useUI((s) => s.agentFilter);
  const agentFilter = useUI((s) => s.assistantFilter);
  const spaceFilter = useUI((s) => s.spaceFilter);
  // The agents, which the rows name (loaded once, kept current).
  useAssistantsState();
  const home = useApp((s) => s.boot?.home);
  const [, params] = useRoute('/s/:key');
  const activeKey = params?.key ? decodeURIComponent(params.key) : null;
  const coarse = useMediaQuery('(pointer: coarse)');
  const [renaming, setRenaming] = useState<string | null>(null);
  const [menu, setMenu] = useState<SessionSummary | null>(null);
  const [snoozing, setSnoozing] = useState(false);
  /** The session's menu shows its notification choices. */
  const [notifying, setNotifying] = useState(false);
  /** The session's menu shows the folders it can go in. */
  const [moving, setMoving] = useState(false);
  /** The session's menu shows the projects it can go to. */
  const [projecting, setProjecting] = useState(false);
  /** The folder whose name is being changed from a session's menu. */
  const [namingFolder, setNamingFolder] = useState<string | null>(null);
  // The + on the Projects heading: its menu, and the dialog for a new project or a group of them.
  const newMore = useRef<HTMLButtonElement>(null);
  const [newMenu, setNewMenu] = useState(false);
  const [newSpace, setNewSpace] = useState<false | 'space' | 'group'>(false);
  const menuAnchor = useRef<HTMLElement | null>(null);
  /** Opened by a row's ⋯ (it lines up with the button's end), or by a right-click on the row (under its start). */
  const [menuByButton, setMenuByButton] = useState(false);
  const [dragKey, setDragKey] = useState<string | null>(null);
  // A space's or a folder's group being dragged (its id): meanwhile they all show as their headings alone.
  const [dragPlace, setDragPlace] = useState<string | null>(null);
  const [overGroup, setOverGroup] = useState<string | null>(null);
  const [confirm, confirmNode] = useConfirm();
  const sensors = useSensors(useSensor(MouseSensor, MOUSE_DRAG), useSensor(AreaTouchSensor, TOUCH_DRAG));
  // Spaces and the folders you picked have groups of their own; how you fold them is kept for this machine.
  const byFolder = useUI((s) => s.groupByFolder);
  const hideScheduledRunsInActive = useUI((s) => s.hideScheduledRunsInActive);
  const folds = useUI((s) => s.groupFolds);
  const sectionFolds = useUI((s) => s.sidebarSectionFolds);
  const motion = useUI((s) => s.motion);
  const { toggle: toggleFold, stop: stopFold, isMoving: foldMoving } = useFoldMotion();
  useLayoutEffect(stopFold, [stopFold, folds, sectionFolds, dragKey, dragPlace, activeKey, filter, agentFilter, spaceFilter, byFolder, motion, coarse, query]);
  const previousFoldLayout = useRef({ folds, dragPlace });
  const groupFoldChanged = previousFoldLayout.current.folds !== folds || previousFoldLayout.current.dragPlace !== dragPlace;
  useLayoutEffect(() => {
    previousFoldLayout.current = { folds, dragPlace };
  }, [folds, dragPlace]);
  // Group disclosures already move the list in layout. FLIP still handles row moves and sorting.
  const flip = useFlip(!!dragKey || !!dragPlace || groupFoldChanged, loaded, foldMoving);
  const listRef = useCallback((el: HTMLElement | null) => {
    flip(el);
    return touchDragArea(el);
  }, [flip]);

  // Child sessions sit under their parent (folded), when it is listed too, and so do a program's own subagents (they
  // are never listed on their own).
  const shown = (s: SessionSummary) => (filter === 'all' || programOf(s) === filter) && (!agentFilter || s.extra?.assistant === agentFilter) && (!spaceFilter || s.extra?.space === spaceFilter);
  const nest = useMemo(() => nestChildren(byKey, (s) => !s.archived && shown(s)), [byKey, filter, agentFilter, spaceFilter]);
  const { root: activeRoot, openPath } = ancestorPath(activeKey, nest.parentByChild);
  // Top-level sections are independent of the project and folder folds inside them.
  const foldSection = (section: 'active' | 'pinned' | 'folders' | 'projects') => {
    const current = useUI.getState().sidebarSectionFolds;
    useUI.getState().set({ sidebarSectionFolds: { ...current, [section]: !current?.[section] } });
  };
  const spaces = useSpaces();
  // The folders you made for sessions: outside any project, and inside each.
  const folders = useSessionFolders();
  const defaultCwd = useApp((s) => s.boot?.defaultCwd);
  const autoFolders = useApp((s) => s.boot?.autoFolders);
  const unpicked = useMemo(() => unpickedFolders(home, defaultCwd, autoFolders), [home, defaultCwd, autoFolders]);
  // Names for folders: yours (kept for every device) over Codex projects'.
  const codexNames = useApp((s) => s.boot?.folderNames);
  // Where each folder's work began, from the server, which knows sessions the list has not loaded.
  const origins = useApp((s) => s.boot?.folderOrigins);
  const myNames = useFolderNames((s) => s.mine);
  const folderNames = useMemo(() => namedFolders(myNames), [myNames, codexNames]);
  const [, redraw] = useState(0);
  const [groupTime, setGroupTime] = useState(Date.now);
  // The order you dragged the spaces' and folders' groups into, the same on every device.
  const places = useToolOrder((s) => s.places);

  const groups = useMemo(() => {
    const listed = [...standIns, ...order.map((k) => byKey[k])].filter((s): s is SessionSummary => !!s && !s.archived && !s.subagentOf && shown(s) && !nest.under.has(s.key));
    // The list showing one space: its sessions go by day.
    const out = groupSessions(listed, { now: new Date(), byFolder: byFolder && !spaceFilter, hideScheduledRunsInActive, spaces, unpicked, places, names: folderNames, origins, folders });
    const snz = out.find((g) => g.kind === 'snoozed');
    if (snz) snz.items.sort((a, b) => (a.snoozedUntil ?? 0) - (b.snoozedUntil ?? 0));
    const act = out.find((g) => g.kind === 'active');
    const inActive = new Set(act?.items.map((s) => s.key) ?? []);
    pruneActive(inActive);
    if (act) act.items = byManualOrder(act.items, sortActive);
    const pin = out.find((g) => g.kind === 'pinned');
    if (pin) pin.items = byManualOrder(pin.items, (l) => l);
    // The ids its rows drag by: a session still starting cannot be dragged, so it is in no group's order, and Pinned's
    // row of an active session has an id of its own (DUP).
    for (const g of out) g.keys = g.items.filter((s) => !isStartingKey(s.key)).map((s) => (g.kind === 'pinned' && inActive.has(s.key) ? DUP + s.key : s.key));
    return out;
  }, [standIns, byKey, order, filter, agentFilter, spaceFilter, nest, byFolder, hideScheduledRunsInActive, spaces, unpicked, places, groupTime, folderNames, origins, folders]);

  // Move sessions out of Active even when no new session events arrive.
  useEffect(() => {
    const active = groups.find((g) => g.kind === 'active');
    // Scheduled resumes stay Active until the server clears them, even if their reset time passes; sessions with
    // background tasks stay while those run (their end changes the session, which groups the list again).
    const expiring = active?.items.filter((s) => s.resumeAt == null && !hasBackgroundWork(s)) ?? [];
    if (!expiring.length) return;
    const expiresAt = Math.min(...expiring.map((s) => lastActivityAt(s) + ACTIVE_MS));
    const timer = setTimeout(() => setGroupTime(Date.now()), Math.max(1, expiresAt - Date.now()));
    return () => clearTimeout(timer);
  }, [groups]);

  // An active session shows in Active and in Pinned or its place too (groups.ts): the sessions with two rows.
  const dupKeys = useMemo(() => {
    const out = new Set<string>();
    const act = groups.find((g) => g.kind === 'active');
    if (!act) return out;
    const keys = new Set(act.items.map((s) => s.key));
    for (const g of groups) if (g.kind === 'pinned' || g.kind === 'box' || isPlace(g)) for (const s of groupItems(g)) if (keys.has(s.key)) out.add(s.key);
    return out;
  }, [groups]);
  // The group of each row by its id for dragging: a session's key, but `dup:<key>` for its row in Pinned or its place
  // while it is in Active too.
  const groupOf = useMemo(() => {
    const m = new Map<string, 'active' | 'pinned' | 'dated'>();
    for (const g of groups) for (const s of groupItems(g)) m.set(g.kind === 'active' || !dupKeys.has(s.key) ? s.key : DUP + s.key, g.kind === 'active' || g.kind === 'pinned' ? g.kind : 'dated');
    return m;
  }, [groups, dupKeys]);
  /** The ids Active's or Pinned's rows drag by, top to bottom. */
  const keysOf = (kind: 'active' | 'pinned') => groups.find((g) => g.kind === kind)?.keys ?? [];
  /** Folds a group or opens it; the 200 changed last are kept. */
  const fold = (g: SessionGroup, trigger: HTMLButtonElement, animate = true) => {
    if (dragPlace || Date.now() - lastDragEnd < 300) return;
    const all = useUI.getState().groupFolds;
    const shut = isFolded(g, all);
    const { [g.id]: _, ...rest } = all;
    toggleFold(trigger, !shut, animate && !dragKey, () => {
      useUI.getState().set({ groupFolds: { ...Object.fromEntries(Object.entries(rest).slice(-199)), [g.id]: !shut } });
    });
  };

  // A space's or a folder's group: the nearest of those groups. Active or Pinned: a folder's or a project's heading it fits
  // with the pointer on it, else the nearest row of the same group. A dated row: only a Pinned row or the pin zone right
  // under the pointer, or a fitting heading (a folder of its own project, or outside any for a session in none, not the
  // folder it is in; a project that is not its own).
  const ownSpace = (s: SessionSummary) => {
    const sid = sessionSpaceId(s);
    return sid && spaces?.some((x) => x.id === sid) ? sid : null;
  };
  const fits = (boxId: string, key: string) => {
    const s = byKey[key];
    const f = folders.find((x) => BOX + x.id === boxId);
    if (!s || !f || f.id === sessionFolderId(s)) return false;
    return (f.space ?? null) === ownSpace(s);
  };
  const fitsProject = (projId: string, key: string) => {
    const s = byKey[key];
    const id = projId.slice(PROJ.length);
    return !!s && !!spaces?.some((x) => x.id === id) && ownSpace(s) !== id;
  };
  const collision: CollisionDetection = (args) => {
    const id = String(args.active.id);
    if (id.startsWith(PLACE)) return closestCenter({ ...args, droppableContainers: args.droppableContainers.filter((c) => String(c.id).startsWith(PLACE)) });
    const key = keyOf(id);
    const from = groupOf.get(id);
    const headings = args.droppableContainers.filter((c) => {
      const cid = String(c.id);
      return (cid.startsWith(BOX) && fits(cid, key)) || (cid.startsWith(PROJ) && fitsProject(cid, key));
    });
    if (from === 'dated') return pointerWithin({ ...args, droppableContainers: [...headings, ...args.droppableContainers.filter((c) => c.id === PIN_ZONE || groupOf.get(String(c.id)) === 'pinned')] });
    const onHeading = pointerWithin({ ...args, droppableContainers: headings });
    if (onHeading.length) return onHeading;
    return closestCenter({ ...args, droppableContainers: args.droppableContainers.filter((c) => groupOf.get(String(c.id)) === from) });
  };

  /** Saves a group's order (top to bottom); `pinKey` is a dated session being pinned into it. */
  const saveOrder = (keys: string[], pinKey?: string) => {
    const st = useSessions.getState();
    st.upsert(keys.flatMap((k, i) => (st.byKey[k] ? [{ ...st.byKey[k], order: i + 1, ...(k === pinKey ? { pinned: true } : {}) }] : [])));
    const pinned = pinKey ? post(`/api/sessions/${enc(pinKey)}/flags`, { pinned: true }) : Promise.resolve();
    pinned.then(() => post('/api/sessions/order', { keys })).catch(toastError);
  };

  const setFlag = (s: SessionSummary, f: { pinned?: boolean; archived?: boolean }) => setFlags(s, f);

  /** A space's or a folder's group dropped among the others: the groups shown in their new order, then any the list leaves out now. */
  const dropPlace = (from: string, to: string) => {
    const ids = groups.filter(isPlace).map((g) => g.id);
    const a = ids.indexOf(from);
    const b = ids.indexOf(to);
    if (a < 0 || b < 0 || a === b) return;
    const moved = arrayMove(ids, a, b);
    setPlaceOrder([...moved, ...places.filter((id) => !moved.includes(id))]);
  };

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    lastDragEnd = Date.now();
    setDragKey(null);
    setDragPlace(null);
    setOverGroup(null);
    if (!over) return;
    if (String(active.id).startsWith(PLACE)) {
      if (String(over.id).startsWith(PLACE)) dropPlace(String(active.id).slice(PLACE.length), String(over.id).slice(PLACE.length));
      return;
    }
    const id = String(active.id);
    const key = keyOf(id);
    const from = groupOf.get(id);
    const s = byKey[key];
    // Dropped on a folder's or a project's heading: it goes in (an active or pinned one stays in Active or Pinned too).
    if (String(over.id).startsWith(BOX)) {
      if (s && fits(String(over.id), key)) moveToFolder(s, String(over.id).slice(BOX.length));
      return;
    }
    if (String(over.id).startsWith(PROJ)) {
      if (s && fitsProject(String(over.id), key)) moveToProject(s, String(over.id).slice(PROJ.length));
      return;
    }
    const to = over.id === PIN_ZONE ? 'pinned' : groupOf.get(String(over.id));
    if (from && from === to && from !== 'dated') {
      const ids = keysOf(from);
      const a = ids.indexOf(id);
      const b = ids.indexOf(String(over.id));
      if (a >= 0 && b >= 0 && a !== b) saveOrder(arrayMove(ids, a, b).map(keyOf));
    } else if (from === 'dated' && to === 'pinned') {
      const keys = keysOf('pinned');
      let at = 0;
      if (over.id !== PIN_ZONE) {
        at = Math.max(0, keys.indexOf(String(over.id)));
        const r = active.rect.current.translated;
        if (r && r.top + r.height / 2 > over.rect.top + over.rect.height / 2) at += 1;
      }
      saveOrder([...keys.slice(0, at), key, ...keys.slice(at)].map(keyOf), key);
    }
  };

  const onRename = useCallback((key: string | null) => setRenaming(key), []);
  // The rows showing, top to bottom, each session once, and the session open: where a Shift+click range runs (selection.ts).
  useEffect(() => {
    const keys = [...document.querySelectorAll<HTMLElement>('[data-select-key]')].map((el) => el.dataset.selectKey!);
    setRows([...new Set(keys)], activeKey);
  });
  const onMenu = useCallback(
    (s: SessionSummary, el: HTMLElement) => {
      if (coarse) return; // a long press on a phone picks the row up; its ⋯ has the menu there
      menuAnchor.current = el;
      setMenuByButton(false);
      setSnoozing(false);
      setNotifying(false);
      setMoving(false);
      setProjecting(false);
      setMenu(s);
    },
    [coarse],
  );
  // The ⋯ again, with its menu open, closes it.
  const onMore = useCallback((s: SessionSummary, el: HTMLElement) => {
    menuAnchor.current = el;
    setMenuByButton(true);
    setSnoozing(false);
    setNotifying(false);
    setMoving(false);
    setProjecting(false);
    setMenu((m) => (m?.key === s.key ? null : s));
  }, []);

  // The open session, read when a delete goes through: a handler that changed with it redrew every row
  // each time you moved to another session.
  const openKey = useRef(activeKey);
  useEffect(() => {
    openKey.current = activeKey;
  }, [activeKey]);
  const onDelete = useCallback(
    async (s: SessionSummary) => {
      if (!(await confirm(deleteDialog(s, await subagentSessionCount(s.key))))) return;
      if (s.key === openKey.current) go('/');
      deleteSession(s.key).catch(toastError);
    },
    [confirm],
  );

  if (query.trim()) return <SearchResults q={query.trim()} />;
  if (!loaded) {
    return (
      <div className="flex justify-center py-10 text-fg-3">
        <Throbber size={28} />
      </div>
    );
  }
  if (!groups.length)
    return (
      <div className="px-4 py-10 text-center text-[13px] text-fg-3">
        {filter !== 'all' || agentFilter || spaceFilter ? (
          <>
            <p>No sessions match the filter.</p>
            <button type="button" onClick={() => useUI.getState().set({ agentFilter: 'all', assistantFilter: null, spaceFilter: null })} className="mt-2 rounded-md px-2 py-1 text-accent hover:bg-accent/10">
              Show all sessions
            </button>
          </>
        ) : (
          <>
            <p className="text-fg-2">No sessions yet.</p>
            <p className="mt-1">Start one with New session: it shows here, and stays to come back to.</p>
          </>
        )}
      </div>
    );

  const dragging = dragKey ? byKey[keyOf(dragKey)] : null;
  const draggingPlace = dragPlace ? groups.find((g) => g.id === dragPlace) : undefined;
  const datedDrag = !!dragKey && groupOf.get(dragKey) === 'dated';
  // Dragging a dated session shows where to drop it to pin it while there are no Pinned rows to drop it among: no
  // Pinned group yet (first), or Pinned folded (under its heading).
  const pinAt = groups.findIndex((g) => g.kind === 'pinned');
  const zoneAt = !datedDrag ? -1 : pinAt < 0 ? 0 : sectionFolds?.pinned ? pinAt + 1 : -1;
  // What each group shows: a space's or a folder's newest few (all once asked, none while folded), and the session open.
  // While one of those groups is dragged, they all show as their headings alone. Active or Pinned folded keeps only the
  // session open in sight.
  const shut = new Set(groups.filter((g) => isPlace(g) && (!!dragPlace || isFolded(g, folds))).map((g) => g.id));
  const shownRows = groups.map((g) => {
    if ((g.kind === 'active' || g.kind === 'pinned') && sectionFolds?.[g.kind]) {
      const open = activeRoot ? g.items.find((s) => s.key === activeRoot) : undefined;
      return open ? [open] : [];
    }
    // A folder outside any project draws its own rows (boxBlock).
    if (g.kind === 'box') return [];
    if (!isPlace(g)) return g.items;
    if (dragPlace) return [];
    // Folded: only the session open, wherever in it (one of its folders too).
    if (shut.has(g.id)) {
      const open = activeRoot ? groupItems(g).find((s) => s.key === activeRoot) : undefined;
      return open ? [open] : [];
    }
    const rows = shownWhole.has(g.id) ? g.items : g.items.slice(0, GROUP_ROWS);
    const open = activeRoot ? g.items.find((s) => s.key === activeRoot) : undefined;
    return open && !rows.includes(open) ? [...rows, open] : rows;
  });
  // Rows drawn so far: the first ones are drawn at once, the rest as they come near.
  let drawn = 0;
  const rowsOf = (list: SessionSummary[], o: { place: boolean; inPinned?: boolean; sortable?: boolean; inActive?: boolean }) =>
    list.map((s) => {
      // An active session that shows in Pinned or its place too has two rows: that one has an id of its own to drag and
      // rename by, and Active's glides by one of its own (a row appears in Active, rather than gliding away from Pinned or
      // its place).
      const dup = (o.place || !!o.inPinned) && dupKeys.has(s.key);
      const p: RowProps = {
        s,
        active: s.key === activeKey,
        home,
        renaming: renaming === (dup ? DUP + s.key : s.key),
        onRename,
        onMenu,
        onMore,
        menuOpen: menu?.key === s.key,
        touch: coarse,
        eager: drawn++ < 30,
        place: o.place,
        inPinned: o.inPinned,
        ...(dup ? { dup } : {}),
        ...(o.inActive && dupKeys.has(s.key) ? { flip: `active:${s.key}` } : {}),
      };
      const row = isStartingKey(s.key) ? <StartingRow key={s.key} {...p} /> : o.sortable ? <SortableRow key={s.key} {...p} /> : <DraggableRow key={s.key} {...p} />;
      // Keep the task tree beneath its highest-priority row: Pinned, then Active, then its usual place.
      const kids = s.pinned ? (o.inPinned ? nest.byParent.get(s.key) : undefined) : dup ? undefined : nest.byParent.get(s.key);
      if (!kids) return row;
      return (
        <Fragment key={s.key}>
          {row}
          <ChildNest
            parent={s.key}
            kids={kids}
            byParent={nest.byParent}
            openPath={openPath}
            activeKey={activeKey}
            // A program's own subagent has no menu: nothing in it applies.
            row={(c, active) => <RowBody s={c} active={active} home={home} onMore={c.subagentOf ? undefined : onMore} menuOpen={menu?.key === c.key} touch={coarse} place={o.place} />}
          />
        </Fragment>
      );
    });
  // Rows left out of a group, or all of them shown since asked: a line to show them, or fewer again.
  const moreLine = (g: SessionGroup, more: number) => {
    const whole = shownWhole.has(g.id);
    if (!(whole ? g.items.length > GROUP_ROWS : more > 0)) return null;
    return (
      <button
        type="button"
        aria-expanded={whole}
        onClick={(e) => {
          e.stopPropagation();
          if (!shownWhole.delete(g.id)) shownWhole.add(g.id);
          redraw((n) => n + 1);
        }}
        className="flex h-7 w-full items-center rounded-lg pl-[35px] text-left text-[12px] text-fg-3 transition-colors hover:bg-bg-2 hover:text-fg-2 max-md:h-8"
      >
        {whole ? 'Show fewer' : `Show ${more} more`}
      </button>
    );
  };
  // A folder you made: its heading, and under it (set in) its newest few sessions until asked for more; folded, only
  // the session open. An empty one says how sessions get in.
  const boxBlock = (b: SessionGroup) => {
    const shutB = isFolded(b, folds);
    const open = activeRoot ? b.items.find((s) => s.key === activeRoot) : undefined;
    const first = shutB ? [] : shownWhole.has(b.id) ? b.items : b.items.slice(0, GROUP_ROWS);
    const rows = open && !first.includes(open) ? [...first, open] : first;
    return (
      <Fragment key={b.id}>
        <BoxHead g={b} folded={shutB} hot={overGroup === b.id} touch={coarse} onFold={(trigger, animate) => fold(b, trigger, animate)} />
        <div className="relative flow-root">
          {(rows.length > 0 || !shutB) && (
            <div className={NEST}>
              {rowsOf(rows, { place: true })}
              {!shutB && !b.items.length && <div className="px-2.5 py-1.5 text-[12px] leading-4 text-fg-3">{coarse ? 'Empty. Put a session in from its ⋯ menu: Move to folder.' : 'Empty. Drag a session here, or use its menu: Move to folder.'}</div>}
              {!shutB && moreLine(b, b.items.length - rows.length)}
            </div>
          )}
        </div>
      </Fragment>
    );
  };
  // Each group's frame and contents; the spaces' and folders' groups (one run of them, under Projects) drag among
  // themselves by their headings.
  const items = groups.map((g, i) => {
    const sortable = orderable(g.kind);
    const place = isPlace(g);
    // Under Folders or Projects: a heading with its rows set in under it.
    const tree = place || g.kind === 'box';
    const visible = shownRows[i];
    const shutNow = place && shut.has(g.id);
    // Folded spaces and folders close up into a list of them.
    const next = groups[i + 1];
    const frame = cx(
      'px-2 transition-colors md:px-2.5',
      i > 0 && !tree && 'mt-2',
      place && !shutNow && next && isPlace(next) && 'mb-1.5',
      !tree && 'pb-1',
      datedDrag && g.kind === 'pinned' && overGroup === 'pinned' && 'rounded-xl bg-accent/[0.06]',
    );
    const body = (handle?: PlaceHandle) => {
      if (g.kind === 'box') return boxBlock(g);
      const rows = rowsOf(visible, { place, inPinned: g.kind === 'pinned', sortable, inActive: g.kind === 'active' });
      return (
        <>
          {place ? (
            <PlaceHead g={g} folded={shutNow} home={home} onFold={(trigger, animate) => fold(g, trigger, animate)} handle={handle} touch={coarse} hot={!!g.space && overGroup === PROJ + g.space.id} />
          ) : g.kind === 'active' || g.kind === 'pinned' ? (
            <SectionHead label={g.label} folded={!!sectionFolds?.[g.kind]} count={g.items.length} unread={g.items.some(unreadOf)} onFold={() => foldSection(g.kind as 'active' | 'pinned')} />
          ) : (
            <div data-nav-group className="sticky top-0 z-[1] bg-sidebar px-2.5 pt-1.5 pb-1 text-[12px] font-medium text-fg-3">{g.label}</div>
          )}
          {sortable ? (
            <SortableContext items={g.keys} strategy={verticalListSortingStrategy}>
              {rows}
            </SortableContext>
          ) : place ? (
            // A project's folders first, then its other sessions, all set in under its heading.
            <div className={cx('relative flow-root', !shutNow && 'pb-1')}>
              {(rows.length > 0 || (!shutNow && !!g.boxes?.length)) && (
                <div className={NEST}>
                  {!shutNow && g.boxes?.map(boxBlock)}
                  {rows}
                  {!shutNow && moreLine(g, g.items.length - visible.length)}
                </div>
              )}
            </div>
          ) : (
            rows
          )}
        </>
      );
    };
    return { g, i, frame, body };
  });
  type Item = (typeof items)[number];
  const listed: ({ kind: 'one'; item: Item } | { kind: 'places'; first: number; items: Item[] } | { kind: 'boxes'; first: number; items: Item[] })[] = [];
  for (const it of items) {
    const last = listed[listed.length - 1];
    const run = isPlace(it.g) ? 'places' : it.g.kind === 'box' ? 'boxes' : null;
    if (!run) listed.push({ kind: 'one', item: it });
    else if (last && last.kind !== 'one' && last.kind === run) last.items.push(it);
    else listed.push({ kind: run, first: it.i, items: [it] });
  }
  const closeMenu = () => (setMenu(null), setSnoozing(false), setNotifying(false), setMoving(false), setProjecting(false));

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collision}
      onDragStart={({ active }) => {
        stopFold();
        const id = String(active.id);
        if (id.startsWith(PLACE)) {
          const el = [...document.querySelectorAll<HTMLElement>('[data-place]')].find((x) => x.dataset.place === id.slice(PLACE.length));
          const r = el?.getBoundingClientRect();
          pickedAt = r ? { left: r.left, top: r.top } : null;
          setDragPlace(id.slice(PLACE.length));
        } else setDragKey(id);
        setMenu(null);
      }}
      onDragOver={({ over }) => setOverGroup(!over ? null : over.id === PIN_ZONE ? 'pinned' : String(over.id).startsWith(BOX) || String(over.id).startsWith(PROJ) ? String(over.id) : (groupOf.get(String(over.id)) ?? null))}
      onDragEnd={onDragEnd}
      onDragCancel={() => {
        setDragKey(null);
        setDragPlace(null);
        setOverGroup(null);
      }}
      accessibility={{
        screenReaderInstructions: {
          draggable: 'Drag to move this session. Active and Pinned keep the order you set; drop a session on Pinned to pin it, or on a folder or a project to put it there. Drag a project or folder by its name to move its group.',
        },
      }}
    >
      {/* Touches that land on the list may pick a row (or a group's heading) up (lib/dragTouch). */}
      <div ref={listRef}>
        {listed.map((part) =>
          part.kind === 'boxes' ? (
            <Fragment key={`boxes:${part.first}`}>
              {part.first === zoneAt && <PinZone hot={overGroup === 'pinned'} />}
              <ListHead
                label="Folders"
                first={part.first === 0}
                folded={!!sectionFolds?.folders}
                onFold={() => foldSection('folders')}
                action={
                  <IconButton size="sm" label="New folder" onClick={(e) => (e.stopPropagation(), openNewFolder())} className="h-6 w-6 text-fg-3">
                    <Plus size={13} />
                  </IconButton>
                }
              />
              {!sectionFolds?.folders &&
                part.items.map((x) => (
                  <div key={x.g.id} className={x.frame}>
                    {x.body()}
                  </div>
                ))}
            </Fragment>
          ) : part.kind === 'places' ? (
            <Fragment key={`places:${part.first}`}>
              {part.first === zoneAt && <PinZone hot={overGroup === 'pinned'} />}
              <ListHead
                label="Projects"
                tip="spaces"
                first={part.first === 0}
                folded={!!sectionFolds?.projects}
                onFold={() => foldSection('projects')}
                action={
                  <IconButton ref={newMore} size="sm" label="New project, group or folder" active={newMenu} onClick={(e) => (e.stopPropagation(), setNewMenu(true))} className="h-6 w-6 text-fg-3">
                    <Plus size={13} />
                  </IconButton>
                }
              />
              {!sectionFolds?.projects && <SortableContext items={part.items.map((x) => PLACE + x.g.id)} strategy={verticalListSortingStrategy}>
                {part.items.map((x) => (
                  <SortablePlace key={x.g.id} id={x.g.id} className={x.frame}>
                    {(handle) => x.body(handle)}
                  </SortablePlace>
                ))}
              </SortableContext>}
            </Fragment>
          ) : (
            <Fragment key={part.item.g.id}>
              {part.item.i === zoneAt && <PinZone hot={overGroup === 'pinned'} />}
              <div data-session-group={part.item.g.id} className={part.item.frame}>{part.item.body()}</div>
            </Fragment>
          ),
        )}
        {zoneAt === groups.length && <PinZone hot={overGroup === 'pinned'} />}
      </div>
      {confirmNode}
      {namingFolder && <FolderNameDialog dir={namingFolder} home={home} onClose={() => setNamingFolder(null)} />}
      <Popover anchor={newMore} open={newMenu} onClose={() => setNewMenu(false)} width={230} align="end">
        <MenuItem icon={<Plus size={14} />} onClick={() => (setNewMenu(false), setNewSpace('space'))}>
          New project…
        </MenuItem>
        <MenuItem icon={<Boxes size={14} />} onClick={() => (setNewMenu(false), setNewSpace('group'))}>
          New group of projects…
        </MenuItem>
        <MenuSep />
        <MenuItem icon={<FolderPlus size={14} />} onClick={() => (setNewMenu(false), openNewFolder())}>
          New folder…
        </MenuItem>
      </Popover>
      <NewSpaceDialog
        open={!!newSpace}
        group={newSpace === 'group'}
        onClose={() => setNewSpace(false)}
        onMade={(sp) => {
          useUI.getState().set({ drawerOpen: false });
          openProject(sp.id);
        }}
      />
      {createPortal(
        <DragOverlay dropAnimation={null} modifiers={[stayUnderPointer]}>
          {dragging ? <RowBody s={dragging} active={false} home={home} lifted /> : draggingPlace ? <PlaceHead g={draggingPlace} folded home={home} lifted touch={coarse} /> : null}
        </DragOverlay>,
        document.body,
      )}
      <Popover anchor={menuAnchor} open={!!menu} onClose={closeMenu} width={snoozing || notifying ? 240 : moving || projecting ? 230 : 190} align={menuByButton ? 'end' : 'start'}>
        {menu && snoozing && <SnoozeItems s={menu} onDone={closeMenu} />}
        {menu && notifying && (
          <NotifyItems
            now={menu.notify}
            onBack={() => setNotifying(false)}
            onPick={(c) => {
              void setSessionNotify(menu, c);
              closeMenu();
            }}
          />
        )}
        {menu && moving && <FolderItems s={menu} onDone={closeMenu} />}
        {menu && projecting && <ProjectItems s={menu} onDone={closeMenu} />}
        {menu && !snoozing && !notifying && !moving && !projecting && (
          <>
            <MenuItem
              icon={<SquareCheck size={14} />}
              onClick={() => {
                selectRow(menu.key);
                setMenu(null);
              }}
            >
              Select
            </MenuItem>
            <MenuItem
              icon={<Pencil size={14} />}
              onClick={() => {
                setRenaming(menu.key);
                setMenu(null);
              }}
            >
              Rename
            </MenuItem>
            {menu.cwd && typeof menu.extra?.space !== 'string' && (
              <MenuItem
                icon={<FolderPen size={14} />}
                onClick={() => {
                  setNamingFolder(menu.cwd!);
                  setMenu(null);
                }}
              >
                Rename folder
              </MenuItem>
            )}
            <MenuItem
              icon={menu.pinned ? <PinOff size={14} /> : <Pin size={14} />}
              onClick={() => {
                setFlag(menu, { pinned: !menu.pinned });
                setMenu(null);
              }}
            >
              {menu.pinned ? 'Unpin' : 'Pin'}
            </MenuItem>
            {/* Folders show while the list is grouped. */}
            {byFolder && !spaceFilter && (
              <MenuItem icon={<FolderInput size={14} />} onClick={() => setMoving(true)}>
                Move to folder
              </MenuItem>
            )}
            {!!spaces?.length && (
              <MenuItem icon={<Boxes size={14} />} onClick={() => setProjecting(true)}>
                Move to project
              </MenuItem>
            )}
            {menu.snoozedUntil ? (
              <SnoozeItems s={menu} onDone={() => setMenu(null)} />
            ) : (
              <MenuItem icon={<AlarmClock size={14} />} onClick={() => setSnoozing(true)}>
                Snooze
              </MenuItem>
            )}
            <MenuItem icon={menu.notify?.level === 'none' ? <BellOff size={14} /> : menu.notify ? <BellMinus size={14} /> : <Bell size={14} />} submenu onClick={() => setNotifying(true)}>
              Notifications
            </MenuItem>
            {!isBusy(activityOf(menu)) && (
              <MenuItem
                icon={<CheckCheck size={14} />}
                onClick={() => {
                  settle(menu);
                  setMenu(null);
                }}
              >
                Settle
              </MenuItem>
            )}
            <MenuItem
              icon={<Archive size={14} />}
              onClick={() => {
                setFlag(menu, { archived: true });
                setMenu(null);
              }}
            >
              Archive
            </MenuItem>
            <MenuSep />
            <MenuItem
              danger
              icon={<Trash2 size={14} />}
              onClick={() => {
                setMenu(null);
                void onDelete(menu);
              }}
            >
              Delete
            </MenuItem>
          </>
        )}
      </Popover>
    </DndContext>
  );
}
