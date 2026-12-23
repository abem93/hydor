(async()=>{
 if(window.__hydorJobsProofRunning)return;window.__hydorJobsProofRunning=true;
 const fixture=__FIXTURES__,assert=(v,m)=>{if(!v)throw Error(m);};let stage='setup';
 const wait=async(fn,label)=>{window.__hydorScratchProof={done:false,stage,waiting:label};const end=Date.now()+30000;while(Date.now()<end){const v=await fn();if(v)return v;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label);};
 const call=async(p,body,method=body===undefined?'GET':'POST')=>{const r=await fetch(p,{method,headers:{'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});assert(r.ok,p+': '+r.status);return r.json();};
 const rows=()=>[...document.querySelectorAll('.job-list-row[data-job]')];
 const pick=(selector)=>{const el=document.querySelector(selector);assert(el,selector);el.click();};
 try{
 if(!sessionStorage.getItem('jobs-proof-ready')){
  await call('/api/tips',{on:false},'PUT');
  for(const [name,command] of [['Generated success',"printf 'Generated success output\\n'"],['Generated failure',"printf 'Generated failure output\\n'; exit 7"]])await call('/api/experiments/jobs',{group:'generated-jobs',name,command,cwd:fixture.work,where:'local',gpus:0,hours:0.01,env:{CUDA_VISIBLE_DEVICES:''}});
  const runs=await wait(async()=>{const {runs}=await call('/api/experiments/runs');return runs.length===2&&runs.every(r=>['done','failed'].includes(r.status))&&runs;},'generated CPU jobs finish');
  assert(runs.every(r=>r.gpus===0),'zero GPUs');assert(runs.some(r=>r.status==='done')&&runs.some(r=>r.status==='failed'),'real success and failure');
  sessionStorage.setItem('jobs-proof-ready','1');location.href='/jobs?scope=all';return;
 }
 await wait(()=>document.querySelector('[data-job-scope="all"]'),'status controls');pick('[data-job-scope="all"]');await wait(()=>rows().length===2,'both jobs');
 const counts={};for(const key of ['all','finished','failed','running']){const el=document.querySelector(`[data-job-scope="${key}"]`);counts[key]=Number(el.lastElementChild.textContent.trim());}assert(counts.all===2&&counts.finished===2&&counts.failed===1&&counts.running===0,'counts match real jobs');
 if(!sessionStorage.getItem('jobs-proof-reloaded')){
  stage='filters';pick('[data-job-scope="failed"]');await wait(()=>rows().length===1&&rows()[0].textContent.includes('Generated failure'),'failed row only');pick('[data-job-scope="finished"]');await wait(()=>rows().length===2,'finished rows');
  stage='grouping';pick('[data-job-view="project"]');await wait(()=>document.querySelector('[data-job-view="project"]').getAttribute('aria-pressed')==='true','project view');assert(document.querySelector('.jobs-list').textContent.includes('No project'),'unassigned jobs grouped');
  sessionStorage.setItem('jobs-proof-reloaded','1');location.reload();return;
 }
 stage='reload';assert(document.querySelector('[data-job-view="project"]').getAttribute('aria-pressed')==='true','view persists across reload');
 stage='inspector';pick('[data-job-view="status"]');await wait(()=>rows().length===2,'status rows');const row=rows().find(r=>r.textContent.includes('Generated success'));assert(row,'generated success row');row.querySelector('.job-list-name').click();
 const panel=await wait(()=>document.querySelector('.job-panel'),'details panel');await wait(()=>panel.textContent.includes(fixture.work)&&panel.textContent.includes('Generated success'),'actual command and cwd');
 const id=row.dataset.job;const log=await call('/api/jobs/'+encodeURIComponent(id)+'/log');assert(JSON.stringify(log).includes('Generated success output'),'actual generated log API');
 const geometry=await wait(()=>{const r=panel.getBoundingClientRect();return r.right<=innerWidth+2&&r.left>=-2&&{left:r.left,right:r.right,width:r.width};},'settled inspector fits viewport');
 window.__hydorScratchProof={done:true,ok:true,generatedDataOnly:true,actualCpuJobs:true,gpusRequested:0,statusCounts:counts,statusFilters:true,projectGrouping:true,viewSurvivesReload:true,inspectorCommandAndCwd:true,generatedLogApi:true,inspectorFitsViewport:true,inspectorGeometry:geometry,viewport:{width:innerWidth,height:innerHeight},documentVisibility:document.visibilityState,visibleLiveOutputVerified:false,providerTested:false};
 }catch(error){window.__hydorScratchProof={done:true,ok:false,stage,error:String(error?.message||error)+' '+String(error?.stack||'')};}
})();
