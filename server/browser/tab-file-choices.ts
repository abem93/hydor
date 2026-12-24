import { randomUUID } from 'node:crypto';
import type { BrowserFileChoice } from '../../shared/browser.ts';
import { HttpError } from '../auth.ts';
import type { CdpSession } from './cdp.ts';
import type { FileChoiceLease } from './file-choice-store.ts';
interface Hooks {
  enabled(): boolean;
  live(): boolean;
  document(): string;
  has(session: CdpSession): boolean;
  frame(id: string): CdpSession | undefined;
  source(): object | null;
  start(session: CdpSession, node: number, multiple: boolean): object;
  clear(source: object): void;
  changed(): void;
}
interface Request {
  id: string; source: object; session: CdpSession; node: number; frame: string; document: string;
  created: number; multiple: boolean; directory: boolean; accept: string; url: string; ready: boolean; dead: boolean; claimed: boolean;
}
const stale = () => new HttpError(409, 'The file choice changed. Choose your files again.');
function frameUrl(tree: any, id: string): string | undefined {
  const pending = [tree];let count = 0;
  while (pending.length && count++ < 512) {
    const next = pending.pop();
    if (next?.frame?.id === id && typeof next.frame.url === 'string') return next.frame.url.slice(0, 4000);
    if (Array.isArray(next?.childFrames)) pending.push(...next.childFrames.slice(0,512));
  }
}
export class TabFileChoices {
  private current: Request | undefined;
  private requests = new Set<Request>();
  constructor(private hooks: Hooks, private now = () => performance.now()) {}
  private alive(r: Request) { return !r.dead && this.hooks.live() && this.hooks.has(r.session) && this.hooks.document() === r.document; }
  private valid(r: Request) { if (r.claimed || !this.alive(r) || !r.ready || this.current !== r || this.hooks.source() !== r.source) throw stale(); }
  get info(): BrowserFileChoice | undefined {
    const r = this.current;
    if (!r) return;
    try { this.valid(r);return { id:r.id, multiple:r.multiple, directory:r.directory, accept:r.accept, url:r.url }; } catch { return; }
  }
  listen(session: CdpSession) {
    const invalidate = (frame: string) => {
      let changed = false;
      for (const r of this.requests) if (r.frame === frame) {
        r.dead = true;this.requests.delete(r);
        if (this.current === r) { this.current = undefined;this.hooks.clear(r.source);changed = true; }
      }
      if (changed) this.hooks.changed();
    };
    const off = [
      session.on('Page.fileChooserOpened', p => { const actual = this.hooks.frame(p.frameId) ?? session;void this.open(actual,p).catch(()=>{}); }),
      session.on('Page.frameNavigated', p => { if (typeof p.frame?.id === 'string') invalidate(p.frame.id); }),
      session.on('Page.frameDetached', p => { if (typeof p.frameId === 'string') invalidate(p.frameId); }),
    ];
    return () => off.forEach(stop=>stop());
  }
  private async open(session: CdpSession, p: any) {
    if (!this.hooks.live() || !this.hooks.has(session) || !Number.isSafeInteger(p.backendNodeId) || p.backendNodeId <= 0) return;
    const old = this.current;
    if (old?.session === session && old.node === p.backendNodeId && this.now()-old.created < 50) return;
    if (old && !old.claimed) this.requests.delete(old);
    const multiple = p.mode === 'selectMultiple', source = this.hooks.start(session,p.backendNodeId,multiple);
    if (!this.hooks.enabled()) return;
    if (typeof p.frameId !== 'string' || !p.frameId) return;
    for (const r of this.requests) if (!this.alive(r)) this.requests.delete(r);
    const r: Request = {id:randomUUID(),source,session,node:p.backendNodeId,frame:p.frameId,document:this.hooks.document(),created:this.now(),multiple,directory:false,accept:'',url:'',ready:false,dead:false,claimed:false};
    this.current = r;this.requests.add(r);
    const group = 'hydor-file-choice-'+r.id;
    try {
      const [node, tree] = await Promise.all([
        session.send('DOM.resolveNode',{backendNodeId:r.node,objectGroup:group}),session.send('Page.getFrameTree'),
      ]);
      if (!this.alive(r) || this.current !== r || this.hooks.source() !== source || !node.object?.objectId) return;
      const metadata = await session.send('Runtime.callFunctionOn',{objectId:node.object.objectId,returnByValue:true,functionDeclaration:'function(){if(!this.isConnected || this.tagName!=="INPUT" || this.type!=="file")return null;return {directory:!!this.webkitdirectory,accept:typeof this.accept==="string"?this.accept.slice(0,512):""};}'});
      const data = metadata.result?.value, url = frameUrl(tree.frameTree,r.frame);
      if (!data || typeof data.directory !== 'boolean' || typeof data.accept !== 'string' || url === undefined || !this.alive(r) || this.current !== r || this.hooks.source() !== source) return;
      r.directory=data.directory;r.accept=data.accept;r.url=url;r.ready=true;this.hooks.changed();
    } finally { await session.send('Runtime.releaseObjectGroup',{objectGroup:group}).catch(()=>{}); }
  }
  capture(id: unknown): FileChoiceLease {
    const r = this.current;
    if (!r || r.id !== id) throw stale();this.valid(r);
    return {
      multiple:r.multiple,directory:r.directory,
      valid:()=>this.valid(r),alive:()=>this.alive(r),
      attach:async(files, valid)=>{
        valid();const group='hydor-file-attach-'+r.id;
        try {
          const node=await r.session.send('DOM.resolveNode',{backendNodeId:r.node,objectGroup:group});valid();
          if(!node.object?.objectId)throw stale();
          const checked=await r.session.send('Runtime.callFunctionOn',{objectId:node.object.objectId,returnByValue:true,functionDeclaration:'function(){return this.isConnected && this.tagName==="INPUT" && this.type==="file";}'});valid();
          if(checked.result?.value!==true)throw stale();
          r.claimed=true;
          try { await r.session.send('DOM.setFileInputFiles',{backendNodeId:r.node,files}); }
          finally { if(this.current===r){this.current=undefined;this.hooks.clear(r.source);this.hooks.changed();} }
        } finally { await r.session.send('Runtime.releaseObjectGroup',{objectGroup:group}).catch(()=>{}); }
      },
    };
  }
  dismiss(id: unknown) {
    const r=this.current;if(!r||r.id!==id)throw stale();this.valid(r);
    this.current=undefined;this.hooks.clear(r.source);if(!r.claimed)this.requests.delete(r);this.hooks.changed();
  }
  reset() {
    for(const r of this.requests)r.dead=true;
    if(this.current)this.hooks.clear(this.current.source);
    this.requests.clear();this.current=undefined;
  }
}
