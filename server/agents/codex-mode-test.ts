// Script tests for CodexLive permission mode switching (codex.ts), and the person's rules (server/rules) on the steps it asks about:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/agents/codex-mode-test.ts && DATA_DIR=/tmp/hydor-test-perm node dist/dev/codex-mode-test.js
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { CodexLive, codexSpec } from './codex.ts';

const make = (mode = 'auto') => {
  const written: any[] = [];
  const runner = new EventEmitter() as any;
  runner.writeLine = (o: any) => written.push(o);
  const a = new CodexLive(runner, { sessionId: 's', mode } as any);
  a.state.status = 'working';
  const emit = (m: object) => runner.emit('line', JSON.stringify({ jsonrpc: '2.0', ...m }), false);
  return { written, a, emit };
};

const ruleRef = (action: string, words: string) => ({ id: `r-${action}`, words, layer: 'everyone', action });
const BY_COMMAND: Record<string, any> = {
  'git push origin main': { action: 'block', rule: ruleRef('block', 'never push to main') },
  'npm publish': { action: 'ask', rule: ruleRef('ask', 'ask before npm publish') },
  'npm test': { action: 'allow', rule: ruleRef('allow', 'npm test is fine') },
};
const rulesBy = (asked: any[] = []) => ({
  check: (calls: any[], o: any) => {
    asked.push({ calls, ...o });
    return BY_COMMAND[calls[0]?.command] ?? { action: null };
  },
});
const command = (id: number, cmd: string) => ({ id, method: 'item/commandExecution/requestApproval', params: { itemId: `c${id}`, command: cmd } });

const tests: [string, () => void | Promise<void>][] = [
  [
    'API credit uses only an isolated login, before resuming the same OpenAI thread',
    async () => {
      const opts = { cwd: '/test', threadId: 'existing' };
      const env = { CODEX_HOME: '/test/codex', OPENAI_API_KEY: 'from-shell', OPENAI_BASE_URL: 'https://example.org' };
      assert.deepEqual(codexSpec(opts, env).args, ['app-server']);
      const spec = codexSpec(opts, env, true);
      assert.equal(spec.env.CODEX_HOME, env.CODEX_HOME);
      assert.ok(!JSON.stringify(spec).includes('from-shell'));
      assert.ok(spec.args.includes('cli_auth_credentials_store="ephemeral"'));
      const config = { cli_auth_credentials_store: 'ephemeral', model_provider: 'openai', openai_base_url: 'https://api.openai.com/v1' };
      const calls: any[] = [];
      const boot = async (settings: object, key?: string) => {
        calls.length = 0;
        const runner = new EventEmitter() as any;
        const live = new CodexLive(runner, opts);
        runner.writeLine = (m: any) => {
          calls.push(m);
          const result = { 'config/read': { config: settings }, 'account/login/start': { type: 'apiKey' }, 'thread/resume': { thread: { id: opts.threadId }, modelProvider: 'openai' } }[m.method as string] ?? {};
          if (m.id) queueMicrotask(() => runner.emit('line', JSON.stringify({ id: m.id, result }), false));
        };
        await live.boot(key);
      };
      await boot(config, 'test-credit-key');
      assert.deepEqual(calls.filter((c) => JSON.stringify(c).includes('test-credit-key')).map((c) => c.method), ['account/login/start']);
      assert.ok(calls.findIndex((c) => c.method === 'account/login/start') < calls.findIndex((c) => c.method === 'thread/resume'));
      for (const unsafe of [{}, { ...config, cli_auth_credentials_store: 'file' }, { ...config, openai_base_url: env.OPENAI_BASE_URL }]) {
        await assert.rejects(boot(unsafe, 'test-credit-key'), /isolate API credit/);
        assert.ok(!calls.some((c) => c.method === 'account/login/start'));
      }
      await boot({});
      assert.ok(!calls.some((c) => c.method === 'account/login/start'));
    },
  ],
  [
    'rules without the hook: a Block declines, an Ask is a card naming its rule that Full access does not answer, an Allow accepts',
    async () => {
      const { written, a, emit } = make('auto');
      const asked: any[] = [];
      a.rules = rulesBy(asked);
      a.rulesHook = { on: false, why: 'This Codex version does not let Hydor check each step first' };
      emit(command(1, 'git push origin main'));
      assert.deepEqual(written, [{ jsonrpc: '2.0', id: 1, result: { decision: 'decline' } }]);
      assert.equal(asked[0].via, 'Codex');
      assert.equal(asked[0].quiet, false);
      emit(command(2, 'npm publish'));
      assert.equal(written.length, 1);
      assert.equal(a.approvals.get('2')!.rule?.words, 'ask before npm publish');
      assert.equal(a.approvals.get('2')!.calls?.[0].kind, 'command');
      emit(command(3, 'npm test'));
      assert.deepEqual(written.at(-1), { jsonrpc: '2.0', id: 3, result: { decision: 'accept' } });
      await a.configure({ mode: 'full' });
      assert.ok(a.approvals.has('2'), 'switching to Full access leaves the rule’s card');
      emit(command(4, 'npm publish'));
      assert.ok(a.approvals.has('4'), 'and in Full access a rule’s Ask is still a card');
    },
  ],
  [
    'rules with the hook in: it checked every step already, so only an Allow counts here, quietly',
    () => {
      const { written, a, emit } = make('auto');
      const asked: any[] = [];
      a.rules = rulesBy(asked);
      a.rulesHook = { on: true };
      emit(command(1, 'git push origin main'));
      assert.deepEqual(written, [], 'no second refusal: the hook said no before, or the person said yes');
      assert.equal(a.approvals.get('1')!.rule, undefined);
      assert.equal(asked[0].quiet, true);
      emit(command(2, 'npm test'));
      assert.deepEqual(written, [{ jsonrpc: '2.0', id: 2, result: { decision: 'accept' } }]);
    },
  ],
  [
    'switching from auto/read-only to full immediately settles command, file, permissions, and empty-form MCP approvals',
    async () => {
      const { written, a, emit } = make('read-only');
      emit({ id: 1, method: 'item/commandExecution/requestApproval', params: { itemId: 'c1', command: 'ls' } });
      emit({ id: 2, method: 'item/fileChange/requestApproval', params: { itemId: 'f1', changes: [{ path: '/tmp/a.ts', kind: 'update' }] } });
      emit({ id: 3, method: 'item/permissions/requestApproval', params: { itemId: 'p1', permissions: { network: true } } });
      emit({
        id: 4,
        method: 'mcpServer/elicitation/request',
        params: {
          serverName: 'srv',
          message: 'Allow tool?',
          mode: 'form',
          requestedSchema: { type: 'object', properties: {} },
          _meta: { codex_approval_kind: 'mcp_tool_call' },
        },
      });
      assert.equal(a.approvals.size, 4);
      assert.equal(a.state.status, 'waiting');
      assert.equal(written.length, 0);

      await a.configure({ mode: 'full' });

      assert.equal(a.state.mode, 'full');
      assert.equal(a.approvals.size, 0);
      assert.equal(a.state.status, 'working');
      assert.deepEqual(written, [
        { jsonrpc: '2.0', id: 1, result: { decision: 'accept' } },
        { jsonrpc: '2.0', id: 2, result: { decision: 'accept' } },
        { jsonrpc: '2.0', id: 3, result: { permissions: { network: true }, scope: 'turn' } },
        { jsonrpc: '2.0', id: 4, result: { action: 'accept', content: {}, _meta: null } },
      ]);
    },
  ],
  [
    'leaves requestUserInput and non-empty-form or URL mcpServer/elicitation/request open even in full',
    async () => {
      const { written, a, emit } = make('auto');
      emit({
        id: 10,
        method: 'item/tool/requestUserInput',
        params: { questions: [{ id: 'q1', header: 'Q', question: 'Pick?', options: [{ label: 'A', description: '' }] }] },
      });
      emit({
        id: 11,
        method: 'mcpServer/elicitation/request',
        params: {
          serverName: 'srv',
          message: 'Fill form',
          mode: 'form',
          requestedSchema: { type: 'object', properties: { token: { type: 'string' } } },
          _meta: { codex_approval_kind: 'mcp_tool_call' },
        },
      });
      emit({
        id: 12,
        method: 'mcpServer/elicitation/request',
        params: {
          serverName: 'srv',
          message: 'Open URL',
          mode: 'url',
          url: 'https://example.com',
          _meta: { codex_approval_kind: 'mcp_tool_call' },
        },
      });
      assert.equal(a.approvals.size, 3);
      assert.equal(a.state.status, 'waiting');

      await a.configure({ mode: 'full' });

      assert.equal(a.state.mode, 'full');
      assert.equal(a.approvals.size, 3);
      assert.equal(a.state.status, 'waiting');
      assert.equal(written.length, 0);
    },
  ],
  [
    'mid-turn requests in full auto-approve with no card; switching back to read-only shows a card again',
    async () => {
      const { written, a, emit } = make('full');
      emit({ id: 20, method: 'item/commandExecution/requestApproval', params: { itemId: 'c1', command: 'pwd' } });
      assert.equal(a.approvals.size, 0);
      assert.equal(a.state.status, 'working');
      assert.deepEqual(written, [{ jsonrpc: '2.0', id: 20, result: { decision: 'accept' } }]);

      await a.configure({ mode: 'read-only' });
      assert.equal(a.state.mode, 'read-only');

      emit({ id: 21, method: 'item/commandExecution/requestApproval', params: { itemId: 'c2', command: 'ls' } });
      assert.equal(a.approvals.size, 1);
      assert.equal(a.state.status, 'waiting');
      assert.equal(written.length, 1);
    },
  ],
  [
    'thread/settings/updated emitted while next.approvalPolicy is staged does not clobber state.mode',
    async () => {
      const { a, emit } = make('read-only');
      await a.configure({ mode: 'full' });
      assert.equal(a.state.mode, 'full');

      emit({
        method: 'thread/settings/updated',
        params: { threadSettings: { approvalPolicy: 'on-request', sandboxPolicy: { type: 'readOnly' } } },
      });

      assert.equal(a.state.mode, 'full');
    },
  ],
];

let passed = 0;
for (const [name, fn] of tests) {
  try {
    await fn();
    passed++;
    console.log(`ok   ${name}`);
  } catch (e) {
    console.log(`FAIL ${name}\n${(e as Error).stack}`);
    process.exitCode = 1;
  }
}
console.log(`\n${passed}/${tests.length} passed`);
process.exit(process.exitCode ?? 0);
