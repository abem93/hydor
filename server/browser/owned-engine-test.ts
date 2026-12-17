// Generated executable/protocol fixtures only: no actual Chromium, Keychain, network or user profile.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { once } from 'node:events';
import { config } from '../config.ts';
import type { ChromeInfo } from '../../shared/browser.ts';
import { launchOwnedBrowser, ownedBrowserProfile } from './owned-engine.ts';
assert(process.env.DATA_DIR?.startsWith('/tmp/'));
fs.mkdirSync(config.dataDir, {recursive:true});
const root = fs.realpathSync(fs.mkdtempSync(path.join(config.dataDir, 'owned-engine-')));
const record = path.join(root, 'launches.jsonl');
const worker = path.join(root, 'worker.cjs');
fs.writeFileSync(worker, `const fs=require('node:fs');const mode=process.argv[2];fs.appendFileSync(${JSON.stringify(record)},JSON.stringify({mode,pid:process.pid,args:process.argv.slice(3),env:process.env})+'\\n');if(mode==='sandbox'){process.stderr.write('No usable sandbox\\n');process.exit(1)}if(mode==='hung'){setInterval(()=>{},1000);return;}process.stderr.write('DevTools listening on ws://'+(mode==='foreign'?'192.0.2.1':'127.0.0.1')+':12345/devtools/browser/generated\\n');setInterval(()=>{},1000);`);
const quote = (s:string) => "'"+s.replaceAll("'", "'\\''")+"'";
const executable = (mode:string):ChromeInfo => {
  const file=path.join(root,mode+'.sh');fs.writeFileSync(file,`#!/bin/sh\nexec ${quote(process.execPath)} ${quote(worker)} ${quote(mode)} "$@"\n`,{mode:0o700});
  return {path:file,source:'system',label:'Generated browser fixture'};
};
const records=()=>fs.readFileSync(record,'utf8').trim().split('\n').map(s=>JSON.parse(s));
process.env.HYDOR_BROWSER_CANARY='generated-backend-secret';process.env.ANTHROPIC_API_KEY='generated-provider-secret';
let proc: Awaited<ReturnType<typeof launchOwnedBrowser>>['proc'] | undefined;
try {
  for(const profile of ['', '../escape', '/absolute', 'UPPER', 'two/parts']) assert.throws(()=>ownedBrowserProfile(profile),/Invalid/);
  const launched=await launchOwnedBrowser(executable('ok'),{profile:'personal',headless:true});proc=launched.proc;
  await assert.rejects(launchOwnedBrowser(executable('ok'),{profile:'personal',headless:true}),/already owned/);
  assert.equal(records().length,1,'a concurrent launch never starts another process');
  const seen=records()[0];assert(seen.args.includes('--headless'));assert(!seen.args.includes('--no-sandbox'));assert(!seen.args.includes('--password-store=basic'));assert(!seen.args.includes('--use-mock-keychain'));assert(!seen.args.includes('--mute-audio'));
  assert.equal(seen.env.HYDOR_BROWSER_CANARY,undefined);assert.equal(seen.env.ANTHROPIC_API_KEY,undefined);assert.equal(seen.env.DATA_DIR,undefined);
  assert(seen.args.includes('--user-data-dir='+ownedBrowserProfile('personal')));
  const marker=path.join(ownedBrowserProfile('personal'),'generated-profile-marker');fs.writeFileSync(marker,'retain profile data');
  proc.kill('SIGTERM');await once(proc,'exit');proc=undefined;
  const reopened=await launchOwnedBrowser(executable('ok'),{profile:'personal',headless:true});proc=reopened.proc;
  assert.equal(fs.readFileSync(marker,'utf8'),'retain profile data','reopening never clears the profile');
  proc.kill('SIGTERM');await once(proc,'exit');proc=undefined;
  await assert.rejects(launchOwnedBrowser({...executable('ok'),path:path.join(root,'missing-browser')},{profile:'missing',headless:true}),/ENOENT/);
  await assert.rejects(launchOwnedBrowser(executable('sandbox'),{profile:'refused',headless:true}),/requires the Chromium sandbox/);
  assert.equal(records().filter(x=>x.mode==='sandbox').length,1,'no retry without sandbox');
  const locked=ownedBrowserProfile('locked');fs.symlinkSync('/generated/missing-lock',path.join(locked,'SingletonLock'));
  assert.throws(()=>ownedBrowserProfile('locked'),/already owned/);
  const readable=ownedBrowserProfile('readable');fs.chmodSync(readable,0o755);
  assert.throws(()=>ownedBrowserProfile('readable'),/private real directories/,'other users cannot read personal profile data');
  const other=path.join(root,'outside');fs.mkdirSync(other);fs.symlinkSync(other,path.join(path.dirname(locked),'linked'));
  assert.throws(()=>ownedBrowserProfile('linked'),/private real directories/);
  await assert.rejects(launchOwnedBrowser({...executable('ok'),shell:true},{profile:'shell',headless:true}),/full Chromium/);
  await assert.rejects(launchOwnedBrowser(executable('foreign'),{profile:'foreign',headless:true}),/unexpected debugging endpoint/);
  const timeout=globalThis.setTimeout;
  try {
    globalThis.setTimeout=((fn: (...args: any[])=>void, ms?: number, ...args: any[])=>timeout(fn,ms===30_000?1000:ms,...args)) as typeof setTimeout;
    await assert.rejects(launchOwnedBrowser(executable('hung'),{profile:'timeout',headless:true}),/did not start in time/);
  } finally { globalThis.setTimeout=timeout; }
  const timedOut=records().find(x=>x.mode==='hung');assert(timedOut,'timeout fixture started');
  assert.throws(()=>process.kill(timedOut.pid,0),(error:unknown)=>(error as NodeJS.ErrnoException).code==='ESRCH','startup rejection must wait until the owned process exits');
  console.log('PASS owned browser launch: private profile confinement, no lock adoption, OS credential flags, stripped backend secrets, sandbox required and loopback-only CDP.');
} finally {
  if(proc&&proc.exitCode===null&&proc.signalCode===null){proc.kill('SIGTERM');await once(proc,'exit');}
  delete process.env.HYDOR_BROWSER_CANARY;delete process.env.ANTHROPIC_API_KEY;
  fs.rmSync(root,{recursive:true,force:true});
}
