// Passive verification inside the real backend; no extra HTTP route or secret output.
import '../../server/index.ts';
import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';
import { config } from '../../server/config.ts';
import { desktop, nativeVaultHost } from '../../server/desktop.ts';
import { readSecret } from '../../server/connections/vault.ts';
if(process.env.HYDOR_ISOLATED!=='1'||!fs.realpathSync(config.dataDir).startsWith(fs.realpathSync('/tmp')+'/'))throw Error('Generated data only');
if(desktop!==null||!nativeVaultHost)throw Error('Private native host without desktop identity required');
const db=new Database(path.join(config.dataDir,'hydor.db'),{readonly:true});
setInterval(()=>{
  try{
    if(readSecret(db,'HEADLESS_FIXTURE')?.value==='generated-only-fixture-connection')
      fs.writeFileSync(path.join(config.dataDir,'decryption-proof.json'),JSON.stringify({pid:process.pid,decrypted:true,noDesktop:true,privateIPC:true}),{mode:0o600});
  }catch{}
},50).unref();
