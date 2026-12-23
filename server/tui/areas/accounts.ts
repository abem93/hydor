// `hydor accounts`: Settings → Accounts, the Claude Code, Codex, Grok Build and Antigravity CLI sign-ins every session uses.
// List them (and which one new sessions start with), add another account and sign it in (not for Antigravity CLI: Google does
// not support switching between accounts, so it has its own sign-in only), sign in or out, remove an added account, and say
// which account new sessions start on, or let Hydor pick one with usage left (automatic). A sign-in is the page's: a link to
// open in your browser (printed, and opened with --browser),
// then a code or a redirect address pasted back here (Antigravity CLI: the code Google's page shows), or a one-time code to
// enter there; this command follows the flow until it ends. Never run it against a real account you do not mean to sign in or
// out of.
import type { AccountAgent, AccountStatus, AgentUsage, LoginFlow, ServerEvent } from '../../../shared/types.ts';
import { ACCOUNT_AGENT_NAMES, ACP_ACCOUNT_IDS, isAcpAccountAgent, OWN_ACCOUNT, takesAddedAccounts } from '../../../shared/account-agents.ts';
import { enc } from '../client.ts';
import { Cancelled, fields, mark, pickOne, str, table, UsageError, type Area, type Ctx } from './kit.ts';

const ACCOUNT_HINT = 'hydor accounts lists them';
const account = { name: 'account', kind: 'account', pick: true } as const;

const PROGRAM = ACCOUNT_AGENT_NAMES;
type Program = AccountAgent;

/** What the start page keeps a program's picks under (Grok Build and Antigravity CLI are ACP agents there). */
const runKey = (a: Program) => (isAcpAccountAgent(a) ? `acp:${ACP_ACCOUNT_IDS[a]}` : a);

/** One sign-in: the program's own, or one that was added. */
interface Entry {
  /** What names it: `claude` or `codex` for the program's own, else the added account's id. */
  ref: string;
  agent: Program;
  own: boolean;
  name: string;
  status: AccountStatus;
  apiKey: boolean;
  /** New sessions start with it. */
  used: boolean;
  /** Some account is picked for its program's new sessions (none picked: Automatic, each starts on one with usage left). */
  picked: boolean;
}

/** The words that pick Automatic for `use`: Hydor picks an account with usage left again. */
const AUTOMATIC = ['automatic', 'auto'];

/** How often a flow is looked at when no event came (the tests make it short). */
export const wait = { ms: 20_000 };

async function entries(ctx: Ctx): Promise<Entry[]> {
  const [r, boot] = await Promise.all([ctx.conn.api<any>('GET', '/api/accounts'), ctx.conn.api<any>('GET', '/api/bootstrap').catch(() => ({}))]);
  const runs = boot?.start?.runs ?? {};
  // The account a program's new sessions start with as the start page keeps it: '' is Automatic, OWN_ACCOUNT the own sign-in.
  const kept = (agent: Program) => String(runs?.[runKey(agent)]?.account ?? '');
  const extra: any[] = r.extra ?? [];
  // A pick counts only while it is there: an added account since removed means nothing is picked (Automatic).
  const picked = (agent: Program) => kept(agent) === OWN_ACCOUNT || extra.some((x) => x.agent === agent && x.id === kept(agent));
  // Grok Build and Antigravity CLI are always in the API's answer (one not set up yet says so); a server of an older version sends none.
  const programs: Program[] = ['claude', 'codex', ...(r.grok ? (['grok'] as const) : []), ...(r.antigravity ? (['antigravity'] as const) : [])];
  const owns: Entry[] = programs.map((a) => ({
    ref: a,
    agent: a,
    own: true,
    name: PROGRAM[a],
    status: r[a],
    apiKey: a === 'claude' ? !!r.apiKeys?.own : a === 'codex' ? !!r.apiKeys?.['codex:own'] : false,
    // Antigravity CLI has this account only.
    used: kept(a) === OWN_ACCOUNT || a === 'antigravity',
    picked: picked(a),
  }));
  const added: Entry[] = extra.map((x: any): Entry => ({
    ref: x.id,
    agent: x.agent,
    own: false,
    name: x.name,
    status: x.status,
    apiKey: !!r.apiKeys?.[x.id],
    used: kept(x.agent) === x.id,
    picked: picked(x.agent),
  }));
  return [...owns, ...added];
}

/** The account named: `claude`, `codex`, an added account’s id or name (`claude:work` when two programs have one by a name), or picked. */
async function findAccount(ctx: Ctx, given: string | undefined, list?: Entry[]): Promise<Entry> {
  const all = list ?? (await entries(ctx));
  if (!given) {
    if (!ctx.interactive) throw new UsageError(`Say which account: ${ctx.usage} (${ACCOUNT_HINT})`);
    const v = await ctx.pick(
      'Which account?',
      all.map((e) => ({ label: e.own ? e.name : `${e.name} · ${PROGRAM[e.agent]}`, hint: e.status.loggedIn ? (e.status.email ?? 'signed in') : 'not signed in', value: e.ref })),
    );
    if (!v) throw new Cancelled();
    return all.find((e) => e.ref === v)!;
  }
  return pickOne(all, given, { id: (e) => e.ref, names: (e) => [e.name, e.own ? undefined : `${e.agent}:${e.name}`, e.status.email], what: 'account', hint: ACCOUNT_HINT });
}

const programOf = (word: string): Program => {
  const w = word
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-');
  if (w === 'claude' || w === 'claude-code') return 'claude';
  if (w === 'codex') return 'codex';
  if (w === 'grok' || w === 'grok-build') return 'grok';
  if (w === 'antigravity' || w === 'antigravity-cli' || w === 'agy') return 'antigravity';
  throw new UsageError(`An account is for claude, codex, grok or antigravity (it was “${word}”)`);
};

const state = (s: AccountStatus) => (s.notSetUp ? 'not linked yet' : s.loggedIn ? [s.email, s.plan, s.method].filter(Boolean).join(' · ') || 'signed in' : (s.error ?? 'not signed in'));

/**
 * The page's sign-in: asks the server for a link (and a one-time code for a device sign-in), prints them, and follows the flow
 * (the server sends its states on the event socket) until it ends. A code or an address pasted back is asked for. Backing out,
 * or an error, cancels it there.
 */
export async function signIn(ctx: Ctx, e: Entry, method?: string): Promise<LoginFlow> {
  const q = e.own ? '' : `?account=${enc(e.ref)}`;
  const events = ctx.conn.events();
  const buffered: LoginFlow[] = [];
  let cur: LoginFlow | null = null;
  let wake: (() => void) | null = null;
  const on = (ev: ServerEvent) => {
    if (ev.t !== 'login') return;
    if (!cur) buffered.push(ev.flow);
    else if (ev.flow.id === cur.id) cur = ev.flow;
    wake?.();
  };
  events.on('event', on);
  let finished = false;
  try {
    await events.ready(5000);
    cur = await ctx.conn.api<LoginFlow>('POST', `/api/accounts/${e.agent}/login${q}`, { method: method ?? (e.agent === 'claude' ? 'claudeai' : 'device') });
    for (const f of buffered) if (f.id === cur.id) cur = f;
    const said = new Set<string>();
    const say = (key: string, lines: string[]) => {
      if (said.has(key) || ctx.o.json) return;
      said.add(key);
      ctx.out(lines);
    };
    const deadline = Date.now() + 10 * 60_000;
    for (;;) {
      const f: LoginFlow = cur!;
      if (f.installing && f.state === 'starting')
        say('installing', [e.agent === 'antigravity' ? 'Installing Antigravity CLI first, with Google’s installer: this takes a minute or two.' : 'Installing Grok Build first: this takes a minute or two.']);
      if (f.url) {
        say(`url ${f.url}`, ['', `1. Open this link and sign in${e.own ? '' : ` to “${e.name}”`}:`, `   ${f.url}`]);
        if (ctx.o.browser && !said.has('browser')) {
          said.add('browser');
          (await import('../commands.ts')).openBrowser(f.url);
        }
      }
      if (f.code) say(`code ${f.code}`, ['', `2. Enter this code there: ${f.code}`]);
      if (f.state === 'done') {
        finished = true;
        return f;
      }
      if (f.state === 'failed' || f.state === 'cancelled') {
        finished = true;
        const byHand = f.installing && e.status.install ? `\nYou can also run the installer yourself, on the computer Hydor runs on, and then sign in again:\n  ${e.status.install.command}` : '';
        throw new UsageError(`Signing in ${f.state === 'cancelled' ? 'was cancelled' : 'failed'}${f.error || f.message ? `: ${f.error ?? f.message}` : ''}${byHand}`);
      }
      if (f.needsInput && !said.has(`in ${f.needsInput}`)) {
        said.add(`in ${f.needsInput}`);
        const text = await ctx.ask(
          f.needsInput === 'code'
            ? e.agent === 'antigravity'
              ? 'Paste the code Google’s page shows (or the whole address of the page): '
              : 'Paste the code your browser shows: '
            : 'Paste the address your browser ended on (it starts with http://localhost): ',
        );
        if (!text) throw new Cancelled();
        cur = await ctx.conn.api<LoginFlow>('POST', `/api/accounts/${e.agent}/login/${f.id}${q}`, f.needsInput === 'code' ? { code: text.trim() } : { url: text.trim() });
        said.delete(`in ${f.needsInput}`);
        if (cur.state === 'waiting' && cur.needsInput === f.needsInput) said.add(`in ${f.needsInput}`);
        continue;
      }
      if (Date.now() > deadline) throw new UsageError('Still not signed in after 10 minutes: run the command again to start over');
      await new Promise<void>((res) => {
        wake = res;
        setTimeout(res, wait.ms);
      });
      wake = null;
    }
  } finally {
    events.off('event', on);
    if (!finished && cur) await ctx.conn.api('DELETE', `/api/accounts/${e.agent}/login/${(cur as LoginFlow).id}${q}`).catch(() => {});
  }
}

/** `use automatic [program]`: nothing picked, so new sessions start on whichever account has the most usage left (one program, or all listed). */
async function automatic(ctx: Ctx, word?: string) {
  const programs: Program[] = word ? [programOf(word)] : [...new Set((await entries(ctx)).map((e) => e.agent))];
  const r = await ctx.conn.api('PUT', '/api/start', { runs: Object.fromEntries(programs.map((a) => [runKey(a), { account: '' }])) });
  if (ctx.o.json) return ctx.json(r);
  ctx.out(`New ${word ? `${PROGRAM[programs[0]]} ` : ''}sessions start on whichever account has the most usage left.`);
}

export const accounts: Area = {
  name: 'accounts',
  aliases: ['account'],
  summary: 'The agents’ sign-ins and added accounts',
  help: 'The sign-ins sessions run as: each program’s own (claude, codex, grok, antigravity) and the accounts you added (a work and a personal one; Antigravity CLI has its own sign-in only, since Google does not support switching between accounts). Grok Build and Antigravity CLI are listed before they are linked: signing in sets them up. Name one by its id, its name, or claude:name when two programs have one by the same name. New sessions start on an account with usage left, or on the one you pick (accounts use). The API key for API credit and the switches at a usage limit are hydor settings (accounts.*).',
  group: 'models',
  verbs: [
    {
      name: 'list',
      args: [],
      summary: 'The sign-ins, and the one picked, if any',
      examples: ['hydor accounts', 'hydor accounts --json'],
      async run(ctx) {
        if (ctx.o.json) return ctx.json(await ctx.conn.api('GET', '/api/accounts'));
        const list = await entries(ctx);
        const { p } = ctx.look;
        ctx.out(
          table(
            ctx,
            list.map((e) => [
              e.used ? mark(p, 'on') : mark(p, 'off'),
              p.bold(e.name),
              p.dim(e.own ? 'its own sign-in' : e.ref),
              PROGRAM[e.agent],
              e.status.loggedIn ? p.green(state(e.status)) : e.status.notSetUp ? p.dim(state(e.status)) : p.yellow(state(e.status)),
              p.dim(e.apiKey ? 'API key saved' : ''),
            ]),
            { head: ['', 'ACCOUNT', 'ID', 'PROGRAM', 'STATE', ''], grow: 1, fixed: [2], drop: [5, 2] },
          ),
        );
        ctx.out(p.dim('● picked for new sessions. Where none is, each starts on an account with usage left (hydor accounts use <account> picks one, hydor accounts use automatic lets Hydor pick again).'));
      },
    },
    {
      name: 'show',
      aliases: ['info'],
      args: [account],
      summary: 'One account: sign-in, usage, API key',
      help: 'What Settings → Accounts shows for one: its program and who is signed in (and the plan), whether new sessions start with it, how much of its plan’s usage is left, whether an API key for API credit is on file (never the key), and whether a session switches to another account, or to API credit, at a usage limit. Those two switches are for all accounts: hydor settings changes them.',
      examples: ['hydor accounts show claude', 'hydor accounts show work', 'hydor accounts show codex --json'],
      async run(ctx, [given]) {
        const e = await findAccount(ctx, given);
        const [usage, app] = await Promise.all([
          ctx.conn.api<{ claude?: AgentUsage; codex?: AgentUsage; grok?: AgentUsage; antigravity?: AgentUsage; accounts?: Record<string, AgentUsage> }>('GET', '/api/usage', undefined, { timeoutMs: 30_000 }).catch(() => undefined),
          ctx.conn.api<{ autoSwitch?: boolean; autoResume?: boolean; apiCredit?: boolean }>('GET', '/api/app-settings').catch(() => undefined),
        ]);
        const plan = e.own ? usage?.[e.agent] : usage?.accounts?.[e.ref];
        if (ctx.o.json) return ctx.json({ id: e.ref, agent: e.agent, name: e.name, own: e.own, status: e.status, newSessions: e.used, apiKey: e.apiKey, usage: plan, autoSwitch: app?.autoSwitch, apiCredit: app?.apiCredit });
        const { p } = ctx.look;
        const on = (b: boolean | undefined, yes: string, no: string) => (b === undefined ? undefined : b ? yes : no);
        // Nothing picked: each session starts on one with usage left.
        const hint = e.own ? e.ref : e.name.includes(' ') ? e.ref : e.name;
        const newSessions =
          e.used
            ? `${mark(p, 'on')} start with it`
            : e.picked
              ? `do not start with it (hydor accounts use ${hint})`
              : `start on an account with usage left, this one or another (hydor accounts use ${hint} picks this one)`;
        ctx.out([
          p.bold(e.own ? e.name : `${e.name} · ${PROGRAM[e.agent]}`),
          ...fields(ctx, [
            ['Id', e.ref],
            ['Program', PROGRAM[e.agent]],
            ['Sign-in', e.own ? 'the program’s own' : 'an account you added'],
            ['State', e.status.loggedIn ? p.green('signed in') : e.status.notSetUp ? p.dim('not linked yet') : p.yellow(e.status.error ?? 'not signed in')],
            ['Who', e.status.email],
            ['Plan', e.status.plan],
            ['Signed in with', e.status.method],
            ['About', e.status.detail],
            ['New sessions', newSessions],
            ['API key', (e.agent === 'claude' || e.agent === 'codex') ? (e.apiKey ? 'saved (API credit for when every account is at its limit)' : 'none') : `not used by ${PROGRAM[e.agent]}`],
            ['At a limit', e.agent === 'antigravity' ? on(app?.autoResume, 'stays on its own sign-in and continues by itself after the reset', 'stays on its own sign-in and waits for your message') : on(app?.autoSwitch, 'carries on with another account that has usage left', 'stays with this account')],
            ['API credit', (e.agent === 'claude' || e.agent === 'codex') ? on(app?.apiCredit, e.apiKey ? 'on: carries on billed to its API key when every account is at its limit' : 'on, but this account has no API key', 'off') : undefined],
          ]),
        ]);
        if (plan) ctx.out(['', p.bold('Usage'), ...(await import('../commands.ts')).planLines(plan, ctx.look), ...(plan.ok && plan.note ? [p.dim(`  ${plan.note}`)] : [])]);
        else if (e.status.loggedIn) ctx.out(['', p.dim('No usage to show.')]);
      },
    },
    {
      name: 'add',
      args: [
        { name: 'program', kind: 'text' },
        { name: 'name', kind: 'text', rest: true },
      ],
      options: {
        'no-sign-in': { type: 'boolean', desc: 'Only add it; sign it in later' },
        method: { type: 'string', value: '<how>', desc: 'claude: claudeai or console; codex: device or browser', values: ['claudeai', 'console', 'device', 'browser'] },
      },
      summary: 'Add another account, and sign it in',
      help: 'It gets a folder of its own (settings, instructions, skills and plugins are shared). Then it signs in as hydor accounts sign-in does: a link to open in your browser, then a code or an address pasted back (Grok Build: a code to confirm there). Antigravity CLI has its own sign-in only (Google does not support switching between accounts): nothing is added for it, and hydor accounts sign-in antigravity signs it in.',
      examples: ['hydor accounts add claude Work', 'hydor accounts add codex Personal --no-sign-in', 'hydor accounts add grok Work'],
      async run(ctx, [word, ...name], v) {
        const agent = programOf(word);
        if (!takesAddedAccounts(agent)) throw new UsageError(`${PROGRAM[agent]} has its own sign-in only: Google does not support switching between accounts`);
        if (!name.length) throw new UsageError(`Give the account a name: ${ctx.usage}`);
        const made = await ctx.conn.api<{ id: string; agent: Program; name: string }>('POST', '/api/agent-accounts', { agent, name: name.join(' ') });
        if (v['no-sign-in']) {
          if (ctx.o.json) return ctx.json(made);
          return ctx.out([`Added “${made.name}” (${made.id}) for ${PROGRAM[agent]}.`, `It is not signed in yet: hydor accounts sign-in ${made.id}`]);
        }
        if (!ctx.o.json) ctx.out(`Added “${made.name}” (${made.id}) for ${PROGRAM[agent]}.`);
        const e: Entry = { ref: made.id, agent, own: false, name: made.name, status: { agent, loggedIn: false }, apiKey: false, used: false, picked: false };
        const f = await signIn(ctx, e, str(v, 'method'));
        if (ctx.o.json) return ctx.json({ account: made, flow: f });
        ctx.out(`“${made.name}” is signed in.`);
      },
    },
    {
      name: 'sign-in',
      aliases: ['login'],
      args: [account],
      options: { method: { type: 'string', value: '<how>', desc: 'claude: claudeai or console; codex: device or browser', values: ['claudeai', 'console', 'device', 'browser'] } },
      summary: 'Sign an account in (or in again)',
      help: 'Prints a link to open in your browser (--browser opens it). Claude Code shows a code there to paste back here; Codex’s device sign-in and Grok Build’s show a code to enter or confirm there and are noticed here when you are done; Antigravity CLI’s shows Google’s link, then the code Google’s page shows (or the whole address of the page) to paste back here; Codex’s browser sign-in ends on a localhost address to paste back. Esc or Ctrl+C cancels it.',
      examples: ['hydor accounts sign-in claude', 'hydor accounts sign-in work --browser', 'hydor accounts sign-in codex --method browser'],
      async run(ctx, [given], v) {
        const e = await findAccount(ctx, given);
        if (e.status.loggedIn && !ctx.o.yes && ctx.interactive && !(await ctx.confirm(`${e.name} is signed in as ${e.status.email ?? 'someone'} already. Sign in again?`)))
          return ctx.out('Left as it was.');
        const f = await signIn(ctx, e, str(v, 'method'));
        if (ctx.o.json) return ctx.json(f);
        ctx.out(`${e.name} is signed in.`);
      },
    },
    {
      name: 'sign-out',
      aliases: ['logout'],
      args: [account],
      summary: 'Sign an account out',
      help: 'The program’s own sign-in is signed out for every terminal and editor that uses it; an added account’s sessions stop working until it signs in again.',
      examples: ['hydor accounts sign-out work'],
      async run(ctx, [given]) {
        const e = await findAccount(ctx, given);
        if (!(await ctx.confirm(`Sign out of ${e.own ? e.name : `${PROGRAM[e.agent]} (${e.name})`}?${e.own ? ' This signs the program out for every terminal and editor that uses it.' : ''}`)))
          return ctx.out('Not signed out.');
        const r = await ctx.conn.api('POST', `/api/accounts/${e.agent}/logout${e.own ? '' : `?account=${enc(e.ref)}`}`);
        if (ctx.o.json) return ctx.json(r);
        ctx.out(`Signed out of ${e.name}.`);
      },
    },
    {
      name: 'remove',
      aliases: ['delete', 'rm'],
      args: [account],
      options: { wipe: { type: 'boolean', desc: 'Also delete its sign-in and its sessions’ history' } },
      summary: 'Remove an added account',
      help: 'Its sessions leave the list (--wipe deletes their history too, for good). Not while its sessions are running. A program’s own sign-in is not removed: sign it out.',
      examples: ['hydor accounts remove work', 'hydor accounts remove work --wipe -y'],
      async run(ctx, [given], v) {
        const e = await findAccount(ctx, given);
        if (e.own) throw new UsageError(`${e.name}’s own sign-in cannot be removed: hydor accounts sign-out ${e.ref} signs it out`);
        const wipe = !!v.wipe;
        if (!(await ctx.confirm(`Remove “${e.name}” (${PROGRAM[e.agent]})?${wipe ? ' Its sign-in and its sessions’ history are deleted for good.' : ' Its sessions leave the list.'}`)))
          return ctx.out('Not removed.');
        const r = await ctx.conn.api('DELETE', `/api/agent-accounts/${enc(e.ref)}${wipe ? '?wipe=1' : ''}`);
        // New sessions were to start with it: back to Automatic, an account with usage left.
        if (e.used) await ctx.conn.api('PUT', '/api/start', { runs: { [runKey(e.agent)]: { account: '' } } }).catch(() => {});
        if (ctx.o.json) return ctx.json(r);
        ctx.out(`Removed “${e.name}”.`);
      },
    },
    {
      name: 'use',
      aliases: ['switch'],
      args: [account, { name: 'program', kind: 'text', optional: true }],
      summary: 'Start new sessions with it, or let Hydor pick',
      help: 'What the start page opens with next time, for that program, on every device. Sessions already running keep theirs. automatic lets Hydor pick again: whichever account has the most usage left (add a program to change only that one).',
      examples: ['hydor accounts use work', 'hydor accounts use claude', 'hydor accounts use automatic'],
      async run(ctx, [given, program]) {
        if (given && AUTOMATIC.includes(given.toLowerCase())) return automatic(ctx, program);
        if (program !== undefined) throw new UsageError(`Only automatic takes a program after it: ${ctx.usage}`);
        const e = await findAccount(ctx, given);
        if (e.status.loggedIn === false && !(await ctx.confirm(`“${e.name}” is not signed in. Use it anyway?`))) return ctx.out('Left as it was.');
        const r = await ctx.conn.api('PUT', '/api/start', { runs: { [runKey(e.agent)]: { account: e.own ? OWN_ACCOUNT : e.ref } } });
        if (ctx.o.json) return ctx.json(r);
        ctx.out(`New ${PROGRAM[e.agent]} sessions start with ${e.own ? 'its own sign-in' : `“${e.name}”`}.`);
      },
    },
  ],
};
