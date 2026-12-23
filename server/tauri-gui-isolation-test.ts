import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const data=process.env.DATA_DIR;
assert(data && data.startsWith('/tmp/'),'Scratch data only');
const root=fs.mkdtempSync(path.join(data,'gui-isolation-'));
try {
  const preload=path.join(root,'refuse-setup.mjs');
  fs.writeFileSync(preload,"import fs from 'node:fs';fs.existsSync=()=>{throw Error('Fixture runtime verification reached after guard')};fs.mkdtempSync=()=>{throw Error('Unexpected fixture allocation')};");
  for(const flag of [undefined,'0','true','1']){
    const env={PATH:process.env.PATH,HOME:root,DATA_DIR:root,TMPDIR:root,HYDOR_ISOLATED:'1',CUDA_VISIBLE_DEVICES:'',
      ...(flag===undefined?{}:{HYDOR_TEST_NO_KEYCHAIN:flag})};
    const r=spawnSync(process.execPath,['--import',pathToFileURL(preload).href,path.resolve('tauri-client/tests/native-workspace.mjs')],
      {env,encoding:'utf8',timeout:10_000});
    assert(!r.error,String(r.error));assert.notEqual(r.status,0);
    if(flag==='1')assert.match(r.stderr,/Fixture runtime verification reached after guard/,'Only an explicit no-Keychain flag reaches the first runtime filesystem check');
    else assert.match(r.stderr,/GUI workspace fixtures require HYDOR_TEST_NO_KEYCHAIN=1/,'Refuse a missing or invalid flag before filesystem setup or native launch');
  }
  console.log('PASS GUI isolation: missing/invalid flags fail before setup; explicit no-Keychain flag is required.');
} finally {fs.rmSync(root,{recursive:true,force:true});}
