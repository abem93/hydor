// Builds a review candidate only. Never installs, launches, quits or modifies another application.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
if(process.platform!=='darwin')throw Error('The macOS candidate must be built on macOS');
const client=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),root=path.dirname(client);
const node=path.join(root,'desktop/build/node/bin/node'),npm=path.join(root,'desktop/build/node/lib/node_modules/npm/bin/npm-cli.js');
const env={...process.env,PATH:path.dirname(node)+path.delimiter+process.env.PATH,CUDA_VISIBLE_DEVICES:'',APPLE_SIGNING_IDENTITY:'-'};
const run=(cmd,args)=>{const result=spawnSync(cmd,args,{cwd:client,env,stdio:'inherit'});if(result.status!==0)throw Error(`${path.basename(cmd)} exited ${result.status??result.signal}`);};
run(node,[path.join(client,'scripts/verify-fork-policy.mjs')]);
// Refresh resources and the corresponding modified-source archive before compilation.
run(node,[path.join(client,'scripts/stage-runtime.mjs')]);
run(node,[path.join(client,'scripts/license-native.mjs')]);
run(node,[npm,'exec','--yes','--package=@tauri-apps/cli@2.13.1','--','tauri','build','--bundles','app']);
const config=JSON.parse(fs.readFileSync(path.join(client,'src-tauri/tauri.conf.json'),'utf8'));
const bundles=fs.realpathSync(path.join(client,'src-tauri/target/release/bundle/macos'));
const app=fs.realpathSync(path.join(bundles,config.productName+'.app'));
if(!app.startsWith(bundles+path.sep))throw Error('Candidate escaped the build directory');
if(fs.readFileSync(path.join(app,'Contents/MacOS/hydor-tauri')).includes(Buffer.from('Fixture-only binary: separate scratch vault helper required')))throw Error('Refusing to package a fixture-only native executable');
const info=path.join(app,'Contents/Info.plist');
for(const key of ['NSMicrophoneUsageDescription','NSCameraUsageDescription']) {
 const value=spawnSync('/usr/bin/plutil',['-extract',key,'raw','-o','-',info],{encoding:'utf8'});
 if(value.status!==0||!value.stdout.trim())throw Error('Missing native media purpose: '+key);
}
const runtime=path.join(app,'Contents/Resources/runtime'),manifest=path.join(runtime,'runtime.json');
const data=JSON.parse(fs.readFileSync(manifest,'utf8'));
// macOS signing can change Mach-O bytes. Seal the manifest after nested code is signed,
// then sign only the application envelope so those verified resource bytes remain unchanged.
for(const file of Object.keys(data.critical)) {
 if(path.isAbsolute(file)||file.split(/[\\/]/).some(part=>part==='..'))throw Error('Invalid manifest path');
 const target=fs.realpathSync(path.join(runtime,file));
 if(!target.startsWith(fs.realpathSync(runtime)+path.sep))throw Error('Runtime resource escaped the candidate');
 data.critical[file]=crypto.createHash('sha256').update(fs.readFileSync(target)).digest('hex');
}
fs.writeFileSync(manifest,JSON.stringify(data,null,2)+'\n');
run('codesign',['--force','--sign','-','--timestamp=none','--options','runtime','--entitlements',path.join(client,'src-tauri/Entitlements.plist'),app]);
run('codesign',['--verify','--deep','--strict',app]);
const signature=spawnSync('codesign',['-d','--verbose=2',app],{encoding:'utf8'});
if(signature.status!==0||!(/flags=0x[0-9a-f]+\([^)]*\bruntime\b/.test(signature.stderr)))throw Error('Native hardened runtime flag is missing');
const entitlements=spawnSync('codesign',['-d','--entitlements',':-',app],{encoding:'utf8'});
const decoded=spawnSync('/usr/bin/plutil',['-convert','json','-o','-','-'],{input:entitlements.stdout,encoding:'utf8'});
if(entitlements.status!==0||decoded.status!==0)throw Error('Native entitlement inspection failed');
const declared=JSON.parse(decoded.stdout);
const needed=['com.apple.security.device.audio-input','com.apple.security.device.camera'];
if(Object.keys(declared).sort().join()!==needed.sort().join()||needed.some(key=>declared[key]!==true))throw Error('Unexpected native entitlements');
console.log('Verified macOS review candidate:',app);
