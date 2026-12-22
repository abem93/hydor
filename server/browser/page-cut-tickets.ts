// Human clipboard acknowledgements retain only bounded, short-lived field leases.
import crypto from 'node:crypto';
import {HttpError} from '../auth.ts';
interface Cut {text:string;commit:()=>Promise<unknown>;cancel:()=>Promise<void>;}
interface Ticket {owner:object;tab:object;cut:Cut;valid:()=>Promise<void>;expires:number;timer:NodeJS.Timeout;}
export class PageCutTickets{
 private tickets=new Map<string,Ticket>();private cleanup=new Set<Promise<void>>();
 constructor(private now=()=>performance.now()){}
 private release(cut:Cut){const work=Promise.resolve().then(()=>cut.cancel()).catch(()=>{});this.cleanup.add(work);void work.then(()=>this.cleanup.delete(work));return work;}
 private take(token:string){const t=this.tickets.get(token);if(t){clearTimeout(t.timer);this.tickets.delete(token);}return t;}
 async prepare(owner:object,tab:object,cut:Cut,valid:()=>Promise<void>){
  for(const [id,t]of this.tickets)if(this.now()>=t.expires){this.take(id);void this.release(t.cut);}
  if(this.tickets.size>=8||!cut.text||cut.text.length>16000){await this.release(cut);throw new HttpError(409,'Close an earlier browser cut first');}
  const token=crypto.randomBytes(24).toString('hex'),timer=setTimeout(()=>{const t=this.take(token);if(t)void this.release(t.cut);},30000);timer.unref();
  this.tickets.set(token,{owner,tab,cut,valid,expires:this.now()+30000,timer});return {text:cut.text,cutToken:token};
 }
 async finish(owner:object,tab:object,token:unknown,commit:boolean){
  if(typeof token!=='string'||!/^[0-9a-f]{48}$/.test(token))throw new HttpError(409,'Open the browser menu again');
  const t=this.tickets.get(token);if(!t||t.owner!==owner||t.tab!==tab)throw new HttpError(409,'Open the browser menu again');this.take(token);
  try{if(!commit)return {cancelled:true};if(this.now()>=t.expires)throw new HttpError(409,'Open the browser menu again');await t.valid();if(this.now()>=t.expires)throw new HttpError(409,'Open the browser menu again');await t.cut.commit();return {cut:true};}finally{await this.release(t.cut);}
 }
 async close(){for(const id of this.tickets.keys()){const t=this.take(id)!;void this.release(t.cut);}await Promise.all([...this.cleanup]);}
}
