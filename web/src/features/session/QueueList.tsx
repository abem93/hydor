// Messages waiting to go out when the running turn ends. Drag one by its handle to change the
// order; edit one to change its text or its attachments (take some off, add more).
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { closestCenter, DndContext, KeyboardSensor, MouseSensor, useSensor, useSensors, type DragEndEvent, type Modifier } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Bot, Brain, ChevronRight, CornerDownLeft, FileText, FlaskConical, GripVertical, ListOrdered, MoreHorizontal, Paperclip, Pause, Pencil, Play, Reply, Send, Target, Trash2, User, X } from 'lucide-react';
import { editPeerCopy, peerMessageOf } from '@shared/peer-message';
import { childRepliesOf } from '@shared/children';
import { goalMessageOf } from '@shared/goals';
import { experimentNoticeOf } from '@shared/experiments';
import { deliveryNoteOf, memoryEndNoticeOf } from '@shared/app-notice';
import { DeliveryNoteLabel } from '../children/DeliveryNote';
import { ExperimentNoticeLabel } from '../experiments/Notice';
import { MemoryEndNoticeLabel } from '../memory/EndNotice';
import type { QueuedAttachment, QueuedMessage, SessionSummary } from '@shared/types';
import { enc, post } from '../../lib/api';
import { attachmentPayload, dropSentPictures, queuedPicturesOf, readAttachments, releaseAttachments, useSentPictures, type Attachment, type SentPictures } from '../../lib/attachments';
import { copiesInQueue, sendingQueued, sentShown, useOutgoing, type Outgoing } from '../../lib/outgoing';
import { toast, toastError } from '../../lib/store';
import { AttachmentList } from '../../components/Attachments';
import { openLightbox } from '../../components/Lightbox';
import { Button, cx, MenuItem, Popover } from '../../components/ui';
import { ChildNewsLabel } from '../children/ChildReply';
import { mu } from '../../lib/machine';
import { AreaTouchSensor, touchDragArea } from '../../lib/dragTouch';
import { useTextareaSuggest } from '../suggest/useTextareaSuggest';
import './QueueRows.css';

/** Rows move up and down only. */
const vertical: Modifier = ({ transform }) => ({ ...transform, x: 0 });
// Made once: new settings on each render would hand every row new drag handlers.
const MOUSE = { activationConstraint: { distance: 4 } };
const TOUCH = { activationConstraint: { delay: 180, tolerance: 6 } };
const KEYS = { coordinateGetter: sortableKeyboardCoordinates };

/** A picture sent from this page shows from here (`sent`, lib/attachments.ts); the rest come from the server. */
const attUrl = (key: string, m: QueuedMessage, a: QueuedAttachment, sent?: SentPictures) =>
  (a.image && sent?.urls[Number(a.ref.slice(4))]) || mu(`/api/sessions/${enc(key)}/queue/${enc(m.id)}/attachment?ref=${encodeURIComponent(a.ref)}`);

function showImages(key: string, m: QueuedMessage, a: QueuedAttachment, sent?: SentPictures) {
  const imgs = (m.att ?? []).filter((x) => x.image);
  openLightbox(
    imgs.map((x) => ({ src: attUrl(key, m, x, sent), name: x.name })),
    imgs.indexOf(a),
    { sessionKey: key },
  );
}

/** An attachment of a waiting message: a thumbnail (opens large) or the file's name. */
function Chip({ sessionKey, m, a, sent, big, onRemove }: { sessionKey: string; m: QueuedMessage; a: QueuedAttachment; sent?: SentPictures; big?: boolean; onRemove?: () => void }) {
  const remove = onRemove && (
    <button type="button" className="absolute -top-1.5 -right-1.5 rounded-full bg-fg p-0.5 text-bg" onClick={onRemove} aria-label={`Remove ${a.name}`}>
      <X size={10} />
    </button>
  );
  if (a.image)
    return (
      <span className="relative">
        <button type="button" onClick={() => showImages(sessionKey, m, a, sent)} className="block cursor-zoom-in" aria-label={`Show ${a.name} large`}>
          <img src={attUrl(sessionKey, m, a, sent)} alt={a.name} className={cx('rounded-lg border border-line object-cover', big ? 'h-14 w-14' : 'h-9 w-9')} />
        </button>
        {remove}
      </span>
    );
  return (
    <span className={cx('relative flex max-w-[220px] items-center gap-1.5 rounded-lg border border-line bg-bg-1 px-2 text-[12px] text-fg-2', big ? 'h-14 pr-3' : 'h-7')} title={a.name}>
      <FileText size={big ? 16 : 13} className="shrink-0 text-fg-3" />
      <span className="truncate">{a.name}</span>
      {remove}
    </span>
  );
}

/** Keep the wire format out of the preview, including when the agent has already accepted the message. */
function MessagePreview({ peer, text = '' }: { peer?: NonNullable<ReturnType<typeof peerMessageOf>>; text?: string }) {
  const [expanded, setExpanded] = useState(false);
  const [clipped, setClipped] = useState(false);
  const preview = useRef<HTMLSpanElement>(null);
  const from = peer?.from;
  const body = peer?.body ?? text;
  const Icon = from && !from.copy ? Bot : User;
  // A peer always opens to show the full sender. For a personal message, offer this only if it loses text or line breaks.
  const always = !!peer || /[\r\n]/.test(body);
  const expandable = always || clipped;
  const Preview = expandable ? 'button' : 'div';
  useEffect(() => {
    const el = preview.current;
    if (!el || always || expanded) return;
    const observer = new ResizeObserver(() => setClipped(el.scrollWidth > el.clientWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, [body, always, expanded, Preview]);

  return (
    <Preview
      type={expandable ? 'button' : undefined}
      aria-expanded={expandable ? expanded : undefined}
      onClick={expandable ? () => setExpanded((open) => !open) : undefined}
      className="queue-row-preview group/peer block w-full min-w-0 rounded-md text-left"
    >
      <span className="flex items-center gap-1.5 text-xs leading-[18px] text-fg-2">
        <Icon size={14} aria-hidden className="shrink-0 text-accent" />
        <span className={cx('min-w-0 flex-1 font-medium', expanded ? '[overflow-wrap:anywhere]' : 'truncate')}>
          {from?.name && <span translate="no">{from.name} · </span>}
          {!from ? 'You' : from.copy ? 'Your message from another session' : 'From another agent'}
        </span>
        {expandable && <ChevronRight size={14} aria-hidden className={cx('shrink-0 text-fg-3 group-hover/peer:text-accent', expanded && 'rotate-90')} />}
      </span>
      {body && (
        <span ref={preview} translate="no" className={cx('block text-[13px] leading-5 text-fg', expanded ? 'whitespace-pre-wrap [overflow-wrap:anywhere]' : 'truncate')}>
          {body}
        </span>
      )}
    </Preview>
  );
}

/** A generated message may have internal identifiers or instructions. Use its label in every preview. */
function queueNotice(text: string) {
  const goal = goalMessageOf(text);
  if (goal) return { icon: Target, label: (
    <span data-i18n="goal"><span className="font-medium text-fg">Goal</span>{goal.head && <span translate="no"> · {goal.head}</span>}</span>
  ) };
  const notice = experimentNoticeOf(text);
  if (notice) return { icon: FlaskConical, label: <ExperimentNoticeLabel wrong={notice.wrong} says={notice.says} /> };
  if (memoryEndNoticeOf(text)) return { icon: Brain, label: <MemoryEndNoticeLabel /> };
  if (deliveryNoteOf(text)) return { icon: Send, label: <DeliveryNoteLabel /> };
  const replies = childRepliesOf(text);
  if (replies) return { icon: Reply, label: <ChildNewsLabel replies={replies} /> };
}

function QueueRow({ s, m, n, multiple, sent, onEdit }: { s: SessionSummary; m: QueuedMessage; n: number; multiple: boolean; sent?: SentPictures; onEdit: () => void }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id: m.id });
  const call = (path: string, then?: () => void) => post(`/api/sessions/${enc(s.key)}/queue/${enc(m.id)}${path}`).then(then, toastError);
  const [more, setMore] = useState(false);
  const anchor = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (more) menu.current?.querySelector('button')?.focus({ preventScroll: true });
  }, [more]);
  const close = () => {
    setMore(false);
    if (menu.current?.contains(document.activeElement)) anchor.current?.focus({ preventScroll: true });
  };

  const peer = peerMessageOf(m.text);
  const notice = queueNotice(m.text);
  const editable = !notice && (!peer || peer.from.copy);
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cx('queue-message-row', isDragging && 'relative z-10 bg-elevated shadow-lg')}
    >
      {multiple ? (
        <button type="button" ref={setActivatorNodeRef} {...attributes} {...listeners}
          className="queue-row-grip tnum cursor-grab touch-none rounded-md hover:bg-bg-2 hover:text-fg active:cursor-grabbing"
          aria-label="Drag to change the order" title="Drag to change the order">
          <GripVertical size={14} aria-hidden />{n}
        </button>
      ) : <span className="queue-row-grip tnum">{n}</span>}
      <div className="queue-row-content min-w-0">
        {peer ? <MessagePreview peer={peer} /> : notice ? (
          <div className="flex min-h-9 items-center gap-1.5 text-[13px] leading-5 text-fg-2">
            <notice.icon size={14} aria-hidden className="shrink-0 text-accent" />
            <span className="min-w-0 [overflow-wrap:anywhere]">{notice.label}</span>
          </div>
        ) : <MessagePreview text={m.text} />}
        {m.att && (
          <div translate="no" className="queue-row-attachments mt-1 flex flex-wrap gap-1.5">
            {m.att.map((a) => (
              <Chip key={a.ref} sessionKey={s.key} m={m} a={a} sent={sent} />
            ))}
          </div>
        )}
      </div>
      <div className="queue-row-actions flex items-center gap-1">
        <button type="button" title="Send now, into the running turn" onClick={() => call('/send')}
          className="inline-flex items-center justify-center gap-1 rounded-md px-1.5 text-xs font-medium text-accent hover:bg-accent-soft">
          <CornerDownLeft size={14} aria-hidden className="shrink-0" /> Send now
        </button>
        <button type="button" ref={anchor} title="More" aria-label="More" aria-expanded={more} aria-haspopup="dialog"
          onClick={() => setMore((open) => !open)}
          className="grid shrink-0 place-items-center rounded-md text-fg-2 hover:bg-bg-2 hover:text-fg aria-expanded:bg-bg-2">
          <MoreHorizontal size={17} aria-hidden />
        </button>
        {more && (
          <Popover anchor={anchor} open onClose={close} align="end" prefer="above" width={176} title="More">
            <div
              ref={menu}
              className="queue-row-menu"
              onKeyDown={(e) => {
                // Leave the portal from its trigger so Tab continues through the queue.
                if (e.key === 'Tab' && e.target === (e.shiftKey ? e.currentTarget.firstElementChild : e.currentTarget.lastElementChild)) close();
              }}
            >
              {editable && (
                <MenuItem icon={<Pencil size={15} />} title="Edit the text and attachments" onClick={() => { close(); onEdit(); }}>
                  Edit
                </MenuItem>
              )}
              <MenuItem icon={<Trash2 size={15} />} danger onClick={() => { close(); call('/delete', () => sent && dropSentPictures(s.key, sent.id)); }}>
                Remove
              </MenuItem>
            </div>
          </Popover>
        )}
      </div>
    </div>
  );
}

/** A subagent's news already handed to the agent, in its line; it can be removed (`inside`: one of several, under their line). */
function JoinedRow({ s, m, inside }: { s: SessionSummary; m: QueuedMessage; inside?: boolean }) {
  const notice = queueNotice(m.text);
  const peer = peerMessageOf(m.text);
  return (
    <div className={cx('flex items-center gap-2 pr-2 pl-3', inside ? 'py-0.5' : 'py-1.5')}>
      <Reply size={13} className={cx('shrink-0 text-accent', inside && 'invisible')} />
      {/* On a phone the words go under the title, which is cut short rather than pushed away. */}
      <div className="min-w-0 flex-1 sm:flex sm:items-baseline sm:gap-2">
        <div className="min-w-0 text-[13px] text-fg-2 sm:flex-1">
          {peer ? <MessagePreview peer={peer} /> : notice ? notice.label : <span className="block truncate" translate="no">{m.text}</span>}
        </div>
        {!inside && <div className="text-[11.5px] text-fg-3 sm:shrink-0">goes in at the next step</div>}
      </div>
      <button title="Remove" onClick={() => post(`/api/sessions/${enc(s.key)}/queue/${enc(m.id)}/delete`).catch(toastError)} className="shrink-0 rounded-md p-1 text-fg-3 opacity-70 hover:bg-bg-2 hover:text-err hover:opacity-100">
        <Trash2 size={13} />
      </button>
    </div>
  );
}

/**
 * What was handed to the agent already (subagents' news): it goes into the running turn at the agent's next step and leaves
 * the queue then. Above the list, which it is not part of (no handle, no number, nothing to send now or edit). Several are
 * one line, which opens to each.
 */
function Joining({ s, list }: { s: SessionSummary; list: QueuedMessage[] }) {
  const [open, setOpen] = useState(false);
  const titles = useMemo(() => list.flatMap((m) => childRepliesOf(m.text)?.map((r) => r.title) ?? []).join(' · '), [list]);
  return (
    <div className="queue-joining">
      {list.length === 1 ? (
        <JoinedRow s={s} m={list[0]} />
      ) : (
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} title={titles} className="group sticky top-0 z-10 flex min-h-10 w-full items-center gap-2 bg-panel py-2 pr-3 pl-3 text-left text-[13px] text-fg-2 transition-colors hover:text-fg">
          <Reply size={13} className="shrink-0 text-accent" />
          <span className="min-w-0 [overflow-wrap:anywhere]">{`${list.length} replies go in at the next step`}</span>
          <span translate="no" className="min-w-0 flex-1 truncate text-[12px] text-fg-3">
            {!open && <span className="max-sm:hidden">{`· ${titles}`}</span>}
          </span>
          <ChevronRight size={14} className={cx('shrink-0 text-fg-3 transition-transform duration-200', open && 'rotate-90')} />
        </button>
      )}
      {open && list.length > 1 && (
        <div className="pb-1.5">
          {list.map((m) => (
            <JoinedRow key={m.id} s={s} m={m} inside />
          ))}
        </div>
      )}
    </div>
  );
}

/** A message sent to the queue from here, shown at once until the queue's copy takes its place (lib/outgoing.ts). */
function SendingRow({ o, n }: { o: Outgoing; n: number }) {
  const peer = peerMessageOf(o.text);
  const notice = queueNotice(o.text);
  return (
    <div className="flex items-start gap-1.5 rounded-xl border border-dashed border-line-2 bg-panel/60 py-2 pr-2 pl-1" title="Sending…">
      <span className="mt-px shrink-0 p-0.5 text-fg-3 opacity-40" aria-hidden>
        <GripVertical size={14} />
      </span>
      <span className="tnum mt-0.5 w-3 shrink-0 text-[11px] text-fg-3">{n}</span>
      <div className="min-w-0 flex-1">
        {peer ? <MessagePreview peer={peer} /> : notice ? notice.label : o.text && (
          <div translate="no" className="line-clamp-2 text-[13.5px] leading-snug whitespace-pre-wrap text-fg-2">
            {o.text}
          </div>
        )}
        {(o.pictures.length > 0 || o.files.length > 0) && (
          <div className={cx('flex flex-wrap gap-1.5', o.text && 'mt-1.5')}>
            {o.pictures.map((src) => (
              <img key={src} src={src} alt="" className="h-9 w-9 rounded-lg border border-line object-cover" />
            ))}
            {o.files.map((f, i) => (
              <span key={`${i}:${f}`} className="flex h-7 max-w-[220px] items-center gap-1.5 rounded-lg border border-line bg-bg-1 px-2 text-[12px] text-fg-2" title={f}>
                <FileText size={13} className="shrink-0 text-fg-3" />
                <span translate="no" className="truncate">
                  {f}
                </span>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/** A waiting message opened for changes: its text, what stays attached, and new files. */
function QueueEditor({ s, m, sent, onDone }: { s: SessionSummary; m: QueuedMessage; sent?: SentPictures; onDone: () => void }) {
  const { setNodeRef, transform, transition } = useSortable({ id: m.id, disabled: true });
  const peer = peerMessageOf(m.text);
  const [text, setText] = useState(peer?.body ?? m.text);
  const [keep, setKeep] = useState<string[]>(() => (m.att ?? []).map((a) => a.ref));
  const [added, setAdded] = useState<Attachment[]>([]);
  const [busy, setBusy] = useState(false);
  const ta = useRef<HTMLTextAreaElement>(null);
  const words = useTextareaSuggest(ta, { place: 'other', value: text });
  const fileRef = useRef<HTMLInputElement>(null);
  const addedRef = useRef(added);
  addedRef.current = added;
  useEffect(() => () => releaseAttachments(addedRef.current), []);
  const add = async (files: FileList | File[]) => {
    const more = await readAttachments(files, added);
    setAdded((l) => [...l, ...more]);
  };
  const kept = (m.att ?? []).filter((a) => keep.includes(a.ref));
  const save = async () => {
    if (!text.trim() && !kept.length && !added.length) return toast('A message needs some text or an attachment', 'error');
    setBusy(true);
    try {
      const outgoing = peer ? editPeerCopy(m.text, text) : text;
      await post(`/api/sessions/${enc(s.key)}/queue/${enc(m.id)}/edit`, { text: outgoing, keep, ...attachmentPayload(added) });
      // What it carries now comes from the server.
      if (sent) dropSentPictures(s.key, sent.id);
      onDone();
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className="relative rounded-xl border border-accent/45 bg-panel p-2.5 shadow-[0_0_0_3px_var(--accent-soft)]"
      onDragOver={(e) => e.dataTransfer.types.includes('Files') && e.preventDefault()}
      onDrop={(e) => {
        if (!e.dataTransfer.files.length) return;
        e.preventDefault();
        add(e.dataTransfer.files);
      }}
    >
      <textarea
        ref={ta}
        autoFocus
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (words.onKeyDown(e)) return;
          if (e.key === 'Escape') onDone();
          if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            save();
          }
        }}
        onPaste={(e) => {
          const files = Array.from(e.clipboardData.files);
          if (!files.length) return;
          e.preventDefault();
          add(files);
        }}
        placeholder="Message"
        className="min-h-[52px] w-full resize-y bg-transparent px-1 text-[13.5px] leading-snug outline-none placeholder:text-fg-3"
      />
      {words.overlay}
      {(kept.length > 0 || added.length > 0) && (
        <div className="mt-1.5 flex flex-wrap gap-2 px-1">
          {kept.map((a) => (
            <Chip key={a.ref} sessionKey={s.key} m={m} a={a} sent={sent} big onRemove={() => setKeep((k) => k.filter((x) => x !== a.ref))} />
          ))}
          <AttachmentList
            sessionKey={s.key}
            items={added}
            onRemove={(a) => {
              releaseAttachments([a]);
              setAdded((l) => l.filter((x) => x !== a));
            }}
          />
        </div>
      )}
      <div className="mt-2 flex items-center gap-1.5">
        <Button size="sm" variant="ghost" icon={<Paperclip size={14} />} onClick={() => fileRef.current?.click()}>
          Attach
        </Button>
        <input
          ref={fileRef}
          type="file"
          multiple
          hidden
          onChange={async (e) => {
            if (e.target.files) await add(e.target.files);
            e.target.value = '';
          }}
        />
        <span className="hidden text-[11.5px] text-fg-3 sm:inline">or paste or drop files here</span>
        <span className="flex-1" />
        <Button size="sm" variant="ghost" onClick={onDone}>
          Cancel
        </Button>
        <Button size="sm" variant="primary" onClick={save} disabled={busy}>
          {busy ? 'Saving…' : 'Save'}
        </Button>
      </div>
    </div>
  );
}

/** Use the same human-readable labels for the next message as for the expanded queue. */
function NextMessage({ m }: { m: QueuedMessage }) {
  const peer = peerMessageOf(m.text);
  if (peer) return <>
    <span className="font-medium text-fg-2">
      {peer.from.copy ? 'Your message from another session' : peer.from.name ? <span translate="no">{peer.from.name}</span> : 'From another agent'}
    </span>
    <span translate="no"> · {peer.body}</span>
  </>;
  const notice = queueNotice(m.text);
  if (notice) return notice.label;
  return <span translate="no">{m.text || m.att?.map((a) => a.name).join(', ')}</span>;
}

export function QueueList({ s, open, onToggle }: { s: SessionSummary; open: boolean; onToggle: () => void }) {
  const listId = useId();
  const [resuming, setResuming] = useState(false);
  const resume = async () => {
    setResuming(true);
    try {
      await post(`/api/sessions/${enc(s.key)}/queue/resume`);
    } catch (e) {
      toastError(e);
    } finally {
      setResuming(false);
    }
  };
  const server = s.queue ?? [];
  const ids = server.map((m) => m.id + (m.joins ? '+' : '')).join(',');
  // What was handed to the agent already shows above; the rest is the queue, which can be put in order.
  const joined = server.filter((m) => m.joins);
  // A dragged order shows at once; the server's copy replaces it when it arrives.
  const [order, setOrder] = useState<string[] | null>(null);
  useEffect(() => setOrder(null), [ids]);
  const [editing, setEditing] = useState<string | null>(null);
  const sensors = useSensors(useSensor(MouseSensor, MOUSE), useSensor(AreaTouchSensor, TOUCH), useSensor(KeyboardSensor, KEYS));
  const sentList = useSentPictures((x) => x.byKey[s.key]);
  const waiting = server.filter((m) => !m.joins);
  const list = order ? order.map((id) => waiting.find((m) => m.id === id)).filter((m): m is QueuedMessage => !!m) : waiting;
  // Messages sent here from this page show at once, each until the queue's own copy does (lib/outgoing.ts).
  const outgoing = useOutgoing((x) => x.byKey[s.key]);
  const copies = useMemo(() => copiesInQueue(outgoing, s.queue ?? []), [outgoing, s.queue]);
  const sending = sendingQueued(outgoing, copies);
  useEffect(() => {
    const ids = [...copies.keys()].filter((id) => !outgoing?.find((o) => o.id === id)?.shown);
    if (ids.length) sentShown(s.key, ids);
  }, [copies, outgoing, s.key]);
  if (!joined.length && !list.length && !sending.length) return null;
  const sent = queuedPicturesOf(sentList, server);
  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const cur = list.map((m) => m.id);
    const next = arrayMove(cur, cur.indexOf(String(active.id)), cur.indexOf(String(over.id)));
    setOrder(next);
    post(`/api/sessions/${enc(s.key)}/queue/order`, { ids: next }).catch((e) => {
      setOrder(null);
      toastError(e);
    });
  };
  const paused = s.queueHeld && list.length > 0;
  const count = list.length + sending.length;
  const next = !open && list[0];
  // Keep an open editor mounted while another panel is shown, including its unsaved attachments.
  const keepEditor = editing && list.some((m) => m.id === editing);
  return (
    <div data-tip="queue" className="session-queue">
      {joined.length > 0 && <Joining s={s} list={joined} />}
      {count > 0 && (
        <div className="queue-head" data-preview={!!next}>
          <button type="button" aria-expanded={open} aria-controls={listId} aria-describedby={next ? listId + '-next' : undefined} className="queue-toggle" onClick={onToggle}>
            <ListOrdered size={16} aria-hidden className="text-fg-3" />
            <span className="min-w-0">
              <span className="queue-title">
                <span className="text-[13px] font-semibold">Message queue</span>
                <span className="queue-count tnum">{count}</span>
                {paused ? (
                  <span className="queue-paused"><Pause size={12} aria-hidden /><span>Paused</span></span>
                ) : <span className="text-fg-3">{list.length ? 'When the agent is ready' : 'Sending…'}</span>}
              </span>
            </span>
            <ChevronRight size={15} aria-hidden className={cx('text-fg-3', open && 'rotate-90')} />
          </button>
          {paused && (
            <button type="button" className="queue-resume" disabled={resuming} onClick={() => void resume()}>
              <Play size={13} aria-hidden /><span>Resume queue</span>
            </button>
          )}
          {next && (
            <div id={listId + '-next'} className="queue-preview">
              <span className="shrink-0 text-fg-3">Up next</span>
              <span className="truncate text-fg-2"><NextMessage m={next} /></span>
            </div>
          )}
        </div>
      )}
      <div ref={touchDragArea} id={listId} hidden={!open || !count} className="queue-messages">
        {paused && <p className="queue-help">Messages are saved. Resume to send them in order when the agent is ready.</p>}
        {(open || keepEditor) && (
          <>
            <DndContext sensors={sensors} collisionDetection={closestCenter} modifiers={[vertical]} onDragEnd={onDragEnd}>
              <SortableContext items={list.map((m) => m.id)} strategy={verticalListSortingStrategy}>
                {list.map((m, i) =>
                  editing === m.id ? (
                    <QueueEditor key={m.id} s={s} m={m} sent={sent.get(m.id)} onDone={() => setEditing(null)} />
                  ) : (
                    <QueueRow key={m.id} s={s} m={m} n={i + 1} multiple={list.length > 1} sent={sent.get(m.id)} onEdit={() => setEditing(m.id)} />
                  ),
                )}
              </SortableContext>
            </DndContext>
            {sending.map((o, i) => (
              <SendingRow key={o.id} o={o} n={list.length + i + 1} />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
