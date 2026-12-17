// Mirrors the native parent by holding a kernel lease for the scratch supervisor's lifetime.
import fs from 'node:fs';
import {spawn} from 'node:child_process';
export function spawnHost(source, settings, options={}) {
  const config=typeof settings==='string'?JSON.parse(settings):settings;
  if(process.platform!=='darwin')return spawn(process.execPath,['-e',source,JSON.stringify(config)],options);
  const data=fs.realpathSync(config.dataDir);
  if(!fs.statSync(data).isDirectory())throw Error('Scratch data must be a directory');
  const lease=data+'.tauri-lease';
  const fd=fs.openSync(lease,fs.constants.O_RDWR|fs.constants.O_CREAT|fs.constants.O_NOFOLLOW|fs.constants.O_NONBLOCK,0o600);
  try{
    const stat=fs.fstatSync(fd);
    if(!stat.isFile()||stat.nlink!==1||stat.uid!==fs.statSync(data).uid||(stat.mode&0o077)!==0)throw Error('Invalid private fixture lease');
  }finally{fs.closeSync(fd);}
  return spawn('/usr/bin/lockf',['-kns','-t','0',lease,process.execPath,'-e',source,JSON.stringify(config)],options);
}
