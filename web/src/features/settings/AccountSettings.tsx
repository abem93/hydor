// Settings → Accounts: the Claude Code, Codex, Grok Build and Antigravity CLI sign-ins every session uses, switching accounts and API credit at a
// limit, and the agents’ programs on this machine.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronRight, ExternalLink, KeyRound, LogIn, LogOut, Pencil, Plus, Trash2 } from 'lucide-react';
import type { AccountAgent, AccountStatus, AgentAccount, ClientInfo, ClientUpdateItem, ClientUpdates, LoginFlow, ProgramInstall } from '@shared/types';
import { ACCOUNT_AGENT_NAMES, OWN_ACCOUNT, takesAddedAccounts } from '@shared/account-agents';
import { api, del, patch, post, put } from '../../lib/api';
import { ago } from '../../lib/format';
import { toast, toastError, useAppSettings, useLogins } from '../../lib/store';
import { AgentIcon } from '../../components/AgentIcon';
import { CopyButton } from '../../components/Markdown';
import { Badge, Button, cx, Dialog, MenuItem, MenuSep, Throbber, inputCls, Segmented, Switch, useConfirm } from '../../components/ui';
import { parseEnvLines } from './env-lines';
import { networkHint } from './network-error';
import { Group, MoreMenu, Row, Stack } from './kit';

/** An account program's name, as the app shows it. */
const agentName = (a: AccountAgent) => ACCOUNT_AGENT_NAMES[a];

/** What a Grok Build or Antigravity CLI row says while it is not signed in (and nothing is wrong): whose plan it takes. */
const PLAN_HINT: Partial<Record<AccountAgent, string>> = { grok: 'xAI · Grok plan or API key', antigravity: 'Google · AI plan (Gemini)' };

/** `install`: its program is not here yet, and its maker's installer, which the sign-in runs first. */
/** `note`: why the sign-in is asked here, said above it. */
export function LoginDialog({ agent, account, install, note, open, onClose, onDone }: { agent: AccountAgent; account?: AgentAccount; install?: ProgramInstall; note?: string; open: boolean; onClose: () => void; onDone: () => void }) {
  // An added account signs in into its own folder.
  const q = account ? `?account=${encodeURIComponent(account.id)}` : '';
  const who = account ? `${agentName(agent)} (${account.name})` : agentName(agent);
  const [method, setMethod] = useState(agent === 'claude' ? 'claudeai' : 'device');
  const [flowId, setFlowId] = useState<string | null>(null);
  const flow = useLogins((s) => (flowId ? s.flows[flowId] : undefined));
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  // The variables set for this account already (a proxy, say), read when the dialog opens, and the error of a sign-in that did not work.
  const [env, setEnv] = useState<Record<string, string> | undefined>();
  const [lastError, setLastError] = useState<string | undefined>();

  useEffect(() => {
    if (!open) {
      setFlowId(null);
      setInput('');
      setLastError(undefined);
      return;
    }
    let live = true;
    api<{ env?: Record<string, Record<string, string>> }>('/api/accounts/list').then(
      (l) => live && setEnv(l.env?.[`${agent}:${account ? account.id : OWN_ACCOUNT}`] ?? {}),
      () => {},
    );
    return () => {
      live = false;
    };
  }, [open, agent, account?.id]);

  useEffect(() => {
    if (flow?.state === 'done') {
      toast(`${who} is signed in`, 'ok');
      onDone();
      onClose();
    }
  }, [flow?.state, agent, onDone, onClose]);

  const start = async () => {
    setBusy(true);
    try {
      const f = await post<LoginFlow>(`/api/accounts/${agent}/login${q}`, { method });
      useLogins.getState().put(f);
      setFlowId(f.id);
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(false);
    }
  };
  const submit = async () => {
    if (!flowId) return;
    setBusy(true);
    try {
      const f = await post<LoginFlow>(`/api/accounts/${agent}/login/${flowId}${q}`, agent === 'claude' || agent === 'antigravity' ? { code: input } : { url: input });
      useLogins.getState().put(f);
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(false);
    }
  };
  const cancel = async () => {
    if (flowId && flow && flow.state !== 'done' && flow.state !== 'failed') await del(`/api/accounts/${agent}/login/${flowId}${q}`).catch(() => {});
    onClose();
  };

  return (
    <Dialog open={open} onClose={cancel} title={`Sign in to ${who}`} width={520}>
      {note && <p className="mb-4 text-[13.5px] leading-snug text-fg">{note}</p>}
      {!flow ? (
        <div className="space-y-4">
          {agent !== 'grok' && agent !== 'antigravity' && (
            <Segmented
              value={method}
              onChange={setMethod}
              options={
                agent === 'claude'
                  ? [
                      { value: 'claudeai', label: 'Claude subscription' },
                      { value: 'console', label: 'Console (API billing)' },
                    ]
                  : [
                      { value: 'device', label: 'Device code' },
                      { value: 'browser', label: 'Browser redirect' },
                    ]
              }
            />
          )}
          <p className="text-[13px] text-fg-2">
            {agent === 'claude'
              ? 'You get a sign-in link. Approve access in your browser; the page then shows a code to paste back here.'
              : agent === 'antigravity'
                ? 'You get a sign-in link. Sign in with your Google account; the page then shows a code. Paste it back here (or the whole address of the page you land on).'
                : agent === 'grok'
                ? 'You get a link and a one-time code. Open the link on any device, sign in with your Grok account, and confirm the code. This page notices when you are done.'
                : method === 'device'
                  ? 'You get a link and a one-time code. Open the link on any device, sign in to ChatGPT, and enter the code. This page notices when you are done.'
                  : 'You get a sign-in link. After you sign in, your browser tries to open a localhost page and fails: copy that address and paste it here.'}
          </p>
          <AccountEnv
            agent={agent}
            id={account ? account.id : OWN_ACCOUNT}
            env={env}
            title="Behind a proxy?"
            intro="Set http_proxy, https_proxy and all_proxy here if this computer reaches the internet only through a proxy."
            savedText="Saved. The sign-in uses it from now on."
            open={!!networkHint(lastError)}
          />
          {install && (
            <p className="text-[12.5px] leading-snug text-fg-3">
              Antigravity CLI is not installed yet: getting the link installs it first, with Google’s own installer.{' '}
              <a href={install.url} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap underline underline-offset-2 hover:text-fg-2">
                Google’s page
              </a>
            </p>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={cancel}>
              Cancel
            </Button>
            <Button variant="primary" onClick={start} disabled={busy} icon={<LogIn size={14} />}>
              {busy ? 'Starting…' : 'Get sign-in link'}
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {flow.state === 'starting' && (
            <div className="flex items-center gap-2 text-[13px] text-fg-3">
              <Throbber /> Starting {agentName(agent)} sign-in…
            </div>
          )}
          {flow.installing && flow.state === 'starting' && (
            <p className="text-[12.5px] text-fg-3">
              {agent === 'antigravity' ? 'Installing Antigravity CLI first, with Google’s installer: this takes a minute or two.' : 'Installing Grok Build first: this takes a minute or two.'}
            </p>
          )}
          {flow.url && (
            <div>
              <div className="mb-1.5 text-[12px] font-medium text-fg-2">1. Open this link</div>
              <div className="flex items-center gap-2 rounded-lg border border-line bg-bg-1 px-2.5 py-2">
                <a href={flow.url} target="_blank" rel="noopener noreferrer" className="min-w-0 flex-1 truncate font-mono text-[12px] text-accent hover:underline">
                  {flow.url}
                </a>
                <CopyButton text={flow.url} />
              </div>
              <a href={flow.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex h-8 items-center gap-1.5 rounded-lg bg-fg px-3 text-[13px] font-medium text-bg hover:opacity-90">
                <ExternalLink size={13} /> Open sign-in page
              </a>
            </div>
          )}
          {flow.code && (
            <div>
              <div className="mb-1.5 text-[12px] font-medium text-fg-2">{agent === 'grok' ? '2. Confirm this code' : '2. Enter this code'}</div>
              <div className="flex items-center gap-3">
                <span className="rounded-xl border border-line-2 bg-bg-1 px-4 py-2 font-mono text-[22px] font-semibold tracking-[0.15em]">{flow.code}</span>
                <CopyButton text={flow.code} />
              </div>
              {flow.state === 'waiting' && (
                <div className="mt-3 flex items-center gap-2 text-[12.5px] text-fg-3">
                  <Throbber /> Waiting for you to finish in the browser…
                </div>
              )}
            </div>
          )}
          {flow.needsInput && (
            <div>
              <div className="mb-1.5 text-[12px] font-medium text-fg-2">2. {flow.needsInput === 'code' ? 'Paste the code from the page' : 'Paste the localhost address from your browser'}</div>
              <input
                autoFocus
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && input.trim() && submit()}
                placeholder={flow.needsInput === 'code' ? (agent === 'antigravity' ? 'Paste the code or the page’s address' : 'code#state') : 'http://localhost:1455/auth/callback?code=…'}
                className="h-9 w-full rounded-lg border border-line-2 bg-bg-1 px-3 font-mono text-[12.5px] outline-none focus:border-accent/70"
              />
              <div className="mt-2 flex justify-end">
                <Button variant="primary" onClick={submit} disabled={!input.trim() || busy}>
                  {busy ? 'Checking…' : 'Finish sign-in'}
                </Button>
              </div>
            </div>
          )}
          {flow.state === 'verifying' && (
            <div className="flex items-center gap-2 text-[13px] text-fg-3">
              <Throbber /> Verifying…
            </div>
          )}
          {flow.state === 'failed' && (
            <div className="rounded-lg border border-err/30 bg-err/5 px-3 py-2 text-[12.5px] text-err">
              Sign-in failed{flow.error ? `: ${flow.error}` : ''}.
              <button
                className="ml-2 underline"
                onClick={() => {
                  setLastError(flow.error);
                  setFlowId(null);
                }}
              >
                Try again
              </button>
              {networkHint(flow.error) && <p className="mt-1 text-fg-2">Can’t reach the network. If this computer needs a proxy, set it under Behind a proxy? and try again.</p>}
            </div>
          )}
          {flow.state === 'failed' && flow.installing && install && (
            <div>
              <p className="mb-1.5 text-[12.5px] text-fg-3">You can also run the installer yourself, on the computer Hydor runs on, and then try again:</p>
              <div className="flex items-center gap-2 rounded-lg border border-line bg-bg-1 px-2.5 py-2">
                <span translate="no" className="min-w-0 flex-1 break-all font-mono text-[12px]">
                  {install.command}
                </span>
                <CopyButton text={install.command} />
              </div>
            </div>
          )}
          {flow.message && flow.state !== 'failed' && <p className="text-[12px] text-fg-3">{flow.message}</p>}
        </div>
      )}
    </Dialog>
  );
}

const envText = (env: Record<string, string> | undefined) =>
  Object.entries(env ?? {})
    .map(([k, v]) => `${k}=${v}`)
    .join('\n');

/**
 * An account's environment variables: what its programs start with besides your login shell's environment (a proxy for
 * Codex behind one, say). A small disclosure under the row, with the variables as NAME=value lines. `id` is "own" for the
 * program's own sign-in. `open`: opened when it becomes true (a sign-in check that failed like a missing proxy), until the
 * person closes it. `title`, `intro` and `savedText`: the sign-in dialog calls it "Behind a proxy?".
 */
function AccountEnv({
  agent,
  id,
  env,
  onSaved,
  open: openWhen,
  title = 'Environment variables',
  intro,
  savedText = 'Saved. Applies to sessions started from now on.',
}: {
  agent: AccountAgent;
  id: string;
  env?: Record<string, string>;
  onSaved?: () => void;
  open?: boolean;
  title?: string;
  intro?: string;
  savedText?: string;
}) {
  const [open, setOpen] = useState(!!openWhen);
  // What is in the box: null until the person types, so it follows what the server has until then.
  const [typed, setTyped] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const count = Object.keys(env ?? {}).length;
  const text = typed ?? envText(env);
  useEffect(() => {
    if (openWhen) setOpen(true);
  }, [openWhen]);
  const show = () => {
    if (!open) {
      setTyped(null);
      setError('');
      setSaved(false);
    }
    setOpen(!open);
  };
  const save = async () => {
    setError('');
    setSaved(false);
    let vars: Record<string, string>;
    try {
      vars = parseEnvLines(text);
    } catch (e) {
      return setError((e as Error).message);
    }
    setBusy(true);
    try {
      await put(`/api/accounts/${agent}/env/${encodeURIComponent(id)}`, { env: vars });
      setTyped(envText(vars));
      setSaved(true);
      onSaved?.();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="mt-1.5">
      <button type="button" onClick={show} aria-expanded={open} className="-ml-1 inline-flex items-center gap-1 rounded-md px-1 py-0.5 text-[12.5px] text-fg-3 transition-colors hover:text-fg">
        <ChevronRight size={13} className={cx('transition-transform', open && 'rotate-90')} />
        {title}
        {count > 0 && <Badge>{count}</Badge>}
      </button>
      {open && (
        <div className="mt-2 space-y-2">
          {intro && <p className="text-[12.5px] leading-snug text-fg-3">{intro}</p>}
          <textarea
            translate="no"
            value={text}
            onChange={(e) => {
              setTyped(e.target.value);
              setSaved(false);
            }}
            rows={4}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            aria-label="Environment variables"
            placeholder={'https_proxy=http://localhost:7890\nhttp_proxy=http://localhost:7890\nall_proxy=http://localhost:7890'}
            className={cx(inputCls, 'h-auto py-2 font-mono text-[12px] leading-relaxed')}
          />
          {error && (
            <p role="alert" className="text-[12.5px] leading-snug break-words text-err">
              {error}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <Button size="sm" variant="primary" disabled={busy} onClick={save}>
              {busy ? 'Saving…' : 'Save'}
            </Button>
            <span className="min-w-0 flex-1 text-[12px] leading-snug text-fg-3">{saved ? savedText : 'One NAME=value per line. Applies to sessions started after you save.'}</span>
          </div>
        </div>
      )}
    </div>
  );
}

/** Something a row’s ⋯ menu does besides signing out. */
type RowAction = { label: string; icon?: ReactNode; danger?: boolean; run: () => void };

/** One sign-in: the agent and the account’s name, how it is signed in (or what is wrong), and Sign in or Switch account. */
function AccountRow({
  agent,
  a,
  account,
  onChange,
  actions = [],
  apiKey,
  env,
  note,
  spare,
}: {
  agent: AccountAgent;
  /** Its sign-in status; null while it is being read (the row is there at once, with its Environment variables box). */
  a: AccountStatus | null;
  account?: AgentAccount;
  /** Reads the accounts again; with `recheck` (this row) only its status is read again, and it shows as reading until then. */
  onChange: (recheck?: Recheck) => void;
  actions?: RowAction[];
  apiKey?: boolean;
  /** The environment variables set for this account (none: empty). */
  env?: Record<string, string>;
  /** A quiet line under the row. */
  note?: string;
  /** The program's own sign-in, signed out while another account of it is signed in: not needed, so not an error. */
  spare?: boolean;
}) {
  const q = account ? `?account=${encodeURIComponent(account.id)}` : '';
  const [login, setLogin] = useState(false);
  const [confirm, node] = useConfirm();
  const icon = <AgentIcon agent={agent} size={18} />;
  const label = (
    <>
      {agentName(agent)}
      {account && (
        <span className="text-fg-3" translate="no">
          {' '}
          · {account.name}
        </span>
      )}
      {apiKey && (
        <span className="ml-2 align-middle" title="This account has a saved key for Use API credit at a limit">
          <Badge>API credit</Badge>
        </span>
      )}
    </>
  );
  const signOut = async () => {
    if (
      !(await confirm({
        title: `Sign out of ${agentName(agent)}${account ? ` (${account.name})` : ''}?`,
        body: account ? 'Its sessions move to another account with your next message (with Switch accounts at a limit on), or wait until it signs in again.' : 'This signs the CLI out on the server, for every terminal and editor that uses it.',
        confirm: 'Sign out',
        danger: true,
      }))
    )
      return;
    await post(`/api/accounts/${agent}/logout${q}`).catch(toastError);
    onChange();
  };
  // Rename and the API key first; the ones that take the sign-in away last.
  const rest = actions.filter((x) => !x.danger);
  const danger = actions.filter((x) => x.danger);
  const run = (close: () => void, fn: () => void) => () => {
    close();
    fn();
  };
  const hasMenu = !!a && !a.notSetUp && (rest.length > 0 || danger.length > 0 || a.loggedIn);
  // Grok Build and Antigravity CLI's own sign-in says whose plan it takes until it is signed in; red is for what is wrong
  // (not for a program that people install themselves, and the installer is the next step).
  const planHint = !account ? PLAN_HINT[agent] : undefined;
  const plain = !!a && !!planHint && (a.notSetUp || !a.error || !!a.install);
  // An error that reads like no way out to the internet (a proxy is missing, say): said under it, with the box to set one open.
  const net = networkHint(a?.error);
  return (
    <>
      <Row
        icon={icon}
        label={label}
        hint={
          !a ? (
            <span>Checking the sign-in…</span>
          ) : a.loggedIn ? (
            <span title={[a.email, a.plan, a.method].filter(Boolean).join(' · ')}>
              <span translate="no">{a.email ?? 'Signed in'}</span>
              {a.plan ? ` · ${a.plan}` : ''}
              {a.method ? ` · ${a.method}` : ''}
            </span>
          ) : spare ? (
            <span className="text-fg-3">Not signed in, and not needed: sessions use your other accounts</span>
          ) : plain ? (
            <span>{planHint}</span>
          ) : (
            <span className="text-err">{a.error ?? a.detail ?? 'Not signed in'}</span>
          )
        }
        control={
          !a ? (
            <Throbber className="text-fg-3" />
          ) : (
          <>
            <Button size="sm" variant={a.loggedIn || a.notSetUp || spare ? 'secondary' : 'primary'} icon={<LogIn size={13} />} onClick={() => setLogin(true)}>
              {a.loggedIn ? 'Switch account' : 'Sign in'}
            </Button>
            {hasMenu && (
              <MoreMenu width={210}>
                {(close) => (
                  <>
                    {rest.map((it) => (
                      <MenuItem key={it.label} icon={it.icon} onClick={run(close, it.run)}>
                        {it.label}
                      </MenuItem>
                    ))}
                    {rest.length > 0 && (a.loggedIn || danger.length > 0) && <MenuSep />}
                    {a.loggedIn && (
                      <MenuItem icon={<LogOut size={14} />} danger onClick={run(close, signOut)}>
                        Sign out
                      </MenuItem>
                    )}
                    {danger.map((it) => (
                      <MenuItem key={it.label} icon={it.icon} danger onClick={run(close, it.run)}>
                        {it.label}
                      </MenuItem>
                    ))}
                  </>
                )}
              </MoreMenu>
            )}
          </>
          )
        }
      >
        {note && <p className="text-[12px] leading-snug text-fg-3">{note}</p>}
        {net && <p className="text-[12.5px] leading-snug text-fg-2">{net === 'network' ? 'Can’t reach the network. Behind a proxy? Set it in Environment variables below.' : 'Behind a proxy? Set it in Environment variables below.'}</p>}
        <AccountEnv agent={agent} id={account ? account.id : OWN_ACCOUNT} env={env} open={!!net} onSaved={() => onChange({ agent, account: account?.id })} />
      </Row>
      <LoginDialog
        agent={agent}
        account={account}
        install={a?.install}
        open={login}
        onClose={() => {
          setLogin(false);
          // Its program may be installed meanwhile: the row reads it again.
          if (a?.install) onChange();
        }}
        onDone={onChange}
      />
      {node}
    </>
  );
}

/** A session whose account runs out of usage moves to another account of its agent with usage left. Kept on the server. */
function AutoSwitchSetting() {
  const on = useAppSettings((s) => s.autoSwitch);
  useEffect(() => void useAppSettings.getState().load(), []);
  return (
    <Row
      label="Switch accounts at a limit"
      hint="The session moves to another account with usage left"
      info="New sessions start on whichever account has the most usage left. When a session’s account runs out of usage or is signed out, the session moves to another of that agent’s accounts with usage left and carries on."
      control={
        on === null ? (
          <Throbber className="text-fg-3" />
        ) : (
          <Switch
            on={on}
            label="Switch accounts at a limit"
            onChange={(v) => {
              useAppSettings.getState().set({ autoSwitch: v });
              put('/api/app-settings', { autoSwitch: v }).catch((e) => (useAppSettings.getState().set({ autoSwitch: !v }), toastError(e)));
            }}
          />
        )
      }
    />
  );
}

/** Allow sessions to use saved API keys when their subscription usage runs out. */
function ApiCreditSetting() {
  const on = useAppSettings((s) => s.apiCredit);
  useEffect(() => void useAppSettings.getState().load(), []);
  return (
    <Row
      label="Use API credit at a limit"
      hint="Use a saved API key when no subscription usage is available"
      info="If a session reaches its usage limit and has no plan it can switch to, it can continue using a saved API key for the same program. Codex prefers the key saved on its own account. API usage is billed separately from subscriptions. Off until you turn it on."
      control={
        on === null ? (
          <Throbber className="text-fg-3" />
        ) : (
          <Switch
            on={on}
            label="Use API credit at a limit"
            onChange={(v) => {
              useAppSettings.getState().set({ apiCredit: v });
              put('/api/app-settings', { apiCredit: v }).catch((e) => (useAppSettings.getState().set({ apiCredit: !v }), toastError(e)));
            }}
          />
        )
      }
    />
  );
}

type ApiKeyTarget = { id: string; name: string; agent: 'claude' | 'codex' };

/** Save an Anthropic or OpenAI API key for an account. */
function ApiKeyDialog({ target, onClose, onDone }: { target: ApiKeyTarget | null; onClose: () => void; onDone: () => void }) {
  const [key, setKey] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    setKey('');
    setError('');
  }, [target?.agent, target?.id]);
  const save = async () => {
    if (!target || !key.trim() || busy) return;
    setBusy(true);
    setError('');
    try {
      await put(`/api/accounts/${target.agent}/api-keys/${encodeURIComponent(target.id)}`, { key: key.trim() });
      onDone();
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };
  return (
    <Dialog open={!!target} onClose={onClose} title={target ? `API key for ${target.name}` : ''} width={460}>
      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
      >
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-medium text-fg-2">{target?.agent === 'codex' ? 'OpenAI API key' : 'Anthropic API key'}</span>
          <input autoFocus type="password" autoComplete="off" value={key} onChange={(e) => setKey(e.target.value)} placeholder={target?.agent === 'codex' ? 'sk-…' : 'sk-ant-…'} className={cx(inputCls, 'w-full font-mono text-[12.5px]')} />
        </label>
        <p className="text-[12px] leading-snug text-fg-3">
          {target?.agent === 'codex' ? 'From platform.openai.com → API keys. Available when Codex reaches its usage limit, has no plan it can switch to, and Use API credit at a limit is on. API usage is billed separately from your ChatGPT subscription. Kept encrypted on this computer.' : 'From console.anthropic.com → API keys. Used only when every account is at its usage limit and Use API credit at a limit is on. Kept encrypted on this computer.'}
        </p>
        {error && <p className="text-[12.5px] text-err">{error}</p>}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={!key.trim() || busy}>
            {busy ? 'Checking…' : 'Save key'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}

/** GET /api/accounts/list: the rows, answered at once (no program is asked). */
type AccountList = { extra: AgentAccount[]; apiKeys: Record<string, boolean>; env: Record<string, Record<string, string>> };
/** GET /api/accounts: the same with every sign-in status, which can take a while (each is read from its program). */
type AccountsFull = { claude: AccountStatus; codex: AccountStatus; grok?: AccountStatus; antigravity?: AccountStatus; extra: (AgentAccount & { status: AccountStatus })[]; apiKeys?: Record<string, boolean>; env?: Record<string, Record<string, string>> };
/** A row to read the status of again: a program's own sign-in, or one of its added accounts. */
type Recheck = { agent: AccountAgent; account?: string };
const ACCOUNT_ROWS = ['claude', 'codex', 'grok', 'antigravity'] as const;
const withStatus = (info: AccountsInfo, key: string, status: AccountStatus | undefined): AccountsInfo =>
  (ACCOUNT_ROWS as readonly string[]).includes(key) ? { ...info, [key]: status } : { ...info, extra: info.extra.map((x) => (x.id === key ? { ...x, status } : x)) };
/** What the page holds: the rows from the list, and the statuses it has read so far (none yet, or a row's while it is read again: undefined). */
type AccountsInfo = { claude?: AccountStatus; codex?: AccountStatus; grok?: AccountStatus; antigravity?: AccountStatus; extra: (AgentAccount & { status?: AccountStatus })[]; apiKeys?: Record<string, boolean>; env?: Record<string, Record<string, string>> };

export function AccountSettings() {
  const [accounts, setAccounts] = useState<AccountsInfo | null>(null);
  const [adding, setAdding] = useState(false);
  const [keyFor, setKeyFor] = useState<ApiKeyTarget | null>(null);
  const [confirm, confirmNode] = useConfirm();
  // The rows come first (GET /api/accounts/list answers at once, so each row and its Environment variables box are there while
  // the programs are asked for their sign-ins), then the statuses (GET /api/accounts, up to a minute behind a proxy).
  // A row whose variables were saved shows as reading again, and its status comes from its own call, not after the others'.
  // Rows are named by their agent (the program's own sign-in) or by an added account's id.
  const tick = useRef(0);
  const fullAt = useRef(0);
  const touched = useRef(new Map<string, number>());
  const mergeList = (l: AccountList) =>
    setAccounts((prev) => ({
      ...prev,
      extra: l.extra.map((x) => ({ ...x, status: prev?.extra.find((y) => y.id === x.id)?.status })),
      apiKeys: l.apiKeys,
      env: l.env,
    }));
  const load = (recheck?: Recheck) => {
    const t = ++tick.current;
    if (recheck) {
      const key = recheck.account ?? recheck.agent;
      touched.current.set(key, t);
      setAccounts((prev) => prev && withStatus(prev, key, undefined));
      api<AccountList>('/api/accounts/list').then(mergeList, toastError);
      api<AccountStatus>(`/api/accounts/${recheck.agent}/status/${encodeURIComponent(recheck.account ?? OWN_ACCOUNT)}`).then(
        (st) => touched.current.get(key) === t && setAccounts((prev) => prev && withStatus(prev, key, st)),
        (e) => touched.current.get(key) === t && (toastError(e), setAccounts((prev) => prev && withStatus(prev, key, { agent: recheck.agent, loggedIn: false, error: e instanceof Error ? e.message : String(e) }))),
      );
      return;
    }
    fullAt.current = t;
    api<AccountList>('/api/accounts/list').then(mergeList, toastError);
    api<AccountsFull>('/api/accounts').then((full) => {
      if (fullAt.current !== t) return;
      // Rows asked for again since this reading began keep what that said.
      const fresh = (key: string) => (touched.current.get(key) ?? 0) > t;
      setAccounts((prev) => {
        const base: AccountsInfo = prev ?? { extra: full.extra, apiKeys: full.apiKeys, env: full.env };
        let next = base;
        for (const k of ACCOUNT_ROWS) if (!fresh(k)) next = withStatus(next, k, full[k]);
        for (const x of full.extra) if (!fresh(x.id)) next = withStatus(next, x.id, x.status);
        return next;
      });
    }, (e) => fullAt.current === t && toastError(e));
  };
  useEffect(() => {
    load();
  }, []);
  const rename = async (a: AgentAccount) => {
    const name = window.prompt('A new name for the account', a.name)?.trim();
    if (!name || name === a.name) return;
    await patch(`/api/agent-accounts/${a.id}`, { name }).catch(toastError);
    load();
  };
  const remove = async (a: AgentAccount) => {
    let wipe = false;
    const ok = await confirm({
      title: `Remove ${a.name}?`,
      body: (
        <div className="space-y-2">
          <p>Its sessions leave the list. Their history stays in its folder unless you delete that too.</p>
          <label className="flex items-center gap-2 text-[13px]">
            <input type="checkbox" onChange={(e) => (wipe = e.target.checked)} className="accent-[var(--err)]" />
            Also delete its sign-in and the history of its sessions
          </label>
        </div>
      ),
      confirm: 'Remove',
      danger: true,
    });
    if (!ok) return;
    await del(`/api/agent-accounts/${a.id}${wipe ? '?wipe=1' : ''}`).catch(toastError);
    load();
  };
  const hasKey = (agent: AccountAgent, id: string) => {
    if (agent !== 'claude' && agent !== 'codex') return false;
    return !!accounts?.apiKeys?.[agent === 'codex' && id === OWN_ACCOUNT ? 'codex:own' : id];
  };
  const keyActions = (agent: AccountAgent, id: string, name: string): RowAction[] => {
    if (agent !== 'claude' && agent !== 'codex') return [];
    const saved = hasKey(agent, id);
    const actions: RowAction[] = [
      { label: saved ? 'Change API key…' : 'Add API key…', icon: <KeyRound size={14} />, run: () => setKeyFor({ id, name, agent }) },
    ];
    if (saved) actions.push({
      label: 'Remove API key',
      icon: <Trash2 size={14} />,
      run: () =>
        void del(`/api/accounts/${agent}/api-keys/${encodeURIComponent(id)}`)
          .catch(toastError)
          .then(() => load()),
    });
    return actions;
  };
  // All of a program's accounts are equal: the ones signed in first (its own sign-in, then the added ones in their order), then the ones that are not.
  const rows = (agent: AccountAgent, own: AccountStatus | undefined) => {
    const added = (accounts?.extra ?? []).filter((x) => x.agent === agent);
    const list: { signedIn: boolean; node: ReactNode }[] = [];
    // Every program's own row is there at once, its status still being read or not (Grok Build and Antigravity CLI: set up or not).
    list.push({
      signedIn: !!own?.loggedIn,
      node: (
        <AccountRow
          key={agent}
          agent={agent}
          note={agent === 'antigravity' && own && !own.notSetUp ? 'Google allows Antigravity CLI in other apps’ sessions and as a subagent. Hydor keeps it to sessions you start and their subagents, on one sign-in: no schedules, nothing else that starts by itself.' : undefined}
          a={own ?? null}
          onChange={load}
          spare={!!own && !own.loggedIn && added.some((x) => x.status?.loggedIn)}
          apiKey={hasKey(agent, OWN_ACCOUNT)}
          env={accounts?.env?.[`${agent}:${OWN_ACCOUNT}`]}
          actions={keyActions(agent, OWN_ACCOUNT, agentName(agent))}
        />
      ),
    });
    for (const x of added)
      list.push({
        signedIn: !!x.status?.loggedIn,
        node: (
          <AccountRow
            key={x.id}
            agent={x.agent}
            a={x.status ?? null}
            account={x}
            onChange={load}
            apiKey={hasKey(x.agent, x.id)}
            env={accounts?.env?.[`${x.agent}:${x.id}`]}
            actions={[
              { label: 'Rename', icon: <Pencil size={14} />, run: () => rename(x) },
              ...keyActions(x.agent, x.id, x.name),
              { label: 'Remove', icon: <Trash2 size={14} />, danger: true, run: () => remove(x) },
            ]}
          />
        ),
      });
    return [...list.filter((e) => e.signedIn), ...list.filter((e) => !e.signedIn)].map((e) => e.node);
  };
  const switchable = !!accounts?.extra.length;
  const canUseApiCredit = accounts?.claude?.loggedIn || accounts?.codex?.loggedIn || accounts?.extra.some((x) => x.agent === 'claude' || x.agent === 'codex');
  return (
    <Stack>
      <Group
        title="Accounts"
        info="Each row is an agent’s sign-in, which its sessions use: Claude Code (Claude), Codex (ChatGPT), Grok Build (Grok) and Antigravity CLI (Google AI). Signing in to one adds it to the agents you can start a session with. You can add another subscription, a work and a personal one say: each session starts on one with usage left, or on the one you pick."
        actions={
          <Button size="sm" variant="secondary" icon={<Plus size={14} />} onClick={() => setAdding(true)}>
            Add an account
          </Button>
        }
      >
        {rows('claude', accounts?.claude)}
        {rows('codex', accounts?.codex)}
        {rows('grok', accounts?.grok)}
        {rows('antigravity', accounts?.antigravity)}
      </Group>
      {(switchable || canUseApiCredit) && (
        <Group title="At a usage limit">
          {switchable && <AutoSwitchSetting />}
          {canUseApiCredit && <ApiCreditSetting />}
        </Group>
      )}
      <AgentPrograms />
      <AddAgentAccount open={adding} onClose={() => setAdding(false)} onAdded={load} />
      <ApiKeyDialog target={keyFor} onClose={() => setKeyFor(null)} onDone={load} />
      {confirmNode}
    </Stack>
  );
}

const SOURCE: Record<ClientInfo['source'], string> = { yours: 'your own install', app: 'installed by the app', bundled: 'comes with the app', missing: 'Not here: installs by itself when first used' };

type ClientsState = { clients: ClientInfo[]; updates: ClientUpdates };

/** What an update did to one program, in a line (each part its own text, for the translations). */
function UpdateNote({ i }: { i: ClientUpdateItem }) {
  return (
    <>
      {i.yours ? <span>{`${i.name} (your own)`}</span> : i.name}{' '}
      <span>{i.ok ? `${i.from ? `${i.from} → ` : ''}${i.to}` : i.kept ? `${i.to} did not work here (${i.error}), so it stays on ${i.kept}` : `${i.to} could not be installed: ${i.error}`}</span>
    </>
  );
}

/** The agents’ programs on this machine: whose they are, which version, and keeping them up to date. */
function AgentPrograms() {
  const [st, setSt] = useState<ClientsState | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  useEffect(() => {
    api<ClientsState>('/api/clients').then(setSt, toastError);
  }, []);
  // A check or an update is going on: follow it until it ends.
  const running = st?.updates.running;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => api<ClientsState>('/api/clients').then(setSt, () => {}), 2000);
    return () => clearInterval(t);
  }, [running]);
  const install = async (c: ClientInfo) => {
    setBusy(c.id);
    try {
      setSt(await post<ClientsState>(`/api/clients/${c.id}/install`));
      toast(`${c.name} is installed`, 'ok');
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(null);
    }
  };
  const start = (what: 'update' | 'check') => post<ClientsState>(`/api/clients/${what}`).then(setSt, toastError);
  const list = st?.clients ?? [];
  const updates = st?.updates;
  const out = list.filter((c) => c.latest).length;
  const last = updates?.last && !running && Date.now() - updates.last.at < 7 * 86_400_000 ? updates.last : undefined;
  return (
    <Group title="Agent programs" info="The command-line agents the sessions run. Missing ones install by themselves, with npm in the app’s own folder.">
      {!st && <Row label="Looking at this computer…" control={<Throbber className="text-fg-3" />} />}
      {list.map((c) => (
        <Row
          key={c.id}
          label={c.name}
          hint={
            <span title={c.path}>
              {c.version ? `${c.version} · ` : ''}
              {SOURCE[c.source]}
              {c.yours?.version && c.yours.version !== c.version && (
                <>
                  {' · '}
                  <span>{`yours in the terminal: ${c.yours.version}`}</span>
                </>
              )}
              {c.latest && (
                <>
                  {' · '}
                  <span className="text-accent">{`${c.latest} is out`}</span>
                </>
              )}
              {c.failed && (
                <>
                  {' · '}
                  <span className="text-warn">{`${c.failed} did not work here`}</span>
                </>
              )}
            </span>
          }
          control={
            c.source === 'missing' ? (
              <Button size="sm" variant="secondary" disabled={busy === c.id || c.installing} icon={busy === c.id || c.installing ? <Throbber /> : undefined} onClick={() => install(c)}>
                Install
              </Button>
            ) : undefined
          }
        />
      ))}
      {updates && (
        <Row
          label="Update automatically"
          hint="Once a day, and a version that fails is undone"
          info="Once a day: the app’s copies with npm, your own installs with their own updater (claude update, codex update…). A new version that does not work here is undone."
          control={<Switch on={updates.auto} label="Update automatically" onChange={(on) => put<ClientsState>('/api/clients/auto', { on }).then(setSt, toastError)} />}
        >
          <div className="space-y-1 text-[12.5px] leading-snug text-fg-3">
            {running ? (
              <div className="flex items-center gap-2 text-fg-2">
                <Throbber className="text-fg-3" /> {running === 'check' ? 'Looking for new versions…' : updates.current ? `Updating ${updates.current}…` : 'Updating…'}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                {out > 0 && (
                  <Button size="sm" variant="primary" onClick={() => start('update')}>
                    Update now
                  </Button>
                )}
                <span className={cx(updates.error && 'text-warn')}>
                  {updates.error
                    ? `Could not look for new versions: ${updates.error}`
                    : out > 1
                      ? 'Newer versions are out'
                      : out === 1
                        ? 'A newer version is out'
                        : updates.checkedAt
                          ? `Up to date · checked ${ago(updates.checkedAt)}`
                          : 'Not checked yet'}
                </span>
                {out === 0 && (
                  <button onClick={() => start('check')} className="text-accent hover:underline">
                    Check now
                  </button>
                )}
              </div>
            )}
            {last?.items.map((i, n) => (
              <div key={n} className={cx(!i.ok && 'text-warn')}>
                {n === 0 && <span>{last.auto ? `The automatic update, ${ago(last.at)}:` : `The last update, ${ago(last.at)}:`}</span>} <UpdateNote i={i} />
              </div>
            ))}
          </div>
        </Row>
      )}
    </Group>
  );
}

function AddAgentAccount({ open, onClose, onAdded }: { open: boolean; onClose: () => void; onAdded: () => void }) {
  const [agent, setAgent] = useState<AccountAgent>('claude');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [made, setMade] = useState<AgentAccount | null>(null);
  useEffect(() => {
    if (open) (setName(''), setMade(null));
  }, [open]);
  const add = async () => {
    setBusy(true);
    try {
      const a = await post<AgentAccount>('/api/agent-accounts', { agent, name });
      onAdded();
      setMade(a);
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <Dialog
        open={open && !made}
        onClose={onClose}
        title="Add an account"
        width={460}
        footer={
          <>
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" onClick={add} disabled={busy || !name.trim()}>
              {busy ? 'Adding…' : 'Add and sign in'}
            </Button>
          </>
        }
      >
        <div className="space-y-3 text-[13px]">
          <Segmented<AccountAgent>
            value={agent}
            onChange={setAgent}
            options={([
              { value: 'claude', label: 'Claude Code', icon: <AgentIcon agent="claude" size={14} /> },
              { value: 'codex', label: 'Codex', icon: <AgentIcon agent="codex" size={14} /> },
              { value: 'grok', label: 'Grok Build', icon: <AgentIcon agent="grok" size={14} /> },
            ] as { value: AccountAgent; label: string; icon: ReactNode }[]).filter((o) => takesAddedAccounts(o.value))}
          />
          <label className="block">
            <span className="mb-1 block text-fg-2">Name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && name.trim() && add()} placeholder="Work, Personal…" className={inputCls} autoFocus />
          </label>
        </div>
      </Dialog>
      {made && <LoginDialog agent={made.agent} account={made} open onClose={() => (setMade(null), onClose())} onDone={onAdded} />}
    </>
  );
}
