// Generated Git history only; candidate code, hooks and the network are never executed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const modulePath=path.resolve('tauri-client/scripts/assess-upstream.mjs');
const {assess,areas}=await import(pathToFileURL(modulePath).href);
const data=process.env.DATA_DIR;assert(data&&data.startsWith('/tmp/'));
const root=fs.mkdtempSync(path.join(data,'upstream-'));
try {
 const git=(...args:string[])=>execFileSync('git',['-c','core.hooksPath=/dev/null','-c','user.name=Fixture','-c','user.email=fixture@example.invalid',...args],{cwd:root,encoding:'utf8',env:{...process.env,GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'/dev/null'}}).trim();
 git('init','-q');fs.writeFileSync(path.join(root,'base'),'fixture');git('add','.');git('commit','-qm','fixture base');const base=git('rev-parse','HEAD');
 fs.mkdirSync(path.join(root,'server'));fs.writeFileSync(path.join(root,'server/agent.ts'),'fixture only');git('add','.');git('commit','-qm','shared agent fixture');
 fs.mkdirSync(path.join(root,'desktop'));fs.writeFileSync(path.join(root,'desktop/main.cjs'),'fixture only');git('add','.');git('commit','-qm','desktop fixture');
 const head=git('rev-parse','HEAD');const result=assess({root,base,candidate:head,upstreamRepository:'fixture/upstream'});
 assert.equal(result.commitCount,2);assert.equal(result.changedFileCount,2);assert.equal(result.reviewRequired,true);assert.equal(result.installationAuthorized,false);
 assert.deepEqual(result.commits.map((c:{disposition:string})=>c.disposition),['pending','pending']);
 assert(result.commits[0].areas.includes('shared-backend-and-agent-review'));
 assert(result.commits[1].areas.includes('electron-or-shared-runtime-triage'));
 assert.deepEqual(areas(['web/src/a.tsx','package-lock.json']),['dependency-and-license-review','shared-ui-and-webkit-regression']);
 assert.throws(()=>assess({root,base:head,candidate:base,upstreamRepository:'fixture/upstream'}),/descend/);
 assert.equal(git('rev-parse','HEAD'),head);assert.equal(git('status','--porcelain'),'');
 console.log('PASS upstream assessment: source categories, pending decisions, divergent-history refusal and unchanged fixture checkout.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
