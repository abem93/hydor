// Generated local form only. No OS clipboard, real credentials, user profile or external requests.
import assert from 'node:assert/strict';
import {withPage} from './reading/page-for-tests.ts';
import {pageEditCommand} from './page-edit-commands.ts';
import {Tab} from './tab.ts';
const result=await withPage('page-edit-commands',{'/':`<title>Generated editing</title><form><textarea id="editor"></textarea><input id="password" type="password"><button>Submit</button></form><script>window.submitted=0;window.events=[];document.querySelector('form').addEventListener('submit',e=>{e.preventDefault();submitted++});document.addEventListener('input',e=>events.push(e.target.id));</script>`},async page=>{
 const session=page.session!;const tab=new Tab({newId:()=>1,forget:()=>{},changed:()=>{},dialog:()=>{},opening:()=>0},'generated-edit',session,'');
 Object.assign(tab,{liveId:(await session.send('Page.getFrameTree')).frameTree.frame.id});
 let owns=true;const guard=()=>{if(!owns)throw Error('Generated ownership lost');};
 const edit=(action:unknown,text?:unknown)=>pageEditCommand(session,action,text,guard,()=>tab.markTyped());
 const value=()=>page.evaluate<string>(`document.querySelector('#editor').value`);
 await page.evaluate(`document.querySelector('#editor').focus()`);
 await edit('paste','Generated first');assert.equal(await value(),'Generated first');
 await edit('select-all');await edit('paste','Generated replacement');assert.equal(await value(),'Generated replacement');
 await edit('undo');assert.equal(await value(),'Generated first');await edit('redo');assert.equal(await value(),'Generated replacement');
 await edit('select-all');await edit('delete-selection');assert.equal(await value(),'');await edit('undo');assert.equal(await value(),'Generated replacement');
 assert(tab.userTyped.size>0,'Edited field is recorded as private to user before mutation');assert.equal(await page.evaluate('submitted'),0,'Editing never submits the form');assert((await page.evaluate<string[]>('events')).length>=4,'Browser emits real input events');
 owns=false;await assert.rejects(edit('paste','Must not arrive'),/ownership lost/);assert.equal(await value(),'Generated replacement');owns=true;
 await assert.rejects(edit('evaluate','alert(1)'),/supported page edit/);await assert.rejects(edit('paste','x'.repeat(16001)),/16000/);assert.equal(await value(),'Generated replacement');
 await assert.rejects(pageEditCommand(session,'paste','Late text',guard,async()=>{owns=false;}),/ownership lost/);assert.equal(await value(),'Generated replacement');owns=true;
 await page.evaluate(`document.querySelector('#password').focus()`);await edit('paste','generated-password-only');assert.equal(await page.evaluate(`document.querySelector('#password').value`),'generated-password-only');assert(tab.userTyped.size>=2,'Password destination also marked private');assert.equal(await page.evaluate('submitted'),0);
});
assert.notEqual(result,null,'Real Chromium is required for edit command acceptance');console.log('PASS actual Chromium editing: native undo/redo/selection/deletion, text insertion/input events, no submission/OS clipboard, private user fields, bounds and ownership fencing.');
