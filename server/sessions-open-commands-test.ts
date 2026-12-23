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
