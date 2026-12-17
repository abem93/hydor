import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {supplementalNotices} from '../scripts/license-supplements.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'hydor-license-supplements-'));
try{
 const notices=path.join(scratch,'notices'),crate=path.join(scratch,'crate');fs.cpSync(path.join(root,'licenses/upstream'),notices,{recursive:true});fs.mkdirSync(crate);
 const original=JSON.parse(fs.readFileSync(path.join(notices,'index.json'),'utf8')),item=original[0];
 const pkg={name:item.name,version:item.version,repository:'https://github.com/dropbox/rust-alloc-no-stdlib'};
 const vcs=commit=>fs.writeFileSync(path.join(crate,'.cargo_vcs_info.json'),JSON.stringify({git:{sha1:commit}}));vcs(item.commit);
 assert.equal(supplementalNotices(notices,pkg,crate).length,1);
 assert.match(supplementalNotices(notices,pkg,crate)[0].bytes.toString(),/Copyright.*Dropbox/);
 assert.deepEqual(supplementalNotices(notices,{...pkg,version:'0.0.0'},crate),[]);
 vcs('0'.repeat(40));assert.throws(()=>supplementalNotices(notices,pkg,crate),/commit mismatch/);vcs(item.commit);
 assert.throws(()=>supplementalNotices(notices,{...pkg,repository:'https://github.com/other/project'},crate),/source mismatch/);
 const file=path.join(notices,item.files[0].path),bytes=fs.readFileSync(file);fs.appendFileSync(file,'changed');assert.throws(()=>supplementalNotices(notices,pkg,crate),/checksum mismatch/);fs.writeFileSync(file,bytes);
 const index=value=>fs.writeFileSync(path.join(notices,'index.json'),JSON.stringify(value));
 index([item,item]);assert.throws(()=>supplementalNotices(notices,pkg,crate),/Duplicate/);
 index([{...item,files:[{...item.files[0],path:item.name+'-'+item.version+'/../LICENSE'}]}]);assert.throws(()=>supplementalNotices(notices,pkg,crate),/Invalid/);
 index(original);const outside=path.join(scratch,'LICENSE');fs.writeFileSync(outside,bytes);fs.unlinkSync(file);fs.symlinkSync(outside,file);assert.throws(()=>supplementalNotices(notices,pkg,crate),/escaped/);
 console.log('PASS supplemental native notices: exact identity/commit/source/hash and confinement, changed bytes and duplicate identities refused.');
}finally{fs.rmSync(scratch,{recursive:true,force:true});}
