// Internal status reads only: clients never choose a protocol command, target or runtime identity.
import type {Cdp,CdpSession} from './cdp.ts';
import type {ResourceTarget} from './owned-resource-request.ts';
import type {ExtensionActionTab} from './owned-extension-actions.ts';
import {HttpError} from '../auth.ts';
declare const chrome:any;
export interface ExtensionBadgeTab extends ExtensionActionTab {s:Pick<CdpSession,'send'>;loaderId:string;url:string;navigating:boolean;}
export interface OwnedExtensionBadge {text:string;color?:string;title?:string;}
function script(id:string,windowId:number):string{
 return `(${function(id:string,windowId:number){
  return (async()=>{
   if(location.protocol!=='chrome-extension:'||location.host!==id||location.pathname!=='/manifest.json'||chrome.runtime.id!==id)throw Error('Unexpected extension context');
   const tabs=await new Promise<any[]>((resolve,reject)=>chrome.tabs.query({active:true,windowId},(value:any[])=>{if(chrome.runtime.lastError)reject(Error('The selected tab could not be confirmed'));else resolve(value);}));
   if(tabs.length!==1||tabs[0].incognito||!Number.isSafeInteger(tabs[0].id)||tabs[0].id<0||tabs[0].windowId!==windowId)throw Error('The selected tab could not be confirmed');
   const api=chrome.action??chrome.browserAction??chrome.pageAction;
   if(!api)throw Error('The extension has no action');
   const get=(name:string,fallback:unknown)=>typeof api[name]!=='function'?Promise.resolve(fallback):new Promise((resolve,reject)=>api[name]({tabId:tabs[0].id},(value:unknown)=>{if(chrome.runtime.lastError)reject(Error('The extension status is unavailable'));else resolve(value);}));
   const [text,color,title]=await Promise.all([get('getBadgeText',''),get('getBadgeBackgroundColor',[0,0,0,0]),get('getTitle','')]);
   return {id,windowId,tabId:tabs[0].id,text:typeof text==='string'?text.slice(0,12):null,color:Array.isArray(color)&&color.length===4?color:null,title:typeof title==='string'?title.slice(0,200):null};
  })();
 }.toString()})(${JSON.stringify(id)},${windowId})`;
}
export class OwnedExtensionBadges {
 private pending:Promise<unknown>=Promise.resolve();
 private queued=0;
 constructor(private cdp:Pick<Cdp,'send'>,private open:()=>Promise<ResourceTarget>,private owns:(tab:ExtensionBadgeTab)=>boolean,private approved:(id:string)=>boolean){}
 read(id:string,tab:ExtensionBadgeTab):Promise<OwnedExtensionBadge>{
  if(this.queued>=2)return Promise.reject(new HttpError(429,'Extension status is busy'));
  this.queued++;
  const targetId=tab.targetId,page=tab.s,loader=tab.loaderId,url=tab.url;
  const check=()=>{
   if(!/^[a-p]{32}$/.test(id)||!this.approved(id))throw new HttpError(409,'Review this extension before using it');
   if(tab.closed||tab.incognito||tab.asleep||tab.navigating||tab.targetId!==targetId||tab.s!==page||tab.loaderId!==loader||tab.url!==url||!this.owns(tab))throw new HttpError(409,'The selected browser page changed');
  };
  const run=async()=>{
   check();const deadline=Date.now()+5000;
   const remaining=()=>{check();const ms=deadline-Date.now();if(ms<=0)throw new HttpError(409,'The extension status could not be confirmed');return Math.min(ms,1000);};
   const visible=async()=>{
    const tree=await page.send('Page.getFrameTree',{},remaining());check();const frame=tree.frameTree?.frame?.id;if(typeof frame!=='string'||!frame)throw new HttpError(409,'The selected browser page changed');
    const world=await page.send('Page.createIsolatedWorld',{frameId:frame,worldName:'hydor-extension-status',grantUniveralAccess:false},remaining());check();if(!Number.isSafeInteger(world.executionContextId))throw new HttpError(409,'The selected browser page changed');
    const result=await page.send('Runtime.evaluate',{contextId:world.executionContextId,expression:'document.visibilityState === "visible"',returnByValue:true,timeout:remaining()},remaining());check();
    if(result.exceptionDetails||result.result?.value!==true)throw new HttpError(409,'Select this browser tab before reading its extension status');
   };
   await visible();
   const window=await this.cdp.send('Browser.getWindowForTarget',{targetId},undefined,remaining());check();if(!Number.isSafeInteger(window.windowId)||window.windowId<0)throw new HttpError(409,'The selected browser window changed');
   let badge:OwnedExtensionBadge;
   const context=await this.open();
   try{
    check();const navigation=await context.send('Page.navigate',{url:`chrome-extension://${id}/manifest.json`},remaining());check();if(navigation.errorText)throw new HttpError(409,'The extension status is unavailable');
    let value:any;
    for(let attempt=0;attempt<20;attempt++){
     const result=await context.send('Runtime.evaluate',{expression:script(id,window.windowId),awaitPromise:true,returnByValue:true,timeout:remaining()},remaining());check();
     if(!result.exceptionDetails&&result.result?.value){value=result.result.value;break;}
     await new Promise(resolve=>setTimeout(resolve,20));
    }
    if(!value||value.id!==id||value.windowId!==window.windowId||!Number.isSafeInteger(value.tabId)||value.tabId<0||typeof value.text!=='string'||typeof value.title!=='string'||!Array.isArray(value.color)||value.color.length!==4||!value.color.every((n:unknown)=>Number.isInteger(n)&&Number(n)>=0&&Number(n)<=255))throw new HttpError(409,'The extension status could not be confirmed');
    const [r,g,b,a]=value.color as number[];
    badge={text:value.text.slice(0,12),color:`rgba(${r},${g},${b},${Math.round(a/255*10000)/10000})`,title:value.title.slice(0,200)};
   }finally{await context.close();}
   await visible();check();return badge;
  };
  const result=this.pending.then(run,run).finally(()=>{this.queued--;});this.pending=result.catch(()=>{});return result;
 }
}
