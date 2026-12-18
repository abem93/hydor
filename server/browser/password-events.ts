import type {Tab} from './tab.ts';
export type FormEvent = {kind:'fields';document:string;origin:string;main:boolean;password:boolean;signup:boolean} |
  {kind:'submit';document:string;origin:string;main:boolean;url:string;username:string;password:string} |
  {kind:'username';document:string;origin:string;main:boolean;username:string} |
  {kind:'gone';document:string;origin:string;main:boolean} | {kind:'closed'};
let receive:((tab:Tab,event:FormEvent)=>void)|undefined;
export function onPasswordEvent(fn:(tab:Tab,event:FormEvent)=>void){receive=fn;return()=>{if(receive===fn)receive=undefined;};}
/** Private in-process delivery only: never broadcast these events to a web socket or HTTP response. */
export function passwordEvent(tab:Tab,event:FormEvent){receive?.(tab,event);}
