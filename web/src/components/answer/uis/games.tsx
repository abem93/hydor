import { useEffect, useRef, useState } from 'react';
import { tr, trWith } from '../../../i18n/runtime';
import { arr, Ask, Btn, Chip, fmtNum, isObj, obj, Pic, str, usePicUrl, withUnit, type AnswerUiView, type Data } from '../kit';
import { clamp, encounter, finite, sheetCell, sheetLayout } from './game-model';
import { Panel, Scrub } from './game-kit';
import { GameLevel, GameAnimation, GameProfile } from './games-editors';

function Tuner({ data }: { data: Data }) {
  const [edits, setEdits] = useState<Record<number, number>>({});
  const parameters = arr(data.parameters)
    .filter(isObj)
    .map((p, i) => {
      const min = finite(p.min, 0);
      const max = Math.max(min, finite(p.max, 100));
      const step = finite(p.step, 0);
      const value = clamp(edits[i] ?? finite(p.value, min), min, max);
      return { name: str(p.name), min, max, value, unit: str(p.unit), step: step > 0 ? step : 'any' };
    });
  return (
    <Panel data={data}>
      {parameters.map((p, i) => (
        <label key={i} className="grid min-w-0 gap-1">
          <span className="flex flex-wrap items-baseline justify-between gap-x-2">
            <span>{p.name}</span>
            <strong className="font-mono text-accent">{withUnit(p.value, p.unit, '', { maximumFractionDigits: 8 })}</strong>
          </span>
          <input
            className="h-6 w-full min-w-0 accent-accent"
            type="range"
            min={p.min}
            max={p.max}
            step={p.step}
            value={p.value}
            disabled={p.min === p.max}
            onChange={(e) => setEdits({ ...edits, [i]: Number(e.target.value) })}
          />
        </label>
      ))}
      {!!parameters.length && (
        <div>
          <Ask text={[str(data.title) || tr('Game parameters'), ...parameters.map((p) => `${p.name}: ${p.value}${p.unit ? ' ' + p.unit : ''}`)].join('\n')}>
            {tr('Add values to message')}
          </Ask>
        </div>
      )}
    </Panel>
  );
}

function useFrameImage(url: string | null) {
  const [result, setResult] = useState<{ url: string; image: HTMLImageElement | null }>();
  useEffect(() => {
    if (!url) return;
    const image = new Image();
    image.onload = () => setResult({ url, image });
    image.onerror = () => setResult({ url, image: null });
    image.src = url;
    return () => {
      image.onload = null;
      image.onerror = null;
    };
  }, [url]);
  return url && result?.url === url ? result.image : undefined;
}

function Sprite({ data }: { data: Data }) {
  const frames = arr(data.frames).filter(isObj).slice(0, 512);
  const sheet = frames.length ? '' : str(data.sheet);
  const layout = sheetLayout(data.columns, data.rows, data.count);
  const count = sheet ? layout.count : frames.length;
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [onion, setOnion] = useState(false);
  const index = clamp(position, 0, Math.max(0, count - 1));
  const last = count ? (index + count - 1) % count : 0;
  const duration = clamp(finite(frames[index]?.duration ?? data.duration, 150), 16, 60_000);
  const source = usePicUrl(sheet || frames[index]?.image);
  const previousSource = usePicUrl(onion && !sheet && frames[last]?.image);
  const image = useFrameImage(source);
  const previousImage = useFrameImage(previousSource);
  const canvas = useRef<HTMLCanvasElement>(null);
  const columns = sheet ? layout.columns : 1;
  const rows = sheet ? layout.rows : 1;
  useEffect(() => {
    if (!playing || count < 2 || (source && image === undefined)) return;
    const timer = setTimeout(() => setPosition((index + 1) % count), duration);
    return () => clearTimeout(timer);
  }, [index, count, duration, playing, source, image]);
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    const { width, height } = ctx.canvas;
    ctx.clearRect(0, 0, width, height);
    ctx.imageSmoothingEnabled = false;
    function layer(img: HTMLImageElement, frame: number, alpha: number, context: CanvasRenderingContext2D) {
      const { x, y, w, h } = sheetCell(sheet ? frame : 0, columns, rows, img.naturalWidth, img.naturalHeight);
      if (!w || !h) return;
      const scale = Math.min((width - 24) / w, (height - 24) / h);
      context.globalAlpha = alpha;
      context.drawImage(img, x, y, w, h, (width - w * scale) / 2, (height - h * scale) / 2, w * scale, h * scale);
    }
    const previous = sheet ? image : previousImage;
    if (onion && previous && count > 1) layer(previous, last, 0.28, ctx);
    if (image) layer(image, index, 1, ctx);
    ctx.globalAlpha = 1;
  }, [image, previousImage, index, last, count, columns, rows, sheet, onion]);
  const label = str(frames[index]?.label) || trWith('Frame {0}', index + 1);
  return (
    <Panel data={data}>
      <div className="relative grid place-items-center overflow-hidden rounded-lg border border-line bg-bg-2">
        <canvas ref={canvas} width={360} height={176} role="img" aria-label={label} className="block w-full max-w-[360px]" />
        {(!source || image === null) && <span className="absolute text-fg-3">{tr('No frame image')}</span>}
      </div>
      {!!count && (
        <>
          <Scrub
            index={index}
            count={count}
            onChange={(i) => {
              setPlaying(false);
              setPosition(i);
            }}
          />
          <div className="flex flex-wrap items-center gap-3">
            <Btn disabled={count < 2} onClick={() => setPlaying(!playing)}>
              {playing ? tr('Pause') : tr('Play')}
            </Btn>
            <label className="inline-flex min-h-6 items-center gap-1.5">
              <input type="checkbox" checked={onion} onChange={(e) => setOnion(e.target.checked)} />
              {tr('Onion skin')}
            </label>
            <span className="text-xs text-fg-3">
              {str(frames[index]?.label)} {withUnit(duration, 'ms')}
            </span>
          </div>
        </>
      )}
    </Panel>
  );
}

function Balance({ data }: { data: Data }) {
  const fields = [
    { key: 'level', label: tr('Level'), initial: 1 },
    { key: 'health', label: tr('Target health'), initial: 100 },
    { key: 'attack', label: tr('Attack'), initial: 20 },
    { key: 'defense', label: tr('Defense'), initial: 0 },
    { key: 'growth', label: tr('Attack per level'), initial: 0 },
  ];
  const [edits, setEdits] = useState<Record<string, string>>({});
  const value = (key: string, initial: number) => edits[key] ?? String(finite(data[key], initial));
  const [level, health, attack, defense, growth] = fields.map((f) => finite(value(f.key, f.initial), f.initial));
  const { damage, turns } = encounter(level, health, attack, defense, growth);
  return (
    <Panel data={data}>
      <div className="grid grid-cols-2 gap-2 @md:grid-cols-3">
        {fields.map((f) => (
          <label key={f.key} className="grid min-w-0 content-end gap-1 text-xs text-fg-2">
            {f.label}
            <input
              className="min-h-8 min-w-0 rounded border border-line bg-bg-2 px-2 text-sm text-fg"
              type="number"
              min={f.key === 'growth' ? undefined : f.key === 'level' ? 1 : 0}
              step={f.key === 'level' ? 1 : 'any'}
              value={value(f.key, f.initial)}
              onChange={(e) => setEdits({ ...edits, [f.key]: e.target.value })}
            />
          </label>
        ))}
      </div>
      <div className="flex flex-wrap gap-4 rounded-lg bg-bg-2 p-3">
        <div>
          <div className="text-xs text-fg-3">{tr('Damage per turn')}</div>
          <strong>{fmtNum(damage)}</strong>
        </div>
        <div>
          <div className="text-xs text-fg-3">{tr('Turns to defeat')}</div>
          <strong>{turns === null ? tr('Cannot defeat') : fmtNum(turns)}</strong>
        </div>
      </div>
    </Panel>
  );
}

function Replay({ data }: { data: Data }) {
  const frames = arr(data.frames).filter(isObj);
  const [position, setPosition] = useState(0);
  const index = Math.min(position, frames.length - 1);
  const frame = frames[index];
  const failures = frames.flatMap((f, i) => (str(f.failure) ? [i] : []));
  return (
    <Panel data={data}>
      {frame ? (
        <>
          <Scrub index={index} count={frames.length} onChange={setPosition} />
          {str(frame.label) && <strong>{str(frame.label)}</strong>}
          {str(frame.image) && <Pic src={frame.image} fit="contain" alt={frame.label} className="max-h-44 max-w-full rounded-lg" />}
          <dl className="grid gap-2">
            {[
              [tr('Input'), frame.input],
              [tr('Failure'), frame.failure],
              [tr('Evidence'), frame.evidence],
            ].map(
              ([label, text]) =>
                str(text) && (
                  <div key={label}>
                    <dt className="text-xs text-fg-3">{label}</dt>
                    <dd>{str(text)}</dd>
                  </div>
                ),
            )}
          </dl>
          {!!failures.length && (
            <div>
              <Btn onClick={() => setPosition(failures.find((i) => i > index) ?? failures[0])}>{tr('Next failure')}</Btn>
            </div>
          )}
        </>
      ) : (
        <span>{tr('No recorded frames')}</span>
      )}
    </Panel>
  );
}

function Scene({ data }: { data: Data }) {
  const entities = arr(data.entities).filter(isObj);
  const [position, setPosition] = useState(0);
  const index = Math.min(position, entities.length - 1);
  const entity = entities[index];
  return (
    <Panel data={data}>
      {entity ? (
        <>
          <label className="grid min-w-0 gap-1 text-xs text-fg-2">
            {tr('Entity')}
            <select className="min-h-8 w-full min-w-0 rounded border border-line bg-panel px-2 text-sm text-fg" value={index} onChange={(e) => setPosition(Number(e.target.value))}>
              {entities.map((e, i) => (
                <option key={i} value={i}>
                  {str(e.name)}
                </option>
              ))}
            </select>
          </label>
          <dl className="divide-y divide-line">
            {Object.entries(obj(entity.properties)).map(([key, v]) => (
              <div key={key} className="flex flex-wrap justify-between gap-x-3 py-1.5">
                <dt className="text-fg-3">{key}</dt>
                <dd className="font-mono">{typeof v === 'boolean' ? String(v) : str(v)}</dd>
              </div>
            ))}
          </dl>
        </>
      ) : (
        <span>{tr('No entities')}</span>
      )}
    </Panel>
  );
}

function Dialogue({ data }: { data: Data }) {
  const nodes = arr(data.nodes).filter(isObj);
  const [chosen, setChosen] = useState<string | null>(null);
  const start = str(data.start) || str(nodes[0]?.id);
  const node = nodes.find((n) => str(n.id) === (chosen ?? start));
  return (
    <Panel data={data}>
      {node ? (
        <>
          {str(node.speaker) && (
            <div>
              <Chip tone="accent">{str(node.speaker)}</Chip>
            </div>
          )}
          <p className="text-base">{str(node.text)}</p>
          <div className="grid gap-2">
            {arr(node.choices)
              .filter(isObj)
              .map((c, i) => (
                <button
                  key={i}
                  type="button"
                  disabled={!nodes.some((n) => str(n.id) === str(c.next))}
                  className="min-h-8 rounded-lg border border-line px-3 py-2 text-left hover:bg-bg-2 disabled:opacity-50"
                  onClick={() => setChosen(str(c.next))}
                >
                  {str(c.text)}
                </button>
              ))}
          </div>
        </>
      ) : (
        <p>{tr('Dialogue node not found')}</p>
      )}
      <div>
        <Btn disabled={chosen === null} onClick={() => setChosen(null)}>
          {tr('Restart')}
        </Btn>
      </div>
    </Panel>
  );
}

export const GAME_UIS: Record<string, AnswerUiView> = {
  'game-tuner': Tuner,
  'sprite-inspector': Sprite,
  'game-balance': Balance,
  'game-replay': Replay,
  'game-scene': Scene,
  'game-dialogue': Dialogue,
  'game-level': GameLevel,
  'game-animation': GameAnimation,
  'game-profile': GameProfile,
};
