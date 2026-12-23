import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { openDb } from './db.ts';
import { RETIRE_SESSION } from './sessionFacts.ts';

const data=process.env.DATA_DIR;
assert(data && data.startsWith('/tmp/'),'Generated data only');
const root=fs.mkdtempSync(path.join(data,'release-migration-'));
const file=path.join(root,'generated.sqlite');
const backup=path.join(root,'before.sqlite');
const key='acp:generated-legacy';
const extra=JSON.stringify({parent:'acp:generated-parent',sidebarRole:'task',automations:{task:'generated-schedule'}});
let db=openDb(file);
try {
  db.exec('alter table sessions drop column acp_agent; alter table sessions add column future_fixture text');
  db.prepare('insert into sessions(key,agent,id,path,title,tokens_in,cost_usd,future_fixture) values(?,?,?,?,?,?,?,?)')
    .run(key,'acp','generated-legacy',path.join(root,'generated-transcript.jsonl'),'Generated legacy title',123,1.25,'retain unknown data');
  db.prepare('insert into app_sessions(key,agent,acp_agent,created_at,updated_at,extra) values(?,?,?,?,?,?)')
    .run(key,'acp','console',1,2,extra);
  db.pragma('wal_checkpoint(TRUNCATE)');
  db.close();
  fs.copyFileSync(file,backup);
  const check=()=>{
    assert.deepEqual(db.prepare('select title,tokens_in,cost_usd,future_fixture,acp_agent from sessions where key=?').get(key),
      {title:'Generated legacy title',tokens_in:123,cost_usd:1.25,future_fixture:'retain unknown data',acp_agent:null});
    assert.equal((db.prepare('select extra from app_sessions where key=?').get(key) as {extra:string}).extra,extra);
  };
  db=openDb(file);
  check();
  db.prepare('update sessions set acp_agent=? where key=?').run('antigravity',key);
  db.prepare(RETIRE_SESSION).run(key);
  assert.equal((db.prepare('select acp_agent from retired where key=?').get(key) as {acp_agent:string}).acp_agent,'antigravity',
    'Retirement retains the indexed transcript program rather than the conversation’s latest program');
  db.close();
  const restored=path.join(root,'restored.sqlite');
  fs.copyFileSync(backup,restored);
  db=openDb(restored);
  check();
  assert.equal(db.prepare('select key from retired where key=?').get(key),undefined,'Restoring the closed generated backup restores its original state');
  console.log('PASS generated release migration: prior schema, parent/schedule metadata, unknown fields, attribution and closed-backup restore.');
} finally {
  if(db.open)db.close();
  fs.rmSync(root,{recursive:true,force:true});
}
