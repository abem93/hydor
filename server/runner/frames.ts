// Wire format between the server and a runner: [type u8][length u32 BE][payload].
export const FRAME_STDOUT = 1;
export const FRAME_CONTROL = 2;
export const FRAME_STDERR = 3;

export function encodeFrame(type: number, payload: Buffer | string): Buffer {
  const body = typeof payload === 'string' ? Buffer.from(payload, 'utf8') : payload;
  const head = Buffer.allocUnsafe(5);
  head.writeUInt8(type, 0);
  head.writeUInt32BE(body.length, 1);
  return Buffer.concat([head, body]);
}

export class FrameDecoder {
  private buf: Buffer = Buffer.alloc(0);

  push(chunk: Buffer, onFrame: (type: number, payload: Buffer) => void) {
    this.buf = this.buf.length ? Buffer.concat([this.buf, chunk]) : chunk;
    while (this.buf.length >= 5) {
      const len = this.buf.readUInt32BE(1);
      if (this.buf.length < 5 + len) break;
      const type = this.buf.readUInt8(0);
      const payload = this.buf.subarray(5, 5 + len);
      this.buf = this.buf.subarray(5 + len);
      onFrame(type, payload);
    }
  }
}

/** Splits a byte stream into UTF-8 lines without breaking multi-byte characters. */
export class LineSplitter {
  private rest: Buffer | null = null;

  /** Like push, also giving each line's byte offset in the stream; `at` is where this chunk starts. */
  pushAt(chunk: Buffer, at: number, onLine: (line: string, offset: number) => void) {
    const base = at - (this.rest?.length ?? 0);
    const data = this.rest ? Buffer.concat([this.rest, chunk]) : chunk;
    let start = 0;
    for (;;) {
      const nl = data.indexOf(10, start);
      if (nl < 0) break;
      if (nl > start) onLine(data.toString('utf8', start, nl), base + start);
      start = nl + 1;
    }
    this.rest = start < data.length ? Buffer.from(data.subarray(start)) : null;
  }

  push(chunk: Buffer, onLine: (line: string) => void) {
    const data = this.rest ? Buffer.concat([this.rest, chunk]) : chunk;
    let start = 0;
    for (;;) {
      const nl = data.indexOf(10, start);
      if (nl < 0) break;
      if (nl > start) onLine(data.toString('utf8', start, nl));
      start = nl + 1;
    }
    // Copy the tail so a large chunk is not kept alive by a short remainder.
    this.rest = start < data.length ? Buffer.from(data.subarray(start)) : null;
  }
}

/**
 * Where a runner listens. On Linux and macOS: a private Unix socket, normally `sock` in its folder. Long paths use
 * a private temporary socket and a keyed address record in the run folder. On
 * Windows: a named pipe with a random name; `sock` in its folder is then a file that holds that name and a key, which
 * a client sends first ({ op: 'auth' }) before it hears anything, since a pipe cannot be kept to its owner the way the
 * socket's file is (your data folder can).
 */
export interface RunnerAddress {
  path: string;
  key?: string;
}

/** Portable native pathname limits documented by Node; Windows uses its named-pipe transport. */
export const UNIX_SOCKET_PATH_BYTES=process.platform==='linux'?107:103;

/** A shared writable base must be owned by the system/person and protect children with its sticky bit. */
export function privateRunnerTmp(fs:typeof import('node:fs')):string {
 const uid=process.getuid?.(),base=fs.realpathSync('/tmp'),st=fs.lstatSync(base);
 if(uid===undefined||!st.isDirectory()||st.isSymbolicLink()||(st.uid!==0&&st.uid!==uid)||((st.mode&0o022)!==0&&(st.mode&0o1000)===0))
  throw new Error('Hydor could not create a private connection for this session');
 return base;
}

/** The original short Unix socket, or a bounded private address record after its endpoint is listening. */
export function readAddress(dir:string,fs:typeof import('node:fs'),path:typeof import('node:path')):RunnerAddress|null {
 const file=path.join(dir,'sock');let fd:number|undefined;
 try{
  const entry=fs.lstatSync(file);
  if(process.platform!=='win32'&&entry.isSocket())return Buffer.byteLength(file)<=UNIX_SOCKET_PATH_BYTES?{path:file}:null;
  if(!entry.isFile()||entry.isSymbolicLink())return null;
  fd=fs.openSync(file,fs.constants.O_RDONLY|(fs.constants.O_NOFOLLOW??0));
  const st=fs.fstatSync(fd);
  if(!st.isFile()||st.size>1024)return null;
  if(process.platform!=='win32'&&(st.uid!==process.getuid?.()||(st.mode&0o077)!==0))return null;
  const bytes=Buffer.alloc(1025),length=fs.readSync(fd,bytes,0,bytes.length,0);
  if(length>1024)return null;
  const value:unknown=JSON.parse(bytes.subarray(0,length).toString('utf8'));
  if(!value||typeof value!=='object'||!('path' in value)||typeof value.path!=='string'||!('key' in value)||typeof value.key!=='string')return null;
  if(process.platform!=='win32'){
   if(!/^[0-9a-f]{48}$/.test(value.key)||Buffer.byteLength(value.path)>UNIX_SOCKET_PATH_BYTES)return null;
   const parent=path.dirname(value.path),base=privateRunnerTmp(fs);
   if(path.dirname(parent)!==base||!/^hydor-runner-[A-Za-z0-9_-]{6,32}$/.test(path.basename(parent))||value.path!==path.join(parent,'sock'))return null;
   const folder=fs.lstatSync(parent),socket=fs.lstatSync(value.path),uid=process.getuid?.();
   if(!folder.isDirectory()||folder.isSymbolicLink()||folder.uid!==uid||(folder.mode&0o077)!==0||!socket.isSocket()||socket.uid!==uid||(socket.mode&0o077)!==0)return null;
  }
  return {path:value.path,key:value.key};
 }catch{return null;}
 finally{if(fd!==undefined)fs.closeSync(fd);}
}
