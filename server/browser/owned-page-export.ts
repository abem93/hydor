// Bounded exports from the supervised personal browser. No page-selected output paths.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {HttpError} from '../auth.ts';
import type {CdpSession} from './cdp.ts';

const MAX_BYTES = 32 * 1024 * 1024;
const MAX_PIXELS = 32 * 1024 * 1024;
export type PageExportKind = 'visible' | 'whole' | 'pdf';

/** Called inside the tab's capture/resize turn; guard fences ownership and the main document. */
export async function capturePageExport(session:CdpSession,kind:PageExportKind,scale:number,guard:()=>void):Promise<Buffer> {
  const end=performance.now()+30_000;
  const check=()=>{guard();if(performance.now()>=end)throw new HttpError(504,'The page export took too long');};
  const send=async(method:string,params:object={})=>{check();const value=await session.send(method,params,Math.max(1,Math.min(20_000,Math.ceil(end-performance.now()))));check();return value;};
  if(kind==='pdf') {
    // Capture the stream handle before checking navigation, so even a stale reply is closed.
    check();const result=await session.send('Page.printToPDF',{printBackground:true,transferMode:'ReturnAsStream'},20_000);
    const stream=result.stream;
    if(typeof stream!=='string'||!stream)throw new HttpError(502,'The browser returned no PDF stream');
    try {
      check();const chunks:Buffer[]=[];let bytes=0;
      for(;;) {
        const part=await send('IO.read',{handle:stream,size:64*1024});
        if(typeof part.data!=='string'||part.data.length>128*1024)throw new HttpError(502,'The browser returned an invalid PDF chunk');
        const chunk=Buffer.from(part.data,part.base64Encoded?'base64':'utf8');bytes+=chunk.length;
        if(bytes>MAX_BYTES)throw new HttpError(413,'The PDF is larger than 32 MB');
        chunks.push(chunk);if(part.eof===true)break;
        if(!chunk.length)throw new HttpError(502,'The PDF stream stopped before it finished');
      }
      const pdf=Buffer.concat(chunks);
      if(pdf.subarray(0,5).toString()!=='%PDF-'||!pdf.subarray(-1024).includes(Buffer.from('%%EOF')))throw new HttpError(502,'The browser returned an invalid PDF');
      check();return pdf;
    } finally {await session.send('IO.close',{handle:stream},2000).catch(()=>{});}
  }
  const metrics=await send('Page.getLayoutMetrics');
  const view=metrics.cssVisualViewport??metrics.visualViewport;
  const size=kind==='whole'?(metrics.cssContentSize??metrics.contentSize):view;
  const width=Math.min(16384,Math.ceil(kind==='whole'?size?.width:size?.clientWidth));
  const height=Math.min(16384,Math.ceil(kind==='whole'?size?.height:size?.clientHeight));
  const x=kind==='whole'?0:view?.pageX,y=kind==='whole'?0:view?.pageY;
  if(![width,height,x,y,scale].every(Number.isFinite)||width<=0||height<=0||scale<=0)throw new HttpError(409,'The page has no size to capture');
  const factor=Math.min(1,Math.sqrt((MAX_PIXELS-65536)/(width*height*scale*scale)),16384/(width*scale),16384/(height*scale));
  const result=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:kind==='whole',clip:{x,y,width,height,scale:factor}});
  if(typeof result.data!=='string'||result.data.length>Math.ceil(MAX_BYTES/3)*4)throw new HttpError(413,'The screenshot is larger than 32 MB');
  const png=Buffer.from(result.data,'base64');
  if(png.length<33||!png.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))||png.subarray(12,16).toString()!=='IHDR')throw new HttpError(502,'The browser returned an invalid screenshot');
  const w=png.readUInt32BE(16),h=png.readUInt32BE(20);
  if(!w||!h||w>16384||h>16384||w*h>MAX_PIXELS||png.length>MAX_BYTES)throw new HttpError(413,'The screenshot exceeds its size limit');
  check();return png;
}

/** Exclusive files preserve existing downloads; callers supply only the fixed Downloads directory. */
export function savePageExport(folder:string,title:string,kind:PageExportKind,bytes:Buffer) {
  const safe=title.replace(/[\\/:*?"<>|\x00-\x1f\x7f-\x9f\u200e-\u200f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim().slice(0,100)||'Page';
  const name=`${safe} ${new Date().toISOString().replace(/[:.]/g,'-')} ${crypto.randomBytes(6).toString('hex')}.${kind==='pdf'?'pdf':'png'}`;
  const file=path.join(folder,name);
  const fd=fs.openSync(file,fs.constants.O_WRONLY|fs.constants.O_CREAT|fs.constants.O_EXCL|fs.constants.O_NOFOLLOW,0o600);
  try {fs.writeFileSync(fd,bytes);}catch(error){try{fs.unlinkSync(file);}catch{}throw error;}finally{fs.closeSync(fd);}
  return {path:file,name,copied:false};
}
