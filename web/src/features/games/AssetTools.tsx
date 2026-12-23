import { useEffect, useState } from 'react';
import { mediaKind, mimeOfName } from '@shared/app-media';
import { Button } from '../../components/ui';
import { mu } from '../../lib/machine';
import { useCanUseAgents } from '../../lib/store';
import { AssetFrame, type AssetInfo, type AssetKind } from './AssetFrame';

type AssetProps = { path: string; ask: (prompt: string) => void };
const field = 'h-9 min-w-0 max-w-full rounded-lg border border-line bg-panel px-2 text-sm text-fg';
const label = 'flex min-w-0 max-w-full items-center gap-2 text-sm text-fg-2';
const controls = 'flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2';
const emptyOptions = {};

function kindOf(path: string): AssetKind | undefined {
  if (/\.(glb|gltf)$/i.test(path)) return 'model';
  if (/\.(frag|glsl)$/i.test(path)) return 'shader';
  if (/\.(png|jpe?g|webp)$/i.test(path)) return 'sprite';
  const kind = mediaKind(path);
  if (kind === 'audio' || kind === 'video') return kind;
}

function ModelTools({ blob }: { blob: Blob }) {
  const [info, setInfo] = useState<AssetInfo>({});
  const [clip, setClip] = useState(-1);
  const [wireframe, setWireframe] = useState(false);
  const [reset, setReset] = useState(0);
  return (
    <div className="space-y-3">
      <AssetFrame kind="model" title="3D model" blob={blob} options={{ clip, wireframe, reset }} onInfo={setInfo} />
      <div className={controls}>
        {Boolean(info.clips?.length) && (
          <label className={label}>
            Animation
            <select className={field} value={clip} onChange={(e) => setClip(Number(e.target.value))}>
              <option value={-1}>Rest pose</option>
              {info.clips?.map((name, i) => (
                <option translate="no" key={i} value={i}>
                  {name || String(i + 1)}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className={label}>
          <input type="checkbox" checked={wireframe} onChange={(e) => setWireframe(e.target.checked)} />
          Wireframe
        </label>
        <Button size="sm" onClick={() => setReset((n) => n + 1)}>
          Reset view
        </Button>
      </div>
      {info.meshes !== undefined && (
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs tabular-nums text-fg-3">
          <span>
            Meshes <b>{info.meshes}</b>
          </span>
          <span>
            Triangles <b>{info.triangles}</b>
          </span>
          <span>
            Animations <b>{info.clips?.length}</b>
          </span>
          {info.size && (
            <span>
              Size <b translate="no">{info.size.map((n) => Number(n.toPrecision(4))).join(' × ')} m</b>
            </span>
          )}
        </div>
      )}
      {!!info.bones?.length && (
        <details className="text-xs text-fg-2">
          <summary className="cursor-pointer">
            <span>Bones</span> · {info.bones.length}
          </summary>
          <ol className="mt-2 max-h-40 overflow-auto break-words" translate="no">
            {info.bones.slice(0, 512).map((name, i) => (
              <li key={i}>
                {i + 1} · {name}
              </li>
            ))}
          </ol>
        </details>
      )}
    </div>
  );
}

function NumberField({ name, value, max, onChange }: { name: string; value: number; max: number; onChange: (n: number) => void }) {
  // Allow a temporarily empty field while replacing a number on a phone.
  const [draft, setDraft] = useState(String(value));
  useEffect(() => setDraft(String(value)), [value]);
  return (
    <label className={label}>
      {name}
      <input
        className={field + ' w-[4.5rem]'}
        type="number"
        inputMode="numeric"
        min={1}
        max={max}
        value={draft}
        onChange={(e) => {
          const text = e.target.value;
          setDraft(text);
          const n = Number(text);
          if (Number.isInteger(n) && n >= 1 && n <= max) onChange(n);
        }}
        onBlur={() => setDraft(String(value))}
      />
    </label>
  );
}

function SpriteTools({ path, ask, blob }: AssetProps & { blob: Blob }) {
  const canAsk = useCanUseAgents();
  const [info, setInfo] = useState<AssetInfo>({});
  const [columns, setColumns] = useState(1);
  const [rows, setRows] = useState(1);
  const [frame, setFrame] = useState(0);
  const [fps, setFps] = useState(12);
  const [playing, setPlaying] = useState(false);
  const [onion, setOnion] = useState(false);
  const count = columns * rows;
  useEffect(() => {
    if (!playing || count < 2) return;
    const timer = window.setInterval(() => setFrame((n) => (n + 1) % count), 1000 / fps);
    return () => clearInterval(timer);
  }, [count, fps, playing]);
  function grid(change: () => void) {
    setPlaying(false);
    setFrame(0);
    change();
  }
  return (
    <div className="space-y-3">
      <AssetFrame kind="sprite" title="Sprite sheet preview" blob={blob} options={{ columns, rows, frame, onion }} onInfo={setInfo} />
      <div className={controls}>
        <NumberField name="Columns" value={columns} max={info.width ?? 1} onChange={(n) => grid(() => setColumns(n))} />
        <NumberField name="Rows" value={rows} max={info.height ?? 1} onChange={(n) => grid(() => setRows(n))} />
        <NumberField name="FPS" value={fps} max={60} onChange={setFps} />
        <label className={label}>
          <input type="checkbox" checked={onion} onChange={(e) => setOnion(e.target.checked)} />
          Onion skin
        </label>
      </div>
      <div className={controls}>
        <Button size="sm" disabled={count < 2} onClick={() => setPlaying(!playing)}>
          {playing ? 'Pause' : 'Play'}
        </Button>
        <label className={label + ' min-w-0 flex-1'}>
          <span>Frame</span>
          <input
            className="min-w-12 flex-1"
            type="range"
            min={1}
            max={count}
            value={frame + 1}
            disabled={count < 2}
            onChange={(e) => {
              setPlaying(false);
              setFrame(Number(e.target.value) - 1);
            }}
          />
          <span className="shrink-0 tabular-nums">
            {frame + 1} / {count}
          </span>
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-fg-3 tabular-nums">
          {info.width && (
            <>
              {info.width} × {info.height} px
            </>
          )}
        </span>
        {canAsk && (
          <Button
            size="sm"
            disabled={!info.width}
            onClick={() =>
              ask(
                `Use the sprite sheet at ${JSON.stringify(path)} in this game. Slice it into ${columns} columns by ${rows} rows, read frames left to right then top to bottom, and animate the ${count} frames at ${fps} FPS. The selected preview frame is ${frame + 1} (one-based). Onion skin is ${onion ? 'enabled' : 'disabled'} in the editor preview.`,
              )
            }
          >
            Apply sprite settings
          </Button>
        )}
      </div>
    </div>
  );
}

function ShaderTools({ blob, path, ask }: AssetProps & { blob: Blob }) {
  const canAsk = useCanUseAgents();
  const [draft, setDraft] = useState<string>();
  const [applied, setApplied] = useState(blob);
  const [revision, setRevision] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [reset, setReset] = useState(0);
  const [readError, setReadError] = useState(false);
  useEffect(() => {
    let active = true;
    blob.text().then(
      (source) => {
        if (active) setDraft(source);
      },
      () => {
        if (active) setReadError(true);
      },
    );
    return () => {
      active = false;
    };
  }, [blob]);
  return (
    <div className="space-y-3">
      <AssetFrame key={revision} kind="shader" title="Fragment shader preview" blob={applied} options={{ speed, reset, playing }} />
      <div className={controls}>
        <Button size="sm" onClick={() => setPlaying(!playing)}>
          {playing ? 'Pause' : 'Play'}
        </Button>
        <Button size="sm" onClick={() => setReset((n) => n + 1)}>
          Restart
        </Button>
        <label className={label}>
          Speed
          <select className={field} value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
            {[0.25, 0.5, 1, 2, 4].map((n) => (
              <option value={n} key={n}>
                {n}×
              </option>
            ))}
          </select>
        </label>
      </div>
      <details className="rounded-xl border border-line bg-panel px-3 py-2">
        <summary className="cursor-pointer text-sm font-medium">Shader source</summary>
        <p className="my-2 text-xs text-fg-3">
          Use main() with u_time, u_resolution and u_mouse, or mainImage() with iTime, iResolution and iMouse. Pointer coordinates are in pixels.
        </p>
        {readError && (
          <p role="alert" className="text-sm text-err">
            Could not read the shader source.
          </p>
        )}
        <textarea
          aria-label="Fragment shader source"
          translate="no"
          value={draft ?? ''}
          disabled={draft === undefined}
          spellCheck={false}
          onChange={(e) => setDraft(e.target.value)}
          className="min-h-36 w-full resize-y rounded-lg border border-line bg-bg p-2 font-mono text-xs"
        />
        <div className="mt-2 flex flex-wrap gap-2">
          <Button
            size="sm"
            disabled={!draft?.trim()}
            onClick={() => {
              setApplied(new Blob([draft!], { type: 'text/plain' }));
              setRevision((n) => n + 1);
            }}
          >
            Run shader
          </Button>
          {canAsk && (
            <Button
              size="sm"
              disabled={!draft?.trim()}
              onClick={() => ask(`Apply this fragment shader to ${JSON.stringify(path)} in the game project. The following is its GLSL source:\n\n${draft}`)}
            >
              Apply shader
            </Button>
          )}
        </div>
      </details>
    </div>
  );
}

function SelectedAsset({ path, ask }: AssetProps) {
  const kind = kindOf(path);
  const [blob, setBlob] = useState<Blob>();
  const [error, setError] = useState('');
  useEffect(() => {
    if (!kind) return;
    const controller = new AbortController();
    async function read() {
      try {
        const res = await fetch(mu('/api/fs/raw?path=' + encodeURIComponent(path)), { signal: controller.signal });
        if (!res.ok) throw new Error(`Could not read the asset (HTTP ${res.status}).`);
        const limit = kind === 'shader' ? 1024 * 1024 : 128 * 1024 * 1024;
        if (Number(res.headers.get('Content-Length')) > limit) {
          void res.body?.cancel();
          throw new Error('File is too large to preview');
        }
        const file = await res.blob();
        if (file.size > limit) throw new Error('File is too large to preview');
        const type = mimeOfName(path);
        if (!controller.signal.aborted) setBlob(type === 'application/octet-stream' ? file : file.slice(0, file.size, type));
      } catch (e) {
        if (!controller.signal.aborted) setError(e instanceof Error ? e.message : 'Could not read the asset.');
      }
    }
    void read();
    return () => controller.abort();
  }, [kind, path]);
  if (!kind)
    return (
      <p className="text-sm text-fg-3">
        Open the original file to inspect this asset. The preview supports embedded GLB and glTF models, sprite sheets, fragment shaders, audio and video.
      </p>
    );
  if (error)
    return (
      <p role="alert" className="text-sm text-err">
        {error}
      </p>
    );
  if (!blob)
    return (
      <p role="status" className="text-sm text-fg-3">
        Reading asset…
      </p>
    );
  if (kind === 'model') return <ModelTools blob={blob} />;
  if (kind === 'sprite') return <SpriteTools path={path} ask={ask} blob={blob} />;
  if (kind === 'shader') return <ShaderTools path={path} ask={ask} blob={blob} />;
  return <AssetFrame kind={kind} title={kind === 'audio' ? 'Audio preview' : 'Video preview'} blob={blob} options={emptyOptions} />;
}

export function AssetTools({ path, ask }: AssetProps) {
  return <SelectedAsset key={path} path={path} ask={ask} />;
}
