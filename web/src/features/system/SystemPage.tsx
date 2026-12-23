import { Fragment, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearch } from 'wouter';
import { Activity, ArrowDown, ArrowUp, ArrowUpRight, Bot, ChevronRight, Cpu, Fan, FolderOpen, Gauge, HardDrive, MemoryStick, Microchip, Network, NotebookText, Search, Server, Thermometer, Zap } from 'lucide-react';
import type { KernelInfo, ProcInfo, SystemInfo, SystemSample } from '@shared/types';
import { uptime, useMonitorData, useSystemReadings } from './readings';
import { post } from '../../lib/api';
import { ago, basename, bytes, pct, rate, tildify } from '../../lib/format';
import { go, openFile, sessionPath } from '../../lib/nav';
import { AgentIcon } from '../../components/AgentIcon';
import { limitsText, type SessionResources } from './sessionUse';
import { canReveal, reveal, revealLabel } from '../../lib/reveal';
import { toastError, useApp } from '../../lib/store';
import { CoreGrid, Legend, Meter, severityColor, Sparkline, TimeSeries } from '../../components/charts';
import { SystemHeader } from './SystemHeader';
import { Button, cx, IconButton, Throbber, Segmented, useConfirm } from '../../components/ui';
import './Monitor.css';

const SECTIONS = [
  { id: 'charts', label: 'Charts', icon: Activity },
  { id: 'sessions', label: 'Sessions', icon: Bot },
  { id: 'processes', label: 'Processes', icon: Server },
  { id: 'network', label: 'Network', icon: Network },
  { id: 'disk', label: 'Storage', icon: HardDrive },
  { id: 'hardware', label: 'Hardware', icon: Cpu },
] as const;
type Section = (typeof SECTIONS)[number]['id'];
type Reading = 'cpu' | 'memory' | 'gpu' | 'network' | 'disk';
type Target = Section | Reading;

// Follow the resource colors on System → Overview.
const COLORS: Record<Reading, string> = {
  cpu: 'var(--viz-1)', memory: 'var(--viz-7)', gpu: 'var(--viz-5)', network: 'var(--viz-3)', disk: 'var(--viz-2)',
};

function monitorTarget(search: string): Target {
  const id = new URLSearchParams(search).get('section');
  if (id === 'cpu' || id === 'memory' || id === 'gpu') return id;
  return SECTIONS.find((s) => s.id === id)?.id ?? 'charts';
}

function Retry({ onRetry, busy }: { onRetry: () => void; busy: boolean }) {
  return (
    <div role="alert" className="monitor-error">
      <span>Could not update</span>
      <Button size="sm" onClick={onRetry} disabled={busy}>{busy && <Throbber />} <span>Retry</span></Button>
    </div>
  );
}

function Loading() {
  return (
    <div role="status" className="flex items-center justify-center gap-2 py-6 text-fg-3">
      <Throbber size={22} /> Loading…
    </div>
  );
}

function Card({ panel, icon, title, right, children }: {
  panel?: Target;
  icon: React.ReactNode;
  title: React.ReactNode;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  const id = useId();
  return (
    <section data-monitor-panel={panel} aria-labelledby={id} tabIndex={panel ? -1 : undefined} className="monitor-card">
      <header>
        <h2 id={id}>{icon}{title}</h2>
        {right}
      </header>
      {children}
    </section>
  );
}

function Tile({ reading, active, onPick, icon, label, value, sub, spark, sparkMax }: {
  reading: Reading;
  active: Target;
  onPick: (target: Target) => void;
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  sub: React.ReactNode;
  spark: number[];
  sparkMax?: number;
}) {
  return (
    <button type="button" data-monitor-reading={reading} aria-current={active === reading ? 'location' : undefined} onClick={() => onPick(reading)}>
      <span className="monitor-label">{icon}{label}<ChevronRight size={13} /></span>
      <strong>{value}</strong>
      <span className="monitor-sub">{sub}</span>
      <div aria-hidden className="monitor-trend">
        <Sparkline values={spark.slice(-60)} max={sparkMax} height={23} color={COLORS[reading]} />
      </div>
    </button>
  );
}

function ProcTable({ info }: { info: SystemInfo }) {
  const [sort, setSort] = useState<'cpu' | 'mem' | 'gpu'>('cpu');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<number | null>(null);
  const { byCpu, byMem, gpu } = info.processes;
  const by = sort === 'gpu' && !gpu.length ? 'cpu' : sort;
  const term = query.trim().toLowerCase();
  // The host sends only its top lists. A match may appear in several, with VRAM only on the GPU list.
  const list = useMemo(() => {
    if (!term) return by === 'cpu' ? byCpu : by === 'mem' ? byMem : gpu;
    const all = new Map([...byCpu, ...byMem, ...gpu].map((p) => [p.pid, p]));
    const score = (p: ProcInfo) => by === 'cpu' ? p.cpu : by === 'mem' ? p.rss : p.gpuMem ?? 0;
    return [...all.values()]
      .filter((p) => [p.name, String(p.pid), p.cmd, p.user].some((v) => v.toLowerCase().includes(term)))
      .sort((a, b) => score(b) - score(a));
  }, [term, by, byCpu, byMem, gpu]);

  return (
    <Card
      panel="processes"
      icon={<Server size={16} />}
      title="Top processes"
      right={
        <Segmented
          size="sm"
          label="Sort by"
          value={by}
          onChange={setSort}
          options={[
            { value: 'cpu', label: 'CPU' },
            { value: 'mem', label: 'Memory' },
            ...(gpu.length ? [{ value: 'gpu' as const, label: 'GPU' }] : []),
          ]}
        />
      }
    >
      <label className="monitor-search">
        <Search size={15} />
        <input type="search" aria-label="Search top processes" placeholder="Name, PID, command or user" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      {!list.length ? (
        <p role="status" className="monitor-empty">{term ? 'No matching processes.' : 'No process readings available.'}</p>
      ) : (
        <table className="monitor-table" aria-label="Top processes">
          <thead>
            <tr>
              <th scope="col">Process</th>
              <th scope="col" className="monitor-wide">PID</th>
              <th scope="col" className="monitor-wide">User</th>
              <th scope="col" title="100% CPU means one core is fully in use." aria-sort={by === 'cpu' ? 'descending' : undefined}>CPU</th>
              <th scope="col" aria-sort={by === 'mem' ? 'descending' : undefined}>Memory</th>
              {by === 'gpu' && <th scope="col" aria-sort="descending">VRAM</th>}
            </tr>
          </thead>
          <tbody translate="no">
            {list.map((p) => (
              <Fragment key={p.pid}>
                <tr title={p.cmd}>
                  <td>
                    <button type="button" aria-expanded={expanded === p.pid} onClick={() => setExpanded(expanded === p.pid ? null : p.pid)}>
                      <ChevronRight size={13} />
                      <span className="truncate">{p.name}</span>
                      <span className="monitor-wide min-w-0 flex-1 truncate font-mono text-[11px] font-normal text-fg-3">{p.cmd.replace(/^\S*\//, '')}</span>
                    </button>
                    <span className="monitor-narrow">{p.pid} · {p.user}</span>
                  </td>
                  <td className="monitor-wide">{p.pid}</td>
                  <td className="monitor-wide max-w-32 truncate" title={p.user}>{p.user}</td>
                  <td>{p.cpu.toFixed(1)}%</td>
                  <td>{bytes(p.rss)}</td>
                  {by === 'gpu' && <td>{bytes(p.gpuMem)}</td>}
                </tr>
                {expanded === p.pid && (
                  <tr className="monitor-command">
                    <td colSpan={by === 'gpu' ? 6 : 5}>
                      <span>{p.name} · {p.pid} · {p.user}</span>
                      <code>{p.cmd}</code>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      )}
    </Card>
  );
}

/** Keep the limits action visible even when there are no active sessions. */
function SessionsCard() {
  const { data: r, failed, retry, retrying } = useMonitorData<SessionResources>('/api/sessions/resources', 3000);
  return (
    <Card
      panel="sessions"
      icon={<Bot size={16} />}
      title="Sessions"
      right={r && (
        <button type="button" className="monitor-link" onClick={() => go('/settings?s=general&find=Limit%20each%20session')}>
          {limitsText(r.limits) || 'No limits'} <ArrowUpRight size={14} />
        </button>
      )}
    >
      {failed && <Retry onRetry={retry} busy={retrying} />}
      {!r ? !failed && <Loading /> : !r.measured || !r.sessions.length ? (
        <p className="monitor-empty">{r.measured ? 'No active sessions.' : 'Session readings aren’t available on this computer.'}</p>
      ) : (
        <table className="monitor-table" aria-label="Sessions">
          <thead>
            <tr>
              <th scope="col">Session</th>
              <th scope="col" className="monitor-wide">Programs</th>
              <th scope="col" title="100% CPU means one core is fully in use.">CPU</th>
              <th scope="col" aria-sort="descending">Memory</th>
            </tr>
          </thead>
          <tbody>
            {r.sessions.map((x) => (
              <tr key={x.key} title={x.limits ? limitsText(x.limits) : undefined}>
                <td>
                  <Link href={sessionPath(x.key)}>
                    {x.agent && <AgentIcon agent={x.agent} size={14} />}
                    <span translate="no">{x.title}</span>
                  </Link>
                  <span className="monitor-narrow">Programs {x.procs}</span>
                  {x.limits && <span className="block text-[11px] text-fg-3">{limitsText(x.limits)}</span>}
                  {!!x.stopped && <span className="block text-[11px] text-warn">{x.stopped === 1 ? 'one stopped at its limit' : `${x.stopped} stopped at its limit`}</span>}
                </td>
                <td className="monitor-wide">{x.procs}</td>
                <td>{x.cpu == null ? '—' : `${x.cpu.toFixed(1)}%`}</td>
                <td>{bytes(x.memory)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Card>
  );
}

const KERNEL_STATUS: Record<KernelInfo['status'], string> = { starting: 'starting', idle: 'idle', busy: 'running', restarting: 'restarting', dead: 'stopped' };

/** Notebook kernels keep running after their notebook is closed (holding memory, maybe a GPU); here they can be stopped. */
function NotebookKernels() {
  const home = useApp((s) => s.boot?.home);
  const { data, failed, retry, retrying } = useMonitorData<{ kernels: KernelInfo[] }>('/api/kernels', 5000);
  const [confirm, confirmNode] = useConfirm();
  const list = data?.kernels ?? [];
  if (!list.length && !failed) return null;
  const shutdown = async (k: KernelInfo) => {
    if (!(await confirm({ title: `Shut down the kernel of ${basename(k.notebook)}?`, body: 'Its variables are lost and its memory is freed.', confirm: 'Shut down', danger: true }))) return;
    await post(`/api/kernels/${k.id}/shutdown`).catch(toastError);
    retry();
  };
  return (
    <Card icon={<NotebookText size={15} />} title="Notebook kernels" right={list.length ? `${list.length} running` : undefined}>
      {failed && <Retry onRetry={retry} busy={retrying} />}
      <div className="divide-y divide-line">
        {list.map((k) => (
          <div key={k.id} className="monitor-kernel">
            <span className={cx('h-2 w-2 shrink-0 rounded-full', k.status === 'idle' ? 'bg-ok' : k.status === 'dead' ? 'bg-err' : k.status === 'busy' ? 'bg-accent' : 'bg-warn')} />
            <button type="button" className="monitor-notebook" onClick={() => openFile(k.notebook)} title={k.notebook}>
              <div translate="no" className="text-[13px] font-medium text-fg hover:underline">{basename(k.notebook)}</div>
              <div className="text-[11.5px] text-fg-3">
                <span translate="no">{k.envName}</span> · {KERNEL_STATUS[k.status]} · started {ago(k.startedAt)} · <span translate="no">{tildify(k.notebook, home)}</span>
              </div>
            </button>
            {k.rss != null && <span className="tnum shrink-0 text-[12px] text-fg-2">{bytes(k.rss)}</span>}
            {canReveal() && (
              <IconButton label={revealLabel()} size="sm" onClick={() => reveal(k.notebook)}>
                <FolderOpen size={14} />
              </IconButton>
            )}
            <Button size="sm" variant="ghost" onClick={() => shutdown(k)}>
              Shut down
            </Button>
          </div>
        ))}
      </div>
      {confirmNode}
    </Card>
  );
}

/** System → Monitor. The live stream fills the charts between snapshots, including while changing sections. */
export function MonitorPage() {
  const { info, samples, unavailable, retry, retrying } = useSystemReadings(5000);
  return (
    <div data-i18n="system" className="flex h-full min-h-0 flex-col">
      <SystemHeader tab="monitor" />
      {unavailable && <Retry onRetry={retry} busy={retrying} />}
      {info && samples.length ? (
        <MonitorContents info={info} samples={samples} />
      ) : !unavailable && <Loading />}
    </div>
  );
}

function MonitorContents({ info, samples }: { info: SystemInfo; samples: SystemSample[] }) {
  const target = monitorTarget(useSearch());
  const section = target === 'cpu' || target === 'memory' ? 'charts' : target === 'gpu' ? 'hardware' : target;
  const charts = section === 'charts';
  const scroll = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);

  // Focus once per navigation, never on a live update. Keep the picker visible above a long or lower panel.
  const revealTarget = () => {
    const root = scroll.current;
    if (!root) return;
    root.scrollTop = 0;
    if (target === 'charts') return;
    const panel = root.querySelector<HTMLElement>(`[data-monitor-panel="${target}"]`);
    if (!panel) return;
    panel.focus({ preventScroll: true });
    const box = root.getBoundingClientRect();
    const rect = panel.getBoundingClientRect();
    if (rect.bottom > box.bottom) root.scrollTop = rect.top - box.top - (nav.current?.offsetHeight ?? 0) - 8;
  };
  useLayoutEffect(revealTarget, [target]);
  const pick = (next: Target) => {
    if (target === next) return revealTarget();
    go(next === 'charts' ? '/system/monitor' : `/system/monitor?section=${next}`);
  };

  const s = samples[samples.length - 1];
  const times = useMemo(() => samples.map((x) => x.t), [samples]);
  const series = useMemo(
    () => ({
      cpu: samples.map((x) => x.cpu),
      mem: samples.map((x) => x.mem.used),
      rx: samples.map((x) => x.net.rx),
      tx: samples.map((x) => x.net.tx),
      rd: samples.map((x) => x.disk.read),
      wr: samples.map((x) => x.disk.write),
      disk: samples.map((x) => x.disk.read + x.disk.write),
      gpu: samples.slice(-60).filter((x) => x.gpus.length).map((x) => x.gpus.reduce((a, g) => a + g.util, 0) / x.gpus.length),
    }),
    [samples],
  );
  const memPct = s.mem.total ? (s.mem.used / s.mem.total) * 100 : null;
  const swapPct = s.swap.total ? (s.swap.used / s.swap.total) * 100 : 0;
  const cpuTemp = s.temps.find((t) => t.label.startsWith('CPU'));
  const vramUsed = s.gpus.reduce((a, g) => a + g.memUsed, 0);
  const vramTotal = s.gpus.reduce((a, g) => a + g.memTotal, 0);
  const tile = { active: target, onPick: pick };
  const load = `load ${s.load.map((l) => l.toFixed(2)).join(' · ')}`;

  return (
    <div ref={scroll} className="monitor-scroll">
      <div className="monitor-content">
        <div className="monitor-host">
          <span translate="no">{info.hostname}</span>
          <span>· up {uptime(info.uptime)}</span>
          <span translate="no" className="monitor-wide">· {info.os}</span>
        </div>
        <div className="monitor-readings">
          <Tile {...tile} reading="cpu" icon={<Cpu size={14} />} label="CPU" value={pct(s.cpu)} sub={load} spark={s.cpu == null ? [] : series.cpu} sparkMax={100} />
          <Tile {...tile} reading="memory" icon={<MemoryStick size={14} />} label="Memory" value={pct(memPct)} sub={s.mem.total ? `${bytes(s.mem.used)} of ${bytes(s.mem.total)}` : '–'} spark={s.mem.total ? series.mem : []} sparkMax={s.mem.total || undefined} />
          {!!s.gpus.length && (
            <Tile {...tile} reading="gpu" icon={<Microchip size={14} />} label={`GPU × ${s.gpus.length}`} value={pct(series.gpu.at(-1))} sub={`${bytes(vramUsed)} of ${bytes(vramTotal)} VRAM`} spark={series.gpu} sparkMax={100} />
          )}
          <Tile
            {...tile}
            reading="network"
            icon={<Network size={14} />}
            label="Network"
            value={<><ArrowDown size={15} /><span className="sr-only">Download</span>{rate(s.net.rx)}</>}
            sub={<><ArrowUp size={12} /><span className="sr-only">Upload</span>{rate(s.net.tx)}</>}
            spark={series.rx}
          />
          <Tile {...tile} reading="disk" icon={<HardDrive size={14} />} label="Storage" value={rate(s.disk.read + s.disk.write)} sub={`read ${rate(s.disk.read)} · write ${rate(s.disk.write)}`} spark={series.disk} />
        </div>

        <nav ref={nav} aria-label="Monitor" className="monitor-nav">
          {SECTIONS.map(({ id, label, icon: Icon }) => (
            <button type="button" key={id} data-monitor-section={id} aria-current={section === id ? 'page' : undefined} onClick={() => pick(id)}>
              <Icon size={15} />{label}
            </button>
          ))}
        </nav>

        <div className={cx('monitor-panels', charts && 'monitor-grid')}>
          {charts && (
            <>
              <Card panel="cpu" icon={<Cpu size={15} />} title="CPU" right={<span>{pct(s.cpu)}{cpuTemp && ` · ${cpuTemp.value.toFixed(0)} °C`}</span>}>
                {s.cpu == null ? <p className="monitor-empty">No readings available.</p> : (
                  <TimeSeries series={[{ label: 'CPU', color: COLORS.cpu, values: series.cpu }]} times={times} max={100} format={(v) => `${Math.round(v)}%`} height={150} />
                )}
                {!!s.cores.length && (
                  <>
                    <div className="mt-3 mb-1.5 flex flex-wrap items-center justify-between gap-1 text-[12px] text-fg-3">
                      <span>Per core</span>
                      <span>{load}</span>
                    </div>
                    <CoreGrid cores={s.cores} />
                  </>
                )}
              </Card>

              <Card panel="memory" icon={<MemoryStick size={15} />} title="Memory" right={s.mem.total ? `${bytes(s.mem.available)} available` : undefined}>
                {!s.mem.total ? <p className="monitor-empty">No readings available.</p> : (
                  <>
                    <TimeSeries series={[{ label: 'Used', color: COLORS.memory, values: series.mem }]} times={times} max={s.mem.total} format={(v) => bytes(v, 0)} height={150} ticks={2} />
                    <div className="mt-3 space-y-2.5">
                      <div>
                        <div className="mb-1 flex flex-wrap justify-between gap-x-1 text-[12px]">
                          <span className="text-fg-2">RAM</span>
                          <span className="tnum">
                            {bytes(s.mem.used)} / {bytes(s.mem.total)} · <span className="font-semibold">{pct(memPct)}</span>
                          </span>
                        </div>
                        <Meter percent={memPct} />
                        <div className="mt-1 text-[11px] text-fg-3">{bytes(s.mem.cached)} cache · {bytes(s.mem.buffers)} buffers</div>
                      </div>
                      {s.swap.total > 0 && (
                        <div>
                          <div className="mb-1 flex flex-wrap justify-between gap-x-1 text-[12px]">
                            <span className="text-fg-2">Swap</span>
                            <span className="tnum">
                              {bytes(s.swap.used)} / {bytes(s.swap.total)} · <span className="font-semibold">{pct(swapPct)}</span>
                            </span>
                          </div>
                          <Meter percent={swapPct} />
                        </div>
                      )}
                    </div>
                  </>
                )}
              </Card>
            </>
          )}

          {(charts || section === 'network') && (
            <Card panel="network" icon={<Network size={15} />} title="Network" right={charts && <button type="button" className="monitor-link" onClick={() => pick('network')}>Details <ChevronRight size={14} /></button>}>
              <div className="mb-2">
                <Legend
                  items={[
                    { label: 'Download', color: COLORS.network, value: rate(s.net.rx) },
                    { label: 'Upload', color: 'var(--viz-1)', value: rate(s.net.tx) },
                  ]}
                />
              </div>
              <TimeSeries
                series={[
                  { label: 'Download', color: COLORS.network, values: series.rx },
                  { label: 'Upload', color: 'var(--viz-1)', values: series.tx },
                ]}
                times={times}
                format={(v) => rate(v).replace(' ', '').replace('/s', '')}
                height={charts ? 112 : 196}
              />
              {!charts && (
                <div className="mt-3 space-y-1">
                  {Object.entries(s.net.ifaces).map(([name, v]) => (
                    <div key={name} className="monitor-interface">
                      <span translate="no" className="font-mono text-fg-2">{name}</span>
                      <span className="flex items-center gap-1 text-fg-3">
                        <ArrowDown size={11} /> {rate(v.rx)}
                      </span>
                      <span className="flex items-center gap-1 text-fg-3">
                        <ArrowUp size={11} /> {rate(v.tx)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          )}

          {(charts || section === 'disk') && (
            <Card panel="disk" icon={<HardDrive size={15} />} title="Storage" right={charts && <button type="button" className="monitor-link" onClick={() => pick('disk')}>Details <ChevronRight size={14} /></button>}>
              <div className="mb-2">
                <Legend
                  items={[
                    { label: 'Read', color: COLORS.disk, value: rate(s.disk.read) },
                    { label: 'Write', color: 'var(--viz-1)', value: rate(s.disk.write) },
                  ]}
                />
              </div>
              <TimeSeries
                series={[
                  { label: 'Read', color: COLORS.disk, values: series.rd },
                  { label: 'Write', color: 'var(--viz-1)', values: series.wr },
                ]}
                times={times}
                format={(v) => rate(v).replace(' ', '').replace('/s', '')}
                height={charts ? 112 : 196}
              />
              {!charts && (
                <div className="mt-3 space-y-2.5">
                  {info.mounts.map((m) => {
                    const p = m.size ? (m.used / m.size) * 100 : 0;
                    return (
                      <div key={m.mount}>
                        <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-2 text-[12px]">
                          <span translate="no" className="min-w-0">
                            <span className="font-mono text-fg">{m.mount}</span>
                            <span className="ml-1.5 text-[11px] text-fg-3">
                              {m.fstype} · {m.device.replace('/dev/', '')}
                            </span>
                          </span>
                          <span className="tnum shrink-0">
                            {bytes(m.avail)} free · <span className="font-semibold">{pct(p)}</span>
                          </span>
                        </div>
                        <Meter percent={p} />
                        <div className="mt-0.5 text-[11px] text-fg-3">
                          {bytes(m.used)} used of {bytes(m.size)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          )}

          {section === 'hardware' && (
            <>
              <Card panel="hardware" icon={<Cpu size={16} />} title="Hardware">
                <div className="space-y-1 text-[13px] text-fg-2">
                  <p><span translate="no">{info.cpuModel}</span> · {info.cores} threads</p>
                  <p translate="no">{info.os} · {info.kernel}</p>
                  {!!s.gpus.length && <p>VRAM · {bytes(vramUsed)} / {bytes(vramTotal)}</p>}
                </div>
              </Card>
              <Card icon={<Thermometer size={15} />} title="Sensors">
                {!s.temps.length && !s.gpus.length && <p className="monitor-empty">No readings available.</p>}
                <div className="monitor-sensors">
                  {[...s.gpus.map((g) => ({ label: `GPU ${g.index}`, value: g.temp })), ...s.temps].map((t, i) => (
                    <div key={`${t.label}-${i}`} className="flex items-center gap-2 text-[12.5px]">
                      <Gauge size={13} className="shrink-0 text-fg-3" />
                      <span translate="no" className="min-w-0 flex-1 text-fg-2">{t.label}</span>
                      <span className={cx('tnum font-medium', t.value >= 85 && 'text-err')}>{t.value.toFixed(0)} °C</span>
                      <span className="h-1.5 w-14 shrink-0">
                        <Meter percent={Math.min(100, (t.value / 100) * 100)} height={6} color={severityColor(t.value >= 85 ? 95 : t.value >= 75 ? 80 : 10)} />
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
              {(target === 'gpu' || s.gpus.length > 0) && <div className="monitor-grid">
                {target === 'gpu' && !s.gpus.length && (
                  <Card panel="gpu" icon={<Microchip size={15} />} title="GPU">
                    <p className="monitor-empty">No readings available.</p>
                  </Card>
                )}
                {s.gpus.map((g, gi) => {
                  const memP = g.memTotal ? (g.memUsed / g.memTotal) * 100 : 0;
                  const powP = g.powerLimit ? (g.power / g.powerLimit) * 100 : 0;
                  return (
                    <Card key={g.index} panel={gi === 0 ? 'gpu' : undefined} icon={<Microchip size={15} />} title={<span translate="no">GPU {g.index} · {g.name.replace('NVIDIA ', '')}</span>} right={`${g.pstate} · ${g.clock} MHz`}>
                      <div className="flex items-baseline gap-2">
                        <span className="text-[22px] font-semibold">{pct(g.util)}</span>
                        <span className="text-[12px] text-fg-3">utilization</span>
                      </div>
                      <TimeSeries series={[{ label: 'Utilization', color: COLORS.gpu, values: samples.map((x) => x.gpus.find((v) => v.index === g.index)?.util ?? null) }]} times={times} max={100} format={(v) => `${Math.round(v)}%`} height={108} ticks={2} />
                      <div className="monitor-gpu-stats">
                        <div className="col-span-full">
                          <div className="mb-1 flex flex-wrap gap-x-1 justify-between text-[12px]">
                            <span className="text-fg-2">VRAM</span>
                            <span className="tnum">
                              {bytes(g.memUsed)} / {bytes(g.memTotal)} · <span className="font-semibold">{pct(memP)}</span>
                            </span>
                          </div>
                          <Meter percent={memP} />
                        </div>
                        <div>
                          <div className="mb-1 flex flex-wrap gap-x-1 items-center justify-between text-[12px]">
                            <span className="flex items-center gap-1 text-fg-2">
                              <Zap size={12} /> Power
                            </span>
                            <span className="tnum">
                              {g.power.toFixed(0)} / {g.powerLimit.toFixed(0)} W
                            </span>
                          </div>
                          <Meter percent={powP} />
                        </div>
                        <div className="flex items-center justify-between gap-2 text-[12px]">
                          <span className="flex items-center gap-1 text-fg-2">
                            <Thermometer size={12} /> {g.temp} °C
                          </span>
                          <span className="flex items-center gap-1 text-fg-3">
                            <Fan size={12} /> {g.fan == null ? 'n/a' : `${g.fan}%`}
                          </span>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>}
            </>
          )}

          {section === 'sessions' && <SessionsCard />}
          {(charts || section === 'sessions') && <NotebookKernels />}
          {section === 'processes' && <ProcTable info={info} />}
        </div>
      </div>
    </div>
  );
}
