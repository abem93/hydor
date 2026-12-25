import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {APP_ROOT} from '../config.ts';
import {bundledFilterHelper, verifyFilterHelper, OWNED_FILTER_HELPER_ID, type FilterHelperResource} from './owned-filter-resource.ts';

const data=process.env.DATA_DIR;assert(data&&data.startsWith('/tmp/'));
const root=fs.mkdtempSync(path.join(data,'filter-resource-')),source=path.join(APP_ROOT,'desktop/filter-helper'),dir=path.join(root,'desktop/filter-helper');
const reset=()=>{fs.rmSync(path.join(root,'desktop'),{recursive:true,force:true});fs.mkdirSync(path.join(root,'desktop'));fs.cpSync(source,dir,{recursive:true});};
try{
  reset();const resource=bundledFilterHelper(root);assert(Object.isFrozen(resource));verifyFilterHelper(resource);
  assert.equal(resource.id,OWNED_FILTER_HELPER_ID);assert.equal(resource.dir,fs.realpathSync(dir));
  const manifest=JSON.parse(fs.readFileSync(path.join(dir,'manifest.json'),'utf8')),key=Buffer.from(manifest.key,'base64');
  assert(crypto.createPublicKey({key,format:'der',type:'spki'}).export({format:'der',type:'spki'}).equals(key));
  assert.equal([...crypto.createHash('sha256').update(key).digest().subarray(0,16)].flatMap(byte=>[byte>>4,byte&15]).map(n=>String.fromCharCode(97+n)).join(''),resource.id);
  assert.throws(()=>verifyFilterHelper({id:resource.id,dir:resource.dir} as FilterHelperResource),/resource changed/);
  for(const file of ['manifest.json','helper.html','frame.js','worker.js']){
    reset();const checked=bundledFilterHelper(root),target=path.join(dir,file),bytes=fs.readFileSync(target);
    const altered=Buffer.from(bytes);altered[0]^=1;fs.writeFileSync(target,altered);
    assert.throws(()=>verifyFilterHelper(checked),/resource changed/);assert.throws(()=>bundledFilterHelper(root),/resource changed/);
    fs.writeFileSync(target,bytes);verifyFilterHelper(checked);fs.unlinkSync(target);assert.throws(()=>verifyFilterHelper(checked));
  }
  reset();fs.writeFileSync(path.join(dir,'extra.js'),'generated');assert.throws(()=>bundledFilterHelper(root),/resource changed/);
  reset();fs.writeFileSync(path.join(dir,'worker.js'),'x'.repeat(65537));assert.throws(()=>bundledFilterHelper(root),/resource changed/);
  reset();const target=path.join(dir,'frame.js');fs.unlinkSync(target);fs.symlinkSync(path.join(source,'frame.js'),target);assert.throws(()=>bundledFilterHelper(root),/resource changed/);
  reset();fs.linkSync(path.join(dir,'frame.js'),path.join(root,'alias'));assert.throws(()=>bundledFilterHelper(root),/resource changed/);fs.unlinkSync(path.join(root,'alias'));
  reset();fs.rmSync(path.join(root,'desktop'),{recursive:true});fs.symlinkSync(path.dirname(source),path.join(root,'desktop'));assert.throws(()=>bundledFilterHelper(root),/resource changed/);
  assert.throws(()=>bundledFilterHelper('relative'),/resource changed/);
  console.log('PASS bundled filter resource: fixed public identity, exact file hashes and sizes, opaque resource, modified/missing/extra/oversized files, hard-link and symlink refusal. Generated scratch files only.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
