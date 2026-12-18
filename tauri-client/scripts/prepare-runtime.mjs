// Build current shared source successfully before replacing staged runtime resources.
import path from 'node:path';
import { spawnSync } from 'node:child_process';
export function prepareRuntime({ root, client, node, npm, env = process.env }) {
  const run = (args, buildEnv = env) => {
    const result = spawnSync(node, args, { cwd: root, env: buildEnv, stdio: 'inherit' });
    if (result.error) throw result.error;
    if (result.status !== 0) throw Error(`Runtime preparation failed (${result.status ?? result.signal}): ${args[0]}`);
  };
  run([path.join(client, 'scripts/verify-fork-policy.mjs')]);
  run([npm, 'run', 'build'], { ...env, NODE_ENV: 'production', HYDOR_FRESH_WEB_BUILD: '1' });
  run([path.join(client, 'scripts/stage-runtime.mjs')]);
  run([path.join(client, 'scripts/license-native.mjs')]);
}
