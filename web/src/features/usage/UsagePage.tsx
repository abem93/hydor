import { useEffect, useState } from 'react';
import { AlertTriangle, Coins, ExternalLink, Search, TrendingUp } from 'lucide-react';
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
import './PlanAccount.css';

function WindowRow({ w }: { w: UsageWindow }) {
  const left = w.usedPercent == null ? null : Math.max(0, 100 - w.usedPercent);
  const critical = (w.usedPercent ?? 0) >= 90;
  return (
    <div className="usage-account-window">
      <div className="flex flex-wrap items-baseline gap-x-2 text-[12.5px]">
        <span className="min-w-0 flex-1 basis-20 font-medium text-fg-2">{w.label}</span>
        <span className="ml-auto inline-flex items-center gap-1 font-semibold">
          {critical && <AlertTriangle size={13} className="shrink-0 text-[var(--status-critical)]" aria-label="Nearly used up" />}
          <span>{w.usedPercent == null ? pct(null) : <Count value={w.usedPercent} format={pct} />} used</span>
        </span>
      </div>
      <Meter percent={w.usedPercent} />
      <div className="flex flex-wrap gap-x-2 text-[11.5px] text-fg-3">
        {left != null && <span><Count value={left} format={(n) => `${pct(n)} left`} /></span>}
        {!!w.resetsAt && <span className="ml-auto" title={new Date(w.resetsAt).toLocaleString(LOCALE)}>{`resets ${untilText(w.resetsAt)}`}</span>}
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

function creditBalance(credits: NonNullable<AgentUsage['credits']>, grok: boolean) {
  if (credits.unlimited) return 'Unlimited';
  if (!credits.balance) return credits.hasCredits === false ? '0' : '–';
  const value = Number(credits.balance);
  return grok ? dollars(value) : compact(value, 1);
}

function AccountDetails({ u, spending }: { u: AgentUsage; spending: React.ReactNode }) {
  const breakdown = u.breakdown?.some((b) => b.percent > 0) ? u.breakdown : null;
  const daily = u.daily?.slice(-30);
  if (!spending && !breakdown && !daily?.length && !u.extra?.note) return null;
  return (
    <details className="usage-account-details">
      <summary>Details</summary>
      {spending}
      {u.extra?.note && <div className="mt-1 text-fg-2">{u.extra.note}</div>}
      {breakdown && (
        <div className="mt-2">
          <div className="mb-1 font-medium tracking-wide uppercase">This week by surface</div>
          {breakdown.map((b) => (
            <div key={b.label} className="flex items-center gap-2 py-1 text-[12.5px]">
              <span className="w-2/5 shrink-0 text-fg-2" translate="no">{b.label}</span>
              <Meter percent={b.percent} color="var(--viz-1)" className="flex-1" height={5} />
              <span className="tnum w-10 shrink-0 text-right text-fg">{pct(b.percent)}</span>
            </div>
          ))}
        </div>
      )}
      {daily && daily.length > 0 && (
        <div className="mt-2">
          <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3">
            <span className="font-medium tracking-wide uppercase">Tokens per day</span>
            {u.lifetimeTokens != null && <span>{compact(u.lifetimeTokens)} lifetime</span>}
          </div>
          <Columns
            label="Tokens per day"
            data={daily.map((d) => ({ key: d.date, value: d.tokens, label: new Date(d.date + 'T00:00:00').toLocaleDateString(LOCALE, { month: 'short', day: 'numeric' }) }))}
            format={(v) => compact(v, 0)}
            height={130}
          />
        </div>
      )}
    </details>
  );
}

function SignIn() {
  return (
    <div className="text-[12.5px] text-fg-3">
      Not signed in.{' '}
      <button className="min-h-6 text-accent hover:underline" onClick={() => go('/settings?s=accounts')}>
        Sign in in Settings
      </button>
    </div>
  );
}

/** No plan windows. A balance or a spending cap can still be reported independently. */
function NoWindows({ u, reading }: { u: AgentUsage; reading?: boolean }) {
  const acp = isAcpAccountAgent(u.agent);
  if (u.verifyUrl) return <VerifyAccount url={u.verifyUrl} />;
  if (!u.ok) {
    return (
      <div className="rounded-lg border border-err/30 bg-err/5 px-3 py-2 text-[12.5px]">
        <div className="text-err">{u.error ?? 'Usage is unavailable'}</div>
        <button className="min-h-6 text-accent hover:underline" onClick={() => go(acp ? '/settings?s=accounts' : '/settings')}>
          Check the sign-in in Settings
        </button>
      </div>
    );
  }
  if (reading) return <div className="text-[12.5px] text-fg-3" role="status">Reading how much of the plan is left…</div>;
  if (!u.account && !acp && !u.credits && !u.extra && !u.note) return <SignIn />;
  return (
    <div className="text-[12.5px] text-fg-3">
      {u.note ?? (u.agent === 'grok' && (u.credits || u.extra) ? 'No weekly limit reported for this plan.' : 'No usage limits reported for this plan.')}
    </div>
  );
}

/** `reading`: what is left of it is being read now. */
function Card({ u, agent, account, reading }: { u: AgentUsage | null; agent: AccountAgent; account?: AgentAccount; reading?: boolean }) {
  const accountId = account?.id ?? OWN_ACCOUNT;
  const grok = agent === 'grok';
  const report = u && !u.signedOut ? u : null;
  const credits = report?.credits;
  const extra = report?.extra;
  const identity = [u?.account?.email, u?.account?.plan].filter(Boolean).join(' · ');
  const extraStatus = extra && (
    <span className="inline-flex items-center gap-1">
      <TrendingUp size={13} aria-hidden="true" />
      <span>{grok ? 'Pay as you go' : 'Extra usage'}</span>
      <strong className="font-semibold text-fg">{extra.enabled ? 'On' : 'Off'}</strong>
    </span>
  );
  const spending = extra?.enabled && extra.monthlyLimit != null && (
    <>
      <Meter percent={extra.utilization ?? (extra.used != null && extra.monthlyLimit ? (extra.used / extra.monthlyLimit) * 100 : null)} />
      <div className="text-[11.5px] text-fg-2">
        {grok ? `${dollars(extra.used, extra.currency)} of ${dollars(extra.monthlyLimit, extra.currency)} this month` : `${extra.used ?? '–'} of ${extra.monthlyLimit} ${extra.currency ?? ''} this month`}
      </div>
    </>
  );
  // With less than a pair of windows there's room to show spending alongside them.
  const inlineSpending = spending && report && report.windows.length < 2;
  return (
    <section className="usage-account">
      <div className="usage-account-row">
        <header className="usage-account-identity">
          <h3 translate="no">
            <span aria-hidden="true"><AgentIcon agent={agent} size={17} /></span>
            <span className={account ? 'font-medium text-fg-2' : 'font-semibold'}>{ACCOUNT_AGENT_NAMES[agent]}</span>
            {account && <bdi className="font-semibold">{account.name}</bdi>}
          </h3>
          {identity && <div className="text-[12px] text-fg-2" translate="no">{identity}</div>}
          {u && (
            <div className="usage-account-meta">
              <span title={new Date(u.fetchedAt).toLocaleString(LOCALE)}>{reading ? <Throbber size={14} /> : ago(u.fetchedAt)}</span>
              {credits && (
                <span className="inline-flex items-center gap-1">
                  <Coins size={12} aria-hidden="true" /> Credits
                  <strong className="font-semibold text-fg">{creditBalance(credits, grok)}</strong>
                </span>
              )}
              {!inlineSpending && extraStatus}
              {report && <AccountDetails u={report} spending={!inlineSpending && spending} />}
            </div>
          )}
        </header>
        {!u ? (
          <div role="status" className="flex justify-center text-fg-3"><Throbber /><span className="sr-only">Loading…</span></div>
        ) : u.signedOut ? (
          <SignIn />
        ) : (
          <div className="usage-account-windows">
            {u.windows.map((w) => <WindowRow key={w.id} w={w} />)}
            {!u.windows.length && <NoWindows u={u} reading={reading} />}
            {inlineSpending && (
              <div className="usage-account-window">
                <div className="text-[12.5px] font-medium text-fg-2">{extraStatus}</div>
                {spending}
              </div>
            )}
          </div>
        )}
      </div>
      {report && (
        <>
          <LimitBanner agent={agent} account={accountId} className="usage-account-banner" alone />
          {report.windows.length > 0 && report.verifyUrl && <VerifyAccount url={report.verifyUrl} className="mt-2" />}
          {report.windows.length > 0 && report.error && !report.verifyUrl && <div className="mt-2 text-[12px] text-warn">Showing the last known numbers: {report.error}</div>}
          {report.resetCredits && (
            <div className="usage-account-resets" data-empty={!report.resetCredits.items.length}>
              <ResetList u={report} account={accountId} />
            </div>
          )}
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
  const [search, setSearch] = useState('');
  if (tab === 'limits') {
    // Keep the provider order. A signed-out default is redundant when sessions use an added account.
    const programs: [AccountAgent, AgentUsage | null, boolean][] = [
      ['claude', claude, true],
      ['codex', codex, true],
      ['grok', grok, !!grok],
      ['antigravity', antigravity, !!antigravity],
    ];
    const accounts = programs.flatMap(([agent, u, shown]) => {
      const others = added.filter((a) => a.agent === agent);
      const rows: { agent: AccountAgent; u: AgentUsage | null; account?: AgentAccount }[] = [];
      if (shown && !(u?.signedOut && others.length)) rows.push({ agent, u });
      for (const account of others) rows.push({ agent, account, u: usageByAccount[account.id] ?? null });
      return rows;
    });
    const query = search.trim().toLocaleLowerCase(LOCALE);
    const visible = !query ? accounts : accounts.filter(({ agent, account, u }) =>
      [ACCOUNT_AGENT_NAMES[agent], account?.name, u?.account?.email, u?.account?.plan]
        .some((field) => field?.toLocaleLowerCase(LOCALE).includes(query)),
    );
    return (
      <div className="usage-page">
        <UsageOverview revision={revision}>
          <div className="usage-break-title usage-plans-title">
            <h2 id="usage-limits">
              Plan limits
              <span aria-live="polite" translate="no">{query ? `${visible.length} / ${accounts.length}` : accounts.length}</span>
            </h2>
            <label className="usage-account-search">
              <Search size={15} aria-hidden />
              <input type="search" value={search} placeholder="Search accounts" aria-label="Search accounts"
                onChange={(e) => setSearch(e.target.value)} />
            </label>
            <IconButton label="Refresh" onClick={again} disabled={loading || reading}>
              <RefreshIcon size={16} busy={loading || reading} />
            </IconButton>
          </div>
          <div className="usage-limits usage-panel rounded-2xl">
            {visible.map(({ agent, u, account }) => (
              <Card key={account?.id ?? agent} u={u} agent={agent} account={account} reading={agent === 'antigravity' && reading} />
            ))}
            {!visible.length && <p role="status" className="p-6 text-center text-fg-3">No matching accounts</p>}
          </div>
        </UsageOverview>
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
