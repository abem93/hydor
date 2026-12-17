// Minimal own-backend fixture: private sign-in and generated notices only, no agents or native APIs.
import fs from 'node:fs';
import http from 'node:http';
import crypto from 'node:crypto';
import {tellDesktop} from '../../server/desktop.ts';
if(process.env.HYDOR_ISOLATED!=='1'||!fs.realpathSync(process.env.DATA_DIR!).startsWith(fs.realpathSync('/tmp')+'/'))throw Error('Scratch data only');
const origin='http://127.0.0.1:'+process.env.PORT,token=crypto.randomBytes(32).toString('hex');
process.on('message',(raw:unknown)=>{const m=raw as {type:string;what:string;id:string};if(m.type==='app-ask'&&m.what==='sign-in')process.send!({type:'app-answer',id:m.id,ok:true,answer:{token}});});
const server=http.createServer(async(req,res)=>{
 if(req.url==='/api/tour'){res.setHeader('content-type','application/json');return res.end('{}');}
 if(req.url==='/fixture/notice'&&req.method==='POST'){
  if(req.headers.origin!==origin||!req.headers.cookie?.split(';').some(value=>value.trim()==='wa_session='+token)){res.statusCode=403;return res.end('{}');}
  let text='';for await(const chunk of req){text+=String(chunk);if(text.length>4096){res.statusCode=413;return res.end('{}');}}
  const value=JSON.parse(text);if(!['failed','review','replacement'].includes(value.kind)){res.statusCode=400;return res.end('{}');}
  const key=value.kind==='failed'?'generated-failed':'generated-review';
  tellDesktop({type:'notice',n:{key,kind:'done'} as never,title:'Generated notification fixture',body:'No real delivery or native prompt.',path:'/s/'+key});
  res.setHeader('content-type','application/json');return res.end('{}');
 }
 res.setHeader('content-type','text/html');res.end('<!doctype html><meta charset="utf-8"><title>Generated native notification fixture</title>');
});
server.listen(Number(process.env.PORT),'127.0.0.1',()=>process.send!({type:'ready',url:origin+'/'}));
process.on('SIGTERM',()=>{server.closeAllConnections();server.close(()=>process.exit(0));});
