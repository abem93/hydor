import { useCallback, useEffect, useRef, useState } from 'react';
import type { BrowserFileChoice } from '@shared/browser';
import { api, ApiError } from '../../lib/api';
import { machineBase, mu } from '../../lib/machine';
import { tr } from '../../i18n/runtime';
import { bpath, loadBrowser } from './store';

export function FilePicker({k,target,choice}:{k:string;target:string;choice:BrowserFileChoice}) {
  const choose=useRef<HTMLButtonElement>(null),input=useRef<HTMLInputElement>(null),alive=useRef(true),busy=useRef(false),controller=useRef<AbortController|null>(null),ticket=useRef<string|null>(null),finishing=useRef(false);
  const [state,setState]=useState<{sending:boolean;sent:number;total:number;error:string}>({sending:false,sent:0,total:0,error:''});
  const endpoint=useRef(mu(bpath(k,'/files'))).current;
  const current=()=>alive.current && (/^\/m\/[a-z0-9-]{1,40}(?=\/|$)/.exec(location.pathname)?.[0]??'')===machineBase;
  const command=useCallback((op:string,extra:Record<string,unknown>={},signal?:AbortSignal,keepalive=false)=>api<{token?:string;piece?:number}>(endpoint,{method:'POST',base:'',body:{op,target,request:choice.id,...extra},signal,keepalive}),[endpoint,target,choice.id]);
  useEffect(()=>{
    alive.current=true;
    return()=>{alive.current=false;if(!finishing.current){controller.current?.abort();if(ticket.current)void command('cancel',{token:ticket.current},undefined,true).catch(()=>{});if(busy.current)void command('dismiss',{},undefined,true).catch(()=>{});}};
  },[command]);
  useEffect(()=>{choose.current?.focus({preventScroll:true});if(choice.directory)input.current?.setAttribute('webkitdirectory','');else input.current?.removeAttribute('webkitdirectory');},[choice.directory]);
  const dismiss=()=>{controller.current?.abort();void (ticket.current&&!finishing.current?command('cancel',{token:ticket.current},undefined,true):Promise.resolve()).catch(()=>{}).then(()=>command('dismiss')).then(()=>loadBrowser(k)).catch(error=>{if(current())setState(s=>({...s,error:error instanceof Error?error.message:String(error)}));});};
  const picked=async(files:File[])=>{
    if(!files.length||busy.current||!current())return;
    busy.current=true;const abort=new AbortController();controller.current=abort;
    const valid=()=>{if(!current()||abort.signal.aborted)throw new DOMException('File choice cancelled','AbortError');};
    const total=files.reduce((n,f)=>n+f.size,0);setState({sending:true,sent:0,total,error:''});
    try{
      valid();
      const started=await command('begin',{files:files.map(f=>({name:f.name,size:f.size,...(choice.directory?{relativePath:f.webkitRelativePath}:{})}))},abort.signal);
      if(typeof started.token!=='string'||!/^[0-9a-f]{48}$/.test(started.token)||!Number.isSafeInteger(started.piece)||started.piece!<=0||started.piece!>8*1024*1024)throw Error('The file transfer could not be started.');
      ticket.current=started.token;valid();let sent=0;
      for(let index=0;index<files.length;index++){
        const file=files[index];
        for(let offset=0;offset<file.size;offset+=started.piece!){
          valid();const end=Math.min(file.size,offset+started.piece!);
          const query=new URLSearchParams({target,request:choice.id,index:String(index),offset:String(offset)});
          const response=await fetch(endpoint+'/'+started.token+'?'+query,{method:'PUT',headers:{'content-type':'application/octet-stream'},credentials:'same-origin',signal:abort.signal,body:file.slice(offset,end)});
          let result:any;try{result=await response.json();}catch{}
          if(!response.ok)throw new ApiError(result?.error??String(response.status),response.status,result);
          valid();if(result?.received!==end)throw Error('The file transfer is out of step.');sent+=end-offset;setState(s=>({...s,sent}));
        }
      }
      valid();finishing.current=true;await command('finish',{token:started.token},abort.signal);ticket.current=null;
      if(current())await loadBrowser(k);
    }catch(error){
      if(ticket.current&&!finishing.current)void command('cancel',{token:ticket.current},undefined,true).catch(()=>{});
      if(current()&&!abort.signal.aborted)setState(s=>({...s,error:finishing.current?tr('The file choice could not be confirmed. Check the page before choosing again.'):error instanceof Error?error.message:String(error)}));
    }finally{busy.current=false;if(current())setState(s=>({...s,sending:false}));}
  };
  return <section role="group" aria-label="Files for this page" style={{maxHeight:'calc(100% - 1rem)'}} className="absolute inset-x-2 top-2 z-20 mx-auto max-w-md overflow-auto rounded-xl border border-line bg-elevated p-3 text-sm text-fg shadow-xl" onKeyDown={e=>e.stopPropagation()} onKeyUp={e=>e.stopPropagation()} onPaste={e=>e.stopPropagation()} onPointerDown={e=>e.stopPropagation()}>
    <p className="font-medium">Files for this page</p>
    <p translate="no" className="mt-1 truncate text-xs text-fg-3" title={choice.url}>{choice.url}</p>
    <input ref={input} type="file" multiple={choice.multiple||choice.directory} accept={choice.accept} aria-label={choice.directory?'Choose a folder':'Choose files'} className="hidden" onChange={e=>{const files=Array.from(e.currentTarget.files??[]);e.currentTarget.value='';void picked(files);}} />
    {state.sending&&<p role="status" className="mt-2 text-xs">{state.total?Math.min(100,Math.round(state.sent/state.total*100)):0}%</p>}
    {state.error&&<p role="alert" className="mt-2 text-xs text-red-400">{tr(state.error)}</p>}
    <div className="mt-3 flex flex-wrap gap-2">
      <button ref={choose} type="button" disabled={state.sending} className="rounded-lg bg-accent px-3 py-1.5 text-accent-fg disabled:opacity-50" onClick={()=>{if(current()){finishing.current=false;ticket.current=null;input.current?.click();}}}>{choice.directory?'Choose a folder':'Choose files'}</button>
      <button type="button" disabled={state.sending&&finishing.current} className="rounded-lg border border-line px-3 py-1.5 disabled:opacity-50" onClick={dismiss}>Cancel</button>
    </div>
  </section>;
}
