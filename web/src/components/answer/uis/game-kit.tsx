import type { ReactNode } from 'react';
import { trWith } from '../../../i18n/runtime';
import { Card, Head, type Data } from '../kit';

export function Panel({ data, children }: { data: Data; children: ReactNode }) {
  return (
    <Card className="min-w-0 [overflow-wrap:anywhere]">
      <Head title={data.title} />
      <div className="grid min-w-0 gap-3 text-sm">{children}</div>
    </Card>
  );
}

export function Scrub({ index, count, onChange }: { index: number; count: number; onChange: (index: number) => void }) {
  return (
    <label className="grid min-w-0 gap-1 text-xs text-fg-2">
      <span>{trWith('Frame {0} of {1}', index + 1, count)}</span>
      <input className="h-6 w-full min-w-0 accent-accent" type="range" min={0} max={count - 1} disabled={count < 2} value={index} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}
