// Mark up: the layer over the page. It takes the pointer (the page under it does not get it): with the Pick tool the part under the pointer
// is outlined and a click picks it (each pick gets a number and an outline); the other tools draw a box, an arrow or a free line; each mark
// has a number and a note that is typed beside it. The marks are in the page's own pixels, so the layer may show the page at any size.
import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { Mark } from '@shared/markup';
import { markAnchor, markRect } from '@shared/markup';
import { tr } from '../../i18n/runtime';
import { cx } from '../../components/ui';
import { arrowHead, BADGE_R, MARK_COLOR, MARK_EDGE, noteWidth, toPage } from './geometry';
import type { Marks } from './useMarkup';

const pts = (list: { x: number; y: number }[]) => list.map((p) => `${p.x},${p.y}`).join(' ');

/** One mark as SVG, in the page's pixels: its edge in white under its colour, so that it reads on a dark page and a light one. */
function Shape({ m, n, active }: { m: Mark; n?: number; active: boolean }) {
  const under = { stroke: MARK_EDGE, strokeWidth: 5.5, fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
  const over = { stroke: MARK_COLOR, strokeWidth: active ? 3.5 : 2.5, fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
  let body;
  if (m.kind === 'pick' || m.kind === 'box') {
    const r = markRect(m);
    body = (
      <>
        <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={3} {...under} />
        <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={3} {...over} fill={m.kind === 'pick' ? 'rgba(255,77,109,.14)' : 'none'} />
      </>
    );
  } else if (m.kind === 'arrow') {
    const h = arrowHead(m.from, m.to);
    body = (
      <>
        <polyline points={pts([m.from, m.to])} {...under} />
        <polyline points={pts([m.from, m.to])} {...over} strokeWidth={3.5} />
        <polygon points={pts(h)} fill={MARK_COLOR} stroke={MARK_EDGE} strokeWidth={2} strokeLinejoin="round" />
      </>
    );
  } else
    body = (
      <>
        <polyline points={pts(m.points)} {...under} />
        <polyline points={pts(m.points)} {...over} strokeWidth={3.5} />
      </>
    );
  if (!n) return body;
  const a = markAnchor(m);
  return (
    <g>
      {body}
      <circle cx={a.x} cy={a.y} r={BADGE_R} fill={MARK_COLOR} stroke={MARK_EDGE} strokeWidth={2} />
      <text x={a.x} y={a.y} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize={12} fontWeight={700} fontFamily="system-ui, sans-serif">
        {n}
      </text>
    </g>
  );
}

/** A mark's note beside its number: the words, and a box to type in while it is the one picked. */
function Note({ m, n, md, k }: { m: Mark; n: number; md: Marks; k: { w: number; h: number } }) {
  const sel = md.selected === m.id;
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (sel) input.current?.focus({ preventScroll: true });
  }, [sel]);
  if (!sel && !m.note) return null;
  const a = markAnchor(m);
  const w = noteWidth(m.note || (sel ? tr('Say what is wrong here') : ''));
  const r = markRect(m);
  // Above the number when there is room, else below the mark.
  const above = a.y - 38 >= 4;
  const left = Math.max(4, Math.min(k.w - w - 4, a.x + BADGE_R + 4));
  const top = above ? a.y - 34 : Math.min(k.h - 34, Math.max(4, Math.max(a.y, r.y) + BADGE_R + 6));
  return (
    <div
      translate="no"
      style={{ left: `${(left / k.w) * 100}%`, top: `${(top / k.h) * 100}%`, width: w }}
      className={cx('absolute z-10 flex items-center gap-1 rounded-lg border bg-bg-1/95 px-2 py-1 text-[13px] shadow-lg backdrop-blur', sel ? 'border-[#ff4d6d]' : 'border-line-2')}
      onPointerDown={(e) => {
        e.stopPropagation();
        md.select(m.id);
      }}
    >
      <span className="font-semibold text-[#ff4d6d]">{n}</span>
      <input
        ref={input}
        value={m.note}
        maxLength={600}
        placeholder={tr('Say what is wrong here')}
        aria-label={`${tr('Note on mark')} ${n}`}
        onChange={(e) => md.setNote(m.id, e.target.value)}
        onKeyDown={(e) => {
          e.stopPropagation();
          if (e.key === 'Enter' || e.key === 'Escape') (e.currentTarget as HTMLInputElement).blur();
        }}
        className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-fg-3"
      />
      {sel && (
        <button type="button" aria-label={tr('Remove this mark')} title={tr('Remove this mark')} onClick={() => md.remove(m.id)} className="shrink-0 text-fg-3 hover:text-fg">
          <X size={13} />
        </button>
      )}
    </div>
  );
}

export function MarkupSheet({ md }: { md: Marks }) {
  const box = useRef<HTMLDivElement>(null);
  const size = md.surface.size;
  // Pictures show the selected note in a fixed field, with numbers sized for tapping even when fitted.
  const picture = !md.surface.pick;
  const at = (e: { clientX: number; clientY: number }) => toPage({ x: e.clientX, y: e.clientY }, box.current!.getBoundingClientRect(), size);
  // The keys: ↑ and ↓ widen and narrow the part under the pointer, Delete takes the mark picked away, Ctrl or ⌘ with Z takes the last one back.
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement | null)?.closest?.('input,textarea,[contenteditable="true"]');
      if (typing || md.sending || box.current?.closest('[inert]')) return;
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
        md.widen(e.key === 'ArrowUp' ? 1 : -1);
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && md.selected) {
        e.preventDefault();
        md.remove(md.selected);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        md.undo();
      }
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  });
  const d = md.drawing;
  return (
    <div
      ref={box}
      data-i18n="markup"
      className="absolute inset-0 touch-none overflow-hidden select-none"
      style={{ cursor: 'crosshair' }}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        md.select(null);
        md.down(at(e));
      }}
      onPointerMove={(e) => {
        const p = at(e);
        if (e.buttons) md.drag(p);
        else md.move(p);
      }}
      onPointerUp={(e) => {
        if (e.button !== 0) return;
        md.up(at(e));
      }}
      onPointerCancel={md.cancel}
      onPointerLeave={() => md.move(null)}
      onWheel={picture ? undefined : (e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
    >
      {md.surface.backdrop && <img src={md.surface.backdrop} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full select-none" />}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox={`0 0 ${size.w} ${size.h}`} preserveAspectRatio="none" aria-hidden>
        {md.hover && md.tool === 'pick' && (
          <rect x={md.hover.rect.x} y={md.hover.rect.y} width={md.hover.rect.w} height={md.hover.rect.h} rx={3} fill="rgba(255,77,109,.10)" stroke={MARK_COLOR} strokeWidth={2} strokeDasharray="6 4" />
        )}
        {md.marks.map((m, i) => (
          <Shape key={m.id} m={m} n={picture ? undefined : i + 1} active={md.selected === m.id} />
        ))}
        {d && d.tool === 'box' && <rect x={Math.min(d.from.x, d.to.x)} y={Math.min(d.from.y, d.to.y)} width={Math.abs(d.from.x - d.to.x)} height={Math.abs(d.from.y - d.to.y)} fill="none" stroke={MARK_COLOR} strokeWidth={2.5} strokeDasharray="6 4" />}
        {d && d.tool === 'arrow' && <polyline points={pts([d.from, d.to])} fill="none" stroke={MARK_COLOR} strokeWidth={3} strokeDasharray="6 4" />}
        {d && d.tool === 'draw' && <polyline points={pts(d.points)} fill="none" stroke={MARK_COLOR} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />}
      </svg>
      {md.hover && md.tool === 'pick' && (
        <div
          translate="no"
          style={{ left: `${(Math.max(0, Math.min(size.w - 180, md.hover.rect.x)) / size.w) * 100}%`, top: `${(Math.max(2, md.hover.rect.y - 24) / size.h) * 100}%` }}
          className="pointer-events-none absolute z-10 max-w-[70%] truncate rounded-md bg-[#12151d] px-1.5 py-0.5 font-mono text-[11px] text-[#e9ecf4]"
        >
          {md.hover.selector}
        </div>
      )}
      {!picture && md.marks.map((m, i) => (
        <Note key={m.id} m={m} n={i + 1} md={md} k={size} />
      ))}
      {md.marks.map((m, i) => {
        const a = markAnchor(m);
        if (picture) return (
          <button
            key={m.id}
            type="button"
            aria-label={`${tr('Mark')} ${i + 1}`}
            aria-pressed={md.selected === m.id}
            translate="no"
            title={m.note}
            style={{ left: `clamp(13px, ${100 * a.x / size.w}%, 100% - 13px)`, top: `clamp(13px, ${100 * a.y / size.h}%, 100% - 13px)` }}
            className="absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => md.select(m.id)}
          >
            <span className={cx('grid size-6 place-items-center rounded-full border-2 border-white bg-[#d9264c] text-xs font-bold text-white shadow', md.selected === m.id && 'ring-2 ring-[#ff4d6d]')}>{i + 1}</span>
          </button>
        );
        return (
          <button
            key={m.id}
            type="button"
            aria-label={`${tr('Mark')} ${i + 1}`}
            style={{ left: `${(a.x / size.w) * 100}%`, top: `${(a.y / size.h) * 100}%`, width: BADGE_R * 2 + 6, height: BADGE_R * 2 + 6 }}
            className="absolute z-[5] -translate-x-1/2 -translate-y-1/2 rounded-full"
            onPointerDown={(e) => {
              e.stopPropagation();
              md.select(m.id);
            }}
          />
        );
      })}
    </div>
  );
}
