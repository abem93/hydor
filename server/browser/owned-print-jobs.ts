// Private, short-lived page snapshots for the native print dialog; never a public file API.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {HttpError} from '../auth.ts';
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const MAX=32*1024*1024,TTL=90_000;
interface Capture {bytes:Buffer;title:string;valid:()=>void;}
interface Job {valid:()=>void;timer:NodeJS.Timeout;expires:number;deadline:number;}
export class OwnedPrintJobs {
  private jobs=new Map<string,Job>();
  private preparing:string|undefined;
  private cancelled=false;
  private closed=false;
  constructor(private root:string,private capture:(target:string)=>Promise<Capture>,private now=Date.now){}
  private directory(){
    try{fs.mkdirSync(this.root,{mode:0o700});}catch(error){if((error as NodeJS.ErrnoException).code!=='EEXIST')throw error;}
    const stat=fs.lstatSync(this.root);
    if(!stat.isDirectory()||stat.isSymbolicLink()||(stat.mode&0o077)!==0||typeof process.getuid==='function'&&stat.uid!==process.getuid())throw new HttpError(409,'The private print folder is not available');
    return stat;
  }
  private remove(id:string){
    const job=this.jobs.get(id);if(job){clearTimeout(job.timer);this.jobs.delete(id);}
    if(!UUID.test(id))return;
    this.directory();const dir=path.join(this.root,id);
    let stat:fs.Stats;try{stat=fs.lstatSync(dir);}catch(error){if((error as NodeJS.ErrnoException).code==='ENOENT')return;throw error;}
    if(!stat.isDirectory()||stat.isSymbolicLink()||(stat.mode&0o077)!==0||typeof process.getuid==='function'&&stat.uid!==process.getuid())return;
    const names=fs.readdirSync(dir);if(names.some(name=>!['page.pdf','job.json'].includes(name)))return;
    for(const name of names){const file=path.join(dir,name),s=fs.lstatSync(file);if(!s.isFile()||s.isSymbolicLink()||s.nlink!==1||(s.mode&0o077)!==0||typeof process.getuid==='function'&&s.uid!==process.getuid())return;}
    for(const name of names)fs.unlinkSync(path.join(dir,name));fs.rmdirSync(dir);
  }
  private sweep(){
    this.directory();const listing=fs.opendirSync(this.root);let entries=0;
    try{for(;;){const entry=listing.readSync();if(!entry)break;if(++entries>64)throw new HttpError(429,'The private print folder needs cleanup');
      if(!UUID.test(entry.name)||!entry.isDirectory()||this.jobs.has(entry.name))continue;
      const dir=path.join(this.root,entry.name);let meta:fs.Stats;try{meta=fs.lstatSync(path.join(dir,'job.json'));}catch{continue;}
      if(!meta.isFile()||meta.isSymbolicLink()||meta.size>1024||meta.nlink!==1||(meta.mode&0o077)!==0)continue;
      let record;try{record=JSON.parse(fs.readFileSync(path.join(dir,'job.json'),'utf8'));}catch{continue;}
      if(record&&typeof record==='object'&&record.schema===1&&record.id===entry.name&&Number.isSafeInteger(record.expires)&&record.expires<=this.now())this.remove(entry.name);
    }}finally{listing.closeSync();}
  }
  async prepare(id:unknown,target:unknown){
    if(typeof id!=='string'||!UUID.test(id)||typeof target!=='string'||!/^[a-zA-Z0-9-]{1,128}$/.test(target))throw new HttpError(400,'Choose an open browser tab to print');
    if(this.closed||this.preparing||this.jobs.size)throw new HttpError(409,'A page is already being prepared for printing');
    this.preparing=id;this.cancelled=false;let made=false;
    try{
      this.sweep();const value=await this.capture(target);value.valid();
      if(this.closed||this.cancelled)throw new HttpError(409,'The print request is no longer available');
      if(!Buffer.isBuffer(value.bytes)||value.bytes.length<8||value.bytes.length>MAX||value.bytes.subarray(0,5).toString()!=='%PDF-'||!value.bytes.subarray(-1024).includes(Buffer.from('%%EOF')))throw new HttpError(502,'The browser returned an invalid printable PDF');
      this.directory();const dir=path.join(this.root,id);fs.mkdirSync(dir,{mode:0o700});made=true;
      const expires=this.now()+TTL;fs.writeFileSync(path.join(dir,'job.json'),JSON.stringify({schema:1,id,expires}),{flag:'wx',mode:0o600});
      fs.writeFileSync(path.join(dir,'page.pdf'),value.bytes,{flag:'wx',mode:0o600});
      value.valid();const timer=setTimeout(()=>{try{this.remove(id);}catch{}},TTL);timer.unref();this.jobs.set(id,{valid:value.valid,timer,expires,deadline:performance.now()+TTL});
      return {job:id,bytes:value.bytes.length,sha256:crypto.createHash('sha256').update(value.bytes).digest('hex'),title:Array.from(Buffer.from(value.title,'utf8').toString('utf8')).slice(0,256).join('')};
    }catch(error){if(made)try{this.remove(id);}catch{}throw error;}
    finally{this.preparing=undefined;this.cancelled=false;}
  }
  claim(id:unknown){
    if(typeof id!=='string'||!UUID.test(id))throw new HttpError(400,'The print request is no longer available');
    const job=this.jobs.get(id);if(!job||this.closed)throw new HttpError(409,'The print request is no longer available');
    try{if(this.now()>=job.expires||performance.now()>=job.deadline)throw new HttpError(409,'The print request expired');job.valid();return {ready:true};}finally{this.remove(id);}
  }
  cancel(id:unknown){if(typeof id!=='string'||!UUID.test(id))throw new HttpError(400,'The print request is no longer available');if(this.preparing===id)this.cancelled=true;if(this.jobs.has(id))this.remove(id);return {removed:true};}
  close(){this.closed=true;for(const id of this.jobs.keys())try{this.remove(id);}catch{}}
}
