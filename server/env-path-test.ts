// An isolated HOME must not discover programs from the login user's private CLI folders.
import assert from 'node:assert/strict';
import os from 'node:os';
import path from 'node:path';
import { agentBaseEnv } from './env.ts';
import { config } from './config.ts';
assert.equal(process.env.HYDOR_ISOLATED,'1','Run only in an isolated fixture');
assert.notEqual(config.home,os.userInfo().homedir,'Fixture HOME differs from the login home');
const previous=process.env.PATH;process.env.PATH='/usr/bin:/bin';
try {
 const env=agentBaseEnv(),dirs=(env.PATH??'').split(path.delimiter);
 assert(!dirs.includes(path.join(os.userInfo().homedir,'.local/bin')),'Isolated lookup must not prepend the real login CLI directory');
 assert(!dirs.includes(path.join(os.userInfo().homedir,'.grok/bin')),'Isolated lookup must not append the real login Grok directory');
 assert(dirs.includes(path.join(config.home,'.local/bin')),'Scratch-local launchers remain discoverable');
 assert.equal(env.HOME,config.home);
 console.log('PASS: isolated program discovery uses only the selected profile home.');
}finally{if(previous===undefined)delete process.env.PATH;else process.env.PATH=previous;}
