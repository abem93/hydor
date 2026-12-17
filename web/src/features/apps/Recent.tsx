// Near the top of the Apps page: the apps you ran lately, each once, newest first, with when and how its last run went,
// to open its result (an app that opens on its own page: that page) or run it again with the same answers; and, for
// someone who has run none yet, four ready-made apps most people use, to start with.
import { useId } from 'react';
import { RotateCcw } from 'lucide-react';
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

/** One app you ran lately: its face, what it was asked, how its last run went and when, and what to do next. */
function UsedCard({ u, face }: { u: UsedApp; face: UsedFace }) {
  const nameId = useId();
  const r = u.run;
  const open = openOf(u.app, r, face);
  return (
    <div className="flex min-w-0 flex-col rounded-xl border border-line bg-sidebar p-3.5">
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => go(open.path)} className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg text-left hover:text-accent">
          <AppIcon icon={face.icon} color={face.color} size={36} />
          <span className="min-w-0 flex-1">
            <span id={nameId} translate={u.app.startsWith('tpl:') ? undefined : 'no'} className="block truncate text-[14px] font-semibold tracking-tight">
              {face.name}
            </span>
            <span translate="no" className="block truncate text-[12.5px] text-fg-3">
              {inputsLine(face.fields, r.inputs, 60, r.project) || '—'}
            </span>
          </span>
        </button>
        <PinButton id={u.app} nameId={nameId} />
      </div>
      <div className="mt-2 flex min-w-0 items-center gap-2">
        {statusBadge(r)}
        <span className="truncate text-[12px] text-fg-3">{ago(r.endedAt ?? r.createdAt)}</span>
      </div>
      <div className="mt-2 flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[12.5px] font-medium">
        <button type="button" onClick={() => go(open.path)} className="min-h-7 text-accent hover:underline">
          {open.label}
        </button>
        {!isActive(r.status) && (
          <button type="button" onClick={() => go(`${appPath(u.app)}?again=${enc(r.id)}`)} title="Its form, filled in with the same answers" className="inline-flex min-h-7 items-center gap-1 text-fg-3 hover:text-fg">
            <RotateCcw size={12} />
            Run again
          </button>
        )}
      </div>
    </div>
  );
}

/** A grid of runs, with all the actions available on narrow screens too. */
export function RecentlyUsed({ used, faces }: { used: UsedApp[]; faces: Record<string, UsedFace | undefined> }) {
  return (
    <div className="grid gap-3 @xl:grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-4">
      {used.map((u) => {
        const face = faces[u.app];
        return face ? <UsedCard key={u.app} u={u} face={face} /> : null;
      })}
    </div>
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
