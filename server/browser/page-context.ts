// One-use, document-fenced context menus; no caller-supplied script or destination.
import {READING_ACTIONS} from './page-reading-actions.ts';
import {MEDIA_ACTIONS,type captureMediaLease} from './page-media-lease.ts';
import type {captureFieldLease} from './page-field-lease.ts';
import crypto from 'node:crypto';
import {HttpError} from '../auth.ts';
import type {BrowserPageContext,BrowserContextAction} from '../../shared/browser-context.ts';
export const CONTEXT_ACTIONS:readonly BrowserContextAction[]=['open-link','copy-link','open-image','copy-image-address','copy','back','forward','reload','paste','select-all','undo','redo','cut',...MEDIA_ACTIONS,...READING_ACTIONS];
/** Called only in an isolated world. It reads visible context, never input values or HTML. */
export function contextScript(x:unknown,y:unknown,keyboard:unknown=false):string {
 if(typeof keyboard!=='boolean'||typeof x!=='number'||typeof y!=='number'||![x,y].every(Number.isFinite)||x<0||y<0||x>=1||y>=1)throw new HttpError(400,'Choose a point inside the browser page');
 return `(()=>{const x=${x}*innerWidth,y=${y}*innerHeight;let e=${keyboard?'document.activeElement':'document.elementFromPoint(x,y)'};for(let i=0;e?.shadowRoot&&i<32;i++){const next=${keyboard?'e.shadowRoot.activeElement':'e.shadowRoot.elementFromPoint(x,y)'};if(!next||next===e)break;e=next;}let active=document.activeElement;for(let i=0;active?.shadowRoot?.activeElement&&i<32;i++)active=active.shadowRoot.activeElement;const control=e===active&&['INPUT','TEXTAREA'].includes(e?.tagName)&&typeof e.selectionStart==='number';let root=active;if(root?.isContentEditable)while(root.parentElement?.isContentEditable)root=root.parentElement;const rich=!!active?.isContentEditable&&!!e?.isContentEditable&&root.contains(e);const editable=control||rich||!!e?.closest('input,textarea,[contenteditable]')||!!active?.matches('input,textarea')||!!active?.isContentEditable;const selection=getSelection();const selectedField=[selection?.anchorNode,selection?.focusNode].some(n=>{const el=n?.nodeType===1?n:n?.parentElement;return el?.isContentEditable||el?.closest('input,textarea,[contenteditable]');});const link=e?.closest('a[href]');const url=u=>{if(!u)return '';try{const v=new URL(u,document.baseURI);return /^https?:$/.test(v.protocol)&&!v.username&&!v.password&&v.href.length<=4000?v.href:'';}catch{return '';}};return {url:location.href.slice(0,4000),title:document.title.slice(0,500),link:url(link?.getAttribute('href')||''),image:e?.tagName==='IMG'?url(e.currentSrc||e.src):'',media:['VIDEO','AUDIO'].includes(e?.tagName),field:control||rich,selection:editable||selectedField?'':String(selection||'').slice(0,16000),position:[scrollX,scrollY,innerWidth,innerHeight]};})()`;
}
export interface ContextCapture {media?:Awaited<ReturnType<typeof captureMediaLease>>;context:BrowserPageContext;valid:()=>Promise<void>;dispose?:()=>Promise<void>;field?:Awaited<ReturnType<typeof captureFieldLease>>;}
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
