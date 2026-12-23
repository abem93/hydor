// An app's run in its session's page: the result the app shows, with what was asked and the follow-ups,
// in place of the conversation until you switch to it. The session's own message box asks for changes,
// and what the agent needs from you (an approval) shows here too.
import { useEffect, useRef } from 'react';
import { Hand, MessagesSquare } from 'lucide-react';
import type { SessionSummary } from '@shared/types';
import { composeInsert } from '../../lib/featureEvents';
import { ago } from '../../lib/format';
import { go } from '../../lib/nav';
import { useLive } from '../../lib/store';
import { Button, Throbber } from '../../components/ui';
import { ApprovalCard } from '../session/Approval';
import { useSessionShow } from '../session/show';
import { appPath, SOURCE_LABEL, useRunDetail } from './api';
import { AppIcon } from './AppIcon';
import { FollowUpSuggestion } from './FollowUps';
import { canAsk, RunLoadError, RunView, useFollowUpScroll } from './RunPage';

/** The app run a session was started for, if it was. */
export const runOfSession = (s: SessionSummary) => (s.extra?.app as { run?: string } | undefined)?.run;

export function AppSessionPane({ s }: { s: SessionSummary }) {
  const { d, err, load, retrying } = useRunDetail(runOfSession(s)!);
  const approvals = useLive((x) => x.byKey[s.key]?.overlay?.approvals) ?? [];
  const status = useLive((x) => x.byKey[s.key]?.live?.status);
  const scroller = useFollowUpScroll(d);
  const conversation = () => useSessionShow.getState().show(s.key, 'conversation');
  // The run's own news comes over the live connection; the session going to work or stopping, and a
  // message sent from the box below, are worth a look of their own.
  const was = useRef(status);
  useEffect(() => {
    if (was.current === status) return;
    was.current = status;
    load();
  }, [status, load]);
  useEffect(() => {
    let pending: number[] = [];
    const sent = () => {
      pending.forEach(clearTimeout);
      pending = [500, 2000].map((ms) => window.setTimeout(load, ms));
    };
    window.addEventListener('wa:follow', sent);
    return () => {
      window.removeEventListener('wa:follow', sent);
      pending.forEach(clearTimeout);
    };
  }, [load]);
  if (err && !d)
    return (
      <RunLoadError error={err} retrying={retrying} retry={load} initial>
        <Button size="sm" icon={<MessagesSquare size={14} />} onClick={conversation}>
          Show the conversation
        </Button>
      </RunLoadError>
    );
  if (!d)
    return (
      <div className="flex flex-1 items-center justify-center text-fg-3">
        <Throbber size={30} />
      </div>
    );
  const app = d.slug || d.run.app.startsWith('tpl:') ? appPath(d.run.app) : null;
  // Waiting with nothing to approve here: a question, which the conversation answers.
  const question = d.run.status === 'waiting' && !approvals.length && !d.question && !d.progress.paused?.length;
  const ready = d.run.app.startsWith('tpl:');
  return (
    <>
      {err && <RunLoadError error={err} retrying={retrying} retry={load} />}
      <div ref={scroller} className="min-h-0 w-full min-w-0 flex-1 overflow-y-auto overscroll-contain sm:[scrollbar-gutter:stable_both-edges]">
        <div className="mx-auto w-full min-w-0 max-w-[848px] space-y-3 px-3 pt-3 pb-6 [overflow-wrap:anywhere] sm:px-6">
          <div className="flex min-w-0 items-center gap-2 px-0.5">
            <AppIcon icon={d.recipe.icon} color={d.recipe.color} size={22} />
            {app ? (
              <button onClick={() => go(app)} className="min-w-0 truncate text-[13.5px] font-semibold transition-colors hover:text-accent" title="Open the app" translate={ready ? undefined : 'no'}>
                {d.recipe.name}
              </button>
            ) : (
              <span className="min-w-0 truncate text-[13.5px] font-semibold" translate={ready ? undefined : 'no'}>{d.recipe.name}</span>
            )}
            <span className="truncate text-[12.5px] text-fg-3">
              · {SOURCE_LABEL[d.run.source]} · {ago(d.run.createdAt)}
            </span>
          </div>
          <RunView
            key={d.run.id}
            d={d}
            onAsked={load}
            attention={approvals.length ? approvals.map((a) => (
              <ApprovalCard key={a.id} a={a} sessionKey={s.key} agent={s.agent} id={`approval-${a.id}`} />
            )) : question && (
              <Button size="sm" variant="primary" icon={<Hand size={16} />} onClick={conversation}>
                Answer it
              </Button>
            )}
          />
        </div>
      </div>
      {canAsk(d) && !s.subagentOf && d.run.key === s.key && (
        <div className="mx-auto w-full max-w-[848px] shrink-0 px-3 sm:px-6">
          <FollowUpSuggestion d={d} insert={(text) => composeInsert(text, s.key, text, { focus: true })} />
        </div>
      )}
    </>
  );
}
