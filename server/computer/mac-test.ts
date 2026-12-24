import { strict as assert } from 'node:assert';
import { execFile, spawn } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { promisify } from 'node:util';
import { runInNewContext } from 'node:vm';
import { DRIVER_LOOP, type DriverOut } from './driver.ts';
import { asciiJson, Helper } from './helper.ts';
import { captureMac, drive } from './mac.ts';
import { MAX_SIDE, toPicture, toScreen, type Op } from './plan.ts';

function runStdio(chunks: string[], writeReply: (value: unknown) => void, typed: string[]) {
  const dollar = Object.assign((s: string) => ({ dataUsingEncoding: () => Buffer.from(s, 'utf8') }), {
    NSFileHandle: {
      fileHandleWithStandardInput: { get availableData() {
        const bytes = Buffer.from(chunks.shift() ?? '', 'ascii');
        return { length: String(bytes.length), bytes };
      } },
      fileHandleWithStandardOutput: { writeData: (data: Buffer) => writeReply(JSON.parse(data.toString('utf8'))) },
    },
    NSString: { alloc: { initWithDataEncoding: (data: { bytes: Buffer }) => data.bytes.toString('utf8') } },
    CGEventCreate: () => ({}),
    CGEventGetLocation: () => ({ x: 10, y: 20 }),
  });
  runInNewContext(DRIVER_LOOP + '\n type = typeText; run();', {
    $: dollar,
    ObjC: { import() {}, unwrap: (s: string) => s },
    typeText: (s: string) => { typed.push(s); return 'array'; },
  }, { timeout: 1_000 });
}

test('the JXA loop handles split and coalesced requests, and recovers after malformed frames and action errors', () => {
  const text = 'Γεια 😀\nnext';
  const first = asciiJson({ id: 1, ops: [{ op: 'type', text }] });
  const split = first.indexOf('\\ud83d') + 4;
  const chunks = [
    first.slice(0, split),
    first.slice(split) + '\n{"id":2,"ops":[{"op":"bad"}]}\n' +
      '{broken json}\n{"ops":[{"op":"type","text":"no id"}]}\n' +
      '{"id":3,"ops":null}\n{"id":4,"ops":[{"op":"pos"}]}\n',
  ];
  const replies: unknown[] = [];
  const typed: string[] = [];
  runStdio(chunks, (reply) => replies.push(reply), typed);
  assert.deepEqual(typed, [text]);
  assert.deepEqual(replies, [
    { ready: true },
    { id: 1, ok: true, out: { done: 1, positions: [], typed: 'array' } },
    { id: 2, ok: false, error: 'Error: unknown step: bad' },
    { id: 3, ok: false, error: 'Error: expected a list of operations' },
    { id: 4, ok: true, out: { done: 1, positions: [{ x: 10, y: 20 }] } },
  ]);
});

test('EOF drops an unterminated request without acting on it', () => {
  const typed: string[] = [];
  const replies: unknown[] = [];
  runStdio(['{"id":1,"ops":[{"op":"type","text":"no newline"}]}'], (reply) => replies.push(reply), typed);
  assert.deepEqual(replies, [{ ready: true }]);
  assert.deepEqual(typed, []);
});

test('a broken output pipe stops the loop without a second reply or another action', () => {
  const typed: string[] = [];
  const replies: unknown[] = [];
  const write = (reply: unknown) => {
    replies.push(reply);
    if (replies.length > 1) throw new Error('broken pipe');
  };
  const chunk = '{"id":1,"ops":[{"op":"type","text":"first"}]}\n{"id":2,"ops":[{"op":"type","text":"second"}]}\n';
  assert.throws(() => runStdio([chunk], write, typed), /broken pipe/);
  assert.deepEqual(typed, ['first']);
  assert.deepEqual(replies, [{ ready: true }, { id: 1, ok: true, out: { done: 1, positions: [], typed: 'array' } }]);
});

const ops: Op[] = [{ op: 'move', x: 20, y: 10 }];
const done = { done: 1, positions: [] };

const makeHelper = (source: string) => new Helper({
  name: 'Test Mac helper',
  command: () => ({ cmd: process.execPath, args: ['-e', source] }),
  startMs: 5_000,
});

test('the single invocation runs exactly once when the persistent process fails before ready', async () => {
  const persistent = makeHelper('process.exit(6)');
  let fallback = 0;
  let started = 0;
  const out = await drive(ops, undefined, () => started++, persistent, async (steps, _signal, sent) => {
    assert.deepEqual(steps, ops);
    sent?.();
    fallback++;
    return done;
  });
  assert.deepEqual(out, done);
  assert.equal(fallback, 1);
  assert.equal(started, 1);
});

test('an operation sent to the helper is never replayed after it exits', async () => {
  const persistent = makeHelper(`
    console.log(JSON.stringify({ready: true}));
    process.stdin.once('data', () => process.exit(7));
  `);
  let started = 0;
  await assert.rejects(drive(ops, undefined, () => started++, persistent, async () => assert.fail('replayed an operation')), /exit 7/);
  assert.equal(started, 1);
});

test('Stop while the driver starts prevents both execution paths', async () => {
  const controller = new AbortController();
  let stopped = false;
  const persistent = {
    async start() { controller.abort(); return { ready: true }; },
    async call() { return assert.fail('sent an operation after Stop'); },
    stop() { stopped = true; },
  };
  await assert.rejects(drive(ops, controller.signal, undefined, persistent, async () => assert.fail('fell back after Stop')), /Stopped/);
  assert.ok(stopped);
});

test('Stop after send kills the child without replaying the batch', async () => {
  const persistent = makeHelper(`
    console.log(JSON.stringify({ready: true}));
    process.stdin.resume();
  `);
  const controller = new AbortController();
  try {
    await assert.rejects(drive(ops, controller.signal, () => controller.abort(), persistent, async () => assert.fail('replayed a stopped batch')), /Stopped/);
    assert.equal(persistent.facts?.ready, true);
  } finally {
    persistent.stop();
  }
});

const meta: DriverOut = {
  done: 1,
  positions: [],
  displayId: 42,
  info: { display: { x: 0, y: 0, w: 1440, h: 900 }, displays: 2, pos: { x: 720, y: 450 }, app: 'Finder' },
};
const jpeg = Buffer.from('ffd8ffc00008080320050001ffd9', 'hex'); // 1280 × 800 JPEG frame header.
const nativeCapture = { displayId: '42', display: meta.info!.display!, jpeg: jpeg.toString('base64') };

function withJpegBounds(width: number, height: number): typeof nativeCapture {
  const bytes = Buffer.from(jpeg);
  bytes.writeUInt16BE(height, 7);
  bytes.writeUInt16BE(width, 9);
  return { ...nativeCapture, jpeg: bytes.toString('base64') };
}

test('a Retina desktop JPEG keeps CoreGraphics points and current pointer and app metadata', async () => {
  const shot = await captureMac(undefined, async () => nativeCapture, async () => meta, async () => assert.fail('used disk'));
  assert.deepEqual(shot, {
    jpeg, geo: { width: 1280, height: 800, x: 0, y: 0, w: 1440, h: 900 }, app: 'Finder', displays: 2, pos: { x: 720, y: 450 },
  });
  assert.deepEqual(toScreen([640, 400], shot.geo), shot.pos);
  assert.deepEqual(toPicture(shot.pos!, shot.geo), [640, 400]);
  assert.equal(toPicture({ x: -300, y: 450 }, shot.geo), null);
});

test('capture errors, invalid JPEGs and display changes fall back once', async () => {
  const fallbackShot = { jpeg, geo: { width: 1280, height: 800, x: 0, y: 0, w: 1440, h: 900 } };
  let fallbacks = 0;
  const fallback = async () => { fallbacks++; return fallbackShot; };
  const candidates = [
    undefined,
    async () => { throw new Error('IPC failed'); },
    async () => ({ ...nativeCapture, jpeg: 'bad JPEG' }),
    async () => ({ ...nativeCapture, jpeg: jpeg.subarray(0, -2).toString('base64') }),
    async () => withJpegBounds(1281, 800),
    async () => withJpegBounds(1280, 720),
    async () => withJpegBounds(0, 800),
    async () => ({ ...nativeCapture, displayId: undefined }),
    async () => ({ ...nativeCapture, displayId: '43' }),
    async () => ({ ...nativeCapture, display: { ...nativeCapture.display, w: 1920 } }),
    async () => ({ ...nativeCapture, display: { ...nativeCapture.display, x: 1440 } }),
  ];
  for (const capture of candidates) assert.equal(await captureMac(undefined, capture, async () => meta, fallback), fallbackShot);
  assert.equal(fallbacks, candidates.length);
});

test('Stop returns before the desktop capture replies and skips fallback', async () => {
  const controller = new AbortController();
  let finish!: () => void;
  const pending = new Promise<typeof nativeCapture>((resolve) => { finish = () => resolve(nativeCapture); });
  const result = captureMac(controller.signal, () => pending, async () => meta, async () => assert.fail('fell back after Stop'));
  controller.abort();
  await assert.rejects(result, /Stopped/);
  finish();
});

test('Electron uses the identified display, independent of order, or fails closed', async () => {
  const primary = { id: 42, bounds: { x: 0, y: 0, width: 1440, height: 900 }, size: { width: 1440, height: 900 }, scaleFactor: 2 };
  const source = (display_id: string, bytes: Buffer) => ({
    display_id,
    thumbnail: {
      isEmpty: () => false,
      getSize: () => ({ width: 2560, height: 1600 }),
      resize: ({ width }: { width?: number }) => {
        assert.equal(width, 1280);
        return { toJPEG: () => bytes };
      },
    },
  });
  const secondary = source('43', Buffer.from('secondary display'));
  let sources = [secondary, source('42', jpeg)];
  let current = primary;
  const electron = {
    desktopCapturer: {
      async getSources(options: { thumbnailSize: { width: number; height: number } }) {
        assert.equal(options.thumbnailSize.width, 1280);
        assert.equal(options.thumbnailSize.height, 800);
        return sources;
      },
    },
    screen: { getPrimaryDisplay: () => current, getAllDisplays: () => [primary, { id: 43 }] },
  };
  const module = { exports: {} as { capture: (max: number, quality: number) => Promise<unknown> } };
  runInNewContext(await readFile('desktop/glow.cjs', 'utf8'), {
    module, require: (name: string) => name === 'electron' ? electron : {},
    process: { platform: 'darwin' }, setTimeout, clearTimeout,
  });
  assert.deepEqual(JSON.parse(JSON.stringify(await module.exports.capture(MAX_SIDE, 70))), { ...nativeCapture, displays: 2 });
  sources = [secondary, source('', jpeg)];
  await assert.rejects(module.exports.capture(MAX_SIDE, 70), /could not be captured/);
  sources = [secondary, source('42', jpeg)];
  const capture = module.exports.capture(MAX_SIDE, 70);
  current = { ...primary, bounds: { ...primary.bounds, width: 1280 } };
  await assert.rejects(capture, /main display changed/);
});

function nativeHelper() {
  return new Helper({
    name: 'Native Mac helper (test)',
    command: () => ({ cmd: '/usr/bin/osascript', args: ['-l', 'JavaScript', '-e', DRIVER_LOOP] }),
    startMs: 5_000,
  });
}

test('native macOS osascript answers successive CoreGraphics requests over the same pipe', { skip: process.platform !== 'darwin' }, async () => {
  const helper = nativeHelper();
  try {
    const ready = helper.start();
    const first = await drive([{ op: 'info' }], undefined, undefined, helper, async () => assert.fail('persistent startup failed'));
    assert.ok(first.displayId && first.info?.display?.w && first.info?.display?.h);
    assert.ok(Number.isFinite(first.info?.pos?.x) && Number.isFinite(first.info?.pos?.y));
    const next = await drive([{ op: 'pos' }], undefined, undefined, helper, async () => assert.fail('persistent startup failed'));
    assert.equal(next.done, 1);
    assert.equal(next.positions.length, 1);
    assert.equal(helper.start(), ready);
  } finally {
    helper.stop();
  }
});

test('native stdio recognizes EOF and discards an incomplete frame without spinning', { skip: process.platform !== 'darwin' }, async () => {
  for (const tail of ['', asciiJson({ id: 2, ops: [] })]) {
    const child = spawn('/usr/bin/osascript', ['-l', 'JavaScript', '-e', DRIVER_LOOP], { stdio: ['pipe', 'pipe', 'pipe'] });
    let output = '', errors = '';
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', chunk => { output += chunk; });
    child.stderr.on('data', chunk => { errors += chunk; });
    const done = new Promise<{ code: number | null; signal: NodeJS.Signals | null }>((resolve, reject) => {
      child.once('error', reject);
      child.once('close', (code, signal) => resolve({ code, signal }));
    });
    const timeout = setTimeout(() => child.kill('SIGKILL'), 5_000);
    child.stdin.on('error', () => {});
    child.stdin.end(asciiJson({ id: 1, ops: [] }) + '\n' + tail);
    try {
      const result = await done;
      assert.equal(result.signal, null, 'EOF must not need a forced stop');
      assert.equal(result.code, 0, errors);
      assert.deepEqual(output.trim().split('\n').map(line => JSON.parse(line)), [
        { ready: true },
        { id: 1, ok: true, out: { done: 0, positions: [] } },
      ]);
    } finally {
      clearTimeout(timeout);
      if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL');
    }
  }
});

// Set HYDOR_MAC_TEST_ELECTRON to the existing Electron executable on a Mac with Screen Recording granted.
const electronPath = process.env.HYDOR_MAC_TEST_ELECTRON;
test('native desktopCapturer JPEG matches the main display from osascript', { skip: process.platform !== 'darwin' || !electronPath }, async () => {
  const tmp = await mkdtemp(path.join(tmpdir(), 'hydor-mac-capture-test-'));
  const script = path.join(tmp, 'capture.cjs');
  const glowPath = path.resolve('desktop/glow.cjs');
  const helper = nativeHelper();
  try {
    await writeFile(script, `
      const { app, BrowserWindow, nativeImage, screen } = require('electron');
      app.setPath('userData', ${JSON.stringify(tmp)});
      app.whenReady().then(async () => {
        const d = screen.getPrimaryDisplay();
        const x = d.bounds.x + Math.round(d.bounds.width / 2);
        const y = d.bounds.y + Math.round(d.bounds.height / 2);
        const win = new BrowserWindow({ x: x - 80, y: y - 80, width: 160, height: 160,
          frame: false, show: false, alwaysOnTop: true, backgroundColor: '#123456' });
        await win.loadURL('data:text/html,<body style="background:%23123456"></body>');
        win.showInactive();
        await new Promise((resolve) => setTimeout(resolve, 500));
        const shot = await require(${JSON.stringify(glowPath)}).capture(${MAX_SIDE}, 70);
        const image = nativeImage.createFromBuffer(Buffer.from(shot.jpeg, 'base64'));
        const { width, height } = image.getSize();
        const pixel = (Math.floor(height / 2) * width + Math.floor(width / 2)) * 4;
        const bgra = image.toBitmap();
        if (Math.abs(bgra[pixel] - 0x56) + Math.abs(bgra[pixel + 1] - 0x34) + Math.abs(bgra[pixel + 2] - 0x12) > 30)
          throw new Error('The main display JPEG does not show the test window. Check Screen Recording permission.');
        process.stdout.write(JSON.stringify(shot), () => app.exit(0));
      }).catch((error) => { console.error(error); app.exit(1); });
    `);
    const shot = await captureMac(undefined, async () => {
      const { stdout } = await promisify(execFile)(electronPath!, [script], { timeout: 20_000, maxBuffer: 8 << 20 });
      return JSON.parse(stdout);
    }, () => drive([{ op: 'info' }], undefined, undefined, helper, async () => assert.fail('persistent startup failed')),
    async () => assert.fail('native desktop JPEG or its display metadata failed validation'));
    assert.ok(shot.jpeg.length > 100);
    assert.ok(shot.geo.w > 0 && shot.geo.h > 0);
  } finally {
    helper.stop();
    await rm(tmp, { recursive: true, force: true });
  }
});
