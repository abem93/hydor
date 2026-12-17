import type { ReactNode } from 'react';
import { ArrowDown, ArrowUp, ChevronRight, Cpu, HardDrive, MemoryStick, Microchip, Monitor, Network, type LucideIcon } from 'lucide-react';
import type { SystemInfo, SystemSample } from '@shared/types';
import { Meter, Sparkline } from '../../components/charts';
import { Button, Throbber } from '../../components/ui';
import { uptime, useSystemReadings } from './readings';
import { bytes, pct, rate } from '../../lib/format';
import { machineBase } from '../../lib/machine';
import { go } from '../../lib/nav';
import './SystemResources.css';

type ResourceProps = {
  section: 'cpu' | 'memory' | 'disk' | 'gpu' | 'network';
  icon: LucideIcon;
  label: string;
  value: ReactNode;
  detail: ReactNode;
  children: ReactNode;
};

function Resource({ section, icon: Icon, label, value, detail, children }: ResourceProps) {
  const path = `/system/monitor?section=${section}`;
  return (
    <a
      href={machineBase + path}
      data-resource={section}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        go(path);
      }}
    >
      <span className="flex items-center gap-1.5 text-[13px] font-medium text-fg-2">
        <Icon size={16} className="shrink-0 resource-icon" aria-hidden />
        {label}
      </span>
      <span className="resource-value">{value}</span>
      <span className="resource-detail">{detail}</span>
      <div className="resource-plot" aria-hidden>{children}</div>
    </a>
  );
}

function Strip({ info, samples }: { info: SystemInfo; samples: SystemSample[] }) {
  const recent = samples.slice(-60);
  const s = recent[recent.length - 1];
  const ram = s.mem.total ? (s.mem.used / s.mem.total) * 100 : null;
  const root = info.mounts.find((m) => m.mount === '/') ?? [...info.mounts].sort((a, b) => b.size - a.size)[0];
  const disk = root?.size ? (root.used / root.size) * 100 : null;
  const graphics = recent.filter((x) => x.gpus.length).map((x) => x.gpus.reduce((sum, g) => sum + g.util, 0) / x.gpus.length);
  const models = [...new Set(s.gpus.map((g) => g.name.replace(/^NVIDIA /, '')))].join(' · ');
  const trend = (values: number[], max?: number) => <Sparkline values={values} max={max} height={24} color="var(--resource-color)" />;
  return (
    <div className="resource-strip tnum">
      <Resource section="cpu" icon={Cpu} label="Processor" value={pct(s.cpu)} detail={`${info.cores} threads · load ${s.load[0].toFixed(1)}`}>
        {trend(recent.map((x) => x.cpu), 100)}
      </Resource>
      <Resource section="memory" icon={MemoryStick} label="Memory" value={pct(ram)} detail={ram == null ? 'Not measured' : `${bytes(s.mem.used)} of ${bytes(s.mem.total)}`}>
        {ram != null && trend(recent.map((x) => x.mem.used), s.mem.total)}
      </Resource>
      <Resource section="disk" icon={HardDrive} label="Disk" value={pct(disk)} detail={disk == null ? 'Not measured' : `${bytes(root.avail)} available`}>
        {disk != null && <Meter percent={disk} color={disk >= 75 ? undefined : 'var(--resource-color)'} />}
      </Resource>
      {s.gpus.length > 0 && (
        <Resource
          section="gpu"
          icon={Microchip}
          label={s.gpus.length > 1 ? `Graphics × ${s.gpus.length}` : 'Graphics'}
          value={pct(graphics.at(-1))}
          detail={<span translate="no" title={models}>{models}</span>}
        >
          {trend(graphics, 100)}
        </Resource>
      )}
      <Resource
        section="network"
        icon={Network}
        label="Network"
        value={<><ArrowDown size={16} aria-hidden /><span className="sr-only">Download</span>{rate(s.net.rx)}</>}
        detail={<><ArrowUp size={13} aria-hidden /><span className="sr-only">Upload</span>{rate(s.net.tx)}</>}
      >
        {trend(recent.map((x) => x.net.rx))}
      </Resource>
    </div>
  );
}

export function SystemResources() {
  const { samples, info, unavailable, retry, retrying } = useSystemReadings(15_000);
  return (
    <section className="system-resources overflow-hidden rounded-2xl border border-line bg-panel" data-i18n="system">
      <header>
        {info && (
          <>
            <h2 className="flex min-w-0 items-center gap-2 text-[14px] font-semibold">
              <Monitor size={16} className="shrink-0 text-fg-3" aria-hidden />
              <span translate="no" className="truncate" title={info.hostname}>{info.hostname}</span>
            </h2>
            <div className="resource-os">
              <span translate="no" className="truncate" title={info.os}>{info.os}</span>
              <span className="shrink-0">· up {uptime(info.uptime)}</span>
            </div>
          </>
        )}
        <Button type="button" size="sm" variant="subtle" onClick={() => go('/system/monitor')}>
          Open Monitor <ChevronRight size={14} aria-hidden />
        </Button>
      </header>
      {(!info || unavailable) && (
        <div role="status" className="flex flex-wrap items-center justify-center gap-2 p-3 text-[13px] text-fg-3">
          {!unavailable ? (
            <><Throbber size={24} /><span className="sr-only">Loading…</span></>
          ) : (
            <>
              <span className="text-warn">{info ? 'Could not update' : 'Status unavailable'}</span>
              <Button type="button" size="sm" onClick={retry} disabled={retrying}>
                {retrying && <Throbber />} <span>Retry</span>
              </Button>
            </>
          )}
        </div>
      )}
      {info && samples.length > 0 && <Strip info={info} samples={samples} />}
    </section>
  );
}
