// Shared streamed-page menu. Electron's native-page menu remains in PageView.
import {useEffect,useState} from 'react';
import type {BrowserContextAction,BrowserPageContext} from '@shared/browser-context';
import {post} from '../../lib/api';
import {toastError} from '../../lib/store';
import {ContextMenu,type ContextMenuAt,type MenuEntry} from '../pages/common/menus';
import {bpath,loadBrowser} from './store';
export interface StreamMenuPoint extends ContextMenuAt {px:number;py:number;}
export function StreamContextMenu({k,target,point,onClose}:{k:string;target:string;point:StreamMenuPoint;onClose:()=>void}){
 const [menu,setMenu]=useState<{token:string;context:BrowserPageContext}|null>(null);
 useEffect(()=>{let alive=true;void post<{token:string;context:BrowserPageContext}>(bpath(k,'/context'),{op:'prepare',target,x:point.px,y:point.py,keyboard:point.keyed===true}).then(value=>{if(alive)setMenu(value);},error=>{if(alive){toastError(error);onClose();}});return()=>{alive=false;};},[k,target,point]);
 const pick=(action:BrowserContextAction)=>{
  if(!menu)return;
  const result=post<{text?:string}>(bpath(k,'/context'),{op:'pick',target,token:menu.token,action});
  // WebKit requires clipboard permission to begin during this actual menu press, before the network reply.
  if(action.startsWith('copy')){
   const text=result.then(value=>{if(typeof value.text!=='string')throw Error('There is nothing to copy here');return new Blob([value.text],{type:'text/plain'});});
   void text.catch(()=>{});
   try{
   if(typeof ClipboardItem!=='undefined'&&navigator.clipboard?.write){
    void navigator.clipboard.write([new ClipboardItem({'text/plain':text})]).catch(toastError);
   }else void result.then(value=>navigator.clipboard.writeText(value.text??'')).catch(toastError);
   }catch(error){toastError(error);}
  }else void result.then(()=>loadBrowser(k)).catch(toastError);
 };
 const item=(label:string,action:BrowserContextAction,disabled=false):MenuEntry=>({label,disabled,run:()=>pick(action)});
 const items:MenuEntry[]=menu?[
  ...(menu.context.link?[item('Open link in new tab','open-link'),item('Copy link address','copy-link'),'-' as const]:[]),
  ...(menu.context.image?[item('Open image in new tab','open-image'),item('Copy image address','copy-image-address'),'-' as const]:[]),
  ...(menu.context.selection?[item('Copy','copy'),'-' as const]:[]),
  item('Back','back',!menu.context.back),item('Forward','forward',!menu.context.forward),item('Reload','reload'),
 ]:[];
 return <div onKeyDown={e=>e.stopPropagation()} onKeyUp={e=>e.stopPropagation()} onPaste={e=>e.stopPropagation()}><ContextMenu at={menu?point:null} items={items} onClose={onClose}/></div>;
}
