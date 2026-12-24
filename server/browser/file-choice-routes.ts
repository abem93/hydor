import path from 'node:path';
import type { Readable } from 'node:stream';
import type { FastifyInstance, FastifyRequest } from 'fastify';
import { HttpError } from '../auth.ts';
import { isInternal } from '../internal.ts';
import { config } from '../config.ts';
import type { SessionBrowser } from './session.ts';
import { FILE_CHOICE_PIECE, FileChoiceStore } from './file-choice-store.ts';

export function fileChoiceRoutes(app: FastifyInstance, key: (req: FastifyRequest) => string, lookup: (key: string) => SessionBrowser | undefined, directory = () => path.join(config.dataDir,'browser-file-choices')) {
  let store: FileChoiceStore | undefined;
  app.addHook('onClose',async()=>{await store?.close();});
  function context(req: FastifyRequest, body: Record<string,unknown>) {
    if(isInternal(req))throw new HttpError(403,'Choose files yourself in the browser page.');
    const k=key(req),b=lookup(k);
    if(!b||b.closed)throw new HttpError(404,'The browser is not open');
    if(typeof body.target!=='string'||typeof body.request!=='string'||body.target.length>128||body.request.length>128)throw new HttpError(400,'Choose files for one browser page.');
    const t=b.tabs.find(tab=>tab.targetId===body.target);
    if(!t)throw new HttpError(404,'The browser tab is not open');
    const takeover=b.takeovers;
    const owns=()=>{if(lookup(k)!==b||b.closed||b.driver!=='user'||b.takeovers!==takeover||b.chromium.native||t.owner!==b||!b.tabs.includes(t)||t.closed||t.asleep||t.navigating)throw new HttpError(409,'Take over this browser page before choosing files.');};
    owns();const native=t.captureFileChoice(body.request);
    return {b,t,lease:{...native,valid:()=>{owns();native.valid();}}};
  }
  app.post('/api/browser/sessions/:key/files',{bodyLimit:512*1024},async req=>{
    const body=(req.body??{}) as Record<string,unknown>,op=body.op;
    if(typeof op!=='string'||!['begin','finish','cancel','dismiss'].includes(op))throw new HttpError(400,'Choose begin, finish, cancel or dismiss.');
    const {b,t,lease}=context(req,body);
    if(op==='dismiss'){t.dismissFileChoice(body.request);return {ok:true};}
    if(op==='begin'){const files=store??=new FileChoiceStore(directory());await files.replacePending(b,t);lease.valid();return files.prepare(b,t,body.files,lease);}
    if(!store)throw new HttpError(409,'Choose your files again.');
    if(op==='cancel')return store.cancel(b,t,body.token);
    return store.finish(b,t,body.token);
  });
  app.put('/api/browser/sessions/:key/files/:token',{bodyLimit:FILE_CHOICE_PIECE+1024*1024},async req=>{
    const query=(req.query??{}) as Record<string,unknown>,{b,t}=context(req,query);
    if(!store)throw new HttpError(409,'Choose your files again.');
    const token=(req.params as {token:string}).token;
    return store.piece(b,t,token,Number(query.index),Number(query.offset),req.body as Readable);
  });
}
