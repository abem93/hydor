// Reviewed, pinned notices omitted from published crates. Packaging never uses the network.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
function entry(directory,pkg,crateDirectory){
 const index=JSON.parse(fs.readFileSync(path.join(directory,'index.json'),'utf8'));
 const matches=index.filter(item=>item.name===pkg.name&&item.version===pkg.version);
 if(!matches.length)return null;
 if(matches.length!==1)throw Error('Duplicate supplemental native license identity');
 const item=matches[0],vcs=JSON.parse(fs.readFileSync(path.join(crateDirectory,'.cargo_vcs_info.json'),'utf8'));
 if(!/^[a-f0-9]{40}$/.test(item.commit)||vcs.git?.sha1!==item.commit)throw Error('Supplemental native license commit mismatch');
 if(item.license&&item.license!==pkg.license)throw Error('Supplemental native license declaration mismatch');
 return {item,root:fs.realpathSync(directory),prefix:`${pkg.name}-${pkg.version}/`};
}
function contents(record,file,archive=false){
 const {root,prefix}=record;
 if(typeof file.path!=='string'||!file.path.startsWith(prefix)||file.path.slice(prefix.length).includes('/')||file.path.includes('\\')||!(archive?path.basename(file.path)==='SOURCE.crate':/^LICENSE(?:[._-][A-Za-z0-9.-]+)?$/.test(path.basename(file.path))))throw Error('Invalid supplemental native license path');
 const location=fs.realpathSync(path.join(root,file.path)),info=fs.statSync(location);
 if(!location.startsWith(root+path.sep)||!info.isFile()||info.size>(archive?16:4)*1024*1024)throw Error('Supplemental native license escaped its directory');
 const bytes=fs.readFileSync(location),sha256=crypto.createHash('sha256').update(bytes).digest('hex');
 if(sha256!==file.sha256)throw Error('Supplemental native license checksum mismatch');
 return {name:path.basename(file.path),bytes,sha256};
}
export function supplementalNotices(directory,pkg,crateDirectory){
 const record=entry(directory,pkg,crateDirectory);if(!record)return [];
 if(!Array.isArray(record.item.files))throw Error('Invalid supplemental native notice list');
 return record.item.files.map(file=>{
  const url=new URL(file.url),repository=new URL(pkg.repository);
  if(url.username||url.password||url.search||url.hash)throw Error('Supplemental native license source mismatch');
  let commit;
  if(file.canonicalLicense){
   if(file.canonicalLicense!=='MPL-2.0'||pkg.license!=='MPL-2.0'||url.href!=='https://www.mozilla.org/media/MPL/2.0/index.txt')throw Error('Invalid canonical native license source');
  }else{
   commit=file.sourceCommit??record.item.commit;
   if(!/^[a-f0-9]{40}$/.test(commit))throw Error('Invalid supplemental license source commit');
   if(commit!==record.item.commit&&(typeof file.reason!=='string'||!file.reason.trim()))throw Error('A later license notice needs a review reason');
   if(repository.hostname!=='github.com'||url.protocol!=='https:'||url.hostname!=='raw.githubusercontent.com'||!url.pathname.startsWith(repository.pathname.replace(/\/$/,'')+'/'+commit+'/'))throw Error('Supplemental native license source mismatch');
  }
  const kind=file.kind??'license';if(!['license','notice'].includes(kind))throw Error('Invalid supplemental notice kind');
  return {...contents(record,file),url:file.url,commit,crateCommit:record.item.commit,kind};
 });
}
export function lockedArchiveChecksum(lock,pkg){
 const blocks=lock.split(/^\[\[package\]\]\s*$/m).filter(block=>{
  const lines=block.split('\n');return lines.includes('name = '+JSON.stringify(pkg.name))&&lines.includes('version = '+JSON.stringify(pkg.version))&&lines.includes('source = '+JSON.stringify(pkg.source));
 });
 const checksum=blocks.length===1?blocks[0].match(/^checksum = "([0-9a-f]{64})"$/m)?.[1]:undefined;
 if(!checksum)throw Error('Cannot find a unique locked crate checksum');return checksum;
}
export function supplementalSources(directory,pkg,crateDirectory,lockedChecksum){
 const record=entry(directory,pkg,crateDirectory);if(!record?.item.sourceArchive)return [];
 const file=record.item.sourceArchive;
 if(pkg.source!=='registry+https://github.com/rust-lang/crates.io-index'||file.url!==`https://crates.io/api/v1/crates/${pkg.name}/${pkg.version}/download`)throw Error('Supplemental source archive registry mismatch');
 if(!/^[0-9a-f]{64}$/.test(lockedChecksum)||file.sha256!==lockedChecksum)throw Error('Supplemental source does not match the locked crate checksum');
 return [{...contents(record,file,true),url:file.url,crateCommit:record.item.commit}];
}
