// Backend-only review material. Never return snapshot paths or identity keys through a public response.
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {HttpError} from '../auth.ts';
interface Limits {bytes:number;files:number;depth:number;milliseconds:number;}
const DEFAULTS:Limits={bytes:500*1024*1024,files:20_000,depth:64,milliseconds:30_000};
export interface ExtensionSnapshot {
  id:string;runtimeId:string;dir:string;hash:string;key:string;identityChanged:boolean;
  manifest:Record<string,any>;bytes:number;files:number;
}
export type ExtensionSnapshotRecord=Omit<ExtensionSnapshot,'manifest'>;
export function snapshotRecord({manifest:_manifest,...record}:ExtensionSnapshot):ExtensionSnapshotRecord{return record;}
interface Source {id:string;dir:string;source:'store'|'folder'|'import';}
const idFor=(key:Buffer)=>[...crypto.createHash('sha256').update(key).digest().subarray(0,16)].flatMap(byte=>[byte>>4,byte&15]).map(n=>String.fromCharCode(97+n)).join('');
const failed=()=>new HttpError(400,'The extension files changed or cannot be safely copied');
async function privateDirectory(dir:string){
  const stat=await fsp.lstat(dir);
  if(!stat.isDirectory()||stat.isSymbolicLink()||(stat.mode&0o077)!==0||stat.uid!==process.getuid?.()||await fsp.realpath(dir)!==dir)throw failed();
}
async function identity(value?:unknown):Promise<Buffer>{
  if(value!==undefined){
    if(typeof value!=='string'||value.length>14_000)throw failed();
    const bytes=Buffer.from(value.replace(/\s+/g,''),'base64');
    try{if(!bytes.length||!crypto.createPublicKey({key:bytes,format:'der',type:'spki'}).export({format:'der',type:'spki'}).equals(bytes))throw failed();}
    catch{throw failed();}return bytes;
  }
  return new Promise((resolve,reject)=>crypto.generateKeyPair('rsa',{modulusLength:2048},(error,key)=>error?reject(error):resolve(key.export({format:'der',type:'spki'}))));
}
export class OwnedExtensionSnapshots {
  private active=0;
  private root:string;
  private limits:Limits;
  constructor(root:string,limits:Partial<Limits>={}){
    if(!path.isAbsolute(root))throw failed();this.root=path.resolve(root);
    this.limits={...DEFAULTS};for(const name of Object.keys(DEFAULTS) as (keyof Limits)[]){const value=limits[name];if(value!==undefined){if(!Number.isSafeInteger(value)||value<1)throw failed();this.limits[name]=Math.min(DEFAULTS[name],value);}}
  }
  private async ready(){
    await fsp.mkdir(this.root,{recursive:true,mode:0o700});const stat=await fsp.lstat(this.root);
    if(!stat.isDirectory()||stat.isSymbolicLink()||(stat.mode&0o077)!==0||stat.uid!==process.getuid?.())throw failed();
    this.root=await fsp.realpath(this.root);await privateDirectory(this.root);
  }
  private directory(dir:string){if(path.dirname(dir)!==this.root||!/^snapshot-[a-f0-9-]{36}$/.test(path.basename(dir)))throw failed();return dir;}
  private async tree(root:string,destination?:string){
    const deadline=performance.now()+this.limits.milliseconds,hash=crypto.createHash('sha256');let bytes=0,files=0,entries=0;
    const check=()=>{if(performance.now()>deadline)throw failed();};
    const walk=async(relative:string,depth:number)=>{
      check();if(depth>this.limits.depth)throw failed();
      const dir=path.join(root,relative),names:string[]=[];
      const listing=await fsp.opendir(dir);
      for await(const item of listing){check();if(++entries>this.limits.files)throw failed();names.push(item.name);}
      for(const name of names.sort()){
        check();const rel=path.join(relative,name),from=path.join(root,rel),stat=await fsp.lstat(from);
        if(stat.isSymbolicLink()||await fsp.realpath(from)!==from)throw failed();
        if(stat.isDirectory()){
          if(destination)await fsp.mkdir(path.join(destination,rel),{mode:0o700});else await privateDirectory(from);
          hash.update('D'+JSON.stringify(rel)+'\n');await walk(rel,depth+1);continue;
        }
        if(!stat.isFile()||stat.size>this.limits.bytes-bytes)throw failed();
        if(!destination&&((stat.mode&0o077)!==0||stat.uid!==process.getuid?.()))throw failed();
        const input=await fsp.open(from,fs.constants.O_RDONLY|fs.constants.O_NONBLOCK|fs.constants.O_NOFOLLOW);let output:fsp.FileHandle|undefined;
        try{
          const before=await input.stat();if(!before.isFile()||before.size!==stat.size||before.ino!==stat.ino||before.dev!==stat.dev)throw failed();
          if(destination)output=await fsp.open(path.join(destination,rel),'wx',0o600);
          const content=crypto.createHash('sha256'),buffer=Buffer.alloc(64*1024);let read=0;
          while(read<before.size){check();const got=await input.read(buffer,0,Math.min(buffer.length,before.size-read),read);if(!got.bytesRead)throw failed();const chunk=buffer.subarray(0,got.bytesRead);content.update(chunk);
            if(output){let written=0;while(written<chunk.length){const part=await output.write(chunk,written,chunk.length-written);if(!part.bytesWritten)throw failed();written+=part.bytesWritten;}}
            read+=got.bytesRead;
          }
          const after=await input.stat();if(after.size!==before.size||after.mtimeMs!==before.mtimeMs||await fsp.realpath(from)!==from)throw failed();
          bytes+=read;files++;hash.update('F'+JSON.stringify([rel,read,content.digest('hex')])+'\n');
        }finally{try{await output?.close();}finally{await input.close();}}
      }
    };
    await walk('',0);return {hash:hash.digest('hex'),bytes,files};
  }
  async prepare(source:Source,previousIdentity?:string):Promise<ExtensionSnapshot>{
    if(!/^[a-p]{32}$/.test(source.id)||!['store','folder','import'].includes(source.source))throw failed();if(this.active>=2)throw new HttpError(429,'Extension review is busy');this.active++;
    let dir:string|undefined;
    try{
      await this.ready();const origin=await fsp.realpath(source.dir);const stat=await fsp.lstat(origin);if(!stat.isDirectory()||origin===this.root||origin.startsWith(this.root+path.sep)||this.root.startsWith(origin+path.sep))throw failed();
      dir=path.join(this.root,'snapshot-'+crypto.randomUUID());await fsp.mkdir(dir,{mode:0o700});await this.tree(origin,dir);
      const manifestFile=path.join(dir,'manifest.json');if((await fsp.stat(manifestFile)).size>1024*1024)throw failed();
      let manifest:any;try{manifest=JSON.parse((await fsp.readFile(manifestFile,'utf8')).replace(/^\uFEFF/,''));}catch{throw failed();}
      if(!manifest||typeof manifest!=='object'||Array.isArray(manifest)||typeof manifest.name!=='string'||!manifest.name.trim()||typeof manifest.version!=='string'||!manifest.version.trim()||manifest.manifest_version!==3)throw new HttpError(400,'This extension needs a supported Manifest V3 version');
      if(source.source==='store'&&typeof manifest.key!=='string')throw failed();
      const key=await identity(manifest.key===undefined?previousIdentity:manifest.key),runtimeId=idFor(key);
      if(source.source==='store'&&(typeof manifest.key!=='string'||runtimeId!==source.id))throw failed();
      manifest.key=key.toString('base64');await fsp.writeFile(manifestFile,JSON.stringify(manifest,null,2)+'\n',{mode:0o600});
      const tree=await this.tree(dir);return {id:source.id,runtimeId,dir,...tree,key:manifest.key,identityChanged:runtimeId!==source.id,manifest};
    }catch(error){if(dir)await fsp.rm(dir,{recursive:true,force:true});throw error;}
    finally{this.active--;}
  }
  async recover(record:ExtensionSnapshotRecord):Promise<ExtensionSnapshot>{
    await this.ready();const dir=this.directory(record.dir);await privateDirectory(dir);
    const changed=()=>new HttpError(409,'The approved extension changed; review it again');
    if(!/^[a-f0-9]{64}$/.test(record.hash)||!/^[a-p]{32}$/.test(record.id)||!/^[a-p]{32}$/.test(record.runtimeId))throw changed();
    const tree=await this.tree(dir);if(tree.hash!==record.hash||tree.bytes!==record.bytes||tree.files!==record.files)throw changed();
    const file=path.join(dir,'manifest.json');if((await fsp.stat(file)).size>1024*1024)throw changed();
    let manifest:any;try{manifest=JSON.parse(await fsp.readFile(file,'utf8'));}catch{throw changed();}
    if(!manifest||typeof manifest.key!=='string'||manifest.manifest_version!==3)throw changed();
    const key=await identity(manifest.key);
    if(key.toString('base64')!==record.key||idFor(key)!==record.runtimeId||record.identityChanged!==(record.runtimeId!==record.id))throw changed();
    return {...record,manifest};
  }
  async verify(snapshot:ExtensionSnapshot):Promise<void>{
    const actual=await this.recover(snapshotRecord(snapshot));
    if(JSON.stringify(actual.manifest)!==JSON.stringify(snapshot.manifest))throw new HttpError(409,'The approved extension changed; review it again');
  }
  async remove(snapshot:Pick<ExtensionSnapshot,'dir'>):Promise<void>{await this.ready();const dir=this.directory(snapshot.dir);await privateDirectory(dir);await fsp.rm(dir,{recursive:true,force:true});}
}
