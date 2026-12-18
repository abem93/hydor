import assert from 'node:assert/strict';
import {PassThrough,Writable} from 'node:stream';
import {pipeTransport} from './cdp-pipe.ts';
import {Cdp} from './cdp.ts';

function fixture(limit=4096){
 const input=new PassThrough(),output=new PassThrough(),transport=pipeTransport(input,output,limit);const messages:string[]=[];let closes=0;
 transport.onMessage(raw=>messages.push(raw));transport.onClose(()=>closes++);
 return{input,output,transport,messages,get closes(){return closes;}};
}
{
 const f=fixture();const value=Buffer.from('{"word":"日é"}\0{"n":2}\0');
 for(const byte of value)f.output.write(Buffer.from([byte]));
 assert.deepEqual(f.messages,['{"word":"日é"}','{"n":2}']);
 let sent='';f.input.on('data',chunk=>sent+=chunk);f.transport.send('{"id":3}');assert.equal(sent,'{"id":3}\0');
 assert.throws(()=>f.transport.send('embedded\0delimiter'),/limit/);f.transport.close();f.transport.close();assert.equal(f.closes,1);assert(f.input.destroyed&&f.output.destroyed);assert.throws(()=>f.transport.send('{}'),/closed/);
}
for(const mode of ['oversize','invalid-utf8','end','read-error','write-error']){
 const f=fixture(8);if(mode==='oversize')f.output.write('123456789');if(mode==='invalid-utf8')f.output.write(Buffer.from([0xff,0]));if(mode==='end')f.output.emit('end');if(mode==='read-error')f.output.emit('error',new Error('generated read failure'));if(mode==='write-error')f.input.emit('error',new Error('generated write failure'));
 assert.equal(f.closes,1,mode);assert(f.input.destroyed&&f.output.destroyed,mode);assert.deepEqual(f.messages,[]);
}
{
 const f=fixture(8);f.output.write('1234');f.output.write('5678');f.output.write('9');assert.equal(f.closes,1,'A fragmented message is bounded before its terminator arrives');
}
{
 const f=fixture(8);f.output.write('12345678\0');assert.deepEqual(f.messages,['12345678']);assert.equal(f.closes,0);f.transport.close();
}
{
 const input=new Writable({highWaterMark:1,write(_chunk,_encoding,_done){}}),output=new PassThrough();const transport=pipeTransport(input,output,8);transport.onMessage(()=>{});transport.onClose(()=>{});transport.send('123456');assert.throws(()=>transport.send('12'),/limit/,'Backpressure cannot accumulate unlimited commands');transport.close();
}
{
 const input=new PassThrough(),output=new PassThrough(),cdp=Cdp.over(pipeTransport(input,output));
 let raw='';input.on('data',chunk=>raw+=chunk);const waiting=cdp.send('Browser.getVersion',{},undefined,1000);const command=JSON.parse(raw.slice(0,-1));output.write(JSON.stringify({id:command.id,result:{product:'Generated'}})+'\0');assert.deepEqual(await waiting,{product:'Generated'});
 const pending=cdp.send('Generated.wait',{},undefined,1000);output.emit('end');await assert.rejects(pending,/closed/);assert.equal(cdp.closed,true);
}
{
 const input=new PassThrough(),output=new PassThrough(),cdp=Cdp.over(pipeTransport(input,output));
 for(const value of ['null','1','false','[]','"generated"'])assert.doesNotThrow(()=>output.write(value+'\0'),'A malformed protocol value must not crash the backend');cdp.close();
}
{
 const f=fixture(100_000);for(let i=0;i<65_537;i++)f.output.write(Buffer.from([97]));assert.equal(f.closes,1,'Tiny fragments cannot grow unbounded bookkeeping');
}
console.log('PASS CDP private pipe: fragmented UTF-8/NUL frames, message and backpressure bounds, single closure, stream errors, replies and pending-call rejection.');
