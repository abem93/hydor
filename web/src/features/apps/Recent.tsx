// Near the top of the Apps page: the apps you ran lately, each once, newest first, with when and how its last run went,
// to open its result (an app that opens on its own page: that page) or run it again with the same answers; and, for
// someone who has run none yet, four ready-made apps most people use, to start with.
import { useId } from 'react';
import { ChevronRight, RotateCcw } from 'lucide-react';
import type { AppField, AppRun } from '@shared/apps';
import type { AppUi } from '@shared/app-ui';
import { inputsLine, isActive } from '@shared/apps';
import { pagesFor } from '@shared/app-ui';
import { enc } from '../../lib/api';
import { ago } from '../../lib/format';
import { go } from '../../lib/nav';
import { appPath, runPath, type ReadyApp, type UsedApp } from './api';
import { AppIcon } from './AppIcon';
import { PinButton } from './Pinned';
import { statusBadge } from './status';

/** What a recent app's card shows of it. */
export interface UsedFace {
  name: string;
  icon: string;
  color: string;
  fields: AppField[];
  ui?: AppUi;
}

/** Where its run's card leads, and what that is called: the result, the question waiting, the run at work, or the run that did not finish. */
function openOf(app: string, r: AppRun, face: UsedFace): { path: string; label: string } {
  if (r.status === 'done') return { path: pagesFor(face.ui, 'app').length ? appPath(app) : runPath(r.id), label: 'Open the result' };
  if (r.status === 'waiting') return { path: runPath(r.id), label: 'Answer it' };
  if (isActive(r.status)) return { path: runPath(r.id), label: 'Follow it' };
  return { path: runPath(r.id), label: 'Open the run' };
}

/** The row opens the latest output or pending request. Repeat and pin stay separate keyboard targets. */
function UsedRow({ u, face }: { u: UsedApp; face: UsedFace }) {
  const nameId = useId();
  const actionId = useId();
  const detailsId = useId();
  const inputsId = useId();
  const r = u.run;
  const open = openOf(u.app, r, face);
  const inputs = inputsLine(face.fields, r.inputs, 90, r.project);
  return (
    <li className="flex min-w-0 items-center gap-1 py-1 pr-2 @lg:gap-2">
      <button
        type="button"
        onClick={() => go(open.path)}
        aria-labelledby={`${actionId} ${nameId}`}
        title={open.label}
        aria-describedby={`${inputsId} ${detailsId}`}
        className="group flex min-h-12 min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2 py-1.5 text-left hover:bg-bg-2 focus-visible:outline-2 focus-visible:outline-accent @lg:gap-3 @lg:px-3"
      >
        <AppIcon icon={face.icon} color={face.color} size={32} />
        <span className="min-w-0 flex-1 @lg:grid @lg:grid-cols-[42%_minmax(0,1fr)] @lg:items-center @lg:gap-3">
          <span id={nameId} title={face.name} translate={u.app.startsWith('tpl:') ? undefined : 'no'} className="block truncate text-[13.5px] font-semibold group-hover:text-accent">
            {face.name}
          </span>
          <span id={inputsId} translate="no" className="block truncate text-[12.5px] text-fg-2 @lg:text-[13px]" title={inputs}>{inputs}</span>
        </span>
        <span id={detailsId} className="flex shrink-0 flex-col items-end gap-0.5 @lg:min-w-40 @lg:flex-row @lg:items-center @lg:justify-end @lg:gap-3">
          {statusBadge(r)}
          <span className="tnum truncate text-right text-[12px] text-fg-3 @lg:w-20">{ago(r.endedAt ?? r.createdAt)}</span>
        </span>
        <span id={actionId} className="shrink-0 text-right text-[12.5px] font-medium text-accent @max-3xl:sr-only @3xl:w-28">{open.label}</span>
        <ChevronRight size={14} aria-hidden className="hidden shrink-0 text-fg-3 group-hover:text-accent @lg:block" />
      </button>
      {isActive(r.status) ? <span aria-hidden className="hidden @3xl:block @3xl:w-28" /> : (
        <button
          type="button"
          onClick={() => go(`${appPath(u.app)}?again=${enc(r.id)}`)}
          title="Its form, filled in with the same answers"
          aria-label="Run again"
          aria-describedby={nameId}
          className="inline-flex min-h-9 min-w-9 shrink-0 items-center justify-center gap-1.5 rounded-lg text-[12.5px] font-medium text-fg-2 hover:bg-bg-2 hover:text-fg focus-visible:outline-2 focus-visible:outline-accent @3xl:w-28"
        >
          <RotateCcw size={14} aria-hidden />
          <span className="hidden @3xl:inline">Run again</span>
        </button>
      )}
      <PinButton id={u.app} nameId={nameId} />
    </li>
  );
}

export function RecentlyUsed({ used, faces }: { used: UsedApp[]; faces: Record<string, UsedFace | undefined> }) {
  return (
    <ul className="@container divide-y divide-line rounded-xl border border-line bg-panel pl-1">
      {used.map((u) => {
        const face = faces[u.app];
        return face ? <UsedRow key={u.app} u={u} face={face} /> : null;
      })}
    </ul>
  );
}

/** The ready-made apps someone new is offered first: the ones most people use. */
const START = ['weather-outlook', 'trip-planner', 'fridge-recipes', 'compare-products'];

/** Four ready-made apps to start with (those still installed): each opens its form. */
export function starters(templates: ReadyApp[]) {
  return START.map((id) => templates.find((t) => t.id === id && t.installed)).filter((t): t is ReadyApp => !!t);
}

/** Whether someone is new to apps here: nothing run yet (the page then offers ready-made ones to start with). */
export const isNew = (used: UsedApp[] | undefined, recent: AppRun[]) => !used?.length && !recent.length;
