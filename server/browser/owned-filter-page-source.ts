// Fixed installed dependency bytes, never a path supplied by a page or route.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {APP_ROOT} from '../config.ts';
export function ownedFilterSelectors(): string {
  const file=path.join(APP_ROOT,'node_modules/@ghostery/adblocker-extended-selectors/dist/adblocker.umd.min.js');
  const before=fs.lstatSync(file);
  if(!before.isFile()||before.isSymbolicLink()||before.size!==14134)throw Error('The bundled selector runtime changed');
  const fd=fs.openSync(file,fs.constants.O_RDONLY|fs.constants.O_NOFOLLOW|fs.constants.O_NONBLOCK);
  try {
    const opened=fs.fstatSync(fd),text=fs.readFileSync(fd,'utf8'),after=fs.fstatSync(fd);
    if(opened.ino!==before.ino||opened.dev!==before.dev||after.size!==opened.size||after.mtimeMs!==opened.mtimeMs||crypto.createHash('sha256').update(text).digest('hex')!=='23dd32657bd86d9db5e359149dda382c7bcda3a62b691c0d80e2bfebd6e1e2c7')throw Error('The bundled selector runtime changed');
    return text;
  }finally{fs.closeSync(fd);}
}
