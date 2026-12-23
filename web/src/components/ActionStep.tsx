// Desktop and browser actions share one keyboard-operated disclosure. Only the numbered
// action results belong in the summary. A numbered list in the page outline is page data.
import { useEffect, useId, useRef, useState } from 'react';
import { ChevronRight, XCircle, type LucideIcon } from 'lucide-react';
import type { ToolItem } from '@shared/types';
import { ToolDetail } from '../features/session/items';
import { enc } from '../lib/api';
import { mu } from '../lib/machine';
import { markLightbox, openLightbox } from './Lightbox';
import { StepClock } from './StepClock';
import { StepMarks, useStepMarks } from './StepMarks';
import { cx } from './ui';

export function completedActions(output?: string): string[] {
  const lines = (output ?? '').slice(0, 3000).split('\n');
  const actions: string[] = [];
  for (const line of lines.slice(1, 11)) {
    const prefix = `${actions.length + 1}. `;
    if (!line.startsWith(prefix)) break;
    actions.push(line.slice(prefix.length).replace(/\.$/, ''));
  }
  return actions;
}

interface Props {
  item: ToolItem;
  sessionKey: string;
  kind: 'browser' | 'computer';
  icon: LucideIcon;
  label: string;
  actions: string[];
  failed: boolean;
  picture?: string;
}

export function ActionStep({ item, sessionKey, kind, icon: Icon, label, actions, failed, picture }: Props) {
  const t = item.tool;
  const [open, setOpen] = useState(false);
  const [missing, setMissing] = useState(false);
  const [wanted, setWanted] = useState(false);
  const id = useId();
  const big = useRef<HTMLImageElement>(null);
  const running = t.status === 'running' || t.status === 'pending';
  const busy = running && !t.queued;
  const path = picture && !missing ? `/api/${kind}/sessions/${enc(sessionKey)}/steps/${picture}` : null;
  const pic = path && mu(path);
  const marks = useStepMarks(path && actions.length ? `${path}.json` : null, open || wanted);
  const enlarge = () => {
    setWanted(true);
    if (pic) openLightbox([{ src: pic, name: label, marks }], 0, { sessionKey });
  };
  useEffect(() => {
    if (pic && wanted && marks.length) markLightbox(pic, marks);
  }, [pic, wanted, marks]);
  const grouped = actions.length > 1;
  return (
    <div className="tl-item">
      <div className={cx('flex min-h-10 items-center gap-2 rounded-lg pr-2 transition-colors hover:bg-bg-2', open && 'bg-bg-2')}>
        <button type="button" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}
          className="flex min-h-10 min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2 py-1 text-left focus-visible:ring-2 focus-visible:ring-accent">
          <Icon size={15} aria-hidden className={cx('shrink-0', failed ? 'text-err' : busy ? 'text-busy' : 'text-fg-3')} />
          <span className={cx('min-w-0 flex-1 text-[13px]', open && !grouped ? 'wrap-anywhere' : 'truncate', busy ? 'shine' : 'text-fg-2')}>{label}</span>
          {grouped && <span className="shrink-0 rounded-md bg-accent-soft px-1.5 py-0.5 text-xs font-medium text-accent">{`${actions.length} steps`}</span>}
          {running && t.queued && <StepClock t={t} />}
          {failed && <><XCircle size={14} className="shrink-0 text-err" /><span className="sr-only">Failed</span></>}
          <ChevronRight size={15} aria-hidden className={cx('shrink-0 text-fg-3 transition-transform', open && 'rotate-90')} />
        </button>
        {pic && (
          <button type="button" onClick={enlarge} className="flex min-h-10 shrink-0 cursor-zoom-in items-center rounded-md focus-visible:ring-2 focus-visible:ring-accent" aria-label="Show the screen larger">
            <img src={pic} alt="" loading="lazy" onError={() => setMissing(true)} className="h-8 w-12 rounded-md border border-line object-cover object-top" />
          </button>
        )}
      </div>
      {open && (
        <div id={id}>
          {grouped && (
            <ol className="ml-8 list-decimal space-y-1 py-2 pl-5 text-[13px] wrap-anywhere text-fg-2 marker:text-fg-3">
              {actions.map((a, i) => <li key={i}>{a}</li>)}
            </ol>
          )}
          {pic && (
            <div className="pt-1.5 pl-7">
              <button type="button" onClick={enlarge} className="relative inline-block max-w-full cursor-zoom-in rounded-lg align-top focus-visible:ring-2 focus-visible:ring-accent">
                <img ref={big} src={pic} alt={kind === 'browser' ? 'The page after this step' : 'The screen after this step'} className="max-h-[260px] max-w-full rounded-lg border border-line" />
                <StepMarks img={big} marks={marks} />
              </button>
            </div>
          )}
          <ToolDetail t={t} item={item} sessionKey={sessionKey} />
        </div>
      )}
    </div>
  );
}
