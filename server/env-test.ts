// The agents keep their sign-ins and sessions where the app reads them: a copy of the app with a Claude Code or Codex
// folder of its own (CLAUDE_CONFIG_DIR, CODEX_HOME, another HOME) gives its agents that folder; one with yours, nothing.
//   OUTDIR=dist/dev node scripts/build-server.mjs server/env-test.ts && DATA_DIR=/tmp/hydor-test-env node dist/dev/env-test.js
import assert from 'node:assert/strict';
import childProcess from 'node:child_process';
import { syncBuiltinESMExports } from 'node:module';
import { agentBaseEnv, ownFolders } from './env.ts';

const agentsGet = (login: Record<string, string>, own: Parameters<typeof ownFolders>[1]) => {
  const env = { ...login };
  ownFolders(env, own);
  return env;
};
const login = { HOME: '/home/u', PATH: '/usr/bin:/bin' };

// The app in use, started with your HOME and no folders of its own: the login's variables as they are, a
// CLAUDE_CONFIG_DIR your shell sets included.
assert.deepEqual(agentsGet(login, { home: '/home/u', loginHome: '/home/u' }), login);
assert.deepEqual(agentsGet({ ...login, CLAUDE_CONFIG_DIR: '/home/u/.claude-work' }, { home: '/home/u/', loginHome: '/home/u' }), { ...login, CLAUDE_CONFIG_DIR: '/home/u/.claude-work' });

// A copy tried out under /tmp with a HOME and folders of its own, as on 2026-11-19: its agents use its folders (their
// HOME stays the login's: its shell files, keys and programs).
assert.deepEqual(agentsGet(login, { home: '/tmp/x/home', loginHome: '/home/u', claudeDir: '/tmp/x/home/.claude', codexHome: '/tmp/x/home/.codex' }), {
  ...login,
  CLAUDE_CONFIG_DIR: '/tmp/x/home/.claude',
  CODEX_HOME: '/tmp/x/home/.codex',
});

// Another HOME alone: the folders in it, where the app looks.
assert.deepEqual(agentsGet(login, { home: '/tmp/x/home', loginHome: '/home/u' }), { ...login, CLAUDE_CONFIG_DIR: '/tmp/x/home/.claude', CODEX_HOME: '/tmp/x/home/.codex' });

// One folder of its own with your HOME: that one, the other as the login has it. The app's own comes before the shell's.
assert.deepEqual(agentsGet(login, { home: '/home/u', loginHome: '/home/u', claudeDir: '/home/u/.claude' }), { ...login, CLAUDE_CONFIG_DIR: '/home/u/.claude' });
assert.deepEqual(agentsGet({ ...login, CODEX_HOME: '/home/u/.codex-old' }, { home: '/home/u', loginHome: '/home/u', codexHome: '/srv/codex' }), { ...login, CODEX_HOME: '/srv/codex' });

console.log('agents’ folders: ok');

// Isolated hosts must not run the person's login shell to obtain environment variables.
const originalSpawn = childProcess.spawnSync;
const previousIsolation = process.env.HYDOR_ISOLATED;
const previousSentinel = process.env.HYDOR_ISOLATED_SENTINEL;
const serverKeys=['DATA_DIR','PORT','HOST','HYDOR_APPS_DIR'] as const;
const previousServer=Object.fromEntries(serverKeys.map(key=>[key,process.env[key]]));
try {
  process.env.HYDOR_ISOLATED = '1';
  process.env.HYDOR_ISOLATED_SENTINEL = 'supplied-test-environment';
  Object.assign(process.env,{DATA_DIR:'/tmp/generated-server-data',PORT:'8790',HOST:'127.0.0.1',HYDOR_APPS_DIR:'/tmp/generated-server-apps'});
  childProcess.spawnSync = (() => { throw new Error('Isolated host attempted to read a login shell'); }) as typeof childProcess.spawnSync;
  syncBuiltinESMExports();
  const isolated = agentBaseEnv();
  assert.equal(isolated.HYDOR_ISOLATED_SENTINEL, 'supplied-test-environment');
  assert.equal(isolated.HOME, process.env.HOME);
  for(const key of serverKeys)assert.equal(isolated[key],undefined,`Server-only ${key} must not reach an agent or check command`);
} finally {
  for(const [key,value] of Object.entries(previousServer)){if(value===undefined)delete process.env[key];else process.env[key]=value;}
  childProcess.spawnSync = originalSpawn;
  syncBuiltinESMExports();
  if (previousIsolation === undefined) delete process.env.HYDOR_ISOLATED; else process.env.HYDOR_ISOLATED = previousIsolation;
  if (previousSentinel === undefined) delete process.env.HYDOR_ISOLATED_SENTINEL; else process.env.HYDOR_ISOLATED_SENTINEL = previousSentinel;
}
console.log('isolated host does not read a login shell: ok');
