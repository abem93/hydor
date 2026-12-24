// A real console probe for the opt-in visible fixture. Unknown sessions fail closed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
export function requireVisibleConsole() {
 assert.equal(process.platform,'darwin','Visible desktop checks require macOS');
 assert.equal(process.env.HYDOR_TEST_NO_KEYCHAIN,'1','Visible checks require explicit no-Keychain isolation');
 assert.equal(process.env.HYDOR_ISOLATED,'1','Visible checks require explicit isolation');
 const root=fs.mkdtempSync('/tmp/hydor-visible-console-');
 const env={PATH:'/usr/bin:/bin:/usr/sbin:/sbin',HOME:root,TMPDIR:root};
 const result=spawnSync('/usr/bin/swift',['-module-cache-path',path.join(root,'modules'),fileURLToPath(new URL('./visible-console.swift',import.meta.url))],{env,encoding:'utf8',timeout:45000,maxBuffer:256*1024});
 let state=null;try{state=JSON.parse(result.stdout.trim());}catch{}
 const ready=result.status===0&&state?.sessionAvailable===true&&state.onConsole===true&&state.loginDone===true&&state.locked===false&&state.mainDisplayAsleep===false;
 const proof=path.join(root,'proof.json');fs.writeFileSync(proof,JSON.stringify({ready,console:state,probeExit:result.status,probeError:result.error?.message||result.stderr?.slice(0,1600)||null,readOnly:true,probeLaunchesApp:false},null,2)+'\n',{mode:0o600});
 if(!ready)throw Error('Visible verification requires an unlocked Mac and an awake display; no app was launched. Console proof: '+proof);
 return {console:state,proof};
}
