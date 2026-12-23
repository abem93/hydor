import assert from 'node:assert/strict';
import type {LiveState, SessionSummary} from '../shared/types.ts';
import {SessionManager} from './sessions.ts';
import {workStatus, stillAtWork as childWork} from './children/family.ts';

const manager={runningHelpers:()=>new Map(),jobsAtWork:()=>false} as unknown as SessionManager;
const live=(status:LiveState['status'],openCommands=0)=>({status,openCommands,startedAt:0,pendingApprovals:0}) as LiveState;
const summary=(state:LiveState)=>({key:'codex:generated-open-commands',agent:'codex',live:state}) as SessionSummary;
const active=live('idle',2);
assert.equal(workStatus(active),'working','A child with unfinished command items is still working for its parent');
assert.equal(SessionManager.prototype.stillAtWork.call(manager,summary(active)),true,'An unfinished command prevents a Finished notice');
assert.deepEqual(childWork({live:active,helpers:1}),{subagents:1,background:2},'Unfinished commands remain visible alongside child work');
const settled=live('idle');
assert.equal(workStatus(settled),'idle');
assert.equal(SessionManager.prototype.stillAtWork.call(manager,summary(settled)),false);
assert.deepEqual(childWork({live:settled,helpers:0}),{subagents:0,background:0});
for(const status of ['error','exited'] as const){
 const ended=live(status,2);
 assert.equal(workStatus(ended),status,'Stale command counts cannot keep a failed or exited process working');
 assert.equal(SessionManager.prototype.stillAtWork.call(manager,summary(ended)),false);
 assert.deepEqual(childWork({live:ended,helpers:0}),{subagents:0,background:0});
}
console.log('PASS open commands: parent status, completion gate, remaining work and ended-process refusal.');

const queue=[{id:'generated-next',text:'Continue the generated task',at:1}];
const unfinished=(extra:Partial<SessionSummary>)=>SessionManager.prototype.stillAtWork.call(manager,{...summary(live('idle')),...extra});
assert.equal(unfinished({live:live('working')}),true,'A running turn cannot send a Finished notice');
assert.equal(unfinished({delivering:true}),true,'Reserved delivery keeps completion pending');
assert.equal(unfinished({queue}),true,'A ready queued turn still has work');
assert.equal(unfinished({queue,queueHeld:true}),false,'A held queue waits for the person');
assert.equal(unfinished({queue,resumeAt:Date.now()+60_000}),false,'A future scheduled retry is not current work');
assert.equal(unfinished({goal:{objective:'Generated objective',status:'active'}}),true);
assert.equal(unfinished({goal:{objective:'Generated objective',status:'paused'}}),false);
assert.equal(unfinished({queue,queueHeld:true,live:live('idle',2)}),true,'Holding the next turn does not finish current commands');
for(const status of ['idle','waiting','error','exited'] as const){
 const state={...live(status),backgroundTasks:[{id:'generated-bg',kind:'command',status:'running' as const,description:'Generated work'}]};
 assert.equal(unfinished({live:state}),status==='idle'||status==='waiting','Only live unfinished background work holds completion');
}
console.log('PASS completion reconciliation: delivery, held/future queues, goals and live background work.');
