// Generated repositories and directory links only; no app code steps, providers or real profiles.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {kvSet,openDb} from '../db.ts';
import {allSpaces} from '../spaces/index.ts';
import {workLog,workLogSources} from './worklog.ts';

if(!process.env.DATA_DIR?.startsWith('/tmp/'))throw Error('Run with scratch DATA_DIR=/tmp/...');
const root=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'hydor-worklog-paths-')));
const db=openDb(path.join(root,'test.db')),now=Date.UTC(2026,11,23,12);
kvSet(db,'user.tz','UTC');allSpaces(db);
const git=(cwd:string,args:string[])=>execFileSync('git',args,{cwd,env:{...process.env,GIT_CONFIG_GLOBAL:'/dev/null',GIT_CONFIG_SYSTEM:'/dev/null'},stdio:'pipe'});
function repository(name:string){
 const dir=path.join(root,name);fs.mkdirSync(dir);git(dir,['init','-q','-b','main']);
 git(dir,['-c','user.name=Fixture','-c','user.email=fixture@example.invalid','commit','-q','--allow-empty','-m','Fixture']);
 return dir;
}
const repo=repository('repo'),other=repository('other'),worktree=path.join(root,'worktree');
git(repo,['worktree','add','-q','-b','fixture-child',worktree]);
const alias=path.join(root,'linked-project');fs.symlinkSync(repo,alias,'dir');
const missing=path.join(root,'deleted-folder');
for(const space of [
 {id:'fixture',name:'Fixture',folder:alias},
 {id:'group',name:'Group',folder:'',members:['fixture']},
 {id:'missing',name:'Missing',folder:missing},
]){
 const data={...space,color:'blue',createdAt:now};
 db.prepare('insert into spaces(id,data,created_at) values(?,?,?)').run(data.id,JSON.stringify(data),now);
}
for(const [key,cwd] of [['main',alias],['child',worktree],['other',other],['missing',path.join(missing,'child')]]){
 db.prepare('insert into sessions(key,agent,id,path,cwd,title,created_at,updated_at) values(?,?,?,?,?,?,?,?)')
 .run('claude:'+key,'claude',key,path.join(root,key+'.jsonl'),cwd,key,now-1000,now);
}
const previous=workLogSources.runs;
workLogSources.runs=()=>[
 {id:'in',command:'fixture',cwd:repo,status:'done',createdAt:now-1000,endedAt:now},
 {id:'out',command:'fixture',cwd:other,status:'done',createdAt:now-1000,endedAt:now},
];
const read=(project:string)=>workLog(db,{from:'2026-12-23',to:'2026-12-23',project},{now});
try{
 for(const project of ['Fixture','Group']){
  const log=await read(project);
  assert.deepEqual(log.sessions.map(s=>s.key).sort(),['claude:child','claude:main'],project+' includes the repository and its real worktree through a linked folder');
  assert(log.sessions.every(s=>s.project==='Fixture'),'Project names use physical folder identity');
  assert.equal(log.sessions.find(s=>s.key==='claude:main')!.folder,alias,'The displayed working path is retained');
  assert.deepEqual(log.runs.map(r=>r.id),['in'],'Run filtering uses the same folder identity');
 }
 fs.unlinkSync(alias);fs.symlinkSync(other,alias,'dir');
 const moved=await read('Fixture');
 assert.deepEqual(moved.sessions.map(s=>s.key).sort(),['claude:main','claude:other'],'A new request observes a retargeted directory link');
 assert.deepEqual(moved.runs.map(r=>r.id),['out'],'Physical path caches must not outlive a request');
 assert.deepEqual((await read('Missing')).sessions.map(s=>s.key),['claude:missing'],'Deleted folders retain lexical matching');
 console.log('PASS work-log paths: linked project, real worktree, group and run filters, retained display paths, retargeting and missing-folder fallback.');
}finally{
 workLogSources.runs=previous;db.close();fs.rmSync(root,{recursive:true,force:true});
}
