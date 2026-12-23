import { useEffect, useState } from 'react';
import { ChevronRight, FlaskConical } from 'lucide-react';
import type { RunRecord } from '@shared/experiments';
import { go } from '../../lib/nav';
import { metricsLine, runPath, statusTone, statusWords, waitKind } from './api';
import { saidByStatus } from './nightWords';
import { useTurnRuns } from './useTurnRuns';
import './TurnRuns.css';

type Row = { id: string; name: string; run: RunRecord | null | undefined };

function stateOf({ run }: Row) {
  if (!run) return run === null ? 'unavailable' : 'loading';
  switch (run.status) {
    case 'queued': return 'waiting';
    case 'starting': return 'running';
    default: return run.status;
  }
}

// Keep identical waits together, including when launches were interleaved. A failed
// run's explanation always belongs to that run, even when another has the same error.
function batchesOf(rows: Row[]) {
  const batches = new Map<string, { reason?: string; rows: Row[] }>();
  for (const row of rows) {
    const run = row.run;
    const state = stateOf(row);
    const explain = state === 'waiting' || state === 'failed' || state === 'lost' || state === 'stopped';
    const reason = explain && run?.why && !saidByStatus(run.why) ? run.why.replace(/^Waits for you: /, '') : undefined;
    const key = reason && state !== 'waiting' ? 'run/' + row.id : state + '/' + (reason ?? '');
    const found = batches.get(key);
    if (found) found.rows.push(row);
    else batches.set(key, { rows: [row], reason });
  }
  return [...batches.values()];
}

function Counts({ rows }: { rows: Row[] }) {
  const counts = { running: 0, waiting: 0, done: 0, failed: 0, stopped: 0, lost: 0, loading: 0, unavailable: 0 };
  for (const row of rows) counts[stateOf(row)]++;
  return (
    <span className="tr-counts">
      {counts.running > 0 && <span className="text-busy">{`${counts.running} running`}</span>}
      {counts.waiting > 0 && <span className="text-warn">{`${counts.waiting} waiting`}</span>}
      {counts.failed > 0 && <span className="text-err">{`${counts.failed} failed`}</span>}
      {counts.lost > 0 && <span className="text-err"><span>Lost</span> {counts.lost}</span>}
      {counts.stopped > 0 && <span>{`${counts.stopped} stopped`}</span>}
      {counts.done > 0 && <span className="text-ok">{`${counts.done} finished`}</span>}
      {counts.loading > 0 && <span>Loading…</span>}
      {counts.unavailable > 0 && <span><span>Status unavailable</span> {counts.unavailable}</span>}
    </span>
  );
}

function RunList({ rows, prefix }: { rows: Row[]; prefix?: string }) {
  const [now, setNow] = useState(Date.now);
  const active = rows.some(({ run }) => run?.status === 'running');
  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, [active]);

  return (
    <div className="tr-list">
      {batchesOf(rows).map(({ rows: batch, reason }) => (
        <div key={batch[0].id} className="tr-batch">
          {reason && <div className={stateOf(batch[0]) === 'waiting' ? 'tr-reason text-warn' : 'tr-reason text-err'}>{reason}</div>}
          {batch.map(({ id, name, run }) => {
            const metrics = run && metricsLine(run);
            // A shared slot explanation above the rows already says what they are waiting for.
            const waiting = reason && run?.status === 'waiting' && waitKind(run) === 'slot';
            return (
              <button key={id} type="button" className="tr-row" onClick={() => go(runPath(run ?? { id }))}>
                <span className="sr-only">Open run</span>
                <span className="tr-name" translate="no" title={name}>
                  {prefix ? <><span className="sr-only">{prefix} | </span>{name.slice(prefix.length + 3)}</> : name}
                  {metrics && <small className="tr-metrics">{metrics}</small>}
                </span>
                <span className="tr-state">
                  {run && <i className={statusTone(run.status)} aria-hidden />}
                  {waiting ? 'Waiting' : run ? statusWords(run, now) : run === null ? 'Status unavailable' : 'Loading…'}
                </span>
                <ChevronRight size={15} aria-hidden />
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function TurnRuns({ names }: { names: ReadonlyMap<string, string> }) {
  const runs = useTurnRuns([...names.keys()]);
  const [open, setOpen] = useState(false);
  const rows = Array.from(names, ([id, fallback]) => {
    const run = runs.get(id);
    return { id, name: run?.name || fallback, run };
  });
  const prefix = rows[0].name.split(' | ')[0];
  const shared = prefix.length > 0 && prefix.length <= 48 && rows.every(({ name }) => name.startsWith(prefix + ' | ') && name.slice(prefix.length + 3).trim());
  return (
    <div className="turn-runs">
      {rows.length === 1 ? <RunList rows={rows} /> : (
        <details onToggle={(e) => setOpen(e.currentTarget.open)}>
          <summary>
            <span className="tr-title">
              <FlaskConical size={16} aria-hidden />
              <span>Experiment runs</span>
              <b>{rows.length}</b>
              {shared && <span className="tr-prefix" translate="no">{prefix}</span>}
            </span>
            <Counts rows={rows} />
            <ChevronRight size={16} className="tr-arrow" aria-hidden />
          </summary>
          {open && <RunList rows={rows} prefix={shared ? prefix : undefined} />}
        </details>
      )}
    </div>
  );
}
