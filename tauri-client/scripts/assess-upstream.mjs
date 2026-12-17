// Read committed source metadata only: never fetch, execute candidate code, apply, publish or install.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
export function areas(files) {
  const found=new Set();
  for(const file of files) {
    if(/^(server|shared|skills|plugins|catalog)\//.test(file))found.add('shared-backend-and-agent-review');
    if(/^web\//.test(file))found.add('shared-ui-and-webkit-regression');
    if(/^desktop\//.test(file))found.add('electron-or-shared-runtime-triage');
    if(/^(tauri-client|\.github|scripts)\//.test(file))found.add('fork-build-and-release-review');
    if(/(^|\/)(package(-lock)?\.json|Cargo\.(toml|lock)|LICENSE[^/]*|NOTICE[^/]*)$/.test(file))found.add('dependency-and-license-review');
    if(/^(docs|website)\/|^(README|CHANGELOG)/.test(file))found.add('documentation-and-release-notes');
  }
  return found.size?[...found].sort():['manual-path-review'];
}
export function assess({root,base,candidate,upstreamRepository}) {
  const git=(args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:16*1024*1024});
  const resolve=(ref)=>git(['rev-parse','--verify','--end-of-options',ref+'^{commit}']).trim();
  const from=resolve(base),to=resolve(candidate);
  try{git(['merge-base','--is-ancestor',from,to]);}catch{throw Error('Candidate must descend from the recorded upstream base; review divergent history separately');}
  const commits=git(['rev-list','--reverse',from+'..'+to]).trim().split('\n').filter(Boolean).map(sha=>{
    const files=git(['diff','--no-ext-diff','--no-renames','--name-only','-z',sha+'^1',sha]).split('\0').filter(Boolean);
    return {commit:sha,subject:git(['show','--no-patch','--format=%s',sha]).trim(),url:'https://github.com/'+upstreamRepository+'/commit/'+sha,areas:areas(files),files,disposition:'pending',evidence:[],reason:''};
  });
  const files=git(['diff','--no-ext-diff','--no-renames','--name-only','-z',from,to]).split('\0').filter(Boolean);
  return {schema:1,base:from,candidate:to,commitCount:commits.length,changedFileCount:files.length,areas:areas(files),reviewRequired:true,installationAuthorized:false,commits};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
  const policy=JSON.parse(fs.readFileSync(path.join(root,'tauri-client/upstream-policy.json'),'utf8'));
  const args=process.argv.slice(2);
  if(args.length!==2||args[0]!=='--candidate')throw Error('Usage: node tauri-client/scripts/assess-upstream.mjs --candidate <fetched-commit-or-ref>');
  process.stdout.write(JSON.stringify(assess({root,base:policy.upstreamBase,candidate:args[1],upstreamRepository:policy.upstreamRepository}),null,2)+'\n');
}
