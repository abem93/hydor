// Internal human-review state. HTTP callers must never supply snapshots, paths or receipt hashes.
import crypto from 'node:crypto';
import {kvGet,kvSet,type DB} from '../db.ts';
import {HttpError} from '../auth.ts';
import {OwnedExtensionSnapshots,snapshotRecord,type ExtensionSnapshot,type ExtensionSnapshotRecord} from './owned-extension-snapshots.ts';
export interface ReviewSource {id:string;dir:string;source:'store'|'folder'|'import';name:string;version:string;enabled:boolean;agents:boolean;}
interface Receipt {id:string;fingerprint:string;snapshot:ExtensionSnapshotRecord;agents:boolean;approvedAt:number;}
interface Pending {snapshot:ExtensionSnapshot;fingerprint:string;expires:number;deadline:number;}
const KEY='browser.ownedExtensionApprovals';
const fingerprint=(e:ReviewSource)=>JSON.stringify([e.id,e.dir,e.source,e.name,e.version]);
const stale=()=>new HttpError(409,'This extension review expired or changed; start again');
export class OwnedExtensionReviews {
  private pending=new Map<string,Pending>();
  private preparing=0;
  constructor(private db:DB,private snapshots:OwnedExtensionSnapshots,private sources:()=>ReviewSource[]) {}
  private receipts():Receipt[]{
    const raw=kvGet(this.db,KEY);if(!raw)return [];
    try{const value=JSON.parse(raw);if(value.schema!==1||!Array.isArray(value.receipts)||value.receipts.length>128)throw Error();
      const seen=new Set<string>();for(const row of value.receipts){if(!row||!/^[a-p]{32}$/.test(row.id)||seen.has(row.id)||typeof row.fingerprint!=='string'||row.fingerprint.length>16384||typeof row.agents!=='boolean'||!Number.isFinite(row.approvedAt)||!row.snapshot||row.snapshot.id!==row.id)throw Error();seen.add(row.id);}return value.receipts;
    }catch{throw new HttpError(409,'Saved extension approvals cannot be read');}
  }
  private current(id:string){const entry=this.sources().find(e=>e.id===id);if(!entry)throw stale();return entry;}
  private valid(p:Pending){return Date.now()<p.expires&&performance.now()<p.deadline;}
  async prepare(id:string){
    await this.expire();if(this.pending.size+this.preparing>=16)throw new HttpError(429,'Too many extension reviews are waiting');this.preparing++;
    let snapshot:ExtensionSnapshot|undefined;
    try{
      const original=kvGet(this.db,KEY),entry=this.current(id),before=fingerprint(entry),previous=this.receipts().find(r=>r.id===id);
      snapshot=await this.snapshots.prepare(entry,previous?.snapshot.key);
      if(kvGet(this.db,KEY)!==original||fingerprint(this.current(id))!==before||snapshot.manifest.version!==entry.version)throw stale();
      const token=crypto.randomBytes(32).toString('hex'),expires=Date.now()+300_000;
      this.pending.set(token,{snapshot,fingerprint:before,expires,deadline:performance.now()+300_000});
      const strings=(value:unknown)=>Array.isArray(value)?value.filter((v):v is string=>typeof v==='string'):[];
      const manifest=snapshot.manifest;
      return {token,id,name:entry.name,version:manifest.version,runtimeId:snapshot.runtimeId,identityChanged:snapshot.identityChanged,expires,
        permissions:{required:strings(manifest.permissions),optional:strings(manifest.optional_permissions),hosts:strings(manifest.host_permissions),optionalHosts:strings(manifest.optional_host_permissions),contentScripts:(Array.isArray(manifest.content_scripts)?manifest.content_scripts:[]).flatMap((script:any)=>strings(script?.matches)),externalSites:strings(manifest.externally_connectable?.matches),externalExtensions:strings(manifest.externally_connectable?.ids)}};
    }catch(error){if(snapshot)await this.snapshots.remove(snapshot);throw error;}
    finally{this.preparing--;}
  }
  async approve(token:string,agents:boolean):Promise<string>{
    const pending=this.pending.get(token);if(!pending||typeof agents!=='boolean')throw stale();this.pending.delete(token);
    let saved=false;const original=kvGet(this.db,KEY);
    try{
      if(!this.valid(pending)||fingerprint(this.current(pending.snapshot.id))!==pending.fingerprint)throw stale();
      await this.snapshots.verify(pending.snapshot);
      if(!this.valid(pending)||fingerprint(this.current(pending.snapshot.id))!==pending.fingerprint)throw stale();
      if(kvGet(this.db,KEY)!==original)throw stale();
      const rows=this.receipts().filter(r=>r.id!==pending.snapshot.id);if(rows.length>=128)throw stale();
      rows.push({id:pending.snapshot.id,fingerprint:pending.fingerprint,snapshot:snapshotRecord(pending.snapshot),agents,approvedAt:Date.now()});
      kvSet(this.db,KEY,JSON.stringify({schema:1,revision:crypto.randomUUID(),receipts:rows}));saved=true;return pending.snapshot.id;
    }finally{if(!saved)await this.snapshots.remove(pending.snapshot);}
  }
  async eligible(where:'browsing'|'agents'):Promise<ExtensionSnapshot[]>{
    const original=kvGet(this.db,KEY),result:ExtensionSnapshot[]=[];
    for(const receipt of this.receipts()){
      const source=this.sources().find(e=>e.id===receipt.id);
      if(!source?.enabled||fingerprint(source)!==receipt.fingerprint||where==='agents'&&(!source.agents||!receipt.agents))continue;
      const snapshot=await this.snapshots.recover(receipt.snapshot);
      if(!this.isCurrent(receipt.id,receipt.snapshot.hash,where))throw stale();
      result.push(snapshot);
    }
    if(kvGet(this.db,KEY)!==original)throw stale();
    return result;
  }
  hasAgentConsent(id:string):boolean{
    const receipt=this.receipts().find(row=>row.id===id),source=this.sources().find(entry=>entry.id===id);
    return !!(receipt?.agents&&source&&fingerprint(source)===receipt.fingerprint);
  }
  isCurrent(id:string,hash:string,where:'browsing'|'agents'):boolean{
    const receipt=this.receipts().find(r=>r.id===id),source=this.sources().find(e=>e.id===id);
    return !!(receipt&&source?.enabled&&receipt.snapshot.hash===hash&&fingerprint(source)===receipt.fingerprint&&(where==='browsing'||source.agents&&receipt.agents));
  }
  async revoke(id:string):Promise<void>{
    const discarded:ExtensionSnapshot[]=[];for(const [token,pending] of this.pending)if(pending.snapshot.id===id){this.pending.delete(token);discarded.push(pending.snapshot);}
    kvSet(this.db,KEY,JSON.stringify({schema:1,revision:crypto.randomUUID(),receipts:this.receipts().filter(r=>r.id!==id)}));
    await Promise.all(discarded.map(snapshot=>this.snapshots.remove(snapshot)));
  }
  async cancel(token:string):Promise<void>{const pending=this.pending.get(token);if(!pending)return;this.pending.delete(token);await this.snapshots.remove(pending.snapshot);}
  async expire():Promise<void>{for(const [token,value] of this.pending)if(!this.valid(value))await this.cancel(token);}
}
