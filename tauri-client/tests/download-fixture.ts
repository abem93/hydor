// Generated app downloads only; no agents, user files, vault or real service access.
import fs from 'node:fs';
import http from 'node:http';
import crypto from 'node:crypto';
if(process.env.HYDOR_ISOLATED!=='1'||!fs.realpathSync(process.env.DATA_DIR!).startsWith(fs.realpathSync('/tmp')+'/'))throw Error('Scratch data only');
const origin='http://127.0.0.1:'+process.env.PORT,token=crypto.randomBytes(32).toString('hex');
process.on('message',(raw:unknown)=>{const m=raw as {type:string;what:string;id:string};if(m.type==='app-ask'&&m.what==='sign-in')process.send!({type:'app-answer',id:m.id,ok:true,answer:{token}});});
const server=http.createServer((req,res)=>{
 if(req.url==='/api/tour'){res.setHeader('content-type','application/json');return res.end('{}');}
 if(!req.headers.cookie?.split(';').some(value=>value.trim()==='wa_session='+token)){res.statusCode=403;return res.end('Denied');}
 if(req.url==='/fixture/saved'){
  const directory=process.env.DATA_DIR+'/native-downloads';res.setHeader('content-type','application/json');return res.end(JSON.stringify({files:fs.existsSync(directory)?fs.readdirSync(directory).length:0}));
 }
 if(req.url?.startsWith('/fixture/download')){
  res.setHeader('content-type','application/octet-stream');res.setHeader('content-disposition','attachment; filename="generated.txt"');const query=new URL(req.url,origin).searchParams;return res.end(query.has('denied')?'Foreign route must not save this.\n':query.has('single')?'Generated single native download. No user data.\n':'Generated concurrent native download. No user data.\n');
 }
 res.setHeader('content-type','text/html');res.end('<!doctype html><meta charset="utf-8"><title>Generated native download fixture</title>');
});
server.listen(Number(process.env.PORT),'127.0.0.1',()=>process.send!({type:'ready',url:origin+'/'}));
process.on('SIGTERM',()=>{server.closeAllConnections();server.close(()=>process.exit(0));});
