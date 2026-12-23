// Personal-browser actions reuse the existing UI workflows; this never starts a model or reads a file.
import type {BrowserPageContext,BrowserPersonalContext,BrowserReadingCommand} from '../../shared/browser-context.ts';
import {HttpError} from '../auth.ts';
export const READING_ACTIONS=['bookmark','read-later','ask-selection','translate-selection'] as const;
export function personalPage(url:string,title:string,privateTab:boolean,loadedAt:number):BrowserPersonalContext|undefined{
 try{const u=new URL(url);if(!['http:','https:'].includes(u.protocol)||u.username||u.password||url.length>4000||!Number.isSafeInteger(loadedAt)||loadedAt<=0)return;}catch{return;}
 return {url,title:title.slice(0,500),private:privateTab,loadedAt};
}
export function pageReadingCommand(context:BrowserPageContext,action:unknown,target:string):BrowserReadingCommand{
 const page=context.personal;
 if(!page||!personalPage(page.url,page.title,page.private,page.loadedAt)||typeof target!=='string'||!target||target.length>200)throw new HttpError(409,'Your own browser is in the desktop app');
 const source={target,url:page.url,loadedAt:page.loadedAt};
 if(action==='bookmark')return {...source,cmd:'bookmark',title:page.title};
 if(action==='read-later')return {...source,cmd:'later',title:page.title};
 if(!READING_ACTIONS.includes(action as typeof READING_ACTIONS[number]))throw new HttpError(400,'Choose a browser menu action');
 if((action==='ask-selection'&&page.private)||context.editing||!context.selection.trim())throw new HttpError(409,'The browser page changed; open its menu again');
 const text=context.selection.slice(0,action==='ask-selection'?4000:5000);
 return action==='ask-selection'?{...source,cmd:'ask',text}:{...source,cmd:'translate-text',text};
}
