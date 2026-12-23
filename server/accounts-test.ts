// Script tests for added accounts: where a Claude session's transcript is, found in any account's folder once
// written and, before the CLI has written it (a session just started), expected in the folder of the account
// the session runs as, so its timeline follows the file the CLI writes; and the folders an added account trusts
// (shareTrust); and Grok Build's accounts (GROK_HOME, the settings linked in and the sign-in not, the mismatch errors); and moving a session's history between
// accounts (historyMoves, clearWay, moveAcross), above all over a stale copy the other account already holds. Build and run with scratch folders:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/accounts-test.ts
//   DATA_DIR=/tmp/hydor-test-accounts CLAUDE_CONFIG_DIR=/tmp/hydor-test-accounts/claude node dist/dev/accounts-test.js
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { vaultTables } from './connections/vault.ts';
import { apiCreditOn, apiKeyOf, setApiKey, accountEnvVars, accountList, accountUserEnv, parseAccountEnv, setAccountUserEnv, REFUSED_NO_PLAN_RETRY_MS, REFUSED_RETRY_MS, accountById, accountEnv, accountPool, addAccount, claudeTranscriptOf, clearRefused, clearWay, grokHome, grokHomeOf, grokSessionMove, historyMoves, moveAcross, noteRefused, ownMcpServers, removeAccount, shareTrust, subscriptionRefused } from './accounts.ts';
import { HttpError } from './auth.ts';
import { config } from './config.ts';
import { kvGet, kvSet, openDb } from './db.ts';
import { OWN_ACCOUNT } from '../shared/account-agents.ts';
import type { AgentUsage } from '../shared/types.ts';

if (!config.dataDir.startsWith('/tmp/') || !config.claudeProjectsDir.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… and CLAUDE_CONFIG_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-accounts-test-'));
const db = openDb(path.join(tmp, 'test.db'));
assert.equal(apiCreditOn(db), false, 'a fresh installation must not enable separately billed fallback');
const work = addAccount(db, 'claude', 'Work');
const projects = path.join(accountById(db, work.id)!.dir, 'projects');
const cwd = '/home/u/my app';
const id = crypto.randomUUID();
const inWork = path.join(projects, '-home-u-my-app', `${id}.jsonl`);

assert.equal(claudeTranscriptOf(db, id, cwd, work.id), inWork, 'not written yet: in the folder of the account it runs as');
assert.equal(claudeTranscriptOf(db, id, cwd, undefined), path.join(config.claudeProjectsDir, '-home-u-my-app', `${id}.jsonl`), 'the CLI’s own account: its own folder');
assert.equal(claudeTranscriptOf(db, id, cwd, 'removed'), path.join(config.claudeProjectsDir, '-home-u-my-app', `${id}.jsonl`), 'an account since removed: the CLI’s own folder');
assert.equal(claudeTranscriptOf(db, id, undefined, work.id), null, 'no folder known: nowhere to expect it');

fs.mkdirSync(path.dirname(inWork), { recursive: true });
fs.writeFileSync(inWork, '{}\n');
assert.equal(claudeTranscriptOf(db, id, cwd, undefined), inWork, 'once written, found in whichever account’s folder it is');
assert.equal(claudeTranscriptOf(db, id, '/somewhere/else', undefined), inWork, 'found by its id, whatever folder the session was in');
assert.equal(claudeTranscriptOf(db, id, undefined, undefined), inWork);

removeAccount(db, work.id, true);
// shareTrust: a folder the default account trusts is trusted in an added account's own file too (not a symlink's
// target, and nothing else in the file changes); anything else leaves the file as it was.
{
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-trust-test-'));
  const acct = path.join(scratch, 'acct');
  const main = path.join(scratch, 'main.json');
  const own = path.join(acct, '.claude.json');
  const reset = (acctJson: unknown | null) => {
    fs.mkdirSync(acct, { recursive: true });
    fs.rmSync(own, { force: true });
    if (acctJson !== null) fs.writeFileSync(own, typeof acctJson === 'string' ? acctJson : JSON.stringify(acctJson));
  };
  const writeMain = (v: unknown) => fs.writeFileSync(main, typeof v === 'string' ? v : JSON.stringify(v));
  const bytes = () => (fs.existsSync(own) ? fs.readFileSync(own) : null);
  const mainTrusts = (folder: string) => writeMain({ projects: { [folder]: { hasTrustDialogAccepted: true } } });
  const base = { userID: 'x', projects: { '/other': { allowedTools: ['A'] } } };

  // 1. The folder is trusted by the account, the other fields are kept, the file is 0600, no temp file is left.
  mainTrusts('/home/u/proj');
  reset(base);
  shareTrust(acct, '/home/u/proj', main);
  const after = JSON.parse(fs.readFileSync(own, 'utf8'));
  assert.equal(after.projects['/home/u/proj'].hasTrustDialogAccepted, true);
  assert.equal(after.userID, 'x');
  assert.deepEqual(after.projects['/other'], { allowedTools: ['A'] });
  assert.equal(fs.statSync(own).mode & 0o777, 0o600);
  assert.deepEqual(fs.readdirSync(acct).filter((f) => f.endsWith('.tmp')), []);

  // 2. The main account trusts a parent: the account gets that parent's key, not the cwd's.
  writeMain({ projects: { '/home/u': { hasTrustDialogAccepted: true } } });
  reset(base);
  shareTrust(acct, '/home/u/proj/sub', main);
  const parent = JSON.parse(fs.readFileSync(own, 'utf8')).projects;
  assert.equal(parent['/home/u'].hasTrustDialogAccepted, true);
  assert.equal(parent['/home/u/proj/sub'], undefined, 'not the cwd key');

  // 3. Main has no entry for the folder, or does not accept it: nothing changes.
  for (const m of [{ projects: {} }, { projects: { '/home/u/proj': { hasTrustDialogAccepted: false } } }]) {
    writeMain(m);
    const text = JSON.stringify(base, null, 4);
    reset(text);
    shareTrust(acct, '/home/u/proj', main);
    assert.equal(bytes()!.toString('utf8'), text, `unchanged for main ${JSON.stringify(m)}`);
  }

  // 4. The account already trusts the folder, or its parent: nothing changes.
  mainTrusts('/home/u/proj');
  for (const trustedKey of ['/home/u/proj', '/home/u']) {
    const text = JSON.stringify({ projects: { [trustedKey]: { hasTrustDialogAccepted: true } } }, null, 1);
    reset(text);
    shareTrust(acct, '/home/u/proj', main);
    assert.equal(bytes()!.toString('utf8'), text, `unchanged when the account trusts ${trustedKey}`);
  }

  // 5. The account has no .claude.json: none is made.
  reset(null);
  shareTrust(acct, '/home/u/proj', main);
  assert.equal(bytes(), null, 'no file created');

  // 6. Main missing, or not valid JSON: the account file is unchanged.
  const text6 = JSON.stringify(base);
  for (const setMain of [() => fs.rmSync(main, { force: true }), () => fs.writeFileSync(main, '{ not json')]) {
    setMain();
    reset(text6);
    shareTrust(acct, '/home/u/proj', main);
    assert.equal(bytes()!.toString('utf8'), text6);
  }

  // 7. The account's .claude.json is a symlink: its target is left as it is.
  const target = path.join(scratch, 'elsewhere.json');
  const targetText = JSON.stringify(base);
  fs.writeFileSync(target, targetText);
  mainTrusts('/home/u/proj');
  fs.rmSync(own, { force: true });
  fs.symlinkSync(target, own);
  shareTrust(acct, '/home/u/proj', main);
  assert.equal(fs.readFileSync(target, 'utf8'), targetText, 'the symlink target is unchanged');

  fs.rmSync(scratch, { recursive: true, force: true });
}

// A Grok Build account: its own GROK_HOME, the settings of the default home linked in, never its sign-in or sessions.
{
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-grok-test-'));
  const home = path.join(scratch, 'grok-home');
  const was = process.env.GROK_HOME;
  process.env.GROK_HOME = home;
  assert.equal(grokHome(), home, 'GROK_HOME names the default home');
  fs.mkdirSync(path.join(home, 'skills'), { recursive: true });
  fs.mkdirSync(path.join(home, 'sessions'), { recursive: true });
  for (const f of ['config.toml', 'AGENTS.md', 'auth.json', 'agent_id', 'skills/s.md', 'sessions/x.json']) fs.writeFileSync(path.join(home, f), 'x');

  const grok = addAccount(db, 'grok', 'Work');
  const claude = addAccount(db, 'claude', 'Work');
  const dir = accountById(db, grok.id)!.dir;
  assert.equal(grok.agent, 'grok');
  assert.deepEqual(accountEnv(db, 'grok', grok.id), { GROK_HOME: dir }, 'an added Grok account runs with its own GROK_HOME');
  assert.deepEqual(accountEnv(db, 'grok', undefined), {}, 'the default account: the program’s own home');
  assert.deepEqual(accountEnv(db, 'claude', claude.id), { CLAUDE_CONFIG_DIR: accountById(db, claude.id)!.dir });
  for (const f of ['config.toml', 'AGENTS.md', 'skills']) assert.ok(fs.lstatSync(path.join(dir, f)).isSymbolicLink(), `${f} is linked from the default home`);
  assert.equal(fs.readFileSync(path.join(dir, 'skills/s.md'), 'utf8'), 'x', 'a linked folder shows the default home’s files');
  for (const f of ['auth.json', 'agent_id', 'sessions']) assert.equal(fs.existsSync(path.join(dir, f)), false, `${f} is never shared`);
  assert.equal(fs.existsSync(path.join(dir, 'requirements.toml')), false, 'what the default home does not have is not linked');

  assert.throws(() => accountEnv(db, 'claude', grok.id), (e) => e instanceof HttpError && e.status === 400 && /Grok Build account/.test(e.message), 'a Grok account is not a Claude Code one');
  assert.throws(() => accountEnv(db, 'grok', claude.id), (e) => e instanceof HttpError && e.status === 400 && /Claude Code account/.test(e.message));
  assert.throws(() => accountEnv(db, 'grok', 'gone'), (e) => e instanceof HttpError && e.status === 404);
  assert.throws(() => addAccount(db, 'gemini' as never, 'x'), (e) => e instanceof HttpError && e.message === 'Pick Claude Code, Codex or Grok Build');
  assert.throws(() => addAccount(db, 'grok', 'work'), (e) => e instanceof HttpError && e.status === 409, 'one name once per program');
  assert.deepEqual(accountPool(db, 'grok'), [undefined, grok.id]);
  assert.deepEqual(accountPool(db, 'claude'), [undefined, claude.id]);

  // Moving a session between Grok accounts: its folder (found by scanning, whatever the cwd's folder is called) goes to the same place
  // under the other home; the index stays; a destination that exists, or no folder at all, is told apart.
  assert.equal(grokHomeOf(db, grok.id), dir);
  assert.equal(grokHomeOf(db, undefined), home);
  {
    const gid = '01a1e8cf-aaaa-bbbb-cccc-1234567890ab';
    const folder = path.join(home, 'sessions', '%2Ftmp%2Fproj', gid);
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(path.join(folder, 'summary.json'), '{}');
    fs.writeFileSync(path.join(home, 'sessions', 'session_search.sqlite'), 'idx');
    const move = grokSessionMove(db, gid, undefined, grok.id)!;
    assert.deepEqual(move, [folder, path.join(dir, 'sessions', '%2Ftmp%2Fproj', gid)]);
    assert.equal(grokSessionMove(db, 'no-such-session', undefined, grok.id), null, 'no folder: nothing to move');
    assert.equal(grokSessionMove(db, '../x', undefined, grok.id), null, 'not an id');
    moveAcross(...move);
    assert.ok(fs.existsSync(path.join(move[1], 'summary.json')));
    assert.equal(fs.existsSync(folder), false);
    assert.ok(fs.existsSync(path.join(home, 'sessions', 'session_search.sqlite')), 'the index stays');
    assert.deepEqual(grokSessionMove(db, gid, grok.id, undefined), [move[1], folder], 'and back');
    fs.mkdirSync(folder, { recursive: true });
    assert.throws(() => grokSessionMove(db, gid, grok.id, undefined), (e) => e instanceof HttpError && e.status === 409, 'the other account has it already');
  }

  removeAccount(db, grok.id, true);
  removeAccount(db, claude.id, true);
  assert.equal(fs.existsSync(dir), false, 'wiped with its account');
  assert.ok(fs.existsSync(path.join(home, 'auth.json')), 'the default home is untouched');
  if (was === undefined) delete process.env.GROK_HOME;
  else process.env.GROK_HOME = was;
  fs.rmSync(scratch, { recursive: true, force: true });
}

// clearWay: makes room for history that moves where a copy of it already is. Missing: nothing to do; only other names
// (hard links) of the very files that move: removed; anything else: handed to `aside` (the app's Trash), not removed here.
{
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-clearway-test-'));
  const put = (file: string, text: string) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
  };
  const stub = () => {
    const calls: string[] = [];
    return { calls, aside: async (p: string) => void calls.push(p) };
  };

  // 1. Nothing at the destination.
  {
    const src = path.join(scratch, '1', 'a', 's.jsonl');
    const dst = path.join(scratch, '1', 'b', 's.jsonl');
    put(src, 'mine\n');
    const { calls, aside } = stub();
    await clearWay(src, dst, aside);
    assert.deepEqual(calls, [], 'nothing at the destination: nothing set aside');
    assert.equal(fs.readFileSync(src, 'utf8'), 'mine\n');
  }
  // 2. A file that is another name of the file that moves: removed, the original stays.
  {
    const src = path.join(scratch, '2', 'a', 's.jsonl');
    const dst = path.join(scratch, '2', 'b', 's.jsonl');
    put(src, 'mine\n');
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.linkSync(src, dst);
    const { calls, aside } = stub();
    await clearWay(src, dst, aside);
    assert.equal(fs.existsSync(dst), false, 'a hard link of the history goes');
    assert.equal(fs.readFileSync(src, 'utf8'), 'mine\n', 'the history itself stays');
    assert.deepEqual(calls, [], 'a link is not set aside');
  }
  // 3. A folder whose files, nested too, are all links of the files at the same places: removed.
  {
    const src = path.join(scratch, '3', 'a', 'id');
    const dst = path.join(scratch, '3', 'b', 'id');
    put(path.join(src, 'subagents', 'agent-x.jsonl'), 'sub\n');
    put(path.join(src, 'notes.txt'), 'n\n');
    fs.mkdirSync(path.join(dst, 'subagents'), { recursive: true });
    fs.linkSync(path.join(src, 'subagents', 'agent-x.jsonl'), path.join(dst, 'subagents', 'agent-x.jsonl'));
    const { calls, aside } = stub();
    await clearWay(src, dst, aside);
    assert.equal(fs.existsSync(dst), false, 'a folder of links of the folder’s own files goes');
    assert.equal(fs.readFileSync(path.join(src, 'subagents', 'agent-x.jsonl'), 'utf8'), 'sub\n', 'the files that move stay');
    assert.deepEqual(calls, []);
  }
  // 4. A different file (a separate copy, not a link): set aside by `aside`, and clearWay itself leaves it.
  {
    const src = path.join(scratch, '4', 'a', 's.jsonl');
    const dst = path.join(scratch, '4', 'b', 's.jsonl');
    put(src, 'mine\n');
    put(dst, 'theirs\n');
    const { calls, aside } = stub();
    await clearWay(src, dst, aside);
    assert.deepEqual(calls, [dst], 'a different file is set aside, once');
    assert.equal(fs.readFileSync(dst, 'utf8'), 'theirs\n', 'clearWay does not remove it itself');
    // A file with the same content that is not a link is a different file too.
    put(dst, 'mine\n');
    await clearWay(src, dst, aside);
    assert.deepEqual(calls, [dst, dst], 'same words, not the same file: set aside');
  }
  // 5. A folder with a file the history lacks: set aside whole.
  {
    const src = path.join(scratch, '5', 'a', 'id');
    const dst = path.join(scratch, '5', 'b', 'id');
    put(path.join(src, 'subagents', 'agent-x.jsonl'), 'sub\n');
    fs.mkdirSync(path.join(dst, 'subagents'), { recursive: true });
    fs.linkSync(path.join(src, 'subagents', 'agent-x.jsonl'), path.join(dst, 'subagents', 'agent-x.jsonl'));
    put(path.join(dst, 'subagents', 'agent-extra.jsonl'), 'only there\n');
    const { calls, aside } = stub();
    await clearWay(src, dst, aside);
    assert.deepEqual(calls, [dst], 'the folder is set aside when it holds a file the history lacks');
    assert.ok(fs.existsSync(path.join(dst, 'subagents', 'agent-extra.jsonl')), 'and left in place by clearWay');
  }
  // 6. A file where the history has a folder: set aside.
  {
    const src = path.join(scratch, '6', 'a', 'id');
    const dst = path.join(scratch, '6', 'b', 'id');
    put(path.join(src, 'x.jsonl'), 'x\n');
    put(dst, 'a file\n');
    const { calls, aside } = stub();
    await clearWay(src, dst, aside);
    assert.deepEqual(calls, [dst]);
  }

  // moveAcross where the destination is already another name of the file: the source goes, the destination holds the content.
  {
    const src = path.join(scratch, '7', 'a', 's.jsonl');
    const dst = path.join(scratch, '7', 'b', 's.jsonl');
    put(src, 'content\n');
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.linkSync(src, dst);
    moveAcross(src, dst);
    assert.equal(fs.existsSync(src), false, 'the old name goes');
    assert.equal(fs.readFileSync(dst, 'utf8'), 'content\n', 'the new name holds the content');
  }
  // And an ordinary move still moves.
  {
    const src = path.join(scratch, '8', 'a', 's.jsonl');
    const dst = path.join(scratch, '8', 'b', 's.jsonl');
    put(src, 'content\n');
    moveAcross(src, dst);
    assert.equal(fs.existsSync(src), false);
    assert.equal(fs.readFileSync(dst, 'utf8'), 'content\n');
  }
  fs.rmSync(scratch, { recursive: true, force: true });
}

// historyMoves between two added Claude accounts: always built from the from-account's folder, even when the index knows
// the session by a copy in the to-account's folder; only what exists moves; a file in neither folder is refused.
{
  const from = addAccount(db, 'claude', 'From');
  const to = addAccount(db, 'claude', 'To');
  const root = (a: { id: string }) => path.join(accountById(db, a.id)!.dir, 'projects');
  const [pa, pb] = [root(from), root(to)];
  const sid = crypto.randomUUID();
  const rel = path.join('-home-u-app', `${sid}.jsonl`);
  const transcript = path.join(pa, rel);
  const sub = path.join(pa, '-home-u-app', sid);
  fs.mkdirSync(path.join(sub, 'subagents'), { recursive: true });
  fs.writeFileSync(transcript, '{}\n');
  fs.writeFileSync(path.join(sub, 'subagents', 'agent-x.jsonl'), '{}\n');

  const moves = historyMoves(db, 'claude', sid, transcript, from.id, to.id);
  assert.deepEqual(moves, [[transcript, path.join(pb, rel)], [sub, path.join(pb, '-home-u-app', sid)]], 'the transcript and its folder move, and no file-history that is not there');

  fs.rmSync(sub, { recursive: true, force: true });
  assert.deepEqual(historyMoves(db, 'claude', sid, transcript, from.id, to.id), [[transcript, path.join(pb, rel)]], 'only sources that exist');

  // The index knows the session by a copy in the to-account's folder: the move still comes from the from-account's folder.
  const stale = path.join(pb, rel);
  fs.mkdirSync(path.dirname(stale), { recursive: true });
  fs.writeFileSync(stale, '{}\n');
  const viaStale = historyMoves(db, 'claude', sid, stale, from.id, to.id);
  assert.equal(viaStale[0][0], transcript, 'a file given under the other account’s folder: the move’s source is still the from-account’s path');
  assert.equal(viaStale[0][1], stale);

  // A history that exists in neither account's folder.
  assert.throws(() => historyMoves(db, 'claude', sid, path.join(tmp, 'elsewhere', `${sid}.jsonl`), from.id, to.id), (e) => e instanceof HttpError && e.status === 409, 'a file under neither account’s folder is refused');

  removeAccount(db, from.id, true);
  removeAccount(db, to.id, true);
}

// accountEnv: the program's own account (undefined, or "own") needs no environment; an account that is gone is refused.
{
  assert.deepEqual(accountEnv(db, 'claude', undefined), {});
  assert.deepEqual(accountEnv(db, 'claude', OWN_ACCOUNT), {}, '"own" is the program\'s own sign-in');
  assert.deepEqual(accountEnv(db, 'codex', OWN_ACCOUNT), {});
  assert.deepEqual(accountEnv(db, 'grok', OWN_ACCOUNT), {});
  const a = addAccount(db, 'claude', 'Work');
  assert.ok(accountEnv(db, 'claude', a.id).CLAUDE_CONFIG_DIR, 'an added one points at its folder');
  assert.throws(() => accountEnv(db, 'codex', a.id), (e) => e instanceof HttpError && e.status === 400, 'an account of another program');
  removeAccount(db, a.id, true);
  assert.throws(() => accountEnv(db, 'claude', a.id), (e) => e instanceof HttpError && e.status === 404, 'removed');
  assert.deepEqual(accountPool(db, 'claude'), [undefined], 'the program\'s own is the only one left');
  console.log('accountEnv for the own account passed');
}

// ownMcpServers: the MCP servers of Claude Code's own settings (user-wide and for the folder) that an added account's sessions get from the app.
{
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-ownmcp-test-'));
  const acct = path.join(scratch, 'acct');
  const own = path.join(scratch, 'own.json');
  fs.mkdirSync(acct, { recursive: true });
  const folder = path.join(scratch, 'my project');
  const stdio = (command: string) => ({ type: 'stdio', command, args: [], env: {} });
  const http = (url: string) => ({ type: 'http', url });
  const writeOwn = (v: unknown) => fs.writeFileSync(own, typeof v === 'string' ? v : JSON.stringify(v));
  const writeAcct = (v: unknown) => fs.writeFileSync(path.join(acct, '.claude.json'), JSON.stringify(v));
  const got = () => ownMcpServers(acct, folder, own);

  writeOwn({
    mcpServers: { files: stdio('files-mcp'), docs: http('https://docs.example/mcp'), both: stdio('user-wide') },
    projects: {
      [folder]: { mcpServers: { local: stdio('local-mcp'), both: stdio('for-the-folder') }, disabledMcpServers: ['docs'] },
      [path.join(scratch, 'other')]: { mcpServers: { elsewhere: stdio('x') }, disabledMcpServers: ['files'] },
    },
  });
  assert.deepEqual(got(), { files: stdio('files-mcp'), local: stdio('local-mcp'), both: stdio('for-the-folder') }, 'user-wide and the folder\'s, the folder\'s first on a clash, without those switched off for it');
  assert.ok(!('elsewhere' in got()), 'another folder\'s servers are not');

  // Names the account has itself (user-wide, or for the folder) stay its own.
  writeAcct({ mcpServers: { files: stdio('its-own-files') } });
  assert.deepEqual(Object.keys(got()).sort(), ['both', 'local']);
  writeAcct({ projects: { [folder]: { mcpServers: { local: stdio('its-local') } } } });
  assert.deepEqual(Object.keys(got()).sort(), ['both', 'files']);
  fs.rmSync(path.join(acct, '.claude.json'));

  // Something that is not a server entry is passed over; Windows keys with backslashes find the folder.
  writeOwn({ mcpServers: { broken: null, text: 'oops', fine: http('https://x.example/mcp') } });
  assert.deepEqual(got(), { fine: http('https://x.example/mcp') });
  writeOwn({ projects: { [folder.replace(/\//g, '\\')]: { mcpServers: { win: stdio('w') } } } });
  assert.deepEqual(Object.keys(got()), ['win']);

  // No file, a broken one, or one that is not an object: none.
  fs.rmSync(own);
  assert.deepEqual(got(), {}, 'no file');
  writeOwn('{ not json');
  assert.deepEqual(got(), {}, 'a broken file');
  writeOwn('null');
  assert.deepEqual(got(), {});
  writeOwn('[1, 2]');
  assert.deepEqual(got(), {}, 'an array is no settings');
  writeOwn({ mcpServers: { a: stdio('a') } });
  fs.writeFileSync(path.join(acct, '.claude.json'), '{ broken');
  assert.deepEqual(Object.keys(got()), ['a'], 'the account\'s own file broken: nothing it has to leave out');
  assert.deepEqual(ownMcpServers(path.join(scratch, 'no-such-folder'), folder, own), { a: stdio('a') });
  fs.rmSync(scratch, { recursive: true, force: true });
  console.log('ownMcpServers passed');
}

// subscriptionRefused: a Claude subscription Claude Code refused reads as room (no windows), so it is told apart by what its usage shows
// after the refusal: the first reading says how it looks while refused, a later one with the plan's windows says it is back.
{
  const H = 3600_000;
  const T = 1_000_000_000_000;
  const win = { label: 'Session', usedPercent: 10 } as AgentUsage['windows'][number];
  const read = (at: number, windows: AgentUsage['windows'], ok = true): AgentUsage => ({ agent: 'claude', ok, fetchedAt: at, windows });
  const record = () => JSON.parse(kvGet(db, 'claude_refused') ?? '{}');
  const reset = () => db.prepare("delete from kv where k = 'claude_refused'").run();
  reset();
  const acct = addAccount(db, 'claude', 'Refused');
  try {
    assert.equal(subscriptionRefused(db, acct.id, read(T + 1, [win]), T + 2), false, 'no record: not refused');
    assert.equal(subscriptionRefused(db, acct.id, null, T), false);
    assert.deepEqual(record(), {}, 'nothing is written without a record');

    // Missing, older than the refusal, or not ok: refused, and nothing is learned from it.
    noteRefused(db, acct.id, T);
    assert.equal(subscriptionRefused(db, acct.id, null, T + 1), true, 'no reading yet');
    assert.equal(subscriptionRefused(db, acct.id, undefined, T + 1), true);
    assert.equal(subscriptionRefused(db, acct.id, read(T - 5, []), T + 1), true, 'a reading from before the refusal');
    assert.equal(subscriptionRefused(db, acct.id, read(T, []), T + 1), true, 'a reading at the moment of the refusal is not after it');
    assert.equal(subscriptionRefused(db, acct.id, read(T + 5, [], false), T + 10), true, 'a reading that failed');
    assert.equal(record()[acct.id].windows, undefined, 'none of those said how it looks while refused');

    // The first later reading shows no windows, a following one shows the plan's: back, and the record is gone.
    assert.equal(subscriptionRefused(db, acct.id, read(T + 10, []), T + 20), true);
    assert.equal(record()[acct.id].windows, false);
    assert.equal(subscriptionRefused(db, acct.id, read(T + 30, [{ label: 'Session' } as AgentUsage['windows'][number]]), T + 40), true, 'a window with no percent shows nothing');
    assert.equal(subscriptionRefused(db, acct.id, read(T + 50, [win]), T + 60), false, 'the plan\'s windows are back');
    assert.ok(!(acct.id in record()), 'its record is gone');
    assert.equal(subscriptionRefused(db, acct.id, read(T + 70, []), T + 80), false, 'and it stays cleared');

    // The first later reading shows windows: still refused until 6 h, whatever later readings show.
    noteRefused(db, acct.id, T);
    assert.equal(subscriptionRefused(db, acct.id, read(T + 10, [win]), T + 20), true);
    assert.equal(record()[acct.id].windows, true);
    assert.equal(subscriptionRefused(db, acct.id, read(T + 30, [win]), T + 40), true, 'windows again: nothing new');
    assert.equal(subscriptionRefused(db, acct.id, read(T + 30, []), T + REFUSED_RETRY_MS - 1), true, 'just under 6 h');
    assert.equal(subscriptionRefused(db, acct.id, read(T + 30, [win]), T + REFUSED_RETRY_MS), false, 'cleared at 6 h');
    assert.ok(!(acct.id in record()));

    // The first later reading shows none: still refused at 23 h, cleared at 24 h (not at 6 h).
    noteRefused(db, acct.id, T);
    assert.equal(subscriptionRefused(db, acct.id, read(T + 10, []), T + 20), true);
    assert.equal(subscriptionRefused(db, acct.id, read(T + 30, []), T + REFUSED_RETRY_MS), true, 'no windows: 6 h is not enough');
    assert.equal(subscriptionRefused(db, acct.id, null, T + 23 * H), true, 'still refused at 23 h');
    assert.equal(REFUSED_NO_PLAN_RETRY_MS, 24 * H);
    assert.equal(subscriptionRefused(db, acct.id, null, T + 24 * H), false, 'cleared at 24 h');
    assert.ok(!(acct.id in record()));

    // No reading at all: cleared at 6 h.
    noteRefused(db, acct.id, T);
    assert.equal(subscriptionRefused(db, acct.id, null, T + 6 * H - 1), true);
    assert.equal(subscriptionRefused(db, acct.id, null, T + 6 * H), false);
    assert.ok(!(acct.id in record()));

    // The program's own account (undefined) is kept apart from added ones, under ''.
    noteRefused(db, undefined, T);
    assert.ok('' in record());
    assert.equal(subscriptionRefused(db, undefined, null, T + 1), true);
    assert.equal(subscriptionRefused(db, acct.id, null, T + 1), false, 'an added account is not the own one');
    assert.equal(subscriptionRefused(db, undefined, read(T + 5, []), T + 6), true);
    assert.equal(subscriptionRefused(db, undefined, read(T + 7, [win]), T + 8), false);
    assert.ok(!('' in record()));

    // clearRefused: the record goes, and the other accounts' stay; clearing what is not there changes nothing.
    noteRefused(db, acct.id, T);
    noteRefused(db, undefined, T);
    clearRefused(db, acct.id);
    assert.equal(subscriptionRefused(db, acct.id, null, T + 1), false);
    assert.equal(subscriptionRefused(db, undefined, null, T + 1), true, 'the own account\'s record stays');
    clearRefused(db, acct.id);
    clearRefused(db, undefined);
    assert.deepEqual(record(), {});

    // Removing the account clears its record (and only its own).
    noteRefused(db, acct.id, T);
    noteRefused(db, undefined, T);
    removeAccount(db, acct.id, true);
    assert.ok(!(acct.id in record()), 'removeAccount clears its record');
    assert.ok('' in record(), 'not the own account\'s');
    clearRefused(db, undefined);
  } finally {
    clearRefused(db, acct.id);
    clearRefused(db, undefined);
    if (accountById(db, acct.id)) removeAccount(db, acct.id, true);
  }
  console.log('subscriptionRefused passed');
}

// Environment variables per account (a proxy for Codex behind one): checked, kept for the program's own sign-in and for each
// added account, over the login shell's environment and under the account's folder, with this computer's addresses kept
// out of a proxy, and gone with the account.
{
  const bad = (input: unknown, why: RegExp) => assert.throws(() => parseAccountEnv(input), (e) => e instanceof HttpError && e.status === 400 && why.test(e.message), `${JSON.stringify(input)} is refused`);
  assert.deepEqual(parseAccountEnv({ https_proxy: 'http://localhost:7890', _A1: 'x y' }), { https_proxy: 'http://localhost:7890', _A1: 'x y' });
  assert.deepEqual(parseAccountEnv({}), {});
  assert.deepEqual(parseAccountEnv(undefined), {});
  bad({ '1A': 'x' }, /not a variable name/);
  bad({ 'A-B': 'x' }, /not a variable name/);
  bad({ 'A B': 'x' }, /not a variable name/);
  bad({ '': 'x' }, /not a variable name/);
  bad({ A: 'line\nbreak' }, /line break/);
  bad({ A: 'nul\0' }, /line break/);
  bad({ A: 'cr\rx' }, /line break/);
  bad({ A: 'x'.repeat(4097) }, /longer than 4096/);
  assert.equal(Object.keys(parseAccountEnv({ A: 'x'.repeat(4096) })).length, 1, '4096 characters is the limit, and fine');
  bad({ A: 1 }, /must be text/);
  bad(['A'], /NAME: value/);
  bad(Object.fromEntries(Array.from({ length: 51 }, (_, i) => [`V${i}`, '1'])), /At most 50/);
  assert.equal(Object.keys(parseAccountEnv(Object.fromEntries(Array.from({ length: 50 }, (_, i) => [`V${i}`, '1'])))).length, 50);
  for (const name of ['PATH', 'path', 'HOME', 'USER', 'SHELL', 'CODEX_HOME', 'CLAUDE_CONFIG_DIR', 'GROK_HOME', 'HYDOR_RUN', 'hydor_x', 'CLAUDE_CODE_ENABLE_SDK_FILE_CHECKPOINTING', 'ANTHROPIC_API_KEY']) bad({ [name]: 'x' }, /set by the app/);

  const keep = ['http_proxy', 'HTTP_PROXY', 'https_proxy', 'HTTPS_PROXY', 'all_proxy', 'ALL_PROXY', 'no_proxy', 'NO_PROXY'] as const;
  const saved = Object.fromEntries(keep.map((k) => [k, process.env[k]]));
  try {
    // The login shell's environment is read from the one this process has (HOME is the test's own).
    const base = (await import('./env.ts')).agentBaseEnv();
    const clean = !keep.some((k) => base[k]);
    const codex = addAccount(db, 'codex', 'Proxied');
    const other = addAccount(db, 'codex', 'Other');
    const grok = addAccount(db, 'grok', 'G');

    // The program's own sign-in gets variables too ("own", or none).
    setAccountUserEnv(db, 'codex', OWN_ACCOUNT, { https_proxy: 'http://localhost:7890', FOO: 'bar' });
    const own = accountEnv(db, 'codex', undefined);
    assert.equal(own.FOO, 'bar', 'the own account has its variables');
    assert.deepEqual(accountEnv(db, 'codex', OWN_ACCOUNT), own, '"own" and none are one account');
    assert.equal(own.https_proxy, 'http://localhost:7890');
    assert.equal(own.CODEX_HOME, undefined, 'the own account is not pointed at a folder');
    assert.deepEqual(accountUserEnv(db, 'claude', undefined), {}, 'another program’s own account has none');
    assert.deepEqual(accountEnv(db, 'codex', other.id).FOO, undefined, 'an added account does not get the own account’s');

    // A proxy: this computer stays direct. What the person wrote stays first, and nothing is there twice.
    if (clean) {
      assert.equal(own.no_proxy, 'localhost,127.0.0.1,::1');
      assert.equal(own.NO_PROXY, 'localhost,127.0.0.1,::1');
    }
    const mine = setAccountUserEnv(db, 'codex', codex.id, { HTTPS_PROXY: 'http://u:p@proxy.example:3128', no_proxy: 'corp.example, LOCALHOST', NO_PROXY: '.internal,10.0.0.1', });
    assert.ok(mine, 'saved');
    const withProxy = accountEnv(db, 'codex', codex.id);
    if (clean) assert.equal(withProxy.no_proxy, 'corp.example,LOCALHOST,.internal,10.0.0.1,127.0.0.1,::1', 'both spellings merged, localhost not repeated');
    assert.equal(withProxy.NO_PROXY, withProxy.no_proxy);
    assert.equal(withProxy.HTTPS_PROXY, 'http://u:p@proxy.example:3128');
    assert.equal(withProxy.CODEX_HOME, accountById(db, codex.id)!.dir, 'the account’s folder is there too');

    // No proxy, no no_proxy of the app's making.
    setAccountUserEnv(db, 'codex', other.id, { FOO: 'x', no_proxy: 'only.me' });
    if (clean) assert.deepEqual(accountEnv(db, 'codex', other.id), { FOO: 'x', no_proxy: 'only.me', CODEX_HOME: accountById(db, other.id)!.dir }, 'untouched without a proxy');

    // A variable of the same name as the folder's cannot get past it (it is refused on the way in; a stored one is overridden anyway).
    kvSetRaw(db, { [`codex:${other.id}`]: { CODEX_HOME: '/elsewhere', FOO: 'y' } });
    assert.equal(accountEnv(db, 'codex', other.id).CODEX_HOME, accountById(db, other.id)!.dir, 'the account folder’s variables win');
    assert.equal(accountEnv(db, 'codex', other.id).FOO, 'y');

    // Listing: own and added, nothing for an empty account; setting {} clears.
    assert.deepEqual(Object.keys(accountEnvVars(db)).sort(), [`codex:${codex.id}`, `codex:${other.id}`, 'codex:own'].sort());
    setAccountUserEnv(db, 'codex', other.id, {});
    assert.ok(!(`codex:${other.id}` in accountEnvVars(db)), 'cleared');

    // A grok account's variables: its GROK_HOME wins; an account of another program or one that is gone is refused.
    setAccountUserEnv(db, 'grok', grok.id, { XAI_X: '1' });
    assert.deepEqual(accountEnv(db, 'grok', grok.id).XAI_X, '1');
    assert.equal(accountEnv(db, 'grok', grok.id).GROK_HOME, accountById(db, grok.id)!.dir);
    assert.throws(() => setAccountUserEnv(db, 'claude', grok.id, { A: '1' }), (e) => e instanceof HttpError && e.status === 400);
    assert.throws(() => setAccountUserEnv(db, 'codex', 'gone', { A: '1' }), (e) => e instanceof HttpError && e.status === 404);
    assert.throws(() => setAccountUserEnv(db, 'antigravity', 'x', { A: '1' }), (e) => e instanceof HttpError && e.status === 404, 'Antigravity CLI has no added accounts');
    assert.throws(() => setAccountUserEnv(db, 'codex', codex.id, { PATH: '/x' }), (e) => e instanceof HttpError && e.status === 400, 'a reserved name is not saved');
    assert.equal(accountEnv(db, 'codex', codex.id).HTTPS_PROXY, 'http://u:p@proxy.example:3128', 'a refused change leaves what was');
    // Antigravity CLI's own sign-in takes variables; an added account of it never exists.
    setAccountUserEnv(db, 'antigravity', OWN_ACCOUNT, { AGY_X: '1' });
    assert.equal(accountEnv(db, 'antigravity', undefined).AGY_X, '1');
    assert.throws(() => accountEnv(db, 'antigravity', codex.id), (e) => e instanceof HttpError && e.status === 400);
    setAccountUserEnv(db, 'antigravity', OWN_ACCOUNT, {});

    // An account's variables go with it.
    removeAccount(db, codex.id, true);
    assert.ok(!(`codex:${codex.id}` in accountEnvVars(db)), 'removed with its account');
    removeAccount(db, other.id, true);
    removeAccount(db, grok.id, true);
    setAccountUserEnv(db, 'codex', OWN_ACCOUNT, {});
    assert.deepEqual(accountEnvVars(db), {});
    if (clean) assert.deepEqual(accountEnv(db, 'codex', undefined), {}, 'nothing set, nothing added');
  } finally {
    for (const k of keep) if (saved[k] === undefined) delete process.env[k];
    else process.env[k] = saved[k];
  }
  console.log('account environment passed');
}

// The fast list of Settings → Agents → Accounts: the rows and their variables from the database alone, so it answers at once
// while the sign-in statuses are still being read. No agent program may run for it: they are replaced by scripts that leave a mark.
{
  const marks = path.join(tmp, 'list-marks');
  const probe = path.join(tmp, 'probe.sh');
  fs.writeFileSync(probe, `#!/bin/sh\necho "$0 $@" >> "${marks}"\nsleep 30\n`, { mode: 0o755 });
  const bins = { claudeBin: config.claudeBin, codexBin: config.codexBin };
  config.claudeBin = probe;
  config.codexBin = probe;
  try {
    const work = addAccount(db, 'claude', 'Work');
    const codex = addAccount(db, 'codex', 'Second');
    setAccountUserEnv(db, 'codex', OWN_ACCOUNT, { https_proxy: 'http://127.0.0.1:9' });
    setAccountUserEnv(db, 'claude', work.id, { ALL_PROXY: 'socks5://127.0.0.1:9' });
    const t0 = Date.now();
    const l = accountList(db);
    assert.ok(Date.now() - t0 < 1000, 'answers at once');
    assert.deepEqual(l.extra, [work, codex].map((a) => ({ id: a.id, agent: a.agent, name: a.name })), 'the added accounts, in order, each with its id, agent and name');
    assert.ok(l.extra.every((a) => !('status' in a)), 'no sign-in status: nothing was asked');
    assert.deepEqual(Object.keys(l.apiKeys).sort(), [OWN_ACCOUNT, 'codex:own', work.id, codex.id].sort(), 'each Claude and Codex sign-in has a separate key flag');
    assert.equal(l.apiKeys[OWN_ACCOUNT], false);
    vaultTables(db);
    setApiKey(db, codex.id, 'test-added-key', 'Second', 'codex');
    setApiKey(db, undefined, 'test-own-key', 'Codex', 'codex');
    assert.deepEqual(accountList(db).apiKeys, { own: false, 'codex:own': true, [work.id]: false, [codex.id]: true });
    assert.equal(apiKeyOf(db, undefined), null, 'Claude cannot use the Codex key');
    setApiKey(db, undefined, null, '', 'codex');
    assert.deepEqual(l.env, { 'codex:own': { https_proxy: 'http://127.0.0.1:9' }, [`claude:${work.id}`]: { ALL_PROXY: 'socks5://127.0.0.1:9' } }, 'every account’s variables, by agent and own or id');
    assert.ok(!fs.existsSync(marks), 'no agent program was started');
    removeAccount(db, work.id, true);
    removeAccount(db, codex.id, true);
    setAccountUserEnv(db, 'codex', OWN_ACCOUNT, {});
    assert.equal(apiKeyOf(db, codex.id, 'codex'), null, 'removing an account forgets its key');
    assert.deepEqual(accountList(db), { extra: [], apiKeys: { [OWN_ACCOUNT]: false, 'codex:own': false }, env: {} }, 'nothing added, nothing set');
  } finally {
    Object.assign(config, bins);
  }
  console.log('account list passed');
}

function kvSetRaw(d: typeof db, v: unknown) {
  kvSet(d, 'agent_account_env', JSON.stringify({ ...JSON.parse(kvGet(d, 'agent_account_env') ?? '{}'), ...(v as object) }));
}

db.close();
fs.rmSync(tmp, { recursive: true, force: true });
console.log('accounts-test: all passed');
