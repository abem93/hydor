import assert from 'node:assert/strict';
import {networkCutCommand,networkCutFilter} from './network-cut.ts';
const DENY=0x00050001,ALLOW=0x7fff0000;
function result(filter:Buffer,nr:number,arch:number,args:number[]=[]){
 let a=0,pc=0;const words=new Map([[0,nr],[4,arch],...args.map((x,i)=>[16+i*8,x] as [number,number])]);
 for(let steps=0;steps<128;steps++){
  assert(pc>=0&&pc*8<filter.length,'A jump stays in the filter');const at=pc*8,op=filter.readUInt16LE(at),jt=filter[at+2],jf=filter[at+3],k=filter.readUInt32LE(at+4);pc++;
  if(op===0x20)a=(words.get(k)??0)>>>0;
  else if(op===0x15)pc+=a===k?jt:jf;
  else if(op===0x45)pc+=(a&k)!==0?jt:jf;
  else if(op===0x54)a=(a&k)>>>0;
  else if(op===0x06)return k;
  else assert.fail('Unexpected BPF operation');
 }
 assert.fail('A filter always terminates');
}
for(const [arch,audit,denied,pair] of [
 ['x64',0xc000003e,[41,42,49,50,43,288,425,426,427],53],
 ['arm64',0xc00000b7,[198,203,200,201,202,242,425,426,427],199],
] as const){
 const filter=networkCutFilter(arch);assert.equal(filter.length%8,0);
 for(const nr of denied)assert.equal(result(filter,nr,audit),DENY,'Network and asynchronous network entry points are denied');
 for(const nr of [0,1,3,57,63,64,93,172])if(!(denied as readonly number[]).includes(nr)&&nr!==pair)assert.equal(result(filter,nr,audit),ALLOW);
 assert.equal(result(filter,0,audit^1),DENY);assert.equal(result(filter,0x40000000,audit),DENY);
 for(const type of [1,5,1|0x800,5|0x80000,1|0x80800])assert.equal(result(filter,pair,audit,[1,type,0]),ALLOW);
 for(const args of [[1,2,0],[2,1,0],[1,1,1],[1,1|0x10000,0]])assert.equal(result(filter,pair,audit,args),DENY);
 const wrapped=networkCutCommand('/usr/bin/bwrap',['--unshare-net','--','/bin/printf','%s',"literal'$(not-executed)"],arch);
 assert.equal(wrapped.cmd,'/bin/sh');assert(wrapped.args.includes('--seccomp'));assert(wrapped.args.includes('--unshare-pid'));
 assert.equal(wrapped.args.at(-1),"literal'$(not-executed)");assert(!wrapped.args[1].includes('eval'));
}
assert.throws(()=>networkCutFilter('ia32'),/architecture/);assert.throws(()=>networkCutCommand('/bin/true',[],'unknown'),/architecture/);
console.log('PASS network filter: native ABI guards, compat refusal, socket/uring denial, private pair types and literal arguments.');
