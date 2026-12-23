import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fork, execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { startLocal, stopLocal, stopTmuxServer, socketPath, aliveLocal } from './local.ts';

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
if (process.argv[2] === '--worker') {
  const base=path.dirname(fs.realpathSync(process.env.DATA_DIR!)), temporary=fs.realpathSync('/tmp');
  assert(path.dirname(base)===temporary && /^hydor-exp-sockets-[A-Za-z0-9]{6}$/.test(path.basename(base)));
  assert(process.env.TMPDIR===base && fs.statSync(base).uid===process.getuid?.());
  assert(fs.realpathSync(process.env.HOME!).startsWith(temporary+path.sep));
  const id = process.argv[3], folder = path.join(process.env.DATA_DIR!, 'experiments', id);
  await startLocal({id, folder, cwd:process.env.HOME!, command:'sleep 60', env:{CUDA_VISIBLE_DEVICES:''}});
  process.send!({socket:socketPath(), id});
  process.on('message', async () => {
    try {
      await stopLocal(id, folder, 0);
      for (let i=0; i<100 && aliveLocal(id, folder); i++) await sleep(50);
      assert(!aliveLocal(id, folder), 'the generated wrapper stopped');
      await stopTmuxServer();
      process.exit(0);
    } catch (e) { console.error(e); process.exit(1); }
  });
} else if (process.platform === 'win32') {
  console.log('SKIP tmux isolation requires Unix');
} else {
  assert(process.env.DATA_DIR?.startsWith('/tmp/'));
  const root = fs.realpathSync(fs.mkdtempSync('/tmp/hydor-exp-sockets-'));
  const children: ReturnType<typeof fork>[] = [];
  const sockets = new Set<string>();
  try {
    const started = await Promise.all(['first-data-', 'second-data-'].map(async (name) => {
      const data=path.join(root,name.repeat(10)); fs.mkdirSync(data);
      const id=randomUUID().replaceAll('-','');
      const child=fork(import.meta.filename,['--worker',id],{env:{...process.env,DATA_DIR:data,TMPDIR:root},stdio:['ignore','ignore','pipe','ipc']});
      children.push(child);
      let errors='';child.stderr!.on('data',b=>errors+=b);
      return await new Promise<{socket:string;id:string}>((resolve,reject)=>{
        const timer=setTimeout(()=>reject(Error('Generated experiment startup timeout: '+errors)),15_000);
        child.once('message',value=>{clearTimeout(timer);resolve(value as {socket:string;id:string});});
        child.once('exit',code=>{clearTimeout(timer);reject(Error('Generated experiment startup exited '+code+': '+errors));});
      });
    }));
    for (const own of started) sockets.add(own.socket);
    assert.notEqual(started[0].socket,started[1].socket,'separate data folders must not share a tmux server');
    for (const own of started) {
      const listed=execFileSync('tmux',['-S',own.socket,'list-sessions','-F','#{session_name}'],{encoding:'utf8',timeout:5000});
      assert(listed.includes(`x${own.id}`));
      assert(!listed.includes(`x${started.find(x=>x!==own)!.id}`));
    }
    await new Promise<void>((resolve, reject) => {
      const timer=setTimeout(()=>reject(Error('First experiment cleanup timed out')),15_000);
      children[0].once('exit',code=>{clearTimeout(timer);code===0?resolve():reject(Error('First experiment cleanup failed'));});
      children[0].send({stop:true});
    });
    assert(execFileSync('tmux',['-S',started[1].socket,'list-sessions','-F','#{session_name}'],{encoding:'utf8',timeout:5000}).includes(`x${started[1].id}`),'stopping one server leaves the other job attached');
    console.log('PASS independent servers and stopping one preserves the other live experiment');
  } finally {
    const codes=await Promise.all(children.map(async child=>{
      if(child.exitCode!==null||child.signalCode!==null)return child.exitCode;
      return await new Promise<number|null>(resolve=>{
        const timer=setTimeout(()=>child.kill('SIGKILL'),15_000);
        child.once('exit',code=>{clearTimeout(timer);resolve(code);});
        child.send({stop:true});
      });
    }));
    for (const socket of sockets) {
      const dir=path.dirname(socket);
      if (/^hydor-terminal-[A-Za-z0-9]{6}$/.test(path.basename(dir))) try { fs.rmdirSync(dir); } catch {}
    }
    fs.rmSync(root,{recursive:true,force:true});
    assert(codes.every(code=>code===0),'all generated workers clean up their own jobs');
  }
}
