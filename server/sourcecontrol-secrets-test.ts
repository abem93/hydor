// Generated credentials and loopback-only provider; no real accounts, Keychain, Git writes or PR mutations.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import {openDb,kvGet,kvSet} from './db.ts';
import {saveAccount,accountViews,removeAccount,prFromUrl} from './pullrequests.ts';
import {SCM_ACCOUNTS_KEY,currentKeys,keyFile,keyId,keyInUse,redact,rotateVaultKey,sealedFile,setLock,unseal,useMaskDb,useRing,vaultTables,VaultLocked} from './connections/vault.ts';
assert(process.env.DATA_DIR?.startsWith('/tmp/'),'Scratch DATA_DIR is required');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'hydor-scm-secrets-'));
const token='generated-source-control-'+crypto.randomBytes(24).toString('hex')+'+/=';
const db=openDb(path.join(root,'test.db'));vaultTables(db);let authenticated=0,failedToken='';
const provider=http.createServer((req,res)=>{
 assert.equal(req.method,'GET','Only local provider reads are allowed');
 if(failedToken&&req.headers.authorization==='token '+failedToken){assert.equal(req.url,'/api/v1/user');authenticated++;res.writeHead(401,{'content-type':'application/json'});res.end(JSON.stringify({message:'Generated refusal '+failedToken}));return;}
 assert.equal(req.headers.authorization,'token '+token);authenticated++;
 res.writeHead(200,{'content-type':'application/json'});
 if(req.url==='/api/v1/user')res.end(JSON.stringify({login:'generated-user'}));
 else {assert.equal(req.url,'/api/v1/repos/o/r/pulls/1');res.end(JSON.stringify({number:1,title:'Generated read-only pull request',state:'open',html_url:'/o/r/pulls/1'}));}
});
await new Promise<void>(resolve=>provider.listen(0,'127.0.0.1',resolve));
const blob=()=>kvGet(db,SCM_ACCOUNTS_KEY);
const oldStore=()=>kvGet(db,'scm_accounts');
const dropStores=()=>db.prepare('delete from kv where k in (?, ?)').run('scm_accounts',SCM_ACCOUNTS_KEY);
const lock=()=>{assert(!fs.existsSync(sealedFile()));fs.writeFileSync(sealedFile(),'{}',{mode:0o600});setLock({cause:'refused',store:'keychain',detail:'Generated test lock'});};
const unlock=()=>{fs.unlinkSync(sealedFile());setLock(null);useRing(null);};
try {
 const web='http://127.0.0.1:'+(provider.address() as {port:number}).port;
 const view=await saveAccount(db,{provider:'gitea',web,token});
 assert.equal(authenticated,1,'Only the generated loopback provider authenticated');
 assert(!JSON.stringify(view).includes(token));assert(!JSON.stringify(accountViews(db)).includes(token));
 assert(!oldStore()?.includes(token),'A pasted source-control token must not be persisted in plaintext account metadata');
 assert.equal(oldStore(),undefined);assert.match(blob()!,/^v1\.[0-9a-f]{8}\./);assert(!blob()!.includes(token));
 assert.equal(JSON.parse(unseal(blob()!,`kv:${SCM_ACCOUNTS_KEY}`))[0].token,token);
 const stored=blob()!,keys=currentKeys().map(key=>Buffer.from(key)),backupKey=fs.readFileSync(keyFile());
 failedToken='generated-unsaved-token-'+crypto.randomBytes(24).toString('hex');let rejected:unknown;
 try{await saveAccount(db,{provider:'gitea',web,token:failedToken});}catch(error){rejected=error;}
 assert(rejected instanceof Error);assert(!rejected.message.includes(failedToken),'Provider errors must not reflect an unsaved credential to the UI');assert.equal(blob(),stored,'Rejected credential preserves existing accounts');failedToken='';
 assert.equal((await prFromUrl(db,web+'/o/r/pulls/1')).title,'Generated read-only pull request','Encrypted credential still authenticates provider reads');
 for(const file of [path.join(root,'test.db'),path.join(root,'test.db-wal')])if(fs.existsSync(file))assert(!fs.readFileSync(file).includes(Buffer.from(token)),'New credentials never enter database or WAL as plaintext');
 useMaskDb(db);for(const form of [token,encodeURIComponent(token),Buffer.from(token).toString('base64').replace(/=+$/,'')])assert(!redact(form).includes(form),'Each encoded credential form is redacted');
 assert.equal(redact(token),'[source control token]');
 const other='v1.'+keyId(keys[0])+'.generated-unrelated-preference';kvSet(db,'ordinary-preference',other);
 assert(keyInUse(db,keyId(keys[0])));const rotation=rotateVaultKey(db);assert.equal(rotation.sealed,1);
 assert.equal(kvGet(db,'ordinary-preference'),other,'Only the registered encrypted key is resealed');
 assert(!keyInUse(db,keyId(keys[0])),'An unrelated preference must not count as a protected row');assert(keyInUse(db,rotation.keyId));
 assert.equal(accountViews(db)[0].id,view.id);assert.equal((await prFromUrl(db,web+'/o/r/pulls/1')).number,1);
 // Restore the generated stored blob and its saved key, then force the normal file-key read.
 kvSet(db,SCM_ACCOUNTS_KEY,stored);fs.writeFileSync(keyFile(),backupKey,{mode:0o600});useRing(null);
 assert.equal(accountViews(db)[0].id,view.id);assert.equal((await prFromUrl(db,web+'/o/r/pulls/1')).number,1);
 assert.equal(fs.statSync(keyFile()).mode&0o777,0o600);
 lock();const beforeRequests=authenticated;
 assert.throws(()=>accountViews(db),VaultLocked);assert.throws(()=>removeAccount(db,view.id),VaultLocked);
 await assert.rejects(saveAccount(db,{provider:'gitea',web,token}),VaultLocked);
 assert.equal(authenticated,beforeRequests,'A locked vault refuses before contacting the provider');assert.equal(blob(),stored);assert(fs.readFileSync(keyFile()).equals(backupKey));unlock();
 const legacy=JSON.stringify([{id:'generated-legacy',provider:'gitea',web,token,login:'generated-user'}]);
 kvSet(db,'scm_accounts',legacy);
 assert.throws(()=>accountViews(db),/changed in another app/,'Conflicting old/new writers are not silently resolved');assert.equal(blob(),stored);assert.equal(oldStore(),legacy);
 dropStores();kvSet(db,'scm_accounts',legacy);lock();
 assert.throws(()=>accountViews(db),VaultLocked);assert.throws(()=>removeAccount(db,'generated-legacy'),VaultLocked);
 assert.equal(oldStore(),legacy);assert.equal(blob(),undefined);unlock();
 db.exec("create trigger generated_scm_abort before delete on kv when old.k='scm_accounts' begin select raise(abort,'generated migration interruption'); end");
 assert.throws(()=>accountViews(db),/generated migration interruption/);assert.equal(oldStore(),legacy);assert.equal(blob(),undefined,'Interrupted migration rolls back its protected write');
 db.exec('drop trigger generated_scm_abort');assert.equal(accountViews(db)[0].id,'generated-legacy');assert.equal(oldStore(),undefined);assert(!blob()!.includes(token));
 assert.equal((await prFromUrl(db,web+'/o/r/pulls/1')).number,1,'Migrated legacy connection still authenticates');
 const good=blob()!;kvSet(db,SCM_ACCOUNTS_KEY,'v1.invalid.invalid.invalid.invalid');
 assert.throws(()=>accountViews(db));assert.throws(()=>removeAccount(db,'generated-legacy'));assert.equal(blob(),'v1.invalid.invalid.invalid.invalid');
 await assert.rejects(saveAccount(db,{provider:'gitea',web,token}));assert.equal(blob(),'v1.invalid.invalid.invalid.invalid','Unreadable credentials are never reset or overwritten');
 kvSet(db,SCM_ACCOUNTS_KEY,good);removeAccount(db,'generated-legacy');assert.equal(blob(),undefined);assert.equal(oldStore(),undefined);assert.deepEqual(accountViews(db),[]);
 kvSet(db,'scm_accounts',' [ ] ');assert.deepEqual(accountViews(db),[]);assert.equal(oldStore(),undefined);
 kvSet(db,'scm_accounts','{"invalid":"generated"}');assert.throws(()=>accountViews(db),/could not be read/);assert.equal(oldStore(),'{"invalid":"generated"}');assert.equal(blob(),undefined);
 console.log('PASS encrypted source-control storage, provider authentication, metadata/redaction, rotation/key-use scope, generated restore, locked/corrupt refusal, atomic legacy migration, writer conflict and removal.');
} finally {
 if(fs.existsSync(sealedFile()))unlock();
 provider.closeAllConnections();await new Promise<void>(resolve=>provider.close(()=>resolve()));
 db.close();fs.rmSync(root,{recursive:true,force:true});
}
