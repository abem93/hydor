// Chromium's inherited debugging pipes: NUL-delimited UTF-8, never a TCP listener.
import type {Readable,Writable} from 'node:stream';
import {TextDecoder} from 'node:util';
import type {CdpTransport} from './cdp.ts';

export function pipeTransport(input:Writable,output:Readable,limit=512*1024*1024):CdpTransport {
  let message:((raw:string)=>void)|undefined,closed=false,closeListener:(()=>void)|undefined;
  let chunks:Buffer[]=[],bytes=0;
  const decoder=new TextDecoder('utf-8',{fatal:true});
  const close=()=>{
    if(closed)return;closed=true;chunks=[];bytes=0;
    input.destroy();output.destroy();closeListener?.();
  };
  output.on('data',(value:Buffer)=>{
    if(closed)return;
    const chunk=Buffer.isBuffer(value)?value:Buffer.from(value);
    let at=0;
    while(at<chunk.length&&!closed){
      const end=chunk.indexOf(0,at),part=chunk.subarray(at,end<0?chunk.length:end);
      bytes+=part.length;
      if(bytes>limit){close();return;}
      if(part.length){if(chunks.length>=65_536){close();return;}chunks.push(part);}
      if(end<0)break;
      if(bytes){
        let raw:string;
        try{raw=decoder.decode(Buffer.concat(chunks,bytes));}catch{close();return;}
        chunks=[];bytes=0;
        if(!message){close();return;}
        message(raw);
      }
      at=end+1;
    }
  });
  for(const stream of [input,output]){stream.on('error',close);stream.on('close',close);}
  output.on('end',close);
  return {
    send(raw){
      if(closed||input.destroyed||!input.writable)throw new Error('The browser pipe is closed');
      const bytes=Buffer.byteLength(raw);
      if(raw.includes('\0')||bytes>limit||input.writableLength+bytes+1>limit)throw new Error('The browser pipe message exceeds its limit');
      input.write(raw+'\0','utf8');
    },
    onMessage(fn){if(message)throw new Error('The browser pipe already has a reader');message=fn;},
    onClose(fn){closeListener=fn;if(closed)fn();},
    close,
  };
}
