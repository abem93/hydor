// "Is this new?": what the prior_work tool found, in the conversation. The idea and verdict stay visible. Expand for what exists and
// what does not seem to, the closest papers (each a link to its source) with what is the same and what differs, and
// the note that finding nothing is not proof. While it checks, or when it failed, a step like any other.
import { useState } from 'react';
import { ChevronDown, SearchCheck } from 'lucide-react';
import type { PriorPaper, PriorVerdict, PriorWork } from '@shared/prior-work';
import type { ToolInfo, ToolItem } from '@shared/types';
import { Badge } from '../../components/ui';
import { StepRow } from '../automations/StepRow';

/** As many papers as the card shows before asking. */
const FIRST = 3;

// Earlier checks have the idea but no short title. Preserve sentence boundaries in any language.
const sentences = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(undefined, { granularity: 'sentence' }) : null;

function headingOf(tool: ToolInfo, work: PriorWork, open: boolean) {
  const input = tool.input as { title?: unknown; idea?: unknown } | undefined;
  const idea = typeof input?.idea === 'string' ? input.idea.trim() : '';
  const title = typeof input?.title === 'string' ? input.title.trim() : '';
  if (title) return { heading: title, detail: idea !== title ? idea : '' };
  // Expand the preview in place. If only the result survived, show it once in the body.
  const text = idea || work.summary.trim() || work.searched?.queries?.[0] || work.closest[0]?.title || '';
  return { heading: open ? idea : sentences?.segment(text).containing(0)?.segment.trim() || text, detail: '' };
}

/** The check's answer, from the tool's output (which may have a note after it), or null. */
function priorOf(t: ToolInfo): PriorWork | null {
  const out = t.status === 'error' ? '' : (t.output?.trim() ?? '');
  if (!out.startsWith('{')) return null;
  try {
    const w = JSON.parse(out.slice(0, out.lastIndexOf('}') + 1)) as PriorWork;
    return typeof w?.summary === 'string' && Array.isArray(w.closest) ? w : null;
  } catch {
    return null;
  }
}

function Verdict({ verdict }: { verdict: PriorVerdict }) {
  if (verdict === 'new') return <Badge tone="ok">Looks new</Badge>;
  if (verdict === 'partly') return <Badge tone="warn">Partly known</Badge>;
  if (verdict === 'known') return <Badge tone="info">Already known</Badge>;
  return <Badge>Not judged</Badge>;
}

function Paper({ p }: { p: PriorPaper }) {
  // arXiv says it itself; another paper server or an upload is named as what it is.
  const about = [p.authors, p.year, p.venue].filter(Boolean).join(' · ');
  const preprint = !!p.preprint && p.venue !== 'arXiv';
  return (
    <li className="py-1.5">
      {/^https?:\/\//i.test(p.url) ? (
        <a href={p.url} target="_blank" rel="noopener noreferrer" translate="no" className="text-[13px] leading-snug font-medium break-words text-accent hover:underline">
          {p.title}
        </a>
      ) : (
        <span translate="no" className="text-[13px] leading-snug font-medium break-words">
          {p.title}
        </span>
      )}
      {(about || preprint) && (
        <div className="text-[12px] leading-snug break-words text-fg-3">
          <span translate="no">{about}</span>
          {preprint && (
            <>
              {about && <span> · </span>}
              <span>preprint</span>
            </>
          )}
        </div>
      )}
      {p.same && (
        <div className="text-[12.5px] leading-snug text-fg-2">
          <span className="text-fg-3">Same:</span> <span translate="no">{p.same}</span>
        </div>
      )}
      {p.differs && (
        <div className="text-[12.5px] leading-snug text-fg-2">
          <span className="text-fg-3">Differs:</span> <span translate="no">{p.differs}</span>
        </div>
      )}
    </li>
  );
}

export function PriorWorkCard({ item, sessionKey }: { item: ToolItem; sessionKey: string }) {
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState(false);
  const w = priorOf(item.tool);
  if (!w) return <StepRow item={item} sessionKey={sessionKey} />;
  const { heading, detail } = headingOf(item.tool, w, open);
  const shown = all ? w.closest : w.closest.slice(0, FIRST);
  return (
    <div className="my-2 rounded-xl border border-line bg-panel px-3">
      <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)} className="flex min-h-11 w-full items-start gap-2 rounded py-2.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
        <SearchCheck size={15} className="mt-0.5 shrink-0 text-fg-3" />
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          {heading && (
            <span translate="no" dir="auto" className={`text-[13.5px] font-medium leading-snug [overflow-wrap:anywhere] ${open ? '' : 'line-clamp-2'}`}>
              {heading}
            </span>
          )}
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-[12px] text-fg-3">Is this new?</span>
            <Verdict verdict={w.verdict} />
          </span>
        </span>
        <ChevronDown size={15} aria-hidden="true" className={`mt-0.5 shrink-0 text-fg-3 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <>
          {detail && <p translate="no" dir="auto" className="mb-2 text-[13px] leading-relaxed break-words">{detail}</p>}
          <p translate="no" dir="auto" className="text-[13px] leading-relaxed break-words text-fg-2">
            {w.summary}
          </p>
          {shown.length > 0 && (
            <ul className="mt-1.5 divide-y divide-line border-t border-line">
              {shown.map((p) => (
                <Paper key={p.url + p.title} p={p} />
              ))}
            </ul>
          )}
          {w.closest.length > FIRST && (
            <button type="button" onClick={() => setAll((a) => !a)} className="py-1 text-[12.5px] font-medium text-accent hover:underline">
              {all ? 'Show fewer' : `Show ${w.closest.length - FIRST} more`}
            </button>
          )}
          <p translate="no" className="mt-1 pb-2.5 text-[11.5px] leading-snug text-fg-3">
            {w.note}
          </p>
        </>
      )}
    </div>
  );
}
