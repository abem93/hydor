import { useEffect, useState } from 'react';
import { api, enc } from '../../lib/api';
import { inspectScene, type SceneComponent, type SceneFile, type SceneNode, type ScenePreview } from './scene';

function Properties({ properties }: Pick<SceneComponent, 'properties'>) {
  if (!properties.length) return null;
  return (
    <dl className="grid min-w-0 grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-2 gap-y-1 text-xs [overflow-wrap:anywhere]" translate="no">
      {properties.map(({ key, value }, index) => (
        <div key={index} className="contents">
          <dt className="text-fg-3">{key}</dt>
          <dd className="m-0 whitespace-pre-wrap font-mono text-fg">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function SceneList({ nodes }: { nodes: SceneNode[] }) {
  const [index, select] = useState(0);
  const selected = nodes[index];
  if (!selected) return <p className="text-sm text-fg-3">Empty</p>;
  return (
    <section className="min-w-0 overflow-hidden rounded-lg border border-line bg-panel">
      <div className="flex items-baseline justify-between gap-2 border-b border-line px-3 py-2">
        <h3 className="font-semibold text-fg">Objects</h3>
        <span className="text-xs tabular-nums text-fg-3">{nodes.length}</span>
      </div>
      <ol className="m-0 max-h-64 list-none overflow-y-auto overscroll-contain p-1">
        {nodes.map((n, i) => (
          <li key={n.id} style={{ paddingInlineStart: Math.min(n.depth, 8) * 10 }}>
            <button
              type="button"
              aria-pressed={i === index}
              onClick={() => select(i)}
              translate="no"
              className={
                'flex min-h-9 w-full min-w-0 items-center justify-between gap-2 rounded px-2 text-start text-sm hover:bg-bg-2 ' +
                (i === index ? 'bg-bg-2 font-semibold text-accent' : 'text-fg')
              }
            >
              <span className="min-w-0 truncate" title={n.name}>
                {n.name}
              </span>
              <span className="max-w-[45%] shrink-0 truncate text-xs font-normal text-fg-3">{n.type}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="max-h-72 space-y-3 overflow-y-auto overscroll-contain border-t border-line p-3" key={selected.id}>
        <h4 className="flex flex-wrap items-baseline gap-x-2 text-sm font-semibold [overflow-wrap:anywhere]" translate="no">
          {selected.name} <span className="text-xs font-normal text-fg-3">{selected.type}</span>
        </h4>
        <Properties properties={selected.properties} />
        {selected.components.map((component, i) => (
          <div key={i} className="space-y-1 border-s-2 border-line ps-2">
            <h5 className="text-xs font-semibold text-fg-2 [overflow-wrap:anywhere]" translate="no">
              {component.type}
            </h5>
            <Properties properties={component.properties} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function NativeScene({ path }: { path: string }) {
  const [loaded, setLoaded] = useState<{ path: string; preview: ScenePreview }>();
  useEffect(() => {
    const controller = new AbortController();
    async function read() {
      let preview: ScenePreview;
      try {
        const file = await api<SceneFile | null>('/api/fs/read?path=' + enc(path), { signal: controller.signal });
        if (controller.signal.aborted) return;
        preview = inspectScene(path, file);
      } catch {
        preview = { error: 'Preview unavailable' };
      }
      if (!controller.signal.aborted) setLoaded({ path, preview });
    }
    void read();
    return () => controller.abort();
  }, [path]);
  if (loaded?.path !== path)
    return (
      <p role="status" className="text-sm text-fg-3">
        Loading…
      </p>
    );
  if ('error' in loaded.preview)
    return (
      <p role="status" className="text-sm text-fg-3">
        {loaded.preview.error}
      </p>
    );
  return <SceneList key={path} nodes={loaded.preview.nodes} />;
}
