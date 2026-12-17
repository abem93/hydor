// The no-window host's private fork channel carries vault requests, never desktop privileges.
import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import { askDesktop, desktop, nativeVaultHost, tellDesktop } from './desktop.ts';
import { requireNativeBackendHost } from './native-host.ts';
import { desktopSealer } from './connections/vault-key.ts';
if(process.env.NATIVE_CHANNEL_CHILD==='1'){
  assert.equal(desktop,null);assert.equal(nativeVaultHost,true);requireNativeBackendHost();
  await assert.rejects(askDesktop({what:'permissions'},100),/Not in the desktop app/);
  await assert.rejects(askDesktop({what:'request',which:'screen'} as never,100),/Not in the desktop app/);
  assert.equal(tellDesktop({type:'computer',active:true}),false);
  assert.equal(tellDesktop({type:'awake',on:true,why:'generated fixture'}),false);
  const sealer=desktopSealer()!;assert(sealer);
  assert.deepEqual(await sealer.store(),{store:'keychain',real:true});
  assert.equal(await sealer.seal('generated ring fixture'),'generated-reference');
  assert.deepEqual(await sealer.unseal('generated-reference'),{text:'generated ring fixture',again:false});
  assert.equal(tellDesktop({type:'ready',url:'http://127.0.0.1:12345'}),true);
  console.log('PASS native private channel: vault operations only, no desktop identity or OS-control privilege');process.exit(0);
}else{
  const env={...process.env,NATIVE_CHANNEL_CHILD:'1',HYDOR_NATIVE_HOST:'tauri',HYDOR_VAULT_PROVIDER:'tauri'};delete (env as NodeJS.ProcessEnv).HYDOR_DESKTOP;delete (env as NodeJS.ProcessEnv).HYDOR_DESKTOP_APP;
  const child=fork(process.argv[1],[],{env,stdio:['ignore','pipe','pipe','ipc']});let out='',err='',ready=0;const questions:string[]=[];
  child.stdout!.on('data',b=>out+=b);child.stderr!.on('data',b=>err+=b);
  child.on('message',(raw:unknown)=>{
    const m=raw as {type:string;id:string;what:string;text?:string;blob?:string};
    if(m.type==='ready'){ready++;return;}
    assert.equal(m.type,'ask');questions.push(m.what);
    const answer=m.what==='vault-store'?{store:'keychain',real:true}:m.what==='vault-seal'?{blob:'generated-reference'}:{text:'generated ring fixture',again:false};
    child.send({type:'reply',id:m.id,ok:true,...answer});
  });
  const timer=setTimeout(()=>child.kill('SIGKILL'),10000);timer.unref();
  const code=await new Promise<number|null>(r=>child.once('exit',r));clearTimeout(timer);assert.equal(code,0,err);assert.equal(ready,1);assert.deepEqual(questions,['vault-store','vault-seal','vault-unseal']);console.log(out.trim());
}
