// Mark up: the state of one markup of a page: its marks, the tool in hand, the part under the pointer, and Send. The page it lies over
// is given as a surface (surface.ts); the layer (MarkupSheet) and its bar (MarkupBar) both read this.
import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { markupFileName, markupMessage, type Mark, type MarkPart, type MarkPoint } from '@shared/markup';
import { tr } from '../../i18n/runtime';
import { composeMarked } from './compose';
import { MIN_SIDE, rectBetween, simplify } from './geometry';
import { marksReducer, newMark, readyMarks, roomFor, type NewMark, type Tool } from './state';
import type { MarkupSend, MarkupSurface } from './surface';

/** What is being drawn now (a box, an arrow or a line, between the press and the release). */
export type Drawing = { tool: 'box'; from: MarkPoint; to: MarkPoint } | { tool: 'arrow'; from: MarkPoint; to: MarkPoint } | { tool: 'draw'; points: MarkPoint[] };

const TOOL_KEY = 'wa.markup.tool';
const keptTool = (): Tool => {
  try {
    const v = localStorage.getItem(TOOL_KEY);
    return v === 'box' || v === 'arrow' || v === 'draw' ? v : 'pick';
  } catch {
    return 'pick';
  }
};

type Surface = Pick<MarkupSurface, 'size' | 'backdrop'> & Partial<Pick<MarkupSurface, 'pick'>>;

export interface Marks {
  surface: Surface;
  marks: Mark[];
  tool: Tool;
  setTool(t: Tool): void;
  selected: string | null;
  select(id: string | null): void;
  /** The part under the pointer (pick tool), outlined before it is clicked. */
  hover: MarkPart | null;
  drawing: Drawing | null;
  say: string;
  setSay(v: string): void;
  sending: boolean;
  error: string | null;
  /** The pointer moved over the page (pick tool). */
  move(p: MarkPoint | null): void;
  /** A press, a move and a release with the tool in hand. */
  down(p: MarkPoint): void;
  drag(p: MarkPoint): void;
  up(p: MarkPoint): void;
  setNote(id: string, note: string): void;
  remove(id: string): void;
  undo(): void;
  clear(): void;
  /** Widens (+1) or narrows (-1) the part under the pointer. */
  widen(by: 1 | -1): void;
  cancel(): void;
  submit(prepare: (list: Mark[], say: string) => Promise<void>): Promise<boolean>;
}

export interface Markup extends Marks {
  /** Makes the picture and the message from the marks, and hands them to `deliver`. */
  send(deliver: (m: MarkupSend) => Promise<void>): Promise<boolean>;
}

/** The part of the page picked is asked of the page one at a time, and the last point asked wins. */
export function useMarks(surface: Surface): Marks {
  const [marks, dispatch] = useReducer(marksReducer, [] as Mark[]);
  const [tool, setToolNow] = useState<Tool>(() => surface.pick ? keptTool() : 'draw');
  const [selected, select] = useState<string | null>(null);
  const [hover, setHover] = useState<MarkPart | null>(null);
  const [drawing, setDrawing] = useState<Drawing | null>(null);
  const [say, setSay] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const s = useRef(surface);
  s.current = surface;
  const marksNow = useRef(marks);
  marksNow.current = marks;
  const at = useRef<{ p: MarkPoint; level: number } | null>(null);
  const busy = useRef(false);
  // A press that began on the page's layer: a click on a note or a number ends on the layer too, and must not pick what lies under it.
  const pressed = useRef(false);
  // The part last found, and the question it answered: only an answer to the pointer's present place may be picked by a click.
  const found = useRef<{ for: typeof at.current; part: MarkPart | null }>({ for: null, part: null });
  const gone = useRef(false);
  useEffect(() => {
    gone.current = false;
    return () => { gone.current = true; };
  }, []);

  const setTool = useCallback((t: Tool) => {
    setToolNow(t);
    setHover(null);
    setDrawing(null);
    try {
      if (s.current.pick) localStorage.setItem(TOOL_KEY, t);
    } catch {}
  }, []);

  /** Asks the page what is at the last point, until it has answered for the point the pointer is at. */
  const look = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    try {
      let asked: typeof at.current = null;
      while (at.current && at.current !== asked && !gone.current) {
        asked = at.current;
        const part = await s.current.pick?.(asked.p.x, asked.p.y, asked.level).catch(() => null);
        if (at.current === asked && !gone.current) {
          found.current = { for: asked, part: part ?? null };
          setHover(part ?? null);
        }
      }
    } finally {
      busy.current = false;
    }
  }, []);

  const add = useCallback((m: NewMark) => {
    if (!roomFor(marksNow.current)) {
      setError(tr('That is as many marks as one message takes.'));
      return;
    }
    const mark = newMark(marksNow.current, m);
    dispatch({ type: 'add', mark });
    select(mark.id);
  }, []);

  return {
    surface,
    marks,
    tool,
    setTool,
    selected,
    select,
    hover,
    drawing,
    say,
    setSay,
    sending,
    error,
    move(p) {
      if (tool !== 'pick' || drawing) return;
      if (!p) {
        at.current = null;
        setHover(null);
        return;
      }
      at.current = { p, level: 0 };
      void look();
    },
    down(p) {
      setError(null);
      pressed.current = true;
      if (tool === 'pick') {
        // The part is asked again at this very point, in case the pointer did not move over it first (a touch).
        if (!at.current || at.current.p.x !== p.x || at.current.p.y !== p.y) at.current = { p, level: 0 };
        return;
      }
      setDrawing(tool === 'draw' ? { tool: 'draw', points: [p] } : tool === 'box' ? { tool: 'box', from: p, to: p } : { tool: 'arrow', from: p, to: p });
    },
    drag(p) {
      setDrawing((d) => {
        if (!d) return d;
        if (d.tool === 'draw') {
          const last = d.points[d.points.length - 1];
          return Math.hypot(last.x - p.x, last.y - p.y) < 3 || d.points.length >= 600 ? d : { tool: 'draw', points: [...d.points, p] };
        }
        return { ...d, to: p };
      });
    },
    up(p) {
      const began = pressed.current;
      pressed.current = false;
      if (tool === 'pick') {
        if (!began) return;
        void (async () => {
          const level = at.current?.level ?? 0;
          const cur = at.current;
          const part = cur && found.current.for === cur && found.current.part && Math.hypot(cur.p.x - p.x, cur.p.y - p.y) < 2 ? found.current.part : await s.current.pick?.(p.x, p.y, level).catch(() => null);
          if (part && !gone.current) add({ kind: 'pick', part, note: '' });
        })();
        return;
      }
      const d = drawing;
      setDrawing(null);
      if (!d) return;
      if (d.tool === 'box') {
        const r = rectBetween(d.from, p);
        if (r.w >= MIN_SIDE && r.h >= MIN_SIDE) add({ kind: 'box', rect: r, note: '' });
      } else if (d.tool === 'arrow') {
        if (Math.hypot(d.from.x - p.x, d.from.y - p.y) >= MIN_SIDE * 2) add({ kind: 'arrow', from: d.from, to: p, note: '' });
      } else {
        const pts = simplify([...d.points, p], 1.5).slice(0, 400);
        if (pts.length >= 2) add({ kind: 'draw', points: pts, note: '' });
      }
    },
    setNote: (id, note) => dispatch({ type: 'note', id, note }),
    remove(id) {
      dispatch({ type: 'remove', id });
      select((cur) => (cur === id ? null : cur));
    },
    undo() {
      dispatch({ type: 'undo' });
      select(null);
    },
    clear() {
      dispatch({ type: 'clear' });
      select(null);
    },
    widen(by) {
      if (tool !== 'pick' || !at.current) return;
      at.current = { p: at.current.p, level: Math.max(0, Math.min(12, at.current.level + (by === 1 ? 1 : -1))) };
      void look();
    },
    cancel() {
      pressed.current = false;
      setDrawing(null);
    },
    async submit(prepare) {
      if (sending) return false;
      setSending(true);
      setError(null);
      try {
        await prepare(readyMarks(marksNow.current), say);
        return true;
      } catch (e) {
        if (!gone.current) setError(e instanceof Error && e.message ? e.message : tr('It could not be sent.'));
        return false;
      } finally {
        if (!gone.current) setSending(false);
      }
    },
  };
}

/** A live page also knows which elements were picked and where they came from. */
export function useMarkup(surface: MarkupSurface): Markup {
  const md = useMarks(surface);
  return {
    ...md,
    send(deliver) {
      return md.submit(async (list, say) => {
        // Where the picked parts come from in the app's files, when the page can tell (a web app being built).
        const withFrames = list.filter((m) => m.kind === 'pick' && m.part.frames?.length);
        if (withFrames.length && surface.sources) {
          const found = await Promise.race([surface.sources(withFrames.map((m) => (m as Extract<Mark, { kind: 'pick' }>).part)).catch(() => []), new Promise<never[]>((r) => setTimeout(() => r([]), 6000))]);
          list = list.map((m) => {
            const i = withFrames.indexOf(m);
            const src = i >= 0 ? found[i] : null;
            return m.kind === 'pick' && src ? { ...m, part: { ...m.part, source: src } } : m;
          });
        }
        const [pg, picture] = await Promise.all([surface.page(), surface.picture()]);
        const size = surface.size;
        const png = await composeMarked(picture, size, list);
        const text = markupMessage({ page: { ...pg, w: size.w, h: size.h }, marks: list, say });
        await deliver({ text, png, fileName: markupFileName({ ...pg, w: size.w, h: size.h }) });
      });
    },
  };
}
