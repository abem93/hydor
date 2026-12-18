// Generated databases only: delayed record vectors must not query SQLite after shutdown.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {openDb} from '../db.ts';
import {embedMissing,embedSoon,ensureDataTables} from './data.ts';
import {setEmbedderForTests} from '../memory/embed.ts';
import {DIM,BYTES} from '../memory/vectors.ts';
assert(process.env.DATA_DIR?.startsWith('/tmp/'));
fs.mkdirSync(process.env.DATA_DIR!,{recursive:true});
const root=fs.mkdtempSync(path.join(process.env.DATA_DIR!,'record-vector-close-'));
try {
 const direct=openDb(path.join(root,'direct.db'));direct.close();
 assert.equal(await embedMissing(direct),0,'A finished database is not queried');
 const delayed=openDb(path.join(root,'delayed.db'));embedSoon(delayed,10);delayed.close();
 await new Promise(resolve=>setTimeout(resolve,50));
 assert.equal(await embedMissing(delayed),0,'A delayed run after close remains a no-op');
 const inFlight=openDb(path.join(root,'in-flight.db'));ensureDataTables(inFlight);
 inFlight.prepare('insert into app_data (app_id,collection,id,data,created_at,updated_at) values (?,?,?,?,?,?)').run('fixture','notes','one','{"text":"generated record"}',1,1);
 setEmbedderForTests(async texts=>{inFlight.close();return texts.map(()=>new Float32Array(1));});
 try {assert.equal(await embedMissing(inFlight),0,'Closing during an asynchronous embedding does not write to SQLite');}
 finally {setEmbedderForTests(null);if(inFlight.open)inFlight.close();}
 const active=openDb(path.join(root,'active.db'));ensureDataTables(active);
 active.prepare('insert into app_data (app_id,collection,id,data,created_at,updated_at) values (?,?,?,?,?,?)').run('fixture','notes','one','{"text":"generated record"}',1,1);
 setEmbedderForTests(async texts=>texts.map(()=>new Float32Array(DIM).fill(1/Math.sqrt(DIM))));
 try {
  assert.equal(await embedMissing(active),1,'An open database still receives its generated vector');
  const row=active.prepare('select code from app_data_vec').get() as {code:Buffer};assert.equal(row.code.length,BYTES);
 }finally{setEmbedderForTests(null);active.close();}
 console.log('PASS record-vector shutdown: closed direct/delayed/in-flight work is ignored; open databases still store vectors.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
