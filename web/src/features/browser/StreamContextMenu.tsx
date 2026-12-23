// Shared streamed-page menu. Electron's native-page menu remains in PageView.
import {useEffect,useState} from 'react';
import {deliverStreamPageCommand} from './stream-page-commands';
import type {BrowserReadingCommand,BrowserContextAction,BrowserPageContext} from '@shared/browser-context';
import {post} from '../../lib/api';
import {toastError} from '../../lib/store';
import {ContextMenu,type ContextMenuAt,type MenuEntry,type MenuAction} from '../pages/common/menus';
import {bpath,loadBrowser} from './store';
export interface StreamMenuPoint extends ContextMenuAt {px:number;py:number;}
export function StreamContextMenu({k,target,point,onClose}:{k:string;target:string;point:StreamMenuPoint;onClose:()=>void}){
 const [menu,setMenu]=useState<{token:string;context:BrowserPageContext}|null>(null);
 useEffect(()=>{let alive=true;void post<{token:string;context:BrowserPageContext}>(bpath(k,'/context'),{op:'prepare',target,x:point.px,y:point.py,keyboard:point.keyed===true}).then(value=>{if(alive)setMenu(value);},error=>{if(alive){toastError(error);onClose();}});return()=>{alive=false;};},[k,target,point]);
 const pick=(action:BrowserContextAction)=>{
  if(!menu)return;
  if(action==='paste'){
   try{void navigator.clipboard.readText().then(text=>{if(!text)throw Error('There is nothing to paste');return post(bpath(k,'/context'),{op:'pick',target,token:menu.token,action,text});}).then(()=>loadBrowser(k)).catch(toastError);}catch(error){toastError(error);}return;
  }
  if(action==='cut'){
   const ticket=post<{text:string;cutToken:string}>(bpath(k,'/context'),{op:'pick',target,token:menu.token,action});
   const text=ticket.then(value=>new Blob([value.text],{type:'text/plain'}));void text.catch(()=>{});
   const cancel=(error:unknown)=>{toastError(error);void ticket.then(value=>post(bpath(k,'/context'),{op:'cut-cancel',target,token:value.cutToken})).catch(()=>{});};
   try{
    const written=typeof ClipboardItem!=='undefined'&&navigator.clipboard?.write?navigator.clipboard.write([new ClipboardItem({'text/plain':text})]):ticket.then(value=>navigator.clipboard.writeText(value.text));
    void written.then(()=>ticket).then(value=>post(bpath(k,'/context'),{op:'cut-commit',target,token:value.cutToken})).then(()=>loadBrowser(k)).catch(cancel);
   }catch(error){cancel(error);}return;
  }
  const result=post<{text?:string;command?:BrowserReadingCommand}>(bpath(k,'/context'),{op:'pick',target,token:menu.token,action});
  // WebKit requires clipboard permission to begin during this actual menu press, before the network reply.
  if(action.startsWith('copy')){
   const text=result.then(value=>{if(typeof value.text!=='string')throw Error('There is nothing to copy here');return new Blob([value.text],{type:'text/plain'});});
   void text.catch(()=>{});
   try{
   if(typeof ClipboardItem!=='undefined'&&navigator.clipboard?.write){
    void navigator.clipboard.write([new ClipboardItem({'text/plain':text})]).catch(toastError);
   }else void result.then(value=>navigator.clipboard.writeText(value.text??'')).catch(toastError);
   }catch(error){toastError(error);}
  }else void result.then(async value=>{if(value.command)await deliverStreamPageCommand(value.command);else await loadBrowser(k);}).catch(toastError);
 };
 const item=(label:string,action:BrowserContextAction,disabled=false):MenuAction=>({label,disabled,run:()=>pick(action)});
 const items:MenuEntry[]=menu?[
  ...(menu.context.link?[item('Open link in new tab','open-link'),item('Copy link address','copy-link'),'-' as const]:[]),
  ...(menu.context.image?[item('Open image in new tab','open-image'),item('Copy image address','copy-image-address'),'-' as const]:[]),
  ...(menu.context.media?[
   item(menu.context.media.paused?'Play':'Pause',menu.context.media.paused?'media-play':'media-pause',menu.context.media.error),
   item(menu.context.media.muted?'Unmute':'Mute',menu.context.media.muted?'media-unmute':'media-mute'),
   {...item('Loop','media-loop'),checked:menu.context.media.loop},{...item('Show controls','media-controls'),checked:menu.context.media.controls},'-' as const,
  ]:[]),
  ...(menu.context.editing?[
   item('Undo','undo',!menu.context.editing.writable),item('Redo','redo',!menu.context.editing.writable),
   item('Cut','cut',!menu.context.editing.copy||!menu.context.editing.writable),item('Copy','copy',!menu.context.editing.copy),item('Paste','paste',!menu.context.editing.writable),item('Select all','select-all'),'-' as const,
  ]:[]),
  ...(!menu.context.editing&&menu.context.selection?[item('Copy','copy'),...(menu.context.personal?[...(!menu.context.personal.private?[item(`Ask an agent about “${menu.context.selection.slice(0,80)}”`,'ask-selection')]:[]),item(`Translate “${menu.context.selection.slice(0,80)}”`,'translate-selection')]:[]),'-' as const]:[]),
  ...(menu.context.personal?[item('Bookmark this page','bookmark'),item('Read this page later','read-later'),'-' as const]:[]),
  item('Back','back',!menu.context.back),item('Forward','forward',!menu.context.forward),item('Reload','reload'),
 ]:[];
 return <div onKeyDown={e=>e.stopPropagation()} onKeyUp={e=>e.stopPropagation()} onPaste={e=>e.stopPropagation()}><ContextMenu at={menu?point:null} items={items} onClose={onClose}/></div>;
}
