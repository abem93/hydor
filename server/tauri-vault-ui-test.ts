// Pure generated protocol fixtures: no backend, vault, key store or file chooser starts.
import assert from 'node:assert/strict';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
assert(process.env.DATA_DIR?.startsWith('/tmp/'));
const result=spawnSync(process.execPath,['tauri-client/tests/vault-ui.mjs',path.resolve('tauri-client/native/vault-ui.cjs')],{encoding:'utf8',timeout:15000});
assert.equal(result.status,0,result.stdout+result.stderr);
console.log(result.stdout.trim());
const bridge=spawnSync(process.execPath,['tauri-client/tests/desktop-bridge.mjs'],{encoding:'utf8',timeout:15000});assert.equal(bridge.status,0,bridge.stdout+bridge.stderr);console.log(bridge.stdout.trim());
