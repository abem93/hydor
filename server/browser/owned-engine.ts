// Owned Chromium for the native workstation. It never adopts a browser or an existing profile lock.
import fs from 'node:fs';
import path from 'node:path';
import type { ChromeInfo } from '../../shared/browser.ts';
import { config } from '../config.ts';
import { launchChrome, type Launched } from './chrome.ts';

export function ownedBrowserProfile(profile: string): string {
  if (!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(profile)) throw new Error('Invalid owned browser profile');
  const root = fs.realpathSync(config.dataDir), uid = fs.statSync(root).uid;
  let dir = root;
  for (const part of ['browser', 'native-profiles', profile]) {
    dir = path.join(dir, part);
    try { fs.mkdirSync(dir, { mode: 0o700 }); } catch (error) { if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error; }
    const stat = fs.lstatSync(dir);
    if (!stat.isDirectory() || stat.isSymbolicLink() || stat.uid !== uid || (stat.mode & 0o077) !== 0 || fs.realpathSync(dir) !== dir)
      throw new Error('Owned browser profiles require private real directories');
  }
  for (const name of ['SingletonLock', 'SingletonSocket', 'SingletonCookie']) {
    try { fs.lstatSync(path.join(dir, name)); }
    catch (error) { if ((error as NodeJS.ErrnoException).code === 'ENOENT') continue; throw error; }
    throw new Error('The browser profile is already owned or needs verified crash recovery');
  }
  return dir;
}

const activeProfiles = new Set<string>();

export async function launchOwnedBrowser(chrome: ChromeInfo, options: { profile: string; headless: boolean; proxy?: number; extensions?: string[] }): Promise<Launched> {
  if (!path.isAbsolute(chrome.path)) throw new Error('Owned browsing requires a full executable path');
  const userDataDir = ownedBrowserProfile(options.profile);
  if (activeProfiles.has(userDataDir)) throw new Error('The browser profile is already owned');
  activeProfiles.add(userDataDir);
  let launched: Launched | undefined;
  try {
    launched = await launchChrome(chrome, { userDataDir, headless: options.headless, proxy: options.proxy, extensions: options.extensions, purpose: 'personal' });
    launched.proc.once('exit', () => activeProfiles.delete(userDataDir));
    if (launched.proc.exitCode !== null || launched.proc.signalCode !== null) throw new Error('The owned browser stopped during startup');
    const endpoint = new URL(launched.wsUrl);
    if (endpoint.protocol !== 'ws:' || !['127.0.0.1', '[::1]'].includes(endpoint.hostname) || (!endpoint.port || Number(endpoint.port) < 1024 || Number(endpoint.port) > 65535) || endpoint.username || endpoint.password || endpoint.search || endpoint.hash || !/^\/devtools\/browser\/[A-Za-z0-9_-]+$/.test(endpoint.pathname))
      throw new Error('Owned browser returned an unexpected debugging endpoint');
    return launched;
  } catch (error) {
    if (launched && launched.proc.exitCode === null && launched.proc.signalCode === null) {
      const stopped = new Promise<void>((resolve) => launched!.proc.once('exit', () => resolve()));
      launched.proc.kill('SIGKILL');
      await stopped;
    }
    activeProfiles.delete(userDataDir);
    throw error;
  }
}
