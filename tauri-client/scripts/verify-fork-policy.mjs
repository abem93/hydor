// Packaging guard only; this never authorizes installation or publishes an update.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
export function verifyForkPolicy(root) {
const policy=JSON.parse(fs.readFileSync(path.join(root,'tauri-client/upstream-policy.json'),'utf8'));
if(policy.schema!==1||policy.upstreamRepository!=='algoprog/hydor'||policy.forkRepository!=='abem93/hydor'||policy.channel!=='manual-review'||policy.allowUpstreamDesktopArtifacts!==false||!/^[0-9a-f]{40}$/.test(policy.upstreamBase)||!/^\d+\.\d+\.\d+-preview$/.test(policy.forkVersion))throw Error('Invalid fork update policy; upstream desktop artifacts must remain disabled');
const original=JSON.parse(execFileSync('git',['show',policy.upstreamBase+':package.json'],{cwd:root,encoding:'utf8'}));
const current=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8'));
if(original.version!==current.version)throw Error('Record the reviewed matching upstream base before packaging a new source release');
const native=JSON.parse(fs.readFileSync(path.join(root,'tauri-client/src-tauri/tauri.conf.json'),'utf8'));
const cargo=fs.readFileSync(path.join(root,'tauri-client/src-tauri/Cargo.toml'),'utf8').match(/^version\s*=\s*"([^"]+)"/m)?.[1];
const broker=fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8').match(/\.version !== '([^']+)'/)?.[1];
if([native.version,cargo,broker].some(version=>version!==current.version))throw Error('Server, Tauri config, Cargo and supervisor release versions must match');
if(native.identifier!=='com.abraham.hydor-tauri'||native.productName!=='Hydor Tauri')throw Error('The fork must keep its separate native application identity');
if(native.plugins?.updater?.endpoints?.length)throw Error('Manual-review builds cannot enable an automatic updater endpoint');
const desktop=fs.readFileSync(path.join(root,'.github/workflows/desktop.yml'),'utf8');
const job=(name)=>desktop.split('\n').reduce((state,line)=>{
  if(/^  [A-Za-z0-9_-]+:$/.test(line))state.active=line===`  ${name}:`;
  if(state.active)state.lines.push(line);
  return state;
},{active:false,lines:[]}).lines;
if(!job('build').includes("    if: github.repository == 'algoprog/hydor'")||!job('release').includes("    if: github.repository == 'algoprog/hydor' && startsWith(github.ref, 'refs/tags/v')"))throw Error('Fork must not publish upstream Electron releases');
return {...policy,upstreamVersion:original.version};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const policy=verifyForkPolicy(path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..'));
 console.log('Fork policy verified:',policy.forkRepository,policy.forkVersion,'on upstream',policy.upstreamVersion,'— manual review, no upstream desktop installation.');
}
