import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { KIT_LIBS, THREE_BASE } from '@shared/app-media';
import { modelRuntime } from './AssetModel';
import { shaderRuntime } from './AssetShader';

export type AssetKind = 'model' | 'shader' | 'sprite' | 'audio' | 'video';
export type AssetInfo = { width?: number; height?: number; meshes?: number; triangles?: number; clips?: string[]; size?: number[]; bones?: string[] };
type Options = Record<string, boolean | number>;

const spriteRuntime = String.raw`
async function openAsset(blob, report) {
  const image = new Image();
  const url = URL.createObjectURL(blob);
  try {
    image.src = url;
    await image.decode();
  } catch { throw new Error('The browser could not decode this sprite sheet.'); }
  finally { URL.revokeObjectURL(url); }
  const canvas = document.createElement('canvas');
  document.body.append(canvas);
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable.');
  let options;
  function draw() {
    if (!options) return;
    const {columns, rows, frame, onion} = options;
    const width = image.naturalWidth, height = image.naturalHeight;
    const scale = Math.min(devicePixelRatio, 2);
    const w = Math.max(1, Math.round(innerWidth * scale)), h = Math.max(1, Math.round(innerHeight * scale));
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    context.clearRect(0, 0, w, h);
    context.imageSmoothingEnabled = false;
    const zoom = Math.min(canvas.width / (width / columns), canvas.height / (height / rows)) * .88;
    function tile(index, alpha) {
      const col = index % columns, row = Math.floor(index / columns);
      const sx = Math.floor(col * width / columns), sy = Math.floor(row * height / rows);
      const w = Math.floor((col + 1) * width / columns) - sx, h = Math.floor((row + 1) * height / rows) - sy;
      if (!w || !h) return;
      context.globalAlpha = alpha;
      context.drawImage(image, sx, sy, w, h, (canvas.width-w*zoom)/2, (canvas.height-h*zoom)/2, w*zoom, h*zoom);
    }
    const blend = onion && columns * rows > 1;
    if (blend) tile((frame - 1 + columns*rows) % (columns*rows), .45);
    tile(frame, blend ? .75 : 1);
  }
  addEventListener('resize', draw);
  report({ width: image.naturalWidth, height: image.naturalHeight });
  return next => { options = next; draw(); };
}
`;

const mediaRuntime = String.raw`
async function openAsset(blob, report, kind) {
  const player = document.createElement(kind);
  player.controls = true;
  player.playsInline = true;
  player.preload = 'metadata';
  player.onerror = () => report({error: 'This browser could not play the file. Open the original in a compatible player.'});
  player.onloadedmetadata = () => report({});
  player.src = URL.createObjectURL(blob);
  document.body.append(player);
  return () => {};
}
`;

// /partframe supplies an independent policy. srcdoc would inherit the app's script-src 'self'.
// This document contains only bundled code and the pinned library paths. All asset data goes over a private port.
function previewDocument(kind: AssetKind) {
  const nonce = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
  const model = kind === 'model';
  const policy = [
    "default-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    `script-src 'nonce-${nonce}'${model ? ' ' + THREE_BASE : ''}`,
    `style-src 'nonce-${nonce}'`,
    'img-src blob: data:',
    'media-src blob:',
    model ? 'connect-src blob: data:' : "connect-src 'none'",
  ].join('; ');
  const modules = { imports: { three: THREE_BASE + KIT_LIBS.three.js, 'three/addons/': THREE_BASE + 'examples/jsm/' } };
  const runtime = model ? modelRuntime : kind === 'sprite' ? spriteRuntime : kind === 'shader' ? shaderRuntime : mediaRuntime;
  return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${policy}">
<meta name="referrer" content="no-referrer">
<style nonce="${nonce}">
*{box-sizing:border-box}html,body{margin:0;width:100%;height:100%;overflow:hidden}body{display:grid;place-items:center;background:#131923;color-scheme:dark}
@media(prefers-color-scheme:light){body{background:#edf0f4;color-scheme:light}}
canvas,video{display:block;width:100%;height:100%;object-fit:contain}canvas{touch-action:none}audio{width:min(96%,44rem)}
</style>
${model ? `<script type="importmap" nonce="${nonce}">${JSON.stringify(modules)}</script>` : ''}
</head><body><script nonce="${nonce}">
${runtime}
const start = async event => {
  if (event.source !== parent || event.data?.type !== 'game-asset-open' || !event.ports[0]) return;
  removeEventListener('message', start);
  const port = event.ports[0];
  let options = event.data.options, update;
  port.onmessage = e => { options = e.data; if (update) update(options); };
  const report = info => port.postMessage(info);
  try {
    update = await openAsset(event.data.blob, report, '${kind}');
    update(options);
  } catch (e) { report({error: String(e.message || e)}); }
};
addEventListener('message', start);
parent.postMessage({type:'game-asset-ready'},'*');
</script></body></html>`;
}

export function AssetFrame({ kind, title, blob, options, onInfo }: { kind: AssetKind; title: string; blob: Blob; options: Options; onInfo?: (info: AssetInfo) => void }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const port = useRef<MessagePort | null>(null);
  const current = useRef({ options, onInfo });
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [error, setError] = useState('');
  const html = useMemo(() => previewDocument(kind), [kind]);
  useLayoutEffect(() => {
    current.current = { options, onInfo };
    port.current?.postMessage(options);
  }, [options, onInfo]);
  useLayoutEffect(() => {
    const timer = window.setTimeout(() => {
      setStatus('error');
      setError('Could not start the sandboxed preview.');
    }, 15000);
    const receive = (e: MessageEvent) => {
      const target = frame.current?.contentWindow;
      if (!target || e.source !== target || e.origin !== 'null') return;
      if (e.data?.type === 'n-part-ready') {
        target.postMessage({ type: 'n-part-page', html }, '*');
      } else if (e.data?.type === 'game-asset-ready') {
        clearTimeout(timer);
        port.current?.close();
        const channel = new MessageChannel();
        port.current = channel.port1;
        channel.port1.onmessage = ({ data }) => {
          if (typeof data.error === 'string') {
            setError(data.error);
            setStatus('error');
          } else {
            setStatus('ready');
            current.current.onInfo?.(data);
          }
        };
        target.postMessage({ type: 'game-asset-open', blob, options: current.current.options }, '*', [channel.port2]);
      }
    };
    window.addEventListener('message', receive);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('message', receive);
      port.current?.close();
      port.current = null;
    };
  }, [blob, html]);
  return (
    <div className="min-w-0">
      <div className="relative overflow-hidden rounded-xl border border-line bg-bg-2">
        <iframe
          ref={frame}
          title={title}
          src="/partframe"
          sandbox="allow-scripts"
          referrerPolicy="no-referrer"
          className={kind === 'audio' ? 'block h-20 w-full border-0' : 'block h-[clamp(12rem,38vh,28rem)] w-full border-0'}
        />
        {status === 'loading' && (
          <div role="status" className="pointer-events-none absolute inset-0 grid place-items-center text-sm text-fg-3">
            Loading preview…
          </div>
        )}
        {status === 'error' && (
          <div role="alert" className="absolute inset-0 overflow-auto bg-bg-2 p-4 text-sm whitespace-pre-wrap break-words text-err">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
