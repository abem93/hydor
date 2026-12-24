// Runs only in an owned scratch Tauri window, against generated Git repositories.
(async()=>{
 const fixture=__FIXTURES__,stage=sessionStorage.getItem('engineering-stage')||'discovery';
 if(window.__engineeringStage===stage)return;window.__engineeringStage=stage;
 const result=JSON.parse(sessionStorage.getItem('engineering-result')||'{}');
 const assert=(value,label)=>{if(!value)throw Error(label);};
 const wait=async(test,label)=>{window.__hydorScratchProof={done:false,stage,waiting:label};const until=Date.now()+25000;while(Date.now()<until){const value=await test();if(value)return value;await new Promise(resolve=>setTimeout(resolve,70));}throw Error('Timeout: '+label);};
 const call=async(path)=>{const response=await fetch(path);assert(response.ok,path+': '+response.status);return response.json();};
 const query=path=>'?path='+encodeURIComponent(path),repo=()=>call('/api/git/repo'+query(fixture.dirs[0]));
 const button=label=>[...document.querySelectorAll('button')].find(button=>button.textContent.trim()===label);
 const input=(element,value)=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(element,value);element.dispatchEvent(new Event('input',{bubbles:true}));};
 const next=(stage,tab='changes',file)=>{sessionStorage.setItem('engineering-result',JSON.stringify(result));sessionStorage.setItem('engineering-stage',stage);location.href='/git'+query(fixture.dirs[0])+(tab==='changes'?'':'&tab='+tab)+(file?'&file='+encodeURIComponent(file):'');};
 try{
  assert(/HydorTauri/.test(navigator.userAgent),'Actual Tauri identity');
  if(fixture.width){assert(Math.abs(innerWidth-fixture.width)<=2,'Requested native viewport');assert(document.documentElement.scrollWidth<=innerWidth+1,'No document overflow');}
  result.viewport={width:innerWidth,height:innerHeight};
  await wait(()=>fetch('/api/sessions').then(response=>response.ok,()=>false),'private sign-in');
  if(stage==='discovery'){
   const {repos}=await call('/api/git/repos?refresh=1');assert(repos.some(repo=>repo.path===fixture.repo),'Main repository discovered from generated session');assert(repos.some(repo=>repo.path===fixture.dirs[0]),'Worktree discovered from generated session');
   const main=await call('/api/git/repo'+query(fixture.repo)),worktree=await repo();assert(main.branch==='main'&&main.files.length===0,'Main branch clean');assert(worktree.branch==='qa-worktree'&&worktree.files.some(file=>file.path==='README.md')&&worktree.files.some(file=>file.path==='untracked.txt'),'Worktree changes isolated');
   const {diff}=await call('/api/git/diff'+query(fixture.dirs[0])+'&file=README.md');assert(diff.includes('-Worktree committed line')&&diff.includes('+Worktree working line'),'Actual worktree diff');
   const state=await call('/api/sessions/'+encodeURIComponent(fixture.keys[0])+'/worktree');assert(state.path===fixture.dirs[0]&&state.ahead===1&&state.behind===1&&state.dirty===2,'Actual worktree status');
   result.discovery=true;result.worktreeIsolation=true;result.worktreeState=true;next('changes','changes','README.md');return;
  }
  if(stage==='changes'){
   await wait(()=>document.body.innerText.includes('Worktree committed line')&&document.body.innerText.includes('Worktree working line'),'Rendered working diff');
   const picker=await wait(()=>document.querySelector('button[aria-label="Repositories"]'),'Repository picker');
   assert(picker.innerText.includes('worktree-a'),'Selected worktree identity');picker.click();
   await wait(()=>[...document.querySelectorAll('[data-intro="git-repos"] button[title]')].some(row=>row.title===fixture.repo),'Main repository in picker');
   const selected=[...document.querySelectorAll('[data-intro="git-repos"] button[title]')].find(row=>row.title===fixture.dirs[0]);
   assert(selected?.getAttribute('aria-current')==='page','Selected worktree in repository picker');result.repositoryPicker=true;
   result.renderedDiff=true;localStorage.setItem('wa.git.scope','all');next('history','history');return;
  }
  if(stage==='history'){
   await wait(()=>button('All branches')&&document.body.innerText.includes('Engineering main branch')&&document.body.innerText.includes('Engineering worktree branch'),'Rendered divergent history');
   const rows=[...document.querySelectorAll('button')].filter(button=>button.textContent.includes('Engineering main branch')||button.textContent.includes('Engineering worktree branch'));assert(rows.some(row=>row.querySelector('svg circle')),'Commit graph rendered');
   const {commits}=await call('/api/git/log'+query(fixture.dirs[0])+'&all=1');assert(commits.some(commit=>commit.hash===fixture.gitHashes.main)&&commits.some(commit=>commit.hash===fixture.gitHashes.worktree),'Both branch heads');result.historyGraph=true;next('branches','branches');return;
  }
  if(stage==='branches'){
   const branches=await call('/api/git/branches'+query(fixture.dirs[0]));assert(branches.current==='qa-worktree'&&branches.branches.some(branch=>branch.name==='main'),'Actual local branches');
   await wait(()=>document.body.innerText.includes('qa-worktree')&&document.body.innerText.includes('main'),'Rendered branches');result.branches=true;next('commit');return;
  }
  if(stage==='commit'){
   const box=await wait(()=>document.querySelector('[data-intro="git-commit"]'),'Commit form');
   const exclude=document.querySelector('input[aria-label="Put untracked.txt in the commit"]');assert(exclude&&exclude.checked,'Untracked file initially included');exclude.click();await wait(()=>!exclude.checked,'Selected-file exclusion');
   input(box.querySelector('input'),'Native engineering selected change');const commit=await wait(()=>{const value=box.querySelector('button[aria-keyshortcuts="Control+Enter Meta+Enter"]');return value&&value.textContent.trim().startsWith('Commit')&&!value.disabled?value:null;},'Enabled commit');commit.click();
   await wait(async()=>{const current=await repo();return current.head!==fixture.gitHashes.worktree&&current.files.length===1&&current.files[0].path==='untracked.txt';},'Real selected-file commit');result.selectedCommit=true;next('stash','stashes');return;
  }
  if(stage==='stash'){
   (await wait(()=>button('Stash changes'),'Stash control')).click();const message=await wait(()=>document.querySelector('input[aria-label="Message"]'),'Stash dialog');input(message,'Native generated stash');(await wait(()=>button('Stash'),'Stash submit')).click();
   await wait(async()=>{const current=await repo();return current.files.length===0&&current.stashes.some(stash=>stash.message==='Native generated stash');},'Saved stash');result.stashCreated=true;next('restore','stashes');return;
  }
  if(stage==='restore'){
   await wait(()=>document.body.innerText.includes('Native generated stash'),'Rendered stash');if(!button('Apply and remove')){const row=[...document.querySelectorAll('button')].find(button=>button.textContent.includes('Native generated stash'));assert(row,'Compact stash row');row.click();}(await wait(()=>button('Apply and remove'),'Restore control')).click();
   await wait(async()=>{const current=await repo();return current.stashes.length===0&&current.files.length===1&&current.files[0].path==='untracked.txt';},'Restored untracked file');result.stashRestored=true;sessionStorage.setItem('engineering-result',JSON.stringify(result));sessionStorage.setItem('engineering-stage','menu-terminal');location.href='/s/'+encodeURIComponent(fixture.keys[0]);return;
  }
  if(stage==='menu-terminal'||stage==='menu-terminal-fallback'){
   const openMenu=async()=>{(await wait(()=>document.querySelector('button[data-tip="session-menu"]'),'Session menu')).click();(await wait(()=>button('Folder and code'),'Folder and code')).click();};
   await openMenu();
   if(stage==='menu-terminal'){
    const item=await wait(()=>[...document.querySelectorAll('button')].find(button=>button.textContent.trim().startsWith('Worktree:')),'Worktree menu');item.click();
    const dialog=await wait(()=>[...document.querySelectorAll('[role="dialog"]')].find(dialog=>dialog.innerText.includes('Remove the worktree')),'Loaded worktree dialog');
    await wait(()=>dialog.innerText.includes('2 commits ahead of main')&&dialog.innerText.includes('1 behind')&&dialog.innerText.includes('1 uncommitted change'),'Live worktree dialog state');
    assert(dialog.innerText.includes('qa-worktree'),'Worktree branch in dialog');result.worktreeDialog=true;
    (await wait(()=>button('Close'),'Close worktree dialog')).click();await wait(()=>!document.querySelector('[role="dialog"]'),'Closed worktree dialog');await openMenu();
   }
   const before=new Set((await call('/api/terminals')).terminals.map(terminal=>terminal.id));
   (await wait(()=>button('Open a terminal here'),'Menu terminal')).click();
   const terminal=await wait(async()=>{const {terminals}=await call('/api/terminals');return terminals.find(terminal=>!before.has(terminal.id));},'Actual menu terminal');
   const expected=fixture.dirs[stage==='menu-terminal'?0:1];assert(terminal.cwd===expected,'Session menu terminal must use its working location: '+terminal.cwd);
   if(stage==='menu-terminal'){
    result.menuTerminalCwd=terminal.cwd;sessionStorage.setItem('engineering-result',JSON.stringify(result));sessionStorage.setItem('engineering-stage','menu-terminal-fallback');location.href='/s/'+encodeURIComponent(fixture.keys[1]);return;
   }
   result.menuTerminalFallback=terminal.cwd;result.cookieExposed=document.cookie.includes('wa_session=');assert(!result.cookieExposed,'HttpOnly sign-in');window.__hydorScratchProof={...result,done:true,ok:true,documentVisibility:document.visibilityState};return;
  }
  throw Error('Unknown engineering stage');
 }catch(error){window.__hydorScratchProof={...result,done:true,ok:false,stage,error:String(error),text:document.body.innerText.slice(-1200)};}
})();
