// Actual generated Chromium form; no OS clipboard or saved credentials.
import assert from 'node:assert/strict';
import {withPage} from './reading/page-for-tests.ts';
import {captureFieldLease} from './page-field-lease.ts';
const result=await withPage('field-lease',{'/':`<form><textarea id="a">Generated selection</textarea><textarea id="b">Other field</textarea><input id="p" type="password" value="generated-secret"></form><script>window.submits=0;document.querySelector('form').onsubmit=e=>{e.preventDefault();submits++}</script>`},async page=>{
 const s=page.session!,frame=(await s.send('Page.getFrameTree')).frameTree.frame.id;let owns=true;const privateFields=new Set<number>();
 const lease=()=>captureFieldLease(s,frame,()=>{if(!owns)throw Error('ownership lost');},id=>privateFields.add(id));
 const select=()=>page.evaluate(`document.querySelector('#a').focus();document.querySelector('#a').select()`);
 const value=()=>page.evaluate<string>(`document.querySelector('#a').value`);
 await select();const copy=await lease();assert.equal(copy.metadata.copy,true);assert(!JSON.stringify(copy.metadata).includes('Generated selection'));assert.equal((await copy.run('copy')).text,'Generated selection');await assert.rejects(copy.run('copy'),/field changed/);
 await select();await(await lease()).run('paste','Generated pasted');assert.equal(await value(),'Generated pasted');assert(privateFields.size>0);
 await(await lease()).run('undo');assert.equal(await value(),'Generated selection');await(await lease()).run('redo');assert.equal(await value(),'Generated pasted');
 await select();const switched=await lease();await page.evaluate(`document.querySelector('#b').focus()`);await assert.rejects(switched.run('paste','Wrong destination'),/field changed/);assert.equal(await page.evaluate(`document.querySelector('#b').value`),'Other field');
 await select();const changed=await lease();await page.evaluate(`document.querySelector('#a').setSelectionRange(0,0)`);await assert.rejects(changed.run('paste','Wrong selection'),/field changed/);assert.equal(await value(),'Generated pasted');
 await select();const revoked=await lease();owns=false;await assert.rejects(revoked.run('paste','Wrong owner'),/ownership lost/);owns=true;
 await page.evaluate(`document.querySelector('#p').focus();document.querySelector('#p').select()`);const password=await lease();assert.equal(password.metadata.copy,false);await assert.rejects(password.run('copy'),/field changed/);assert.equal(await page.evaluate(`document.querySelector('#p').value`),'generated-secret');
 const passwordPaste=await lease();await passwordPaste.run('paste','generated-user-paste');assert.equal(await page.evaluate(`document.querySelector('#p').value`),'generated-user-paste');
 await select();const closed=await lease();await closed.dispose();await assert.rejects(closed.run('copy'),/field changed/);
 await select();const oversized=await lease();await assert.rejects(oversized.run('paste','x'.repeat(16001)),/16000/);assert.equal(await value(),'Generated pasted');assert.equal(await page.evaluate('submits'),0);
});assert.notEqual(result,null,'Real Chromium required');console.log('PASS actual field leases: deferred copy, atomic edit/history, password-copy refusal, focus/selection/owner fences, private marking, one-use/disposal and no submission/OS clipboard.');
