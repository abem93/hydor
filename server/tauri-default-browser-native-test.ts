// Compile the production AppKit wrapper against fake handlers. Never reads or changes OS defaults.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
if(process.platform!=='darwin')console.log('SKIP generated AppKit browser-wrapper test: macOS SDK required.');
else{
 const data=process.env.DATA_DIR;assert(data&&data.startsWith('/tmp/'),'Private generated test directory required');
 const root=fs.mkdtempSync(path.join(data,'browser-wrapper-')),binary=path.join(root,'generated-wrapper');
 try{
  const native=path.resolve('tauri-client/src-tauri/native');
  const compile=spawnSync('/usr/bin/xcrun',['--sdk','macosx','clang','-fobjc-arc','-fblocks','-mmacosx-version-min=12.0','-framework','AppKit',path.join(native,'default_browser_test.m'),'-o',binary],{encoding:'utf8',timeout:30000});
  assert(!compile.error,String(compile.error));assert.equal(compile.status,0,compile.stderr);
  const run=spawnSync(binary,[],{encoding:'utf8',timeout:10000});assert(!run.error,String(run.error));assert.equal(run.status,0,run.stderr);assert.match(run.stdout,/PASS production AppKit wrapper with generated handlers/);console.log(run.stdout.trim());
 }finally{fs.rmSync(root,{recursive:true,force:true});}
}
