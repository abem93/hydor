// One-use, document-fenced context menus; no caller-supplied script or destination.
import type {captureFieldLease} from './page-field-lease.ts';
import crypto from 'node:crypto';
import {HttpError} from '../auth.ts';
import type {BrowserPageContext,BrowserContextAction} from '../../shared/browser-context.ts';
export const CONTEXT_ACTIONS:readonly BrowserContextAction[]=['open-link','copy-link','open-image','copy-image-address','copy','back','forward','reload','paste','select-all','undo','redo','cut'];
/** Called only in an isolated world. It reads visible context, never input values or HTML. */
export function contextScript(x:unknown,y:unknown,keyboard:unknown=false):string {
 if(typeof keyboard!=='boolean'||typeof x!=='number'||typeof y!=='number'||![x,y].every(Number.isFinite)||x<0||y<0||x>=1||y>=1)throw new HttpError(400,'Choose a point inside the browser page');
 return `(()=>{const x=${x}*innerWidth,y=${y}*innerHeight;let e=${keyboard?'document.activeElement':'document.elementFromPoint(x,y)'};for(let i=0;e?.shadowRoot&&i<32;i++){const next=e.shadowRoot.elementFromPoint(x,y);if(!next||next===e)break;e=next;}const editable=!!e?.closest('input,textarea,[contenteditable]')||!!document.activeElement?.matches('input,textarea,[contenteditable]');const link=e?.closest('a[href]');const url=u=>{if(!u)return '';try{const v=new URL(u,location.href);return /^https?:$/.test(v.protocol)&&!v.username&&!v.password&&v.href.length<=4000?v.href:'';}catch{return '';}};return {url:location.href.slice(0,4000),title:document.title.slice(0,500),link:url(link?.getAttribute('href')||''),image:e?.tagName==='IMG'?url(e.currentSrc||e.src):'',field:e===document.activeElement&&['INPUT','TEXTAREA'].includes(e?.tagName)&&typeof e.selectionStart==='number',selection:editable?'':String(getSelection()||'').slice(0,16000),position:[scrollX,scrollY,innerWidth,innerHeight]};})()`;
}
export interface ContextCapture {context:BrowserPageContext;valid:()=>Promise<void>;dispose?:()=>Promise<void>;field?:Awaited<ReturnType<typeof captureFieldLease>>;}
export async function releaseContextCapture(capture:ContextCapture){try{await capture.dispose?.();}catch{}}
interface Ticket {owner:object;tab:object;capture:ContextCapture;expires:number;timer:NodeJS.Timeout;}
export class PageContextMenus {
 private tickets=new Map<string,Ticket>();
 private cleanup=new Set<Promise<void>>();
 private release(capture:ContextCapture){const work=releaseContextCapture(capture);this.cleanup.add(work);void work.then(()=>this.cleanup.delete(work));}
 constructor(private now=()=>performance.now()){}
 private drop(id:string,release=true){const t=this.tickets.get(id);if(t){clearTimeout(t.timer);if(release)this.release(t.capture);}this.tickets.delete(id);}
 prepare(owner:object,tab:object,capture:ContextCapture){
  for(const [id,t]of this.tickets)if(this.now()>=t.expires||t.tab===tab)this.drop(id);
  if(this.tickets.size>=32){this.release(capture);throw new HttpError(429,'Close an earlier browser menu first');}
  const token=crypto.randomBytes(24).toString('hex'),timer=setTimeout(()=>this.drop(token),30000);timer.unref();this.tickets.set(token,{owner,tab,capture,expires:this.now()+30000,timer});return {token,context:capture.context};
 }
 async claim(owner:object,tab:object,token:unknown,action:unknown){
  if(typeof token!=='string'||!/^[0-9a-f]{48}$/.test(token)||typeof action!=='string'||!CONTEXT_ACTIONS.includes(action as BrowserContextAction))throw new HttpError(400,'Choose a browser menu action');
  const ticket=this.tickets.get(token);if(!ticket||ticket.owner!==owner||ticket.tab!==tab)throw new HttpError(409,'Open the browser menu again');
  this.drop(token,false);
  try{if(this.now()>=ticket.expires)throw new HttpError(409,'Open the browser menu again');
   await ticket.capture.valid();if(this.now()>=ticket.expires)throw new HttpError(409,'Open the browser menu again');return ticket.capture;
  }catch(error){await releaseContextCapture(ticket.capture);throw error;}
 }
 async close(){for(const id of this.tickets.keys())this.drop(id);await Promise.all([...this.cleanup]);}
}
