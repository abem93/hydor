import { useEffect, useState } from 'react';
import { Box, FilePlus2, Gamepad2, Image, Layers, Plug, RefreshCw, Sparkles, TestTube2 } from 'lucide-react';
import { ConnectDialog } from '../connections/ConnectDialog';
import { useConn } from '../connections/store';
import type { CatalogApp } from '@shared/connections';
import type { PluginView } from '@shared/plugins';
import { isAdminNow } from '../../lib/store';
import type { Space } from '@shared/spaces';
import { STARTERS, type GameProject, type Starter } from '@shared/games';
import { api, enc, post, put } from '../../lib/api';
import { closeProject, go, useFilePeek } from '../../lib/nav';
import { toastError, useCanUseAgents } from '../../lib/store';
import { Button, cx, IconButton, inputCls, Throbber } from '../../components/ui';
import { startInSpace } from '../spaces/parts';
import { AssetTools } from './AssetTools';
import { NativeScene } from './NativeScene';
import { Play } from './Play';

const panel = 'min-w-0 rounded-2xl border border-line bg-panel p-4';
const link = 'flex min-w-0 items-center gap-2 rounded-lg px-3 py-2 text-left text-[13px] font-medium hover:bg-bg-2';
const tabs = [
  ['play', 'Play', Gamepad2],
  ['assets', 'Assets', Image],
  ['tests', 'Tests', TestTube2],
  ['design', 'Design', Layers],
  ['tools', 'Tools', Plug],
] as const;
type Tab = (typeof tabs)[number][0];
const support = [
  ['Godot', 'https://github.com/NPGameDev/godot-mcp-toolkit', 'Scenes, nodes and runtime inspection'],
  ['Unity', 'https://github.com/CoplayDev/unity-mcp', 'Editor, assets and console'],
  ['Unreal Engine', 'https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor?lang=en-US', 'Actors, Blueprints and automation'],
  ['Blender', 'https://github.com/ahujasid/mcp-for-blender', 'Models, animation and materials'],
  ['Aseprite', 'https://aseprite.org/docs/cli', 'Sprite sheet export'],
  ['Tiled', 'https://doc.mapeditor.org/en/stable/reference/json-map-format/', 'Tile map export'],
  ['PixelLab', 'https://www.pixellab.ai/mcp', 'Pixel art and animation'],
  ['Meshy', 'https://docs.meshy.ai/en/api/remote-mcp', '3D generation'],
] as const;

export function openFile(path: string) {
  useFilePeek.setState({ file: { path } });
}
const brief = 'GAME.md';
const draft =
  '# Game design\n\n## Core loop and controls\n\n## Art direction and approved references\n\n## Performance and platforms\n\n## AI and asset preferences\n\nAsk before spending credits or publishing builds.\n\n## Playtest goals\n';
export default function GameTab({ s }: { s: Space }) {
  const [tab, setTab] = useState<Tab>('play'),
    [project, setProject] = useState<GameProject>(),
    [version, reload] = useState(0);
  const [selected, select] = useState(''),
    [build, setBuild] = useState(''),
    [replay, setReplay] = useState(''),
    [error, setError] = useState(''),
    [pending, setPending] = useState(false);
  const [filter, setFilter] = useState(''),
    [category, setCategory] = useState('');
  const canAsk = useCanUseAgents();
  const [connect, setConnect] = useState<CatalogApp | null>(null);
  const [plugin, setPlugin] = useState<PluginView>();
  const apps = useConn((s) => s.apps);
  const connected = useConn((s) => s.connections);
  useEffect(() => {
    if (tab === 'tools' && isAdminNow()) {
      void useConn.getState().loadCatalog();
      void useConn.getState().load();
      const controller = new AbortController();
      api<PluginView>('/api/plugins/game-dev', { signal: controller.signal }).then(setPlugin, () => setPlugin(undefined));
      return () => controller.abort();
    }
  }, [tab, version]);
  const root = s.folder.replace(/[\\/]$/, '') + '/';
  const base = `/api/projects/${enc(s.id)}/game`;
  const refresh = () => reload((v) => v + 1);
  useEffect(() => {
    let live = true;
    setError('');
    api<GameProject>(base).then(
      (r) => {
        if (live) setProject(r);
      },
      (e) => {
        if (live) setError(e.message);
      },
    );
    return () => {
      live = false;
    };
  }, [version, base]);
  if (!project)
    return error ? (
      <div>
        {error} <Button onClick={refresh}>Retry</Button>
      </div>
    ) : (
      <Throbber />
    );
  const { engines, assets, canEdit } = project;
  const ask = (prompt: string) => {
    closeProject();
    const context = engines.map((e) => [e.name, e.version].filter(Boolean).join(' ')).join(', ');
    startInSpace(
      s,
      [
        prompt,
        context && 'Detected in the project: ' + context,
        project.hasDesign && 'Read GAME.md for the design, asset preferences and playtest requirements.',
        'Follow the game development skills that apply. Verify changes in a running game when possible and report what you actually checked.',
      ]
        .filter(Boolean)
        .join('\n\n'),
    );
  };
  const create = async (kind: Starter) => {
    setPending(true);
    try {
      const r = await post<{ file: string }>(base, { kind });
      setBuild(r.file);
      setReplay('');
      refresh();
    } catch (e) {
      toastError(e);
    } finally {
      setPending(false);
    }
  };
  const makeDesign = async () => {
    try {
      if (!project.hasDesign) {
        await put('/api/fs/write', { path: root + brief, content: draft, create: true });
        refresh();
      }
      openFile(root + brief);
    } catch (e) {
      toastError(e);
    }
  };
  const games = assets.filter((a) => a.kind === 'Build');
  const tests = assets.filter((a) => a.kind === 'Replay');
  const content = assets.filter((a) => a.kind !== 'Build' && a.kind !== 'Replay');
  const shown = content.filter((a) => (!category || a.kind === category) && a.file.toLowerCase().includes(filter.toLowerCase()));
  const file = shown.find((a) => a.file === selected)?.file ?? shown[0]?.file;
  function to(view: Tab) {
    setTab(view);
    if (view === 'play') setReplay('');
  }
  return (
    <div className="space-y-4 text-sm">
      <div className="flex flex-wrap items-center gap-1">
        {tabs.map(([id, label, Icon]) => (
          <button key={id} aria-pressed={tab === id} className={cx(link, tab === id ? 'bg-bg-2 text-fg' : 'text-fg-3')} onClick={() => to(id)}>
            <Icon size={16} />
            {label}
          </button>
        ))}
        <div className="ml-auto flex items-center">
          <IconButton label="Refresh" onClick={refresh}>
            <RefreshCw size={15} />
          </IconButton>
        </div>
      </div>
      {error && <p role="alert">{error}</p>}
      {project.partial && <p className="text-fg-3">Some files could not be listed. Open Files for the full project.</p>}
      {tab === 'play' && (
        <>
          {build && games.some((a) => a.file === build) && (
            <Play
              key={build + replay}
              root={root}
              build={build}
              replay={replay}
              canEdit={canEdit}
              ask={canAsk ? ask : undefined}
              refresh={refresh}
              close={() => {
                setBuild('');
                setReplay('');
              }}
            />
          )}
          <div className="grid gap-4 lg:grid-cols-2">
            <section className={panel}>
              <h2 className="mb-3 font-semibold">In this project</h2>
              {games.map((a) => (
                <button
                  key={a.file}
                  className={cx(link, 'w-full')}
                  onClick={() => {
                    setBuild(a.file);
                    setReplay('');
                  }}
                >
                  <Gamepad2 size={16} className="shrink-0 text-accent" />
                  <span className="truncate" translate="no">
                    {a.file}
                  </span>
                  <span className="ml-auto text-accent">Play</span>
                </button>
              ))}
              {engines.map((e) => (
                <div className="flex flex-wrap items-center gap-1 py-1" key={e.name}>
                  <button className={cx(link, 'flex-1')} title={e.file} onClick={() => openFile(root + e.file)}>
                    <Box size={16} />
                    <span translate="no">
                      {e.name} {e.version}
                    </span>
                  </button>
                  {canAsk && (
                    <Button
                      size="sm"
                      onClick={() =>
                        ask(
                          `Inspect my ${e.name} project using the Game development plugin and any connected editor. Identify versions, active scene and available tools. Report setup gaps and run a safe smoke test in a scratch copy if supported.`,
                        )
                      }
                    >
                      Check setup
                    </Button>
                  )}
                </div>
              ))}
              {!engines.length && !games.length && <p className="text-fg-3">Choose a starter or open a project with a game engine, scene or browser build.</p>}
              <div className="mt-3 flex flex-wrap gap-2">
                <Button size="sm" onClick={() => go('/preview')}>
                  Preview dev server
                </Button>
                <Button size="sm" onClick={() => to('tools')}>
                  Connect an editor
                </Button>
              </div>
            </section>
            {canEdit && (
              <section className={panel}>
                <h2 className="font-semibold">Start a game</h2>
                <p className="my-2 text-[13px] text-fg-3">Create a playable HTML file here. The starter loads its engine from jsDelivr.</p>
                {(['phaser', 'three'] as const).map((kind) => (
                  <button
                    key={kind}
                    disabled={pending}
                    className={cx(link, 'my-1 w-full border border-line py-3')}
                    onClick={() => {
                      setReplay('');
                      if (games.some((a) => a.file === STARTERS[kind])) setBuild(STARTERS[kind]);
                      else void create(kind);
                    }}
                  >
                    {kind === 'phaser' ? <Layers size={19} /> : <Box size={19} />}
                    <span translate="no">{kind === 'phaser' ? 'Phaser · 2D' : 'Three.js · 3D'}</span>
                    <span className="ml-auto text-accent">{games.some((a) => a.file === STARTERS[kind]) ? 'Open' : 'Create'}</span>
                  </button>
                ))}
                {canAsk && (
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<Sparkles size={15} />}
                    onClick={() =>
                      ask(
                        'Help me make a playable first level. Use the existing engine if present. Start by confirming the core mechanic, 2D or 3D, controls and target platform.',
                      )
                    }
                  >
                    Build with an agent
                  </Button>
                )}
              </section>
            )}
          </div>
        </>
      )}
      {tab === 'assets' && (
        <div className="grid gap-4 lg:grid-cols-[minmax(230px,1fr)_2fr]">
          <section className={panel}>
            <div className="flex gap-2">
              <input
                className={cx(inputCls, 'min-w-0 w-full')}
                aria-label="Find assets"
                placeholder="Find assets"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
              <select className={cx(inputCls, 'max-w-[48%]')} aria-label="Asset type" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">All</option>
                {[...new Set(content.map((a) => a.kind))].map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-2 max-h-48 overflow-y-auto lg:max-h-96">
              {shown.map((a) => (
                <button
                  className={cx(link, 'block w-full truncate', file === a.file && 'bg-bg-2 text-accent')}
                  title={a.file}
                  key={a.file}
                  onClick={() => select(a.file)}
                >
                  <span className="block truncate" translate="no">
                    {a.file}
                  </span>
                </button>
              ))}
              {!shown.length && <p className="py-4 text-fg-3">No matching assets</p>}
            </div>
          </section>
          {file && (
            <section className={panel}>
              <header className="mb-3 flex flex-wrap items-center gap-2">
                <b className="min-w-0 flex-1 truncate" translate="no">
                  {file}
                </b>
                <Button size="sm" onClick={() => openFile(root + file)}>
                  Open file
                </Button>
              </header>
              {/\.(tscn|unity|prefab)$/i.test(file) ? <NativeScene key={file} path={root + file} /> : <AssetTools key={file} path={root + file} ask={ask} />}
              {canAsk && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    onClick={() =>
                      ask(
                        'Inspect this game asset and locate its dependencies and references. Report import, scale, animation or performance issues. File: ' +
                          JSON.stringify(file),
                      )
                    }
                  >
                    Inspect with agent
                  </Button>
                  <Button
                    size="sm"
                    onClick={() =>
                      ask('Add this file to the approved visual references in GAME.md. Describe its style, scale and palette for re-use: ' + JSON.stringify(file))
                    }
                  >
                    Use as reference
                  </Button>
                </div>
              )}
            </section>
          )}
        </div>
      )}
      {tab === 'tests' && (
        <section className={panel}>
          <h2 className="font-semibold">Playtests</h2>
          {!tests.length && <p className="py-3 text-fg-3">Play a starter, record some inputs and save a test to replay it here.</p>}
          {tests.map((a) => (
            <div key={a.file} className="flex flex-wrap items-center gap-2 border-b border-line py-3">
              <button className="min-w-0 flex-1 truncate text-left" onClick={() => openFile(root + a.file)} translate="no">
                {a.file}
              </button>
              <Button
                size="sm"
                onClick={async () => {
                  try {
                    const r = await api<{ content: string }>('/api/fs/read?path=' + enc(root + a.file));
                    const data = JSON.parse(r.content);
                    if (!games.some((g) => g.file === data?.build)) throw Error('The original build was not found');
                    setReplay(a.file);
                    setBuild(data.build);
                    setTab('play');
                  } catch (e) {
                    toastError(e);
                  }
                }}
              >
                Replay
              </Button>
            </div>
          ))}
          {canAsk && (
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                [
                  'Playtest with agent',
                  'Use game-playtesting. Run the game, use existing replay files and explore boundaries, collisions, restarts and saves. Record failing inputs, screenshots and test results. Keep reproducible regressions as tests.',
                ],
                ['Profile', 'Use game-optimization to measure frame time, memory and loading on the same replay. Keep a baseline and compare changes.'],
                [
                  'Balance',
                  'Use game-balancing. Simulate progression and combat across fixed seeds and show the measured curves with an interactive game-balance card.',
                ],
                ['Prepare release', 'Use game-release. Verify exports, controls, assets and saves. Make a local test build and report issues. Do not publish.'],
              ].map(([label, prompt]) => (
                <Button key={label} size="sm" onClick={() => ask(prompt)}>
                  {label}
                </Button>
              ))}
            </div>
          )}
        </section>
      )}
      {tab === 'design' && (
        <section className={panel}>
          <h2 className="font-semibold">Game design and art direction</h2>
          <p className="my-3 text-fg-3">
            Keep controls, game rules, approved assets, generation preferences and test goals together in <code>GAME.md</code>.
          </p>
          <div className="flex flex-wrap gap-2">
            {(project.hasDesign || canEdit) && (
              <Button size="sm" onClick={() => void makeDesign()} icon={<FilePlus2 size={15} />}>
                {project.hasDesign ? 'Open design' : 'Create design'}
              </Button>
            )}
            {canAsk && (
              <>
                <Button
                  size="sm"
                  onClick={() => ask('Use game-design to develop a concrete core loop, controls, milestones and art references in GAME.md with me.')}
                >
                  Plan with agent
                </Button>
                <Button
                  size="sm"
                  onClick={() =>
                    ask(
                      'Use GAME.md to divide the next playable milestone among Hydor subagents for gameplay, level design, art and QA. Assign separate files and define integration checks first.',
                    )
                  }
                >
                  Split project work
                </Button>
              </>
            )}
          </div>
        </section>
      )}
      {tab === 'tools' && (
        <section className={panel}>
          <h2 className="font-semibold">Engine and asset tools</h2>
          <p className="my-3 text-fg-3">Game development is on by default for game tasks. Connect each editor or service separately.</p>
          <div className="mb-3 flex flex-wrap gap-2">
            <Button size="sm" variant="primary" onClick={() => go('/settings?s=plugins')}>
              {plugin ? (
                <>
                  <span translate="no">{plugin.title}</span>
                  <span>·</span>
                  <span>{plugin.enabled ? 'On' : 'Off'}</span>
                </>
              ) : (
                'Plugins'
              )}
            </Button>
            {plugin?.enabled && plugin.missing.commands.length > 0 && (
              <span className="self-center text-xs text-warn">
                Missing <code translate="no">{plugin.missing.commands.join(', ')}</code>
              </span>
            )}
            <Button size="sm" onClick={() => go('/settings?s=mcp')}>
              MCP servers
            </Button>
            <Button size="sm" onClick={() => go('/apps/connected')}>
              Connected apps
            </Button>
          </div>
          <ConnectDialog app={connect} open={!!connect} onClose={() => setConnect(null)} />
          {support.map(([name, url, description]) => {
            const app = apps?.find((a) => a.name === name);
            const account = connected?.find((c) => c.app.id === app?.id);
            return (
              <div key={name} className="flex flex-wrap items-center gap-2 border-t border-line py-3">
                <a className="min-w-32 font-medium text-accent" href={url} target="_blank" rel="noreferrer" translate="no">
                  {name} ↗
                </a>
                <span className="grow text-[13px] text-fg-3">{description}</span>
                {isAdminNow() &&
                  app &&
                  (account ? (
                    <Button size="sm" onClick={() => go('/apps/connected')}>
                      {!account.enabled ? 'Off' : account.status === 'ok' ? 'Connected' : account.status === 'error' ? 'Connection failed' : 'Check connection'}
                    </Button>
                  ) : (
                    <Button size="sm" onClick={() => setConnect(app)}>
                      Connect
                    </Button>
                  ))}
                {canAsk && (
                  <Button
                    size="sm"
                    onClick={() =>
                      ask(
                        `Check my ${name} connection for this project. Consult the setup instructions at ${url}. Identify the installed version and transport, and test with a read-only operation. Ask before installing, editing settings or spending credits.`,
                      )
                    }
                  >
                    Check setup
                  </Button>
                )}
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
