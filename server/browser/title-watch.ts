// Title notifications are signals only; the host reads the title through its own fenced page session.
import crypto from 'node:crypto';
import type {CdpSession} from './cdp.ts';
export async function watchDocumentTitle(session:Pick<CdpSession,'send'|'on'>,refresh:()=>Promise<void>):Promise<()=>void>{
  const name='hydorTitle'+crypto.randomBytes(12).toString('hex'),worldName='hydor-title-'+crypto.randomUUID();
  let live=true,timer:NodeJS.Timeout|undefined,running=false,again=false;
  const notify=()=>{
    if(!live)return;if(running){again=true;return;}if(timer)return;
    timer=setTimeout(()=>{timer=undefined;if(!live)return;running=true;void refresh().catch(()=>{}).finally(()=>{running=false;if(again){again=false;notify();}});},100);timer.unref();
  };
  const off=session.on('Runtime.bindingCalled',params=>{if(params.name===name)notify();});
  const source=`(()=>{
    if(window!==window.top||globalThis.__hydorTitleObserver)return;globalThis.__hydorTitleObserver=true;
    let last,head,root;const signal=()=>{const title=document.title;if(title!==last){last=title;try{globalThis[${JSON.stringify(name)}]('');}catch{}}};
    const titles=new MutationObserver(signal);
    const attach=()=>{if(document.head!==head){titles.disconnect();head=document.head;if(head)titles.observe(head,{childList:true,subtree:true,characterData:true});}signal();};
    const structure=new MutationObserver(()=>{if(document.documentElement!==root){root=document.documentElement;if(root)structure.observe(root,{childList:true});}attach();});
    structure.observe(document,{childList:true});if(document.documentElement){root=document.documentElement;structure.observe(root,{childList:true});}attach();
    document.addEventListener('DOMContentLoaded',attach,{once:true});
  })()`;
  let identifier:string|undefined;
  try{
    await session.send('Runtime.enable');
    await session.send('Runtime.addBinding',{name,executionContextName:worldName});
    identifier=(await session.send('Page.addScriptToEvaluateOnNewDocument',{source,worldName,runImmediately:true})).identifier;
    try{
      const tree=await session.send('Page.getFrameTree');
      const world=await session.send('Page.createIsolatedWorld',{frameId:tree.frameTree.frame.id,worldName,grantUniveralAccess:false});
      await session.send('Runtime.evaluate',{expression:source,contextId:world.executionContextId});
    }catch(error){if(!/Execution context was destroyed|Cannot find context|No frame with given id/.test((error as Error).message))throw error;}

  }catch(error){live=false;off();if(timer)clearTimeout(timer);await session.send('Runtime.removeBinding',{name}).catch(()=>{});if(identifier)await session.send('Page.removeScriptToEvaluateOnNewDocument',{identifier}).catch(()=>{});throw error;}
  return ()=>{if(!live)return;live=false;off();if(timer)clearTimeout(timer);void session.send('Runtime.removeBinding',{name}).catch(()=>{});if(identifier)void session.send('Page.removeScriptToEvaluateOnNewDocument',{identifier}).catch(()=>{});};
}
