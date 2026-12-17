// Existing guide demo with a real terminal in its generated home; no personal sessions or accounts.
export const SHOTS=[{id:'session-workspace-compact',width:390,height:920,phone:true,async take(page,ctx){
 const session=ctx.sessions.checkout;if(!session)throw Error('Missing generated checkout session');
 await ctx.go('/s/'+encodeURIComponent(session.key),{settle:1800});
 const pane=`document.querySelector('aside[aria-label="Session workspace"]')`;
 await page.waitFor('!!('+pane+')');await page.eval(`[...${pane}.querySelectorAll('button')].find(button=>button.textContent.trim()==='Terminal').click()`);
 const open=`[...${pane}.querySelectorAll('button')].find(button=>button.textContent.trim()==='Open a terminal here')`;
 await page.waitFor(`!!(${open}) && !(${open}).disabled`);await page.eval(`(${open}).click()`);
 await page.waitFor(`!!${pane}.querySelector('.xterm-helper-textarea')`);
 await page.eval(`(()=>{const input=${pane}.querySelector('.xterm-helper-textarea'),command="PS1='alex@mac shop-api % '; clear; echo 'QA workspace ready'";input.focus();input.value=command;input.dispatchEvent(new InputEvent('input',{bubbles:true,data:command,inputType:'insertText'}));input.dispatchEvent(new KeyboardEvent('keydown',{bubbles:true,key:'Enter',code:'Enter',keyCode:13,which:13}));})()`);
 await new Promise(resolve=>setTimeout(resolve,900));await page.park();
 return page.shot(ctx.file);
}}];
