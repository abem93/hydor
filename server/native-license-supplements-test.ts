// Generated public-package metadata only; no network, installed app or user files.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const helpers=await import(pathToFileURL(path.resolve('tauri-client/scripts/license-supplements.mjs')).href);
const data=process.env.DATA_DIR;assert(data&&data.startsWith('/tmp/'));
const root=fs.mkdtempSync(path.join(data,'native-license-'));
try{
 const notices=path.join(root,'notices'),crate=path.join(root,'crate');fs.mkdirSync(path.join(notices,'fixture-1.0.0'),{recursive:true});fs.mkdirSync(crate);
 const published='a'.repeat(40),later='b'.repeat(40),bytes=Buffer.from('Generated notice fixture'),sha=createHash('sha256').update(bytes).digest('hex');
 fs.writeFileSync(path.join(crate,'.cargo_vcs_info.json'),JSON.stringify({git:{sha1:published}}));
 const file={path:'fixture-1.0.0/LICENSE-MIT.txt',url:`https://raw.githubusercontent.com/fixture/project/${later}/LICENSE-MIT.txt`,sourceCommit:later,reason:'Upstream supplied omitted license text later',sha256:sha};
 fs.writeFileSync(path.join(notices,file.path),bytes);
 const item:{name:string;version:string;commit:string;license:string;files:any[];sourceArchive?:any}={name:'fixture',version:'1.0.0',commit:published,license:'MIT',files:[file]};
 const pkg={name:'fixture',version:'1.0.0',license:'MIT',repository:'https://github.com/fixture/project',source:'registry+https://github.com/rust-lang/crates.io-index'};
 const write=()=>fs.writeFileSync(path.join(notices,'index.json'),JSON.stringify([item]));write();
 const read=()=>helpers.supplementalNotices(notices,pkg,crate);
 const result=read();assert.equal(result[0].commit,later);assert.equal(result[0].crateCommit,published);assert.equal(result[0].sha256,sha);
 const reason=file.reason;file.reason='';write();assert.throws(read,/reason/);file.reason=reason;
 const url=file.url;file.url=url.replace('/fixture/project/','/another/project/');write();assert.throws(read,/source mismatch/);file.url=url;
 file.sha256='0'.repeat(64);write();assert.throws(read,/checksum/);file.sha256=sha;
 item.commit='c'.repeat(40);write();assert.throws(read,/commit mismatch/);item.commit=published;
 item.license='MPL-2.0';pkg.license='MPL-2.0';item.files=[{path:file.path,url:'https://www.mozilla.org/media/MPL/2.0/index.txt',canonicalLicense:'MPL-2.0',sha256:sha}];write();assert.equal(read()[0].commit,undefined);assert.equal(read()[0].crateCommit,published);
 pkg.license='MIT';write();assert.throws(read,/canonical|declaration/);pkg.license='MPL-2.0';
 item.sourceArchive={path:'fixture-1.0.0/SOURCE.crate',url:'https://crates.io/api/v1/crates/fixture/1.0.0/download',sha256:sha};fs.writeFileSync(path.join(notices,item.sourceArchive.path),bytes);write();
 const locked=helpers.lockedArchiveChecksum(`[[package]]\nname = "fixture"\nversion = "1.0.0"\nsource = "${pkg.source}"\nchecksum = "${sha}"\n`,pkg);assert.equal(locked,sha);
 const sources=helpers.supplementalSources(notices,pkg,crate,sha);assert.equal(sources[0].sha256,sha);assert.equal(sources[0].crateCommit,published);
 assert.throws(()=>helpers.supplementalSources(notices,pkg,crate,'0'.repeat(64)),/locked crate/);
 console.log('PASS native supplements: exact crate/later notice provenance, canonical license scope, source archive lock checksum and refusal of mismatches.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
