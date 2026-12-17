// Collect declared native dependency licenses and their shipped notice files.
// Missing texts remain an explicit release gate; SPDX metadata alone is not approval.
import fs from 'node:fs';
import {supplementalNotices,supplementalSources,lockedArchiveChecksum} from './license-supplements.mjs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const client=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),root=path.dirname(client);
const result=spawnSync('cargo',['metadata','--locked','--offline','--filter-platform','aarch64-apple-darwin','--format-version','1','--manifest-path',path.join(client,'src-tauri/Cargo.toml')],{cwd:root,encoding:'utf8',maxBuffer:32*1024*1024});
if(result.status!==0)throw Error('Native license metadata failed: '+result.stderr);
const metadata=JSON.parse(result.stdout);
const output=path.join(client,'runtime/THIRD_PARTY_NOTICES/native');
fs.rmSync(output,{recursive:true,force:true});fs.mkdirSync(output,{recursive:true});
const records=[];
const cargoLock=fs.readFileSync(path.join(client,'src-tauri/Cargo.lock'),'utf8');
for(const pkg of metadata.packages.sort((a,b)=>a.name.localeCompare(b.name)||a.version.localeCompare(b.version))){
 if(!/^[A-Za-z0-9_-]+$/.test(pkg.name)||!/^[A-Za-z0-9.+_-]+$/.test(pkg.version))throw Error('Invalid native package identity');
 const dir=fs.realpathSync(path.dirname(pkg.manifest_path));
 const files=fs.readdirSync(dir).filter(name=>/^(licen[sc]e|copying|copyright|notice)([.\-_]|$)/i.test(name)).map(name=>path.join(dir,name));
 if(pkg.license_file)files.push(path.resolve(dir,pkg.license_file));
 if(!pkg.source && pkg.name==='hydor-tauri' && dir===fs.realpathSync(path.join(client,'src-tauri')))files.push(path.join(root,'LICENSE'),path.join(root,'NOTICE'));
 const notices=[];
 for(const file of new Set(files)){
  const canonical=fs.realpathSync(file);
  if(!canonical.startsWith(dir+path.sep) && !(pkg.name==='hydor-tauri' && [path.join(root,'LICENSE'),path.join(root,'NOTICE')].includes(canonical)))throw Error('Native notice escaped package directory');
  const info=fs.lstatSync(canonical);
  if(!info.isFile())continue;
  if(info.size>4*1024*1024)throw Error('Unexpectedly large native notice');
  const relative=path.join(pkg.name+'-'+pkg.version,path.basename(file));
  const target=path.join(output,relative);fs.mkdirSync(path.dirname(target),{recursive:true});
  const bytes=fs.readFileSync(canonical);fs.writeFileSync(target,bytes);
  notices.push({path:relative,sha256:crypto.createHash('sha256').update(bytes).digest('hex'),kind:/^(notice|copyright)/i.test(path.basename(file))?'notice':'license'});
 }
 for(const file of supplementalNotices(path.join(client,'licenses/upstream'),pkg,dir)){
  const relative=path.join(pkg.name+'-'+pkg.version,'UPSTREAM-'+file.name);
  if(notices.some(notice=>notice.path===relative))throw Error('Duplicate native notice path');
  const target=path.join(output,relative);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,file.bytes);
  notices.push({path:relative,sha256:file.sha256,source:file.url,commit:file.commit,crateCommit:file.crateCommit,kind:file.kind});
 }
 const sourceArchives=[];
 const supplementIndex=JSON.parse(fs.readFileSync(path.join(client,'licenses/upstream/index.json'),'utf8'));
 if(supplementIndex.some(item=>item.name===pkg.name&&item.version===pkg.version&&item.sourceArchive)){
  for(const file of supplementalSources(path.join(client,'licenses/upstream'),pkg,dir,lockedArchiveChecksum(cargoLock,pkg))){
   const relative=path.join(pkg.name+'-'+pkg.version,file.name),target=path.join(output,relative);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,file.bytes);sourceArchives.push({path:relative,sha256:file.sha256,source:file.url,crateCommit:file.crateCommit});
  }
 }
 records.push({name:pkg.name,version:pkg.version,license:pkg.license,authors:pkg.authors,repository:pkg.repository,
  source:pkg.source?.startsWith('registry+')?`https://crates.io/api/v1/crates/${pkg.name}/${pkg.version}/download`:null,notices,sourceArchives});
}
const missing=records.filter(pkg=>!pkg.license||!pkg.notices.some(notice=>notice.kind!=='notice')).map(({name,version})=>({name,version}));
fs.writeFileSync(path.join(output,'INDEX.json'),JSON.stringify({target:'aarch64-apple-darwin',records,missingLicenseTexts:missing},null,2)+'\n');
fs.writeFileSync(path.join(output,'README.txt'),'Native package license declarations and available copyright/license/notice files. Source links identify the exact published crate version. INDEX.json lists any missing texts that still require review before release. Source archives listed in INDEX.json are unmodified locked packages, supplied beside their license texts. Later maintainer notice commits are recorded separately from crate commits. SDK licensing discussions remain included as notices and do not substitute for license text. This inventory does not classify or waive license obligations.\n');
console.log(`Native notice inventory: ${records.length} packages; ${missing.length} require additional license-text review.`);
