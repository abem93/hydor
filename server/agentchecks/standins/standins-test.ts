// Generating a partial stand-in set must not fall back to a real installed provider for account probes.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { makeStandins } from './index.ts';
const root=fs.mkdtempSync(path.join(os.tmpdir(),'standin-isolation-'));
try {
 const acp=makeStandins(path.join(root,'acp'),{opencode:{}},['opencode']);
 for(const [name,key] of [['claude','CLAUDE_BIN'],['codex','CODEX_BIN']] as const){
  assert.equal(acp.env[key],path.join(acp.dir,'bin',name+'-not-installed'),'Unconfigured provider must stay unavailable');
  assert(!fs.existsSync(acp.env[key]));
 }
 const claude=makeStandins(path.join(root,'claude'),{claude:{}},['claude']);
 assert.equal(claude.env.CLAUDE_BIN,path.join(claude.dir,'bin/claude'));assert(fs.existsSync(claude.env.CLAUDE_BIN));
 assert(!fs.existsSync(claude.env.CODEX_BIN));
 const missing=makeStandins(path.join(root,'missing'),{claude:'missing',codex:'missing'},['claude','codex']);
 assert(!fs.existsSync(missing.env.CLAUDE_BIN));assert(!fs.existsSync(missing.env.CODEX_BIN));
 console.log('PASS: partial and explicitly missing stand-in providers never select real CLIs.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
