import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { desktopStartupIdentity } from './desktop-startup.ts';

assert.deepEqual(desktopStartupIdentity(undefined), { label: 'com.hydor.app', entry: 'hydor.desktop', name: 'Hydor' });
assert.deepEqual(desktopStartupIdentity('unknown'), desktopStartupIdentity(undefined));
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-login-ownership-'));
const before = { ...process.env };
try {
  Object.assign(process.env, { HOME: root, DATA_DIR: path.join(root, 'data'), HYDOR_DESKTOP: 'mac', HYDOR_DESKTOP_FLAVOR: 'tauri', HYDOR_DESKTOP_FORMAT: 'dev', HYDOR_DESKTOP_UPDATABLE: '0', HYDOR_DESKTOP_APP: path.join(root, 'Hydor Tauri.app') });
  const dir = path.join(root, 'Library/LaunchAgents');
  fs.mkdirSync(dir, { recursive: true });
  const original = path.join(dir, 'com.hydor.app.plist');
  const replacement = path.join(dir, 'com.abraham.hydor-tauri.plist');
  fs.writeFileSync(original, 'original Electron login item');
  const { startupState, setStartup } = await import('./startup.ts');
  assert.equal(startupState().on, false, 'Electron login item does not enable the fork');
  assert.equal(setStartup(true).on, true);
  const item = fs.readFileSync(replacement, 'utf8');
  assert(item.includes('<string>com.abraham.hydor-tauri</string>'));
  assert(item.includes(process.env.HYDOR_DESKTOP_APP!));
  assert.equal(fs.readFileSync(original, 'utf8'), 'original Electron login item');
  assert.equal(setStartup(false).on, false);
  assert(!fs.existsSync(replacement));
  assert.equal(fs.readFileSync(original, 'utf8'), 'original Electron login item');
  console.log('ok real startup enable/disable leaves the original Electron login item intact');
} finally {
  process.env = before;
  fs.rmSync(root, { recursive: true, force: true });
}
