// Generated protocol events only: no agent executable, file command or account is used.
import assert from 'node:assert/strict';
import {EventEmitter} from 'node:events';
import {CodexLive} from './codex.ts';
class Runner extends EventEmitter {meta={runId:'turn-order-fixture'};writeLine(){}stop(){}}
function fixture(){const runner=new Runner();const live=new CodexLive(runner as never,{cwd:'/fixture-not-executed',threadId:'thread-fixture'});return {runner,live,line:(method:string,params:Record<string,unknown>)=>runner.emit('line',JSON.stringify({method,params}),false)};}
let failed=0;
async function test(name:string,run:()=>void|Promise<void>){try{await run();console.log('PASS '+name);}catch(error){failed++;console.error('FAIL '+name+': '+String(error));}}
await test('an idle snapshot cannot finish the active turn',()=>{const {live,line}=fixture();line('turn/started',{threadId:'thread-fixture',turn:{id:'current'}});line('thread/status/changed',{threadId:'thread-fixture',status:{type:'idle'}});assert.equal(live.state.status,'working');assert.equal(live.turnId,'current');});
await test('an older completion cannot finish a newer turn',()=>{const {live,line}=fixture();line('turn/started',{threadId:'thread-fixture',turn:{id:'current'}});line('turn/completed',{threadId:'thread-fixture',turn:{id:'previous',status:'completed'}});assert.equal(live.state.status,'working');assert.equal(live.turnId,'current');line('turn/completed',{threadId:'thread-fixture',turn:{id:'current',status:'completed'}});assert.equal(live.state.status,'idle');assert.equal(live.turnId,undefined);});
await test('a delayed start response cannot reopen a finished turn',async()=>{const {runner,live,line}=fixture();const id=live.rpc.nextId();const sent=live.sendMessage('Generated fixture only',[]);line('turn/started',{threadId:'thread-fixture',turn:{id:'fast'}});line('turn/completed',{threadId:'thread-fixture',turn:{id:'fast',status:'completed'}});runner.emit('line',JSON.stringify({jsonrpc:'2.0',id,result:{turn:{id:'fast'}}}),false);await sent;assert.equal(live.turnId,undefined);assert.equal(live.state.status,'idle');});
process.exit(failed?1:0);
