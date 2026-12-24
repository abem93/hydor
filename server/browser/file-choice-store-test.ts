import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import { FileChoiceStore, FILE_CHOICE_PIECE, type FileChoiceLease } from './file-choice-store.ts';
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'browser-file-choice-test-'));
const owner = {}, tab = {}, wrong = {};
let clock = 0;
const store = new FileChoiceStore(path.join(root, 'private'), () => clock, () => 2**40);
function fixture(multiple = true, directory = false) {
  const state = { allowed: true, live: true, attached: [] as string[] };
  const lease: FileChoiceLease = { multiple, directory, valid() { if (!state.allowed) throw Object.assign(new Error('changed'), { status: 409 }); }, alive: () => state.live, async attach(files, valid) { valid();state.attached = files; } };
  return { state, lease };
}
const body = (text: string | Buffer) => Readable.from([Buffer.from(text)]);
const code = (status: number) => (error: unknown) => !!error && (error as {status?: number}).status === status;
const batches = () => fs.readdirSync(store.folder).filter(n => n !== 'owner.json');
try {
  const a = fixture(), before = batches().length;
  const started = store.prepare(owner, tab, [{name: 'résumé.txt', size: 5}, {name: 'empty.txt', size: 0}], a.lease);
  assert.deepEqual(Object.keys(started).sort(), ['piece','token']);assert.equal(started.piece, FILE_CHOICE_PIECE);
  await assert.rejects(store.piece(wrong, tab, started.token, 0, 0, body('hello')), code(409));
  await assert.rejects(store.finish(owner, wrong, started.token), code(409));
  assert.deepEqual(await store.piece(owner, tab, started.token, 0, 0, body('he')), {received: 2});
  assert.deepEqual(await store.piece(owner, tab, started.token, 0, 2, body('llo')), {received: 5});
  await store.finish(owner, tab, started.token);
  assert.deepEqual(a.state.attached.map(p => path.basename(p)), ['résumé.txt', 'empty.txt']);
  assert.equal(fs.readFileSync(a.state.attached[0], 'utf8'), 'hello');assert.equal(fs.statSync(a.state.attached[1]).size, 0);
  if (process.platform !== 'win32') for (const file of a.state.attached) assert.equal(fs.statSync(file).mode & 0o777, 0o600);
  await assert.rejects(store.finish(owner, tab, started.token), code(409));
  a.state.allowed = false;store.sweep();assert(fs.existsSync(a.state.attached[0]), 'Handing control back preserves attached files');
  a.state.live = false;store.sweep();assert.equal(batches().length, before);

  const d = fixture(true, true), dir = store.prepare(owner, tab, [{name: 'one.txt', size: 3, relativePath: 'Chosen/sub/one.txt'}], d.lease);
  await store.piece(owner, tab, dir.token, 0, 0, body('one'));await store.finish(owner, tab, dir.token);
  assert.equal(path.basename(d.state.attached[0]), 'Chosen');assert.equal(fs.readFileSync(path.join(d.state.attached[0], 'sub/one.txt'), 'utf8'), 'one');d.state.live = false;store.sweep();

  for (const meta of [[], [{name: '../secret', size: 0}], [{name: 'bad\\name', size: 0}], [{name: 'x', size: -1}], [{name: 'x', size: 2**40}], [{name: 'x', size: 1.5}], [{name: '\0', size: 0}]]) assert.throws(() => store.prepare(owner, tab, meta, fixture().lease));
  assert.throws(() => store.prepare(owner, tab, [{name:'one',size:0},{name:'two',size:0}], fixture(false).lease), code(400));
  for (const relativePath of ['../x', 'root/../x', '/root/x', 'root//x', 'root\\x']) assert.throws(() => store.prepare(owner, tab, [{name:'x',size:0,relativePath}], fixture(true,true).lease), code(400));
  assert.throws(() => store.prepare(owner, tab, [{name:'x',size:0,relativePath:'root/x'},{name:'y',size:0,relativePath:'other/y'}], fixture(true,true).lease), code(400));
  assert.throws(() => store.prepare(owner, tab, [{name:'X',size:0,relativePath:'root/X'},{name:'x',size:0,relativePath:'root/x'}], fixture(true,true).lease), code(400));

  for (const kind of ['cancel','changed','expiry','oversize','offset','incomplete','symlink','hardlink']) {
    const f = fixture(), s = store.prepare(owner, tab, [{name:'selected.txt',size:2}], f.lease), file = path.join(store.folder, s.token, '0/selected.txt');
    if (kind === 'cancel') { store.cancel(owner,tab,s.token);assert.deepEqual(f.state.attached,[]); }
    if (kind === 'changed') { f.state.allowed=false;store.sweep(); }
    if (kind === 'expiry') { clock += 600001;store.sweep(); }
    if (kind === 'oversize') await assert.rejects(store.piece(owner,tab,s.token,0,0,body('too large')),code(413));
    if (kind === 'offset') await assert.rejects(store.piece(owner,tab,s.token,0,1,body('x')),code(409));
    if (kind === 'incomplete') await assert.rejects(store.finish(owner,tab,s.token),code(409));
    if (kind === 'symlink') { fs.unlinkSync(file);fs.symlinkSync(path.join(root,'foreign'),file);await assert.rejects(store.piece(owner,tab,s.token,0,0,body('ok'))); }
    if (kind === 'hardlink') { fs.linkSync(file,path.join(root,'hardlink'));await assert.rejects(store.piece(owner,tab,s.token,0,0,body('ok')));assert.equal(fs.readFileSync(path.join(root,'hardlink'),'utf8'),''); }
    assert(!fs.existsSync(path.join(store.folder,s.token)),kind+' removes staged files');
    assert.deepEqual(f.state.attached,[],kind+' never attaches');
  }
  const f=fixture(), s=store.prepare(owner,tab,[{name:'changed.txt',size:2}],f.lease);
  const changed=Readable.from((async function*(){yield Buffer.from('o');f.state.live=false;yield Buffer.from('k');})());
  await assert.rejects(store.piece(owner,tab,s.token,0,0,changed),code(409));assert(!fs.existsSync(path.join(store.folder,s.token)));

  const slow=fixture(), open=store.prepare(owner,tab,[{name:'slow.txt',size:2}],slow.lease), stream=new Readable({read(){}});
  const writing=store.piece(owner,tab,open.token,0,0,stream);await new Promise(r=>setImmediate(r));
  await assert.rejects(store.finish(owner,tab,open.token),code(409));store.cancel(owner,tab,open.token);await assert.rejects(writing,code(409));assert.equal(batches().length,0);
  const uncertain=fixture(), attach=uncertain.lease.attach;
  uncertain.lease.attach=async(files,valid)=>{await attach(files,valid);throw Error('lost confirmation');};
  const unknown=store.prepare(owner,tab,[{name:'ack.txt',size:2}],uncertain.lease);
  await store.piece(owner,tab,unknown.token,0,0,body('ok'));await assert.rejects(store.finish(owner,tab,unknown.token),/lost confirmation/);
  uncertain.state.allowed=false;store.sweep();assert.equal(fs.readFileSync(uncertain.state.attached[0],'utf8'),'ok','Lost confirmation retains potentially attached bytes');
  uncertain.state.live=false;store.sweep();assert(!fs.existsSync(uncertain.state.attached[0]));
  let acknowledge!:()=>void;const ack=new Promise<void>(resolve=>acknowledge=resolve),during=fixture(),send=during.lease.attach;
  during.lease.attach=async(files,valid)=>{await send(files,valid);during.state.allowed=false;await ack;};
  const flight=store.prepare(owner,tab,[{name:'flight.txt',size:2}],during.lease);await store.piece(owner,tab,flight.token,0,0,body('ok'));
  const finishing=store.finish(owner,tab,flight.token);while(during.state.allowed)await new Promise(resolve=>setImmediate(resolve));store.sweep();assert(fs.existsSync(during.state.attached[0]),'A consumed request remains alive during its acknowledgement');acknowledge();await finishing;assert(fs.existsSync(during.state.attached[0]));during.state.live=false;store.sweep();
  const replaced=store.prepare(owner,tab,[{name:'old.txt',size:2}],fixture().lease),paused=new Readable({read(){}});
  const oldWrite=store.piece(owner,tab,replaced.token,0,0,paused),oldRejected=assert.rejects(oldWrite,code(409));await new Promise(resolve=>setImmediate(resolve));await store.replacePending(owner,tab);await oldRejected;assert(!fs.existsSync(path.join(store.folder,replaced.token)));
  const first=store.prepare(owner,tab,[{name:'first.txt',size:1}],fixture().lease);const second=store.prepare(owner,tab,[{name:'second.txt',size:1}],fixture().lease);assert(!fs.existsSync(path.join(store.folder,first.token)));store.cancel(owner,tab,second.token);
  const limits = [] as {tab:object;token:string}[];
  for (let i=0;i<8;i++){const each={};limits.push({tab:each,token:store.prepare(owner,each,[{name:'x',size:0}],fixture().lease).token});}
  assert.throws(()=>store.prepare(owner,tab,[{name:'x',size:0}],fixture().lease),code(429));
  for(const item of limits)store.cancel(owner,item.tab,item.token);
  const huge=store.prepare(owner,tab,[{name:'one',size:1024*1024*1024}],fixture().lease);
  assert.throws(()=>store.prepare(owner,{},[{name:'two',size:1}],fixture().lease),code(429));store.cancel(owner,tab,huge.token);
  const full=new FileChoiceStore(path.join(root,'full'),()=>clock,()=>0);
  try{assert.throws(()=>full.prepare(owner,tab,[{name:'x',size:1}],fixture().lease),code(507));assert.deepEqual(fs.readdirSync(full.folder),['owner.json']);}finally{await full.close();}
  const pending=fixture(), last=store.prepare(owner,tab,[{name:'last.txt',size:2}],pending.lease), stalled=new Readable({read(){}});
  const work=store.piece(owner,tab,last.token,0,0,stalled);const rejected=assert.rejects(work,code(409));await new Promise(r=>setImmediate(r));await store.close();await rejected;assert(!fs.existsSync(store.folder));
  assert.throws(()=>store.prepare(owner,tab,[{name:'x',size:0}],fixture().lease),code(409));
  console.log('PASS chosen file staging: exact bytes/names, empty/multiple/folder files, document lifetime, wrong owner/tab/replay, traversal and duplicate names, cancellation/expiry/size/offset/partial completion, symlink/hardlink fences, navigation during transfer and bounded shutdown.');
} finally { await store.close();fs.rmSync(root,{recursive:true,force:true}); }
