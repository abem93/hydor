// Mark up a copy from the conversation. Keep the notes clear of the picture and the keyboard,
// and send the whole image to the draft even when only part of it is in view.
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Hand, Paperclip, Pencil, Square, Trash2, Undo2, X } from 'lucide-react';
import { NOTE_MAX, SAY_MAX } from '@shared/markup';
import { stepZoom, type ZoomOp } from '@shared/zoom';
import { ZoomStepper } from '../../components/ZoomPan';
import { Button, cx, IconButton, Throbber, useKeyboardRoom } from '../../components/ui';
import { tr, trIn, trWith } from '../../i18n/runtime';
import { readAttachments, releaseAttachments } from '../../lib/attachments';
import { addZoomTarget } from '../../lib/convZoom';
import { composeInsert } from '../../lib/featureEvents';
import { markedCanvas } from './compose';
import { constrain, fitImage, fitted, imageMessage, imageUnits, zoomAt, type Point, type Size, type View } from './image';
import { MarkupSheet } from './MarkupSheet';
import { useMarks, type Marks } from './useMarkup';

interface Props {
  src: string;
  name?: string;
  sessionKey: string;
  onClose(): void;
  onAdded(): void;
}

const steps = [1, 1.5, 2, 3, 4, 6, 8, 12, 16];
const tools = [
  ['draw', 'Draw', Pencil],
  ['arrow', 'Arrow', ArrowUpRight],
  ['box', 'Box', Square],
  ['pan', 'Pan', Hand],
] as const;

const point = (e: PointerEvent, el: HTMLElement): Point => {
  const r = el.getBoundingClientRect();
  return { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 };
};
const middle = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const distance = (a: Point, b: Point) => Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
const clampZoom = (z: number) => Math.min(steps[steps.length - 1], Math.max(1, z));

/** One pointer draws on the sheet. A second takes both away from it until both lift. */
function useImageView(md: Marks, pan: boolean) {
  const stage = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState<Size>({ w: 0, h: 0 });
  const fit = fitImage(md.surface.size, room);
  const [view, setView] = useState(fitted);
  const v = constrain(view, fit, room);
  const pointers = useRef(new Map<number, Point>()).current;
  const moving = useRef(false);
  const apply = (next: View) => setView(constrain(next, fit, room));
  const step = (op: ZoomOp) => apply(zoomAt(v, stepZoom(v.zoom, op, steps), { x: 0, y: 0 }));
  const latest = useRef({ step, fit, room });
  latest.current = { step, fit, room };

  useLayoutEffect(() => {
    const el = stage.current!;
    const observer = new ResizeObserver(() => setRoom({ w: el.clientWidth, h: el.clientHeight }));
    observer.observe(el);
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const { fit, room } = latest.current;
      const r = el.getBoundingClientRect();
      const at = { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 };
      setView((old) => constrain(e.ctrlKey || e.metaKey
        ? zoomAt(old, clampZoom(old.zoom * Math.exp(-e.deltaY / 150)), at)
        : { ...old, x: old.x - e.deltaX, y: old.y - e.deltaY }, fit, room));
    };
    el.addEventListener('wheel', wheel, { passive: false });
    const off = addZoomTarget({ layer: 2, run: (op) => (latest.current.step(op), true) });
    return () => {
      observer.disconnect();
      el.removeEventListener('wheel', wheel);
      off();
    };
  }, []);

  const end = (e: PointerEvent) => {
    if (!pointers.delete(e.pointerId)) return;
    if (moving.current) e.stopPropagation();
    if (!pointers.size) moving.current = false;
  };
  const gestures = {
    onPointerDownCapture(e: PointerEvent<HTMLDivElement>) {
      if (e.button !== 0) return;
      pointers.set(e.pointerId, point(e, e.currentTarget));
      if (pointers.size > 1 || pan || e.target === e.currentTarget) {
        moving.current = true;
        md.cancel();
        e.currentTarget.setPointerCapture(e.pointerId);
        e.stopPropagation();
      }
    },
    onPointerMoveCapture(e: PointerEvent<HTMLDivElement>) {
      const prev = pointers.get(e.pointerId);
      if (!prev) return;
      const next = point(e, e.currentTarget);
      pointers.set(e.pointerId, next);
      if (!moving.current) return;
      e.stopPropagation();
      const other = [...pointers].find(([id]) => id !== e.pointerId)?.[1];
      setView((old) => constrain(other
        ? zoomAt(old, clampZoom(old.zoom * distance(next, other) / distance(prev, other)), middle(prev, other), middle(next, other))
        : zoomAt(old, old.zoom, prev, next), fit, room));
    },
    onPointerUpCapture: end,
    onPointerCancelCapture: end,
    onLostPointerCapture: end,
  };
  return { stage, gestures, step, zoom: v.zoom, style: { width: fit.w * v.zoom, height: fit.h * v.zoom, transform: `translate(${v.x}px, ${v.y}px)` } };
}

function Notes({ md, add }: { md: Marks; add: () => void }) {
  const index = md.marks.findIndex((m) => m.id === md.selected);
  const selected = md.marks[index];
  const label = selected ? `${tr('Note on mark')} ${index + 1}` : tr('Say what to change (optional)');
  const strip = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    strip.current?.querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [index]);
  return (
    <div className="flex flex-wrap items-center gap-1.5 sm:flex-nowrap">
      <div ref={strip} className="flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto sm:max-w-[32%] sm:flex-initial">
        <button type="button" className="h-10 rounded-lg px-2 text-xs font-medium text-fg-3 aria-pressed:bg-bg-2 aria-pressed:text-fg" aria-pressed={!selected} onClick={() => md.select(null)}>Overall</button>
        {md.marks.map((m, i) => (
          <button key={m.id} type="button" className="grid size-10 shrink-0 place-items-center" aria-label={`${tr('Note on mark')} ${i + 1}`} aria-pressed={m === selected} onClick={() => md.select(m.id)}>
            <span className={cx('grid size-6 place-items-center rounded-full text-xs font-semibold', selected === m ? 'bg-[#d9264c] text-white' : 'bg-bg-2 text-fg-2')}>{i + 1}</span>
          </button>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 items-center rounded-xl border border-line-2 bg-bg px-1 focus-within:border-accent max-sm:order-first max-sm:basis-full">
        <input
          aria-label={label}
          placeholder={label}
          maxLength={selected ? NOTE_MAX : SAY_MAX}
          className="h-11 min-w-0 flex-1 bg-transparent px-2 text-base outline-none placeholder:text-fg-3 sm:text-sm"
          value={selected?.note ?? md.say}
          onChange={(e) => selected ? md.setNote(selected.id, e.target.value) : md.setSay(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) e.currentTarget.blur(); }}
        />
        {selected && <IconButton label="Remove this mark" className="min-h-10 min-w-10" onClick={() => md.remove(selected.id)}><Trash2 size={16} /></IconButton>}
      </div>
      <Button variant="primary" onClick={add} disabled={(!md.marks.length && !md.say.trim()) || !!md.drawing || md.sending} className="min-h-11 max-w-[60%] max-sm:px-2.5" icon={md.sending ? <Throbber /> : <Paperclip className="shrink-0" size={16} />}>
        <span className="text-balance whitespace-normal leading-tight">Add to message</span>
      </Button>
    </div>
  );
}

export default function ImageMarkup({ src, name, sessionKey, onClose, onAdded }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [size, setSize] = useState<Size>();
  const [failed, setFailed] = useState(false);
  const [pan, setPan] = useState(false);
  const [discard, setDiscard] = useState(false);
  const md = useMarks({ size: size ?? { w: 1, h: 1 } });
  const view = useImageView(md, pan);
  const room = useKeyboardRoom(true);
  const dirty = !!(md.marks.length || md.say.trim());
  const leave = () => {
    if (md.sending) return;
    if (dirty) setDiscard(true);
    else onClose();
  };
  useLayoutEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.isComposing) return;
      e.stopPropagation();
      e.preventDefault();
      if (discard) setDiscard(false);
      else if (e.target instanceof HTMLInputElement) e.target.blur();
      else leave();
    };
    window.addEventListener('keydown', escape, true);
    return () => window.removeEventListener('keydown', escape, true);
  });

  const add = async () => {
    if (!size || !dirty || discard) return;
    const ok = await md.submit(async (list, say) => {
      // Keep words in the message itself so they can be edited and long comments never cover the picture.
      const canvas = markedCanvas(img.current!, size, list.map((m) => ({ ...m, note: '' })));
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error(tr('The picture could not be read.'));
      const files = await readAttachments([new File([blob], 'feedback.png', { type: 'image/png' })]);
      const title = (name || tr('Picture')).replace(/\s+/g, ' ').trim().slice(0, 200);
      const text = imageMessage(trWith('Feedback on “{0}”', title), list, say);
      if (!files.length || !dialog.current?.open || composeInsert(text, sessionKey, undefined, { files }) !== 'added') {
        releaseAttachments(files);
        throw new Error(tr('Could not add the picture. Check the message box and its attachment limits.'));
      }
    });
    if (ok) {
      onAdded();
      requestAnimationFrame(() => composeInsert('', sessionKey, undefined, { focus: true }));
    }
  };
  return createPortal(
    <dialog
      ref={dialog}
      aria-label={tr('Mark up')}
      data-i18n="markup"
      onCancel={(e) => {
        e.preventDefault();
        leave();
      }}
      style={room ? { height: room.height, bottom: room.bottom } : {}}
      className="fixed inset-x-0 top-auto bottom-0 m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-hidden bg-bg text-fg open:flex backdrop:bg-bg"
    >
      <div className="flex shrink-0 items-center gap-2 border-b border-line bg-panel px-2 pt-[max(4px,var(--safe-top))] pb-1">
        <IconButton label="Leave Mark up" disabled={md.sending} onClick={leave} className="min-h-11 min-w-11"><X size={19} /></IconButton>
        <span className="truncate text-sm font-semibold">Mark up</span>
        <span translate="no" className="min-w-0 flex-1 truncate text-[13px] text-fg-3">{name}</span>
        <ZoomStepper steps={steps} zoom={view.zoom} onZoom={view.step} className="[&>button]:min-h-11 [&>button]:min-w-10 [&_svg]:size-4" />
      </div>
      <div
        ref={view.stage}
        {...view.gestures}
        inert={md.sending || discard}
        className={cx('relative flex min-h-0 flex-1 touch-none items-center justify-center overflow-hidden overscroll-none select-none', pan && 'cursor-grab active:cursor-grabbing')}
      >
        <div className={cx('relative shrink-0 shadow-xl', pan && 'pointer-events-none')} style={view.style}>
          <img
            ref={img}
            src={src}
            crossOrigin="anonymous"
            alt={name ?? ''}
            draggable={false}
            onLoad={(e) => setSize(imageUnits(e.currentTarget.naturalWidth, e.currentTarget.naturalHeight))}
            onError={() => setFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full"
          />
          {size && <MarkupSheet md={md} />}
        </div>
        {!size && <div className="absolute text-sm text-fg-3">{failed ? tr('The picture could not be read.') : <Throbber />}</div>}
      </div>
      <div className="shrink-0 border-t border-line bg-panel px-2 pt-1.5 pb-[max(8px,var(--safe-bottom))]">
        {discard ? (
          <div className="flex flex-wrap items-center justify-center gap-2 py-2 text-sm" role="alert">
            <span>Discard your changes?</span>
            <Button onClick={() => setDiscard(false)}>Cancel</Button>
            <Button variant="danger" onClick={onClose}>Discard</Button>
          </div>
        ) : (
          <div className="mx-auto flex max-w-3xl flex-col gap-1.5" inert={md.sending}>
            <div className="flex items-center justify-center gap-1">
              {tools.map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  title={trIn('markup', label)}
                  aria-label={trIn('markup', label)}
                  aria-pressed={pan ? id === 'pan' : md.tool === id}
                  className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-xl px-2 text-[13px] font-medium text-fg-2 hover:bg-bg-2 aria-pressed:bg-accent-soft aria-pressed:text-accent sm:px-3"
                  onClick={() => {
                    setPan(id === 'pan');
                    if (id !== 'pan') md.setTool(id);
                  }}
                >
                  <Icon size={18} /><span className="max-sm:hidden">{trIn('markup', label)}</span>
                </button>
              ))}
              <span className="mx-1 h-5 w-px bg-line-2" />
              <IconButton label="Undo the last mark" disabled={!md.marks.length} onClick={md.undo} className="min-h-11 min-w-11"><Undo2 size={18} /></IconButton>
            </div>
            {size && <Notes md={md} add={add} />}
            {md.error && <p role="alert" className="text-center text-sm text-err">{md.error}</p>}
          </div>
        )}
      </div>
    </dialog>,
    document.body,
  );
}
