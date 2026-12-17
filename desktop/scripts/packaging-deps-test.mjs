import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const dependencies=process.env.HYDOR_PACKAGING_DEPS||path.dirname(fileURLToPath(new URL('../package.json',import.meta.url))),req=createRequire(path.join(dependencies,'package.json'));
assert.equal(typeof req('electron-winstaller').createWindowsInstaller,'function','Windows packaging dependency import');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'hydor-packaging-compat-'));
const asar=req('@electron/asar'),{makeUniversalApp}=req('@electron/universal');
const {FileMatcher}=req('app-builder-lib/out/fileMatcher');
assert.equal(typeof req('app-builder-lib').build,'function');
const temp=req('temp');temp.track();
const legacyDirectory=await new Promise((resolve,reject)=>temp.mkdir({prefix:'generated-legacy-',dir:root},(error,dir)=>error?reject(error):resolve(dir)));
assert(legacyDirectory.startsWith(root+path.sep));fs.writeFileSync(path.join(legacyDirectory,'generated.txt'),'Generated cleanup fixture');
await new Promise((resolve,reject)=>temp.cleanup(error=>error?reject(error):resolve()));assert(!fs.existsSync(legacyDirectory));
const syncDirectory=temp.mkdirSync({prefix:'generated-legacy-sync-',dir:root});temp.cleanupSync();assert(!fs.existsSync(syncDirectory));
for(const name of ['legacy-one.txt','legacy-two.txt'])fs.writeFileSync(path.join(root,name),'Generated glob cleanup fixture');
await new Promise((resolve,reject)=>req('rimraf')(path.join(root,'legacy-*.txt'),error=>error?reject(error):resolve()));
assert(!fs.existsSync(path.join(root,'legacy-one.txt'))&&!fs.existsSync(path.join(root,'legacy-two.txt')));
const source=path.join(root,'generated app');fs.mkdirSync(source);
for(const [name,text]of Object.entries({'package.json':'{"name":"generated-fixture","version":"0.0.0","main":"main.cjs"}','main.cjs':'// Generated fixture. Never executed.\n','excluded.txt':'Not packaged\n','native.node':'Generated unpacked fixture\n'}))fs.writeFileSync(path.join(source,name),text);
const matcher=new FileMatcher(source,path.join(root,'output'),value=>value,['**/*','!excluded.txt']),filter=matcher.createFilter();
assert(filter(path.join(source,'main.cjs'),fs.statSync(path.join(source,'main.cjs'))));assert(!filter(path.join(source,'excluded.txt'),fs.statSync(path.join(source,'excluded.txt'))));
const archive=path.join(root,'app.asar');await asar.createPackageWithOptions(source,archive,{unpack:'native.node',globOptions:{ignore:['**/excluded.txt']}});
const entries=asar.listPackage(archive).map(file=>file.replaceAll('\\','/'));assert(entries.includes('/main.cjs'));assert(!entries.includes('/excluded.txt'));assert.equal(asar.extractFile(archive,'main.cjs').toString(),'// Generated fixture. Never executed.\n');assert.equal(asar.statFile(archive,'native.node').unpacked,true);assert.equal(typeof asar.getRawHeader(archive).headerString,'string');
const {readAsarHeader}=req('app-builder-lib/out/asar/asar');assert.equal(typeof(await readAsarHeader(archive)).header,'string');
const run=(cmd,args)=>{const result=spawnSync(cmd,args,{encoding:'utf8',env:{PATH:process.env.PATH,HOME:root,CUDA_VISIBLE_DEVICES:''}});assert.equal(result.status,0,result.stderr);return result.stdout;};
let universalMerged=false;
if(process.platform==='darwin'){
const c=path.join(root,'fixture.c');fs.writeFileSync(c,'int main(void) { return 0; }\n');
const plist=req('plist'),apps={};
for(const arch of ['x86_64','arm64']){
 const app=apps[arch]=path.join(root,'generated-'+arch+'.app'),contents=path.join(app,'Contents');fs.mkdirSync(path.join(contents,'MacOS'),{recursive:true});fs.mkdirSync(path.join(contents,'Resources'));
 fs.writeFileSync(path.join(contents,'Info.plist'),plist.build({CFBundleIdentifier:'invalid.example.generated-packaging',CFBundleExecutable:'fixture',CFBundleName:'Generated fixture',CFBundleVersion:'0.0.0',CFBundleShortVersionString:'0.0.0'}));
 run('/usr/bin/clang',['-arch',arch,'-mmacosx-version-min=12.0',c,'-o',path.join(contents,'MacOS/fixture')]);fs.copyFileSync(archive,path.join(contents,'Resources/app.asar'));fs.cpSync(archive+'.unpacked',path.join(contents,'Resources/app.asar.unpacked'),{recursive:true});
}
const output=path.join(root,'generated-universal.app');await makeUniversalApp({x64AppPath:apps.x86_64,arm64AppPath:apps.arm64,outAppPath:output,mergeASARs:true});
const archs=run('/usr/bin/lipo',['-archs',path.join(output,'Contents/MacOS/fixture')]);assert(archs.includes('x86_64')&&archs.includes('arm64'));
assert.equal(asar.extractFile(path.join(output,'Contents/Resources/app.asar'),'main.cjs').toString(),'// Generated fixture. Never executed.\n');
universalMerged=true;
}else{console.log('SKIP native universal merge outside macOS; portable archive/filter/cleanup checks still run.');}
fs.writeFileSync(path.join(root,'proof.json'),JSON.stringify({ok:true,builderImport:true,legacyTempCleanup:true,legacyCallbackGlob:true,fileFilter:true,archiveRoundtrip:true,unpackedFile:true,builderHeader:true,universalMerge:universalMerged,noFixtureExecution:true,dependencies}));
console.log('PASS Electron packaging compatibility: builder import, selected files, ASAR/unpacked roundtrip and platform-appropriate universal Mach-O merge; fixture executables never launched.');console.log('Proof:',path.join(root,'proof.json'));
