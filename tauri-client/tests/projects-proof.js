(async()=>{
 if(window.__projectGroupingProof)return;window.__projectGroupingProof=true;
 let stage='projects index';
 const wait=async(fn,label)=>{const end=Date.now()+25000;do{const v=await fn();if(v)return v;window.__hydorScratchProof={done:false,stage,waiting:label,path:location.pathname};await new Promise(r=>setTimeout(r,100));}while(Date.now()<end);throw Error('Timeout: '+label);};
 const navigate=url=>{history.pushState({},'',url);window.dispatchEvent(new PopStateEvent('popstate'));};
 const roots=container=>[...container.querySelectorAll('[data-project-session-root]')].map(s=>s.dataset.projectSessionRoot);
 const parent='claude:qa-home-parent', child='claude:qa-home-child';
 const verify=async(container)=>{
  await wait(()=>roots(container).length===2,'two parent/manual roots');
  const keys=roots(container);if(!keys.includes(parent)||!keys.includes('claude:qa-home-manual'))throw Error('Expected only parent and manual roots');
  const nest=container.querySelector('[data-parent-session="'+parent+'"]');if(!nest)throw Error('Missing child nest');
  const toggle=nest.querySelector('button[aria-expanded]');if(toggle.getAttribute('aria-expanded')==='false')toggle.click();
  await wait(()=>nest.querySelector('[data-child-session="'+child+'"]'),'manual child under parent');
  if(container.textContent.includes('Generated grouping internal review')||container.textContent.includes('Generated grouping command helper'))throw Error('Internal helper leaked into project rows');
  for(const row of container.querySelectorAll('[data-project-session-root], [data-child-session]')){const b=row.getBoundingClientRect();if(b.width>innerWidth+1||b.right>innerWidth+1)throw Error('Project row exceeds viewport');}
  toggle.click();await wait(()=>!nest.querySelector('[data-child-session]'),'child collapse');
  toggle.click();await wait(()=>nest.querySelector('[data-child-session="'+child+'"]'),'child reopens');
  return keys;
 };
 try{
  await wait(()=>document.querySelector('[data-shell]'),'private application ready');
  const response=await fetch('/api/projects');if(!response.ok)throw Error('Generated Projects API '+response.status);
  navigate('/projects');
  const recent=await wait(()=>[...document.querySelectorAll('main section')].find(s=>s.querySelector('h2')?.textContent==='Recent sessions'),'Projects recent sessions');
  const recentRoots=await verify(recent);
  stage='project sessions';navigate('/projects/spnativeparent?view=sessions');
  await wait(()=>document.querySelector('main [data-project-session-root]'),'project session rows');
  const main=document.querySelector('main');const projectRoots=await verify(main);
  const state=await(await fetch('/api/sessions')).json();if(state.sessions.length!==5||state.sessions.some(s=>s.live))throw Error('Only five inert generated sessions may exist');
  main.querySelector('[data-child-session="'+child+'"]').click();
  await wait(()=>!location.pathname.startsWith('/projects'),'manual child opens');
  window.__hydorScratchProof={done:true,ok:true,projectRecentGrouped:true,projectSessionsGrouped:true,manualChildOpened:true,internalHelpersHidden:true,collapseReopen:true,noProgramsStarted:true,generatedDataOnly:true,recentRoots,projectRoots,documentVisibility:document.visibilityState,viewport:{width:innerWidth,height:innerHeight},physicalInputTested:false,visualRenderingTested:false};
 }catch(e){window.__hydorScratchProof={done:true,ok:false,stage,error:String(e?.stack||e),path:location.pathname,mainText:document.querySelector('main')?.textContent.slice(0,3000)};}
})();
