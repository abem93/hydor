import assert from 'node:assert/strict';
import {BROWSING_KEY, BROWSING_PROFILE} from '../../shared/browser.ts';
import {personalPasskeys, type PasskeyBrowser} from './password-actions.ts';
const flavor = process.env.HYDOR_DESKTOP_FLAVOR;
const running: PasskeyBrowser = {key: BROWSING_KEY, driver: 'user', closed: false,
  chromium: {native: false, profile: BROWSING_PROFILE, closed: false, headless: false, chrome: {shell: false}}};
try {
  process.env.HYDOR_DESKTOP_FLAVOR = 'tauri';
  const before = JSON.stringify(running);
  assert.deepEqual(personalPasskeys(running), {platform: process.platform === 'darwin' ? 'mac' : process.platform === 'win32' ? 'windows' : 'linux', securityKeys: true, platformAuth: 'none', synced: false, browserWindow: true});
  assert.equal(JSON.stringify(running), before, 'Capability reads do not alter the browser');
  for (const candidate of [undefined, {...running, key: 'session:generated'}, {...running, driver: 'agent' as const}, {...running, closed: true},
    ...[{native: true}, {profile: 'other'}, {closed: true}, {headless: true}, {headless: undefined}, {chrome: {shell: true}}].map(change => ({...running, chromium: {...running.chromium, ...change}}) as PasskeyBrowser)]) {
    const state = personalPasskeys(candidate);
    assert.equal(state.securityKeys, false); assert.equal(state.browserWindow, false);
    assert.deepEqual(Object.keys(state).sort(), ['browserWindow', 'platform', 'platformAuth', 'securityKeys', 'synced']);
  }
  process.env.HYDOR_DESKTOP_FLAVOR = 'electron';
  assert.equal(personalPasskeys(running).securityKeys, false);
} finally {if (flavor === undefined) delete process.env.HYDOR_DESKTOP_FLAVOR; else process.env.HYDOR_DESKTOP_FLAVOR = flavor;}
console.log('PASS passkey capability scope: running full owned browser only; closed, headless, shell, foreign, agent and Electron browsers refused without state changes.');
