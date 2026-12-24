// Executes in the genuine hidden scratch WebKit window; all selected bytes are generated here.
(async()=>{
 if(window.__filesRunning)return;window.__filesRunning=true;
 const fixture=__FIXTURE__,assert=(ok,message)=>{if(!ok)throw Error(message);};
 const wait=async(fn,label)=>{const end=Date.now()+25000;while(Date.now()<end){window.__hydorScratchProof={done:false,waiting:label,...(window.__filesResize?{resizeWindow:window.__filesResize}:{})};const value=await fn();if(value)return value;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label);};
 const call=async(path,body,method=body===undefined?'GET':'POST')=>{const response=await fetch(path,{method,headers:{'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});assert(response.ok,path+':'+response.status);return response.json();};
 const base='/api/browser/sessions/browsing',view=async()=>(await call(base)).view;
 const activate=async id=>{await call(base+'/tab',{id});await call(base+'/watch',{target:id,w:700,h:500,viewer:'file-picker-proof'});await wait(()=>document.querySelector('[data-browser-tab="'+id+'"] img')?.naturalWidth>0,'actual streamed page '+id);};
 const click=async(id,y)=>{const current=await view(),x=100/current.viewport.w,py=y/current.viewport.h;await call(base+'/input',{target:id,events:[{t:'mouse',type:'move',x,y:py},{t:'mouse',type:'down',x,y:py,button:'left',clicks:1},{t:'mouse',type:'up',x,y:py,button:'left',clicks:1}]});};
 const group=()=>document.querySelector('[role="group"][aria-label="Files for this page"]');
 const open=async id=>{await activate(id);await click(id,40);const ready=await wait(async()=>{const tab=(await view()).tabs.find(t=>t.id===id);return tab?.fileChoice&&group()&&{choice:tab.fileChoice,card:group()};},'real file picker');assert(ready.card.closest('[data-browser-tab]')?.getAttribute('data-browser-tab')===id,'Picker belongs to requested pane');return ready;};
 const choose=async files=>{const input=group()?.querySelector('input[type="file"]');assert(input,'Actual shared file selection input');const transfer=new DataTransfer();for(const file of files)transfer.items.add(file);input.files=transfer.files;input.dispatchEvent(new Event('change',{bubbles:true}));await wait(()=>!group(),'picker completes');};
 const delivered=async(id,tag)=>wait(async()=> (await view()).tabs.some(t=>t.id===id&&t.title==='Delivered '+tag),'website received '+tag);
 const fresh=async route=>{const url=fixture.pageOrigin+route;await call('/api/browser/browsing/tabs',{url});return wait(async()=> (await view()).tabs.find(t=>t.url===url&&!t.loading&&t.loadedAt),'generated page '+route);};
 try{
  await wait(async()=>{try{return(await fetch('/api/sessions')).ok;}catch{return false;}},'automatic private sign-in');
  if(location.pathname!=='/browser'){location.href='/browser?url='+encodeURIComponent(fixture.pageOrigin+'/pick?tag=main');return;}
  const saved=sessionStorage.getItem('file-picker-completed');
  if(saved){
   const result=JSON.parse(saved);await activate(result.main);await click(result.main,115);await delivered(result.main,'reloaded');
   window.__hydorScratchProof={done:true,ok:true,...result,reload:true,cookieExposed:document.cookie.split(';').some(c=>c.trim().startsWith('wa_session='))};return;
  }
  assert(window.hydorDesktop?.browserMode==='streamed','Actual owned streamed browser');
  const main=await wait(async()=> (await view()).tabs.find(t=>t.url===fixture.pageOrigin+'/pick?tag=main'&&!t.loading&&t.loadedAt),'initial generated file page');
  const originalFetch=window.fetch,acks=[];
  window.fetch=async(...args)=>{const response=await originalFetch(...args);if(args[1]?.method==='POST'&&String(args[0]).endsWith('/files')){try{const body=JSON.parse(args[1].body);if(body.op==='finish')acks.push(response.status);}catch{}}return response;};
  await open(main.id);await choose([new File(['Generated café QA'],'résumé.txt',{type:'text/plain'}),new File([],'empty.txt',{type:'text/plain'}),new File(['x'.repeat(8*1024*1024+17)],'chunked.txt',{type:'text/plain'})]);await delivered(main.id,'main');
  const folder=await fresh('/pick?tag=folder'),folderChoice=await open(folder.id);assert(folderChoice.choice.directory,'Real directory request');assert(folderChoice.card.querySelector('input').hasAttribute('webkitdirectory'),'Shared input asks for a folder');
  const file=new File(['one'],'one.txt',{type:'text/plain'});Object.defineProperty(file,'webkitRelativePath',{value:'Generated/sub/one.txt'});await choose([file]);await delivered(folder.id,'folder');
  const iframe=await fresh('/iframe'),frameChoice=await open(iframe.id);assert(new URL(frameChoice.choice.url).hostname==='localhost','Actual requesting iframe address');await choose([new File(['frame'],'frame.txt',{type:'text/plain'})]);await delivered(iframe.id,'iframe');
  await open(main.id);group().querySelectorAll('button')[1].click();await wait(()=>!group(),'cancel picker');await click(main.id,115);await delivered(main.id,'retained');
  const stale=await fresh('/pick?tag=stale');await open(stale.id);
  let pending,release;
  window.fetch=(...args)=>{
   if(!pending&&args[1]?.method==='PUT'&&String(args[0]).includes('/files/')){
    pending={url:String(args[0]),body:args[1].body};
    return new Promise((resolve,reject)=>{release=()=>originalFetch(...args).then(resolve,reject);args[1].signal?.addEventListener('abort',()=>reject(new DOMException('cancelled','AbortError')),{once:true});});
   }
   return originalFetch(...args);
  };
  const selected=new DataTransfer();selected.items.add(new File(['never attach'],'stale.txt'));const staleInput=group().querySelector('input');staleInput.files=selected.files;staleInput.dispatchEvent(new Event('change',{bubbles:true}));
  await wait(()=>pending,'held actual chunk');await call('/api/browser/browsing/tabs/'+stale.id+'/reload',{});await wait(()=>!group(),'navigation closes pending picker');release();
  const refused=await originalFetch(pending.url,{method:'PUT',headers:{'content-type':'application/octet-stream'},body:pending.body});assert(refused.status===409,'Late bytes cannot follow navigation');
  window.fetch=originalFetch;
  await open(main.id);window.__filesResize={width:334,height:680};await wait(()=>innerWidth<=360,'genuine narrow WebKit window');
  const layout=()=>({width:innerWidth,height:innerHeight,mobile:matchMedia('(max-width:767px)').matches,cards:[...document.querySelectorAll('[role="group"][aria-label="Files for this page"]')].map(el=>({rect:el.getBoundingClientRect().toJSON(),tab:el.closest('[data-browser-tab]')?.getAttribute('data-browser-tab'),ancestors:[el.parentElement,el.parentElement?.parentElement,el.parentElement?.parentElement?.parentElement].filter(Boolean).map(p=>({tag:p.tagName,class:p.className,rect:p.getBoundingClientRect().toJSON(),display:getComputedStyle(p).display,overflow:getComputedStyle(p).overflow}))}))});
  window.__filesLayout={initial:layout()};
  const card=await wait(()=>{window.__filesLayout.last=layout();return [...document.querySelectorAll('[role="group"][aria-label="Files for this page"]')].find(el=>{const r=el.getBoundingClientRect();return el.closest('[data-browser-tab]')?.getAttribute('data-browser-tab')===main.id&&r.width>=Math.min(260,innerWidth-32)&&r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight;});},'settled responsive file picker');
  const bounds=card.getBoundingClientRect();
  group().querySelectorAll('button')[1].click();await wait(()=>!group(),'compact cancel');window.__filesResize={width:1200,height:800};await wait(()=>innerWidth>1100,'restore actual window');delete window.__filesResize;
  assert(acks.length===3&&acks.every(status=>status===200),'Completed selections receive real HTTP acknowledgements');
  const result={main:main.id,multiple:true,unicode:true,empty:true,directory:true,iframe:true,cancelRetainsSelection:true,staleDeliveryRefused:true,narrowBounds:bounds.toJSON(),narrowWidth:334,layout:window.__filesLayout,finishAcknowledgements:acks,generatedSelectionOnly:true,physicalPickerOpened:false};sessionStorage.setItem('file-picker-completed',JSON.stringify(result));location.reload();
 }catch(error){let current;try{current=await view();}catch{}window.__hydorScratchProof={done:true,ok:false,error:String(error),layout:window.__filesLayout,view:current,text:document.body?.innerText.slice(-2200)};}
})();
