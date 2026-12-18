import assert from 'node:assert/strict';
import {SplitFocus} from './split-focus.ts';
let active='left',release!:()=>void;const selected:string[]=[];
const focus=new SplitFocus(()=>active,id=>['left','right'].includes(id),async id=>{selected.push(id);await new Promise<void>(r=>{release=r;});active=id;},error=>{throw error;});
focus.focus('right');focus.focus('left');focus.focus('right');focus.focus('left');assert.deepEqual(selected,['right']);
release();await new Promise(r=>setTimeout(r,0));assert.deepEqual(selected,['right','left'],'Only the latest pending target follows the first selection');release();await focus.settled();assert.equal(active,'left');
focus.focus('foreign');assert.deepEqual(selected,['right','left']);focus.focus('right');focus.focus('left');focus.dispose();release();await focus.settled();assert.deepEqual(selected,['right','left','right'],'Unmount discards pending focus');
let failures=0;const failed=new SplitFocus(()=>undefined,()=>true,async()=>{throw Error('generated refusal');},()=>{failures++;});failed.focus('right');await failed.settled();assert.equal(failures,1);failed.dispose();
console.log('PASS split focus: latest target wins, foreign target refused, pending work dropped on unmount and errors handled.');
