import { useEffect, useState } from 'react';
import { AlertTriangle, Coins, ExternalLink, TrendingUp } from 'lucide-react';
import type { AccountAgent, AgentAccount, AgentUsage, UsageWindow } from '@shared/types';
import { ago, compact, pct, untilText } from '../../lib/format';
import { go } from '../../lib/nav';
import { useApp, useUsage } from '../../lib/store';
import { ACCOUNT_AGENT_NAMES, OWN_ACCOUNT, isAcpAccountAgent } from '@shared/account-agents';
import { AgentIcon } from '../../components/AgentIcon';
import { Columns, Meter } from '../../components/charts';
import { Button, cx, IconButton, Throbber, Tabs } from '../../components/ui';
import { PageHeader } from '../layout/PageHeader';
import { StatsBody } from '../stats/StatsPage';
import { ArenaBoard } from '../arena/ArenaBoard';
import { LimitBanner, ResetList } from './LimitReset';
import { RefreshIcon } from '../../components/RefreshIcon';
import { LOCALE } from '../../i18n/locale';
import { Count } from '../../components/Count';
import { UsageOverview } from './UsageOverview';
import './Usage.css';

function WindowRow({ w }: { w: UsageWindow }) {
  const left = w.usedPercent == null ? null : Math.max(0, 100 - w.usedPercent);
  const critical = (w.usedPercent ?? 0) >= 90;
  return (
    <div className="py-1.5">
      <div className="mb-1.5 flex flex-wrap items-baseline gap-1 text-[12px]">
        <span className="min-w-0 flex-1 basis-16 text-fg-2">{w.label}</span>
        {critical && <AlertTriangle size={13} className="shrink-0 self-center text-[var(--status-critical)]" aria-label="Nearly used up" />}
        <span className="font-medium">{w.usedPercent == null ? pct(null) : <Count value={w.usedPercent} format={pct} />} used</span>
      </div>
      <Meter percent={w.usedPercent} height={5} />
      <div className="mt-1 flex flex-wrap justify-between gap-x-2 text-[11.5px] text-fg-3">
        <span>{left == null ? '' : <Count value={left} format={(n) => `${pct(n)} left`} />}</span>
        <span title={w.resetsAt ? new Date(w.resetsAt).toLocaleString(LOCALE) : ''}>{w.resetsAt ? `resets ${untilText(w.resetsAt)}` : ''}</span>
      </div>
    </div>
  );
}

/** Google wants the account verified before Antigravity CLI works again: its page, then the plan read again here. */
function VerifyAccount({ url, className }: { url: string; className?: string }) {
  const reading = useUsage((s) => s.reading);
  const read = useUsage((s) => s.readAntigravity);
  return (
    <div className={cx('rounded-lg border border-warn/30 bg-warn/5 px-3 py-2.5 text-[12.5px]', className)}>
      <div className="flex items-start gap-2 text-warn">
        <AlertTriangle size={13} className="mt-0.5 shrink-0" />
        <span className="min-w-0">Google asks you to verify this account before Antigravity CLI works again.</span>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-fg px-3 text-[13px] font-medium text-bg hover:opacity-90">
          <ExternalLink size={13} /> Verify your account
        </a>
        <Button size="sm" variant="ghost" icon={<RefreshIcon size={14} busy={reading} />} onClick={() => read(true).catch(() => {})} disabled={reading}>
          Check again
        </Button>
      </div>
    </div>
  );
}

/** Dollars as the account's currency writes them. */
const dollars = (n: number | null | undefined, currency?: string | null) => (n == null ? '–' : n.toLocaleString(LOCALE, { style: 'currency', currency: currency || 'USD' }));

/** `reading`: what is left of it is being read now. */
function Card({ u, agent, account, reading }: { u: AgentUsage | null; agent: AccountAgent; account?: AgentAccount; reading?: boolean }) {
  const grok = agent === 'grok';
  // Grok Build and Antigravity CLI are ACP agents: their sign-in is checked in Settings → Accounts.
  const acp = isAcpAccountAgent(agent);
  return (
    <section className="min-w-0">
      <header className="mb-1.5">
        <div className="flex items-center gap-2">
          <AgentIcon agent={agent} size={16} />
          <h3 className="min-w-0 flex-1 font-semibold" translate="no">
            {ACCOUNT_AGENT_NAMES[agent]}
            {account && <span className="font-normal text-fg-3"> · {account.name}</span>}
          </h3>
          {u && <span className="text-[11.5px] text-fg-3">{reading ? <Throbber /> : ago(u.fetchedAt)}</span>}
        </div>
        {u?.account && <div className="mt-1 text-[11.5px] text-fg-3" translate="no">{[u.account.email, u.account.plan].filter(Boolean).join(' · ')}</div>}
      </header>
      {!u ? (
        <div className="flex justify-center py-6 text-fg-3">
          <Throbber />
        </div>
      ) : u.signedOut ? (
        // Signed out is not an error: there is nothing to read, and the way to sign in is in Settings.
        <div className="py-3 text-[12.5px] text-fg-3">
          Not signed in.{' '}
          <button className="text-accent hover:underline" onClick={() => go('/settings?s=accounts')}>
            Sign in in Settings
          </button>
        </div>
      ) : !u.ok && !u.windows.length ? (
        <div className="rounded-lg border border-err/30 bg-err/5 px-3 py-2.5 text-[12.5px]">
          <div className="text-err [overflow-wrap:anywhere]">{u.error ?? 'Usage is unavailable'}</div>
          <button className="mt-1 text-accent hover:underline" onClick={() => go(acp ? '/settings?s=accounts' : '/settings')}>
            Check the sign-in in Settings
          </button>
        </div>
      ) : (
        <>
          <LimitBanner agent={agent} account={account?.id ?? OWN_ACCOUNT} className="mb-2" alone />
          {u.verifyUrl && <VerifyAccount url={u.verifyUrl} className="mb-2" />}
          <div>
            {u.windows.map((w) => (
              <WindowRow key={w.id} w={w} />
            ))}
            {!u.windows.length &&
              (reading ? (
                <div className="py-3 text-[12.5px] text-fg-3">Reading how much of the plan is left…</div>
              ) : u.verifyUrl ? null : u.account || acp ? (
                <div className="py-3 text-[12.5px] text-fg-3 [overflow-wrap:anywhere]">{u.note ?? (grok && (u.credits || u.extra) ? 'No weekly limit reported for this plan.' : 'No usage limits reported for this plan.')}</div>
              ) : (
                <div className="py-3 text-[12.5px] text-fg-3">
                  Not signed in.{' '}
                  <button className="text-accent hover:underline" onClick={() => go('/settings?s=accounts')}>
                    Sign in in Settings
                  </button>
                </div>
              ))}
          </div>
          {u.extra && (
            <div className="mt-3 rounded-lg bg-bg-1 px-3 py-2 text-[12.5px]">
              <div className="flex flex-wrap items-center gap-2">
                <TrendingUp size={13} className="text-fg-3" />
                <span className="font-medium">{grok ? 'Pay as you go' : 'Extra usage'}</span>
                <span className="ml-auto text-fg-3">{u.extra.enabled ? 'On' : 'Off'}</span>
              </div>
              {u.extra.enabled && u.extra.monthlyLimit != null && (
                <div className="mt-1.5">
                  <Meter percent={u.extra.utilization ?? (u.extra.used && u.extra.monthlyLimit ? (u.extra.used / u.extra.monthlyLimit) * 100 : 0)} />
                  <div className="mt-1 text-[11.5px] text-fg-3">
                    {grok ? `${dollars(u.extra.used ?? 0, u.extra.currency)} of ${dollars(u.extra.monthlyLimit, u.extra.currency)} this month` : `${u.extra.used ?? 0} of ${u.extra.monthlyLimit} ${u.extra.currency ?? ''} this month`}
                  </div>
                </div>
              )}
              {u.extra.note && <div className="mt-0.5 text-[11.5px] text-fg-3">{u.extra.note}</div>}
            </div>
          )}
          {u.credits && (
            <div className="mt-3 rounded-lg bg-bg-1 px-3 py-2">
              <div className="flex items-center gap-1.5 text-[11.5px] text-fg-3">
                <Coins size={12} /> Credits
              </div>
              <div className="mt-0.5 text-[17px] font-semibold">{u.credits.unlimited ? 'Unlimited' : u.credits.balance ? (grok ? dollars(Number(u.credits.balance)) : compact(Number(u.credits.balance), 1)) : '0'}</div>
            </div>
          )}
          <ResetList u={u} account={account?.id ?? OWN_ACCOUNT} />
          {u.breakdown && u.breakdown.some((b) => b.percent > 0) && (
            <div className="mt-4">
              <div className="mb-1.5 text-[11.5px] font-medium tracking-wide text-fg-3 uppercase">This week by surface</div>
              {u.breakdown.map((b) => (
                <div key={b.label} className="flex items-center gap-2 py-1 text-[12.5px]">
                  <span className="w-2/5 shrink-0 text-fg-2">{b.label}</span>
                  <Meter percent={b.percent} color="var(--viz-1)" className="flex-1" height={5} />
                  <span className="tnum w-10 shrink-0 text-right">{pct(b.percent)}</span>
                </div>
              ))}
            </div>
          )}
          {u.daily && u.daily.length > 0 && (
            <div className="mt-4">
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="text-[11.5px] font-medium tracking-wide text-fg-3 uppercase">Tokens per day</span>
                {u.lifetimeTokens ? <span className="text-[11.5px] text-fg-3">{compact(u.lifetimeTokens)} lifetime</span> : null}
              </div>
              <Columns
                label="Tokens per day"
                data={u.daily.slice(-30).map((d) => ({ key: d.date, value: d.tokens, label: new Date(d.date + 'T00:00:00').toLocaleDateString(LOCALE, { month: 'short', day: 'numeric' }) }))}
                format={(v) => compact(v, 0)}
                height={130}
              />
            </div>
          )}
          {u.error && !u.verifyUrl && (!u.ok || u.windows.length > 0) && <div className="mt-2 text-[11.5px] text-warn [overflow-wrap:anywhere]">Showing the last known numbers: {u.error}</div>}
        </>
      )}
    </section>
  );
}

const SUBS = { activity: 'Lines changed, tokens and sessions over time', arena: 'Which models win on your own tasks' };

export function UsagePage({ tab, project = null }: { tab: 'limits' | 'activity' | 'arena'; project?: string | null }) {
  const { claude, codex, grok, antigravity, accounts: usageByAccount, loading, reading, refresh, readAntigravity } = useUsage();
  const added = useApp((s) => s.boot?.accounts) ?? [];
  useEffect(() => {
    refresh().catch(() => {});
  }, [refresh]);
  // Antigravity CLI's plan is read when you look at it, here: never on a clock.
  const agy = tab === 'limits' && !!antigravity?.ok;
  useEffect(() => {
    if (agy) readAntigravity().catch(() => {});
  }, [agy, readAntigravity]);
  const [revision, setRevision] = useState(0);
  const again = () => {
    setRevision((n) => n + 1);
    refresh(true).catch(() => {});
    if (agy) readAntigravity(true).catch(() => {});
  };
  // Each program's accounts together: its own, then the added ones. Grok Build's and Antigravity CLI's own once they are set up.
  const programs: [AccountAgent, AgentUsage | null, boolean][] = [
    ['claude', claude, true],
    ['codex', codex, true],
    ['grok', grok, !!grok],
    ['antigravity', antigravity, !!antigravity],
  ];
  // A program's own account, signed out, has no card while the program has an added account: the sessions use that one.
  const own = (u: AgentUsage | null, agent: AccountAgent) => !(u?.signedOut && added.some((a) => a.agent === agent));
  if (tab === 'limits') {
    return (
      <div className="usage-page">
        <div className="usage-workspace">
          <UsageOverview revision={revision} />
          <aside className="usage-side" aria-labelledby="usage-limits">
            <div className="flex items-center justify-between gap-2">
              <h2 id="usage-limits" className="text-[14px] font-semibold text-fg-2">Plan limits</h2>
              <IconButton label="Refresh" onClick={again} disabled={loading || reading}>
                <RefreshIcon size={15} busy={loading || reading} />
              </IconButton>
            </div>
            <div className="usage-limits">
              {programs.flatMap(([agent, u, shown]) => [
                shown && own(u, agent) && <Card key={agent} u={u} agent={agent} reading={agent === 'antigravity' && reading} />,
                ...added.filter((a) => a.agent === agent).map((a) => <Card key={a.id} u={usageByAccount[a.id] ?? null} agent={agent} account={a} />),
              ])}
            </div>
          </aside>
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full min-h-0 flex-col">
      <PageHeader title="Usage" tip="usage" sub={SUBS[tab]} />
      <div className="shrink-0 border-b border-line px-2 sm:px-4">
        <Tabs
          value={tab}
          onChange={(t) => go(t === 'activity' ? '/stats' : t === 'arena' ? '/arena' : '/usage', true)}
          options={[
            { value: 'limits', label: 'Limits' },
            { value: 'activity', label: 'Activity' },
            { value: 'arena', label: 'Arena' },
          ]}
        />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {tab === 'arena' ? <ArenaBoard /> : <StatsBody project={project} />}
      </div>
    </div>
  );
}
