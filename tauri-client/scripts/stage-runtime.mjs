// Reuses the upstream platform staging process; never reads user data or installed app resources.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const client=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),root=path.dirname(client);
const staged=path.join(root,'desktop/build'),out=path.join(client,'runtime');
if(!fs.existsSync(path.join(staged,'node/bin/node'))||!fs.existsSync(path.join(staged,'bin/tmux')))throw Error('Run desktop/scripts/stage.sh in the isolated worktree first');
const digest=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
if(digest(path.join(root,'package-lock.json'))!==digest(path.join(staged,'server/package-lock.json')))throw Error('Dependency lock changed; stage production dependencies again');
fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(out,{recursive:true});
for(const item of ['node','bin','server','BUILD'])fs.cpSync(path.join(staged,item),path.join(out,item),{recursive:true,force:true,verbatimSymlinks:true});
// Refresh the launcher too when staging is reused after a source-only change.
const launcher=/^write_launcher\(\) \{\n[\s\S]*?\n\}\n/m.exec(fs.readFileSync(path.join(root,'desktop/scripts/stage.sh'),'utf8'))?.[0];
if(!launcher)throw Error('Upstream runtime launcher was not found');
execFileSync('bash',['-c',launcher+'\nwrite_launcher "$1"','x',path.join(out,'bin/hydor')]);
// Rebuilds may change source assets without changing the production dependency lock.
for(const item of ['dist','docs/guide','web/src/i18n'])fs.rmSync(path.join(out,'server',item),{recursive:true,force:true});
for(const item of ['package.json','package-lock.json','CHANGELOG.md','LICENSE','NOTICE','dist/server','dist/web','server/find/shipped-vectors.json','server/webapps/services.json','server/memory/embed_worker.py','server/images/picture_worker.py','server/documents/pdf/fonts','server/computer/x11-helper.py','server/computer/windows-helper.cs','scripts/agent-tools/bin','scripts/agent-tools/lib','web/src/i18n','docs/guide','catalog','skills','plugins'])fs.cpSync(path.join(root,item),path.join(out,'server',item),{recursive:true,force:true,verbatimSymlinks:true});
// Shared notice policy and its private Tauri adapter are authenticated runtime resources.
for(const [from,to] of [['desktop/filter-helper/manifest.json','desktop/filter-helper/manifest.json'],['desktop/filter-helper/helper.html','desktop/filter-helper/helper.html'],['desktop/filter-helper/frame.js','desktop/filter-helper/frame.js'],['desktop/filter-helper/worker.js','desktop/filter-helper/worker.js'],['desktop/adblock-build.cjs','desktop/adblock-build.cjs'],['desktop/adblock-cosmetics.cjs','desktop/adblock-cosmetics.cjs'],['desktop/adblock-frame-runtime.cjs','desktop/adblock-frame-runtime.cjs'],['desktop/grab.cjs','desktop/grab.cjs'],['desktop/grab-page.cjs','desktop/grab-page.cjs'],['server/browser/crx-format.cjs','server/browser/crx-format.cjs'],['desktop/passwords.cjs','desktop/passwords.cjs'],['desktop/passwords-preload.cjs','desktop/passwords-preload.cjs'],['desktop/notices.cjs','desktop/notices.cjs'],['tauri-client/native/notices.cjs','desktop/tauri-notices.cjs'],['tauri-client/native/vault-ui.cjs','desktop/tauri-vault-ui.cjs'],['tauri-client/native/password-requests.cjs','desktop/tauri-password-requests.cjs'],['tauri-client/native/print-requests.cjs','desktop/tauri-print-requests.cjs'],['tauri-client/native/filter-requests.cjs','desktop/tauri-filter-requests.cjs']]){const target=path.join(out,'server',to);fs.mkdirSync(path.dirname(target),{recursive:true});fs.cpSync(path.join(root,from),target,{force:true});}
// Supply the exact modified source with the candidate, including uncommitted implementation files.
const sources=execFileSync('git',['ls-files','-co','--exclude-standard','-z'],{cwd:root}).toString().split('\0').filter(name=>name&&!name.startsWith('docs/audits/'));
execFileSync('tar',['-czf',path.join(out,'source.tar.gz'),'--null','-T','-'],{cwd:root,input:sources.join('\0')+'\0'});
const required=['server/desktop/filter-helper/manifest.json','server/desktop/filter-helper/helper.html','server/desktop/filter-helper/frame.js','server/desktop/filter-helper/worker.js','server/desktop/adblock-build.cjs','server/desktop/adblock-cosmetics.cjs','server/desktop/adblock-frame-runtime.cjs','server/node_modules/@ghostery/adblocker-extended-selectors/dist/adblocker.umd.min.js','server/desktop/grab.cjs','server/desktop/grab-page.cjs','node/bin/node','bin/tmux','server/package.json','server/dist/server/index.js','server/dist/server/terminal-socket.js','server/dist/web/index.html','server/desktop/notices.cjs','server/desktop/tauri-notices.cjs','server/desktop/tauri-vault-ui.cjs','server/desktop/tauri-password-requests.cjs','server/desktop/tauri-print-requests.cjs','server/desktop/tauri-filter-requests.cjs','server/desktop/passwords-preload.cjs','server/desktop/passwords.cjs','server/server/browser/crx-format.cjs'];
const critical=Object.fromEntries(required.map(name=>[name,crypto.createHash('sha256').update(fs.readFileSync(path.join(out,name))).digest('hex')]));
const version=JSON.parse(fs.readFileSync(path.join(out,'server/package.json'),'utf8')).version;
const policy=JSON.parse(fs.readFileSync(path.join(client,'upstream-policy.json'),'utf8'));
const source={base:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),modified:!!execFileSync('git',['status','--porcelain'],{cwd:root,encoding:'utf8'}).trim(),archive:'source.tar.gz',sha256:digest(path.join(out,'source.tar.gz'))};
fs.writeFileSync(path.join(out,'FORK_NOTICE'),'This is a modified workstation fork based on Hydor '+version+'. It is not the original Hydor release. Upstream copyright, LICENSE and NOTICE are preserved in server/. Corresponding modified source is in source.tar.gz.\n');
fs.writeFileSync(path.join(out,'runtime.json'),JSON.stringify({version,fork:{repository:policy.forkRepository,version:policy.forkVersion,channel:policy.channel,upstreamRepository:policy.upstreamRepository,upstreamBase:policy.upstreamBase},platform:process.platform,arch:process.arch,source,critical},null,2)+'\n');
console.log('Standalone runtime staged:',out);
