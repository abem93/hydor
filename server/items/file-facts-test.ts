// Generated files only: restored timestamps and replacement files must not reuse stale sync facts.
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileFacts,sha} from './common.ts';

const root=fs.mkdtempSync(path.join(os.tmpdir(),'hydor-file-facts-'));
const file=path.join(root,'fixture.txt'),at=new Date('2020-01-01T00:00:00Z');
const write=(value:string)=>{fs.writeFileSync(file,value);fs.utimesSync(file,at,at);};
const facts=()=>fileFacts(file);
try{
 const secret='SERVICE_PASSWORD="'+randomUUID()+'"';
 write('ordinary generated text'.padEnd(secret.length,' '));
 const initial=facts();assert.equal(initial.secret,false);assert.equal(initial.sha,sha(fs.readFileSync(file)));
 assert.equal(facts(),initial,'Unchanged files retain the cache');
 await new Promise(resolve=>setTimeout(resolve,10));
 write(secret);const changed=facts();
 assert.equal(changed.sha,sha(fs.readFileSync(file)),'Same-size edits with restored modification time use current bytes');
 assert.equal(changed.secret,true,'Secret checks are refreshed with the current bytes');
 assert.equal(facts(),changed);
 for(let n=0;n<20;n++){write(('rapid generated edit '+n).padEnd(secret.length,' '));assert.equal(facts().sha,sha(fs.readFileSync(file)),'Rapid same-size edits use current bytes');}
 const replacement=path.join(root,'replacement');
 fs.writeFileSync(replacement,'replacement generated text'.padEnd(secret.length,' '));fs.utimesSync(replacement,at,at);fs.renameSync(replacement,file);
 const replaced=facts();assert.equal(replaced.sha,sha(fs.readFileSync(file)));assert.equal(replaced.secret,false,'An atomic replacement is scanned as a new file');
 fs.unlinkSync(file);assert.throws(()=>facts(),'A removed file cannot return cached facts');
 console.log('PASS current file facts: unchanged cache, restored timestamps, refreshed secret checks, atomic replacement and removal.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
