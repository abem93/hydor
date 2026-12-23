// An agent's browser shown in your Browser page: the page column holds its tab (AgentBody), the box its address behind a
// chip that says whose it is (× goes back to your tabs), the bar's right part Stop, Take over or Hand back and Take back,
// and the right column its conversation, live, so you watch it work and can answer it without leaving.
import { useRef } from 'react';
import { Bot, ExternalLink, Hand, Square, Undo2, X } from 'lucide-react';
import { activityOf, isBusy } from '../../lib/activity';
import { openSession } from '../../lib/nav';
import { stopSession, useSessions } from '../../lib/store';
import { AgentIcon, agentName } from '../../components/AgentIcon';
import { modelLabel, useCatalog } from '../../components/AgentPickers';
import { Button, cx, IconButton, useIsMobile } from '../../components/ui';
import { Conversation } from '../guide/AskPanel';
import { handBack, takeOver } from './Dock';
import { useBrowser } from './store';
import { activeTab, shownAddress, takeBack, useAgentBrowsers } from './browsing';
import { statusOf, titleOf } from './AgentTabs';

/** The agent, and the words that say whose browser it is: its title. */
export function useAgent(k: string) {
  const s = useSessions((x) => x.byKey[k]);
  const b = useAgentBrowsers((x) => x.browsers.find((y) => y.key === k));
  return { session: s, browser: b, title: titleOf(b ?? { key: k, driver: 'agent', asks: 0, tabs: [] }, s?.title) };
}

/** The box while an agent's tab is shown: the chip (agent and its session's title, × to go back) and the tab's address. */
export function AgentBox({ k, onBack }: { k: string; onBack: () => void }) {
  const { session, title } = useAgent(k);
  const view = useBrowser((s) => s.views[k]);
  const url = shownAddress(activeTab(view)?.url);
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="relative flex h-9 min-w-0 flex-1 items-center gap-2 rounded-[10px] border border-line-2 bg-bg pr-3 pl-1 focus-within:border-accent/70">
      <span className="flex h-7 max-w-[55%] shrink-0 items-center gap-1.5 rounded-lg bg-accent-soft pr-0.5 pl-2 text-[12.5px] font-medium text-accent">
        {session ? <AgentIcon agent={session.agent} name={session.acpName} size={14} spinning={isBusy(activityOf(session))} /> : <Bot size={15} />}
        <span translate="no" title={title} className="min-w-0 truncate">
          {session ? `${agentName(session.agent, session.acpName)} · ${title}` : title}
        </span>
        <button aria-label="Back to your tabs" title="Back to your tabs" onClick={onBack} className="grid size-6 shrink-0 place-items-center rounded-md hover:bg-bg-3 hover:text-fg">
          <X size={14} />
        </button>
      </span>
      <input
        ref={input}
        readOnly
        value={url}
        spellCheck={false}
        aria-label="Address"
        translate="no"
        onKeyDown={(e) => e.key === 'Escape' && (e.preventDefault(), onBack())}
        className="h-full min-w-0 flex-1 bg-transparent text-[13.5px] text-fg-2 outline-none"
      />
    </div>
  );
}

/** What you can do with the agent's browser, in the bar's right part. */
export function AgentBar({ k }: { k: string }) {
  const mobile = useIsMobile();
  const view = useBrowser((s) => s.views[k]);
  const { session, browser: b } = useAgent(k);
  const busy = session ? isBusy(activityOf(session)) : !!b?.busy;
  const driving = (view?.driver ?? b?.driver) === 'user';
  const tab = activeTab(view);
  const from = view?.handedFrom ?? b?.handedFrom;
  return (
    <>
      {busy && (
        <Button size="sm" className="!text-err" icon={<Square size={12} className="fill-current" />} title="Stop the agent" onClick={() => void stopSession(k, 'turn')}>
          Stop
        </Button>
      )}
      {from && tab && (
        <Button size="sm" variant="ghost" icon={<Undo2 size={14} />} onClick={() => void takeBack(tab.id)} title={`Your tab from ${from}`}>
          Take back
        </Button>
      )}
      {driving ? (
        <Button size="sm" variant="primary" icon={<Bot size={15} />} onClick={() => void handBack(k)} title="Give the browser back to the agent">
          Hand back
        </Button>
      ) : (
        <Button size="sm" variant="primary" icon={<Hand size={14} />} onClick={() => void takeOver(k, mobile)} title="Use the browser yourself; the agent waits">
          Take over
        </Button>
      )}
      {session && (
        <IconButton label="Open the session" onClick={() => openSession(k)}>
          <ExternalLink size={16} />
        </IconButton>
      )}
    </>
  );
}

/** The model an agent session runs, as the app names it. */
function ModelName({ agent, model }: { agent: 'claude' | 'codex'; model?: string }) {
  const cat = useCatalog(agent);
  return <>{modelLabel(cat, model ?? null)}</>;
}

/** The right column while an agent's browser shows: its header and its conversation (without the live view of its browser: it is the page beside). */
export function AgentConversation({ k, onBack, inSheet }: { k: string; onBack: () => void; inSheet?: boolean }) {
  const { session, title, browser } = useAgent(k);
  const driver = useBrowser((s) => s.views[k]?.driver);
  const status = browser && statusOf({ ...browser, driver: driver ?? browser.driver });
  return (
    <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col bg-sidebar">
      <div className="flex min-h-14 shrink-0 items-center gap-2.5 border-b border-line pr-2 pl-4">
        {session && <AgentIcon agent={session.agent} name={session.acpName} size={16} spinning={isBusy(activityOf(session))} />}
        <div className="min-w-0 flex-1">
          <div translate="no" className="truncate text-[13.5px] leading-tight font-semibold">
            {title}
          </div>
          {session && (
            <div translate="no" className="truncate text-[11.5px] leading-tight text-fg-3">
              {agentName(session.agent, session.acpName)}
              {session.model && session.agent !== 'acp' && (
                <>
                  {' · '}
                  <ModelName agent={session.agent} model={session.model} />
                </>
              )}
            </div>
          )}
        </div>
        {session && (
          <IconButton label="Open the session" size="sm" onClick={() => openSession(k)}>
            <ExternalLink size={15} />
          </IconButton>
        )}
        <IconButton label={inSheet ? 'Close' : 'Back to your tabs'} size="sm" onClick={onBack}>
          <X size={16} />
        </IconButton>
      </div>
      {status && (
        <div role="status" className={cx('flex shrink-0 items-center gap-2 border-b border-line px-4 py-2 text-[13px]', status.warn ? 'bg-warn/10 text-warn' : 'text-fg-2')}>
          <span className={cx('size-2 shrink-0 rounded-full', status.warn ? 'bg-warn' : browser?.busy ? 'bg-busy' : 'bg-fg-3')} />
          <span translate={!status.warn && typeof browser?.busy === 'string' ? 'no' : undefined} className="truncate" title={status.text}>{status.text}</span>
        </div>
      )}
      <Conversation key={k} sessionKey={k} docks={false} />
    </div>
  );
}
