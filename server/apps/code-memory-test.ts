// Inspect the child's actual OS limit; this test never allocates a large buffer.
import assert from 'node:assert/strict';
import {sandboxAvailable} from '../agent/sandbox.ts';
import {runCode} from './code.ts';
assert(process.env.DATA_DIR?.startsWith('/tmp/'),'Use isolated test data');
const options={language:'python' as const,code:'import resource\nreturn {"limits": [str(value) for value in resource.getrlimit(resource.RLIMIT_AS)]}',input:{},slug:'generated-memory-limit',seconds:10};
if(sandboxAvailable()?.kind!=='bwrap'){
  await assert.rejects(runCode(options),/bubblewrap/);
  console.log('PASS code memory guard: unsupported strict code sandbox remains fail-closed; live Linux limit requires bubblewrap.');
}else{
  const result=await runCode(options);
  assert.deepEqual(result.values.limits,['2147483648','2147483648'],'Python soft and hard address-space limits must both be exactly 2 GiB');
  console.log('PASS live Python code-step limit: soft/hard RLIMIT_AS exactly 2 GiB, verified without large allocation.');
}
