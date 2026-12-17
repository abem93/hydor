import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { tr, trWith } from '../../../i18n/runtime';
import { arr, Btn, Chip, download, fmtNum, isObj, obj, seriesColor, str, withUnit, type Data } from '../kit';
import { useWidth } from '../charts';
import { Panel, Scrub } from './game-kit';
import { clamp, finite, frameStats, levelRows, strokeCells } from './game-model';

export function GameLevel({ data }: { data: Data }) {
  const palette = new Map<string, string>();
  for (const tile of arr(data.tiles).filter(isObj)) {
    const id = str(tile.id);
    if (Array.from(id).length === 1) palette.set(id, str(tile.name) || id);
  }
  const original = levelRows(data.grid, palette.keys().next().value ?? ' ');
  // Unlisted tiles keep their IDs (including spaces) in both the editor and the export.
  for (const row of original) for (const id of row) if (!palette.has(id)) palette.set(id, id);
  const tiles = [...palette].map(([id, name], i) => ({ id, name, color: seriesColor(i) }));
  const byId = new Map(tiles.map((tile) => [tile.id, tile]));
  const [selected, select] = useState('');
  const brush = byId.get(selected) ?? tiles[0];
  const [edits, setEdits] = useState<Record<number, string>>({});
  const [focused, setFocused] = useState(0);
  const drag = useRef<number | null>(null);
  const lastCell = useRef<number | null>(null);
  const [viewport, available] = useWidth<HTMLDivElement>();
  const width = original[0]?.length || 0;
  const grid = original.map((row, y) => row.map((id, x) => edits[y * 32 + x] ?? id));
  const minWidth = width * 25 + 1;
  const needsScroll = minWidth > available;
  function paint(index: number, from = index) {
    if (!brush || index < 0 || index >= width * grid.length) return;
    const cells = strokeCells(from, index, width);
    setEdits((before) => {
      let next = before;
      for (const cell of cells) {
        const x = cell % width;
        const y = Math.floor(cell / width);
        const key = y * 32 + x;
        if ((before[key] ?? original[y][x]) === brush.id) continue;
        if (next === before) next = { ...before };
        next[key] = brush.id;
      }
      return next;
    });
  }
  function hit(e: PointerEvent<HTMLDivElement>) {
    const tile = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-cell]');
    if (!tile || !e.currentTarget.contains(tile)) {
      lastCell.current = null;
      return;
    }
    const index = Number(tile.dataset.cell);
    paint(index, lastCell.current ?? index);
    lastCell.current = index;
  }
  function move(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const offsets: Record<string, number> = { ArrowUp: -width, ArrowDown: width, ArrowLeft: -1, ArrowRight: 1 };
    if (!(e.key in offsets)) return;
    e.preventDefault();
    const next = clamp(index + offsets[e.key], 0, width * grid.length - 1);
    e.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`[data-cell="${next}"]`)?.focus();
  }
  const tooLarge = Array.isArray(data.grid) && (data.grid.length > 32 || data.grid.some((row) => typeof row === 'string' && (row.length > 64 || Array.from(row).length > 32)));
  if (tooLarge) return <Panel data={data}>{tr('This editor supports grids up to 32 × 32.')}</Panel>;
  return (
    <Panel data={data}>
      {width && brush ? (
        <>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={tr('Tile palette')}>
            {tiles.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={t.id === brush.id}
                onClick={() => select(t.id)}
                className="inline-flex min-h-8 max-w-full items-center gap-1.5 rounded-md border border-line px-2 text-left aria-pressed:border-accent aria-pressed:bg-bg-2"
              >
                <span className="h-3 w-3 shrink-0 rounded-sm" style={{ backgroundColor: t.color }} />
                {t.name}
              </button>
            ))}
          </div>
          <div ref={viewport} className="min-w-0 overflow-x-auto">
            <div
              role="group"
              aria-label={tr('Level grid')}
              className="grid w-fit select-none gap-px rounded bg-line p-px"
              style={{ gridTemplateColumns: `repeat(${width}, minmax(24px, 1fr))`, width: `min(100%, ${width * 34}px)`, minWidth, touchAction: needsScroll ? 'auto' : 'none' }}
              onPointerDown={(e) => {
                // On touch, preserve native scrolling when the map is wider than its viewport. A tap still paints.
                if (!e.isPrimary || e.button !== 0 || (e.pointerType === 'touch' && needsScroll)) return;
                lastCell.current = null;
                drag.current = e.pointerId;
                e.currentTarget.setPointerCapture(e.pointerId);
                hit(e);
              }}
              onPointerMove={(e) => {
                if (drag.current === e.pointerId) hit(e);
              }}
              onPointerUp={() => {
                drag.current = null;
              }}
              onLostPointerCapture={() => {
                drag.current = null;
              }}
              onPointerCancel={() => {
                drag.current = null;
              }}
            >
              {grid.flatMap((row, y) =>
                row.map((id, x) => {
                  const idx = y * width + x;
                  return (
                    <button
                      key={idx}
                      type="button"
                      data-cell={idx}
                      onClick={() => paint(idx)}
                      onFocus={() => setFocused(idx)}
                      onKeyDown={(e) => move(e, idx)}
                      aria-label={trWith('Row {0}, column {1}, {2}', y + 1, x + 1, palette.get(id) ?? id)}
                      tabIndex={idx === Math.min(focused, width * grid.length - 1) ? 0 : -1}
                      className="aspect-square min-w-0 overflow-hidden bg-panel font-mono text-xs font-bold focus-visible:z-10 focus-visible:outline-accent"
                      style={{ color: byId.get(id)?.color, backgroundColor: `color-mix(in srgb, ${byId.get(id)?.color ?? 'var(--fg)'} 20%, var(--panel))` }}
                    >
                      {id}
                    </button>
                  );
                }),
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Btn
              onClick={() =>
                download(
                  'level.json',
                  'application/json',
                  JSON.stringify({ title: str(data.title), grid: grid.map((row) => row.join('')), tiles: tiles.map(({ id, name }) => ({ id, name })) }, null, 2),
                )
              }
            >
              {tr('Export JSON')}
            </Btn>
            <Btn disabled={!Object.keys(edits).length} onClick={() => setEdits({})}>
              {tr('Reset')}
            </Btn>
            <span className="text-xs text-fg-3">
              {width} × {grid.length}
            </span>
          </div>
        </>
      ) : (
        <span>{tr('No tiles to paint')}</span>
      )}
    </Panel>
  );
}

export function GameAnimation({ data }: { data: Data }) {
  const states = arr(data.states).filter(isObj);
  const transitions = arr(data.transitions).filter(isObj);
  const byId = new Map(states.map((s) => [str(s.id), s]));
  const start = str(data.start) || str(states[0]?.id);
  const [chosen, setChosen] = useState<string | null>(null);
  const current = byId.get(chosen ?? start);
  const outgoing = transitions.filter((t) => str(t.from) === str(current?.id));
  return (
    <Panel data={data}>
      {current ? (
        <>
          <div className="grid gap-1 rounded-lg bg-bg-2 p-3">
            <div className="text-xs text-fg-3">{tr('Current state')}</div>
            <strong className="text-base">{str(current.name) || str(current.id)}</strong>
            {!!str(current.clip) && <span className="font-mono text-xs">{str(current.clip)}</span>}
          </div>
          <div className="grid gap-1.5">
            {outgoing.length ? (
              outgoing.map((t, i) => {
                const target = byId.get(str(t.to));
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={!target}
                    onClick={() => setChosen(str(t.to))}
                    className="flex min-h-9 flex-wrap items-center justify-between gap-x-2 rounded-lg border border-line px-3 py-1.5 text-left hover:bg-bg-2 disabled:opacity-50"
                  >
                    <span>{str(t.trigger)}</span>
                    <span className="text-fg-3">→ {str(target?.name) || str(t.to)}</span>
                  </button>
                );
              })
            ) : (
              <span className="text-fg-3">{tr('No outgoing transitions')}</span>
            )}
          </div>
          <div>
            <Btn disabled={chosen === null} onClick={() => setChosen(null)}>
              {tr('Restart')}
            </Btn>
          </div>
        </>
      ) : (
        <span>{tr('Animation state not found')}</span>
      )}
    </Panel>
  );
}

export function GameProfile({ data }: { data: Data }) {
  const frames = arr(data.frames)
    .filter(isObj)
    .map((f) => ({ label: str(f.label), ms: finite(f.ms, -1), parts: obj(f.parts) }))
    .filter((f) => f.ms >= 0);
  const requested = finite(data.budget, 16.67);
  const budget = requested > 0 ? requested : 16.67;
  const [position, setPosition] = useState(0);
  const index = Math.min(position, frames.length - 1);
  const stats = frameStats(
    frames.map((f) => f.ms),
    budget,
  );
  const frame = frames[index];
  if (!stats || !frame) return <Panel data={data}>{tr('No recorded frames')}</Panel>;
  const peak = Math.max(frames[stats.worst].ms, budget);
  // Keep one peak per display column, including a spike between scrubber stops.
  const plotWidth = 240;
  const heights = Array<number>(Math.min(plotWidth, frames.length)).fill(0);
  frames.forEach((f, i) => {
    const column = Math.floor((i * heights.length) / frames.length);
    heights[column] = Math.max(heights[column], f.ms);
  });
  const y = (ms: number) => 60 - (ms / peak) * 58;
  const x = (i: number) => (plotWidth * (i + 0.5)) / heights.length;
  const selectedX = x(Math.floor((index * heights.length) / frames.length));
  const points = heights.map((ms, i) => `${x(i)},${y(ms)}`).join(' ');
  return (
    <Panel data={data}>
      <div className="flex flex-wrap items-center gap-2">
        <Chip tone={stats.over ? 'warn' : 'good'}>{trWith('{0} of {1} over budget', stats.over, frames.length)}</Chip>
        <span className="text-xs text-fg-3">
          {tr('Budget')} {withUnit(budget, 'ms')} · P95 {withUnit(stats.p95, 'ms')}
        </span>
      </div>
      <svg className="h-20 w-full rounded-lg bg-bg-2" viewBox={`0 0 ${plotWidth} 64`} preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" x2={plotWidth} y1={y(budget)} y2={y(budget)} stroke="var(--fg-3)" strokeDasharray="3 3" />
        <polyline points={points} fill="none" stroke="var(--accent)" strokeWidth="2" />
        <line x1={selectedX} x2={selectedX} y1="0" y2="64" stroke="var(--accent)" opacity="0.5" />
        <circle cx={selectedX} cy={y(frame.ms)} r="2.5" fill="var(--accent)" />
      </svg>
      <Scrub index={index} count={frames.length} onChange={setPosition} />
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <strong>{frame.label || trWith('Frame {0}', index + 1)}</strong>
        <strong className="font-mono">{withUnit(frame.ms, 'ms')}</strong>
      </div>
      <dl className="grid gap-1">
        {Object.entries(frame.parts)
          .filter(([, n]) => finite(n, -1) >= 0)
          .map(([name, n]) => (
            <div className="flex flex-wrap justify-between gap-x-2" key={name}>
              <dt className="text-fg-3">{name}</dt>
              <dd>{fmtNum(finite(n, 0))} ms</dd>
            </div>
          ))}
      </dl>
      <div>
        <Btn disabled={stats.worst === index} onClick={() => setPosition(stats.worst)}>
          {tr('Slowest frame')}
        </Btn>
      </div>
    </Panel>
  );
}
