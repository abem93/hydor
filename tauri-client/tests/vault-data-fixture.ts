// Seed/check only a generated private vault. No native store, agent or service access.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {openDb} from '../../server/db.ts';
import {saveSecret,readSecret,vaultTables,readPlainKeys,useRing} from '../../server/connections/vault.ts';
assert.equal(process.env.HYDOR_ISOLATED,'1');
const data=fs.realpathSync(process.env.DATA_DIR!);assert(data.startsWith(fs.realpathSync('/tmp')+path.sep));assert(path.basename(path.dirname(data)).startsWith('hydor-native-vault-ui-'));
assert(['seed','verify'].includes(process.argv[2]));
const db=openDb();vaultTables(db);
try {
 if(process.argv[2]==='seed'){
  const keys=readPlainKeys();assert.equal(keys.length,2);
  useRing([keys[1]]);saveSecret(db,{name:'GENERATED_OLDER_VAULT_TEST',value:'generated-older-connection-value'});
  useRing(keys);saveSecret(db,{name:'GENERATED_NATIVE_VAULT_TEST',value:'generated-native-connection-value'});
 }
 assert(readSecret(db,'GENERATED_NATIVE_VAULT_TEST')?.value==='generated-native-connection-value','Generated connection value remains decryptable');
 assert(readSecret(db,'GENERATED_OLDER_VAULT_TEST')?.value==='generated-older-connection-value','Generated older connection value remains decryptable');
 console.log('PASS generated native vault data '+process.argv[2]);
}finally{db.close();}
