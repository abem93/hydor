// Generated personal-browser fixtures must never consult the person's OS credential store.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {config} from '../config.ts';
const below = (root: string, value: string) => value.startsWith(root + path.sep);
function temporary(value: string): boolean {
  for (const root of ['/tmp', '/var/tmp']) {
    try {if (below(fs.realpathSync(root), value)) return true;} catch {}
  }
  if (process.platform === 'darwin' && /^\/private\/var\/folders\/[^/]+\/[^/]+\/T\/.+/.test(value)) return true;
  if (process.platform === 'win32') {try {return below(fs.realpathSync(os.tmpdir()), value);} catch {}}
  return false;
}
export function isolatedPersonalProfile(profile?: string): boolean {
  if (process.env.HYDOR_ISOLATED !== '1') return false;
  let data: string, home: string;
  try {data = fs.realpathSync(config.dataDir); home = fs.realpathSync(os.homedir());}
  catch {throw new Error('Isolated personal browsing requires separate temporary HOME and DATA_DIR');}
  if (!temporary(data) || !temporary(home) || data === home ||
      ['vault.key.sealed', 'vault.key.tauri.sealed'].some(name => fs.existsSync(path.join(data, name))))
    throw new Error('Isolated personal browsing requires separate temporary HOME and DATA_DIR without an existing sealed vault');
  if (profile !== undefined) {
    let actual: string;
    try {actual = fs.realpathSync(profile);} catch {throw new Error('An isolated personal browser needs a prepared scratch profile');}
    if (!below(data, actual)) throw new Error('An isolated personal browser profile must stay inside its scratch DATA_DIR');
  }
  return true;
}
