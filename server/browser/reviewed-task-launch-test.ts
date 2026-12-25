import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {once} from 'node:events';
import {config} from '../config.ts';
import type {ChromeInfo} from '../../shared/browser.ts';
import {launchChrome} from './chrome.ts';

assert(process.env.DATA_DIR?.startsWith('/tmp/'),'Use private generated data');
process.env.HYDOR_ISOLATED='1';fs.mkdirSync(config.dataDir,{recursive:true});
const root=fs.realpathSync(fs.mkdtempSync(path.join(config.dataDir,'reviewed-task-launch-'))),profile=path.join(root,'existing-profile');fs.mkdirSync(profile,{mode:0o700});
const sentinel=path.join(profile,'generated-profile-state');fs.writeFileSync(sentinel,'Retain existing generated task profile');
const record=path.join(root,'launches.jsonl'),worker=path.join(root,'worker.cjs');
fs.writeFileSync(worker,String.raw`const fs=require('node:fs');const mode=process.argv[2];fs.appendFileSync(${JSON.stringify(record)},JSON.stringify({mode,pid:process.pid,args:process.argv.slice(3),env:process.env})+'\n');if(mode==='sandbox'){process.stderr.write('No usable sandbox\n');process.exit(1);}let pending='';fs.createReadStream('/dev/null',{fd:3,autoClose:false}).on('data',chunk=>{pending+=chunk;for(let at;(at=pending.indexOf('\0'))>=0;){const raw=pending.slice(0,at);pending=pending.slice(at+1);if(!raw)continue;const request=JSON.parse(raw);fs.writeSync(4,JSON.stringify({id:request.id,result:{protocolVersion:'1.3',product:'Chrome/159.0.0.0'}})+'\0');}});setInterval(()=>{},1000);`);
const quote=(s:string)=>"'"+s.replaceAll("'","'\\''")+"'";
const executable=(mode:string):ChromeInfo=>{const file=path.join(root,mode+'.sh');fs.writeFileSync(file,`#!/bin/sh\nexec ${quote(process.execPath)} ${quote(worker)} ${quote(mode)} "$@"\n`,{mode:0o700});return {path:file,source:'system',label:'Generated task browser'};};
const records=():any[]=>fs.existsSync(record)?fs.readFileSync(record,'utf8').trim().split('\n').filter(Boolean).map(line=>JSON.parse(line)):[];
const start=(chrome:ChromeInfo,over:Record<string,unknown>={})=>Reflect.apply(launchChrome,undefined,[chrome,{purpose:'reviewed-task',userDataDir:profile,headless:true,proxy:3128,pipe:true,extensionDebugging:true,...over}]) as ReturnType<typeof launchChrome>;
process.env.HYDOR_TASK_CANARY='generated-backend-secret';process.env.ANTHROPIC_API_KEY='generated-provider-secret';
let browser:Awaited<ReturnType<typeof launchChrome>>|undefined;
try{
 browser=await start(executable('ok'));assert(browser.cdp&&!browser.wsUrl,'The supervised task browser exposes only its inherited private pipe');
 const first=records()[0];assert(first.args.includes('--remote-debugging-pipe'));assert(!first.args.some((value:string)=>value.startsWith('--remote-debugging-port')));
 assert(first.args.includes('--enable-unsafe-extension-debugging'));assert(!first.args.includes('--no-sandbox'));assert(first.args.includes('--user-data-dir='+profile));
 assert(first.args.some((value:string)=>value.startsWith('--proxy-server=')),'The existing network guard is retained');
 for(const flag of ['--password-store=basic','--use-mock-keychain','--mute-audio'])assert(first.args.includes(flag),'Task launch retains its existing automation credential/audio policy');
 for(const key of ['HYDOR_TASK_CANARY','ANTHROPIC_API_KEY','DATA_DIR'])assert.equal(first.env[key],undefined,'Backend environment does not reach the browser');
 browser.proc.kill('SIGTERM');await once(browser.proc,'exit');browser=undefined;assert.equal(fs.readFileSync(sentinel,'utf8'),'Retain existing generated task profile');
 for(const over of [{pipe:false},{extensionDebugging:false},{extensions:[path.join(root,'unreviewed')]}]){const before=records().length;await assert.rejects(start(executable('refused'),over),/private pipe|approved|management/);assert.equal(records().length,before,'A refused capability never starts a process');}
 await assert.rejects(start({...executable('shell'),shell:true}),/full Chromium/);
 const before=records().length;await assert.rejects(start(executable('sandbox')),/requires the Chromium sandbox/);assert.equal(records().length,before+1,'Reviewed extension code never retries without a sandbox');
 const reopened=await start(executable('reopened'));browser=reopened;assert.equal(fs.readFileSync(sentinel,'utf8'),'Retain existing generated task profile');
 browser.proc.kill('SIGTERM');await once(browser.proc,'exit');browser=undefined;
 console.log('PASS reviewed task launch: existing profile retained, inherited pipe, unchanged proxy/credential flags, filtered environment, full sandboxed engine and unreviewed CLI path refusal.');
}finally{if(browser&&browser.proc.exitCode===null&&browser.proc.signalCode===null){const end=once(browser.proc,'exit');browser.proc.kill('SIGTERM');await end;}delete process.env.HYDOR_TASK_CANARY;delete process.env.ANTHROPIC_API_KEY;fs.rmSync(root,{recursive:true,force:true});}
