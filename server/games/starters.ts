/** Each starter becomes one editable HTML file, with one pinned engine dependency. */
const controls = `
  const directions = ['left', 'right', 'up', 'down'];
  const bindings = { ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right',
                     ArrowUp: 'up', w: 'up', ArrowDown: 'down', s: 'down' };
  const held = new Map();
  const buttons = Array.from(document.querySelectorAll('[data-key]'));

  function readControls() {
    const pressed = new Set(held.values());
    return Object.fromEntries(directions.map(key => [key, pressed.has(key)]));
  }

  function updateButtons() {
    const keys = readControls();
    for (const button of buttons) button.classList.toggle('held', keys[button.dataset.key]);
  }

  function releaseControls() {
    held.clear();
    updateButtons();
  }

  for (const event of ['keydown', 'keyup']) {
    window.addEventListener(event, e => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const id = e.code || key;
      const buttonKey = (key === 'Enter' || key === ' ') && e.target?.dataset?.key;
      const direction = Object.hasOwn(bindings, key) ? bindings[key] : buttonKey;
      if (!direction && !held.has(id)) return;
      if (event === 'keydown' && (e.ctrlKey || e.metaKey || e.altKey)) return;
      e.preventDefault();
      if (event === 'keyup') held.delete(id);
      else held.set(id, direction);
      updateButtons();
    });
  }
  for (const button of buttons) {
    button.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      e.preventDefault();
      button.setPointerCapture(e.pointerId);
      held.set(e.pointerId, button.dataset.key);
      updateButtons();
    });
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      button.addEventListener(event, e => {
        held.delete(e.pointerId);
        updateButtons();
      });
    }
  }
  window.addEventListener('blur', releaseControls);
  document.addEventListener('visibilitychange', () => { if (document.hidden) releaseControls(); });
`;

const simulation = `
  const defaults = /* hydor-tuning */ {"speed":3,"seed":42};
  const params = [
    { key: 'speed', label: 'Movement speed', min: 1, max: 8, step: 0.5, value: defaults.speed },
    { key: 'seed', label: 'Level seed', min: 1, max: 9999, step: 1, value: defaults.seed }
  ];
  const stepMs = 1000 / 60;
  const recordingLimit = 36000;
  let player, stars, frame, score;
  let paused = false, active = false, saved = null, replay = null;
  let recordingFull = false;
  let recording, accumulator = 0, previousTime = null;
  const initialPlayer = () => ({ x: 0, y: 0 });

  function resetClock() {
    accumulator = 0;
    previousTime = null;
  }

  function reset() {
    player = initialPlayer();
    score = 0;
    frame = 0;
    // One pickup per sector, jittered from the seed. The middle is the launch pad.
    let seed = params[1].value;
    function random() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    stars = Array.from({ length: 6 }, (_, i) => ({
      name: 'star-' + (i + 1),
      x: +((i % 3 - 1) * 5.8 + (random() - 0.5) * 3.6).toFixed(2),
      y: +((i < 3 ? -3.7 : 3.7) + (random() - 0.5) * 3.6).toFixed(2),
      collected: false
    }));
    active = false;
    replay = null;
    releaseControls();
    resetClock();
  }

  function snapshot() {
    return { frame, player: { ...player }, stars: stars.map(s => ({ ...s })), score,
             params: params.map(p => p.value) };
  }

  function inRange(n, min, max) {
    return Number.isFinite(n) && n >= min && n <= max;
  }

  function validPosition(p) {
    return p && inRange(p.x, -9, 9) && inRange(p.y, -7, 7);
  }

  function validSnapshot(s) {
    return s && Number.isSafeInteger(s.frame) && s.frame >= 0 && validPosition(s.player)
      && Array.isArray(s.params) && s.params.length === params.length
      && params.every((p, i) => inRange(s.params[i], p.min, p.max))
      && Array.isArray(s.stars) && s.stars.length === 6
      && Array.from(s.stars).every((p, i) => validPosition(p)
        && p.name === 'star-' + (i + 1) && typeof p.collected === 'boolean')
      && s.score === s.stars.filter(p => p.collected).length;
  }

  function restore(s) {
    frame = s.frame;
    player = { x: s.player.x, y: s.player.y };
    stars = s.stars.map(({ name, x, y, collected }) => ({ name, x, y, collected }));
    score = s.score;
    params.forEach((p, i) => { p.value = s.params[i]; });
    active = false;
    replay = null;
    releaseControls();
    resetClock();
  }

  function playRecording(r) {
    if (!r || r.version !== 1 || !validSnapshot(r.initial) || !Array.isArray(r.inputs)
        || r.inputs.length > recordingLimit) throw Error('Invalid recording');
    for (const keys of r.inputs) {
      if (!keys || !directions.every(key => typeof keys[key] === 'boolean')) throw Error('Invalid recorded input');
    }
    restore(r.initial);
    paused = r.inputs.length === 0;
    if (!paused) replay = { inputs: r.inputs, index: 0 };
  }

  function advance() {
    const keys = replay ? replay.inputs[replay.index++] : readControls();
    if (active) {
      recording.inputs.push(keys);
    }
    // Version 1 recordings use speed per axis, including diagonal input.
    const distance = params[0].value / 60;
    player.x = Math.max(-9, Math.min(9, player.x + (Number(keys.right) - Number(keys.left)) * distance));
    player.y = Math.max(-7, Math.min(7, player.y + (Number(keys.up) - Number(keys.down)) * distance));
    for (const star of stars) {
      if (!star.collected && Math.hypot(player.x - star.x, player.y - star.y) < 0.8) {
        star.collected = true;
        score++;
      }
    }
    frame++;
    if (active && recording.inputs.length === recordingLimit) {
      active = false;
      paused = true;
      resetClock();
      error = 'Recording limit reached';
      recordingFull = true;
    }
    if (replay && replay.index === replay.inputs.length) {
      replay = null;
      paused = true;
      releaseControls();
      resetClock();
    }
  }
`;

const protocol = `
  const root = document.getElementById('view');
  const status = document.getElementById('status');
  let view, error = '', rendererError = '', fps = 0, frames = 0, reportTime = null;

  function draw() {
    if (view) view.draw();
    const message = score === stars.length ? 'Survey complete · ' + score + '/' + stars.length
                                           : score + ' / ' + stars.length + ' collected';
    const text = rendererError || message;
    if (status.textContent !== text) status.textContent = text;
  }

  function capture() {
    if (!view) throw Error(rendererError || 'Game canvas is loading');
    // Draw and copy synchronously. A WebGL drawing buffer can be discarded after presentation.
    view.draw(true);
    const source = view.canvas;
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 320 / Math.max(source.width, source.height));
    canvas.width = Math.max(1, Math.round(source.width * scale));
    canvas.height = Math.max(1, Math.round(source.height * scale));
    canvas.getContext('2d').drawImage(source, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.64);
  }

  function send(extra = {}) {
    if (recordingFull) extra.recording = recording;
    recordingFull = false;
    const objects = [
      { name: 'player', properties: { x: +player.x.toFixed(3), y: +player.y.toFixed(3), score } },
      ...stars.map(s => ({ name: s.name, properties: { x: s.x, y: s.y, collected: Number(s.collected) } }))
    ];
    parent.postMessage({ type: 'hydor-game-state', state: {
      paused, frame, fps, objects, params, recordingActive: active,
      ...((error || rendererError) ? { error: error || rendererError } : {}), ...extra
    } }, '*');
  }

  function command(d) {
    error = '';
    const extra = {};
    try {
      switch (d.op) {
        case 'pause': paused = true; resetClock(); break;
        case 'resume': paused = false; resetClock(); break;
        case 'step': paused = true; resetClock(); advance(); break;
        case 'restart': reset(); break;
        case 'record':
          replay = null;
          recording = { version: 1, initial: snapshot(), inputs: [] };
          active = true;
          break;
        case 'stop':
          active = false;
          if (replay) releaseControls();
          replay = null;
          extra.recording = recording;
          break;
        case 'replay': playRecording(d.recording); break;
        case 'snapshot': extra.recording = recording; break;
        case 'capture':
          extra.capture = capture();
          if (!active) extra.recording = recording;
          break;
        case 'tune': {
          const p = params.find(p => p.key === d.key);
          if (!p || !inRange(d.value, p.min, p.max)) throw Error('Invalid tuning value');
          if (active || replay) throw Error('Stop recording or replay before tuning');
          if (p.key === 'seed' && !Number.isInteger(d.value)) throw Error('Choose a whole-number seed');
          if (p.value !== d.value) {
            p.value = d.value;
            if (p.key === 'seed') reset();
          }
          break;
        }
        case 'checkpoint': saved = snapshot(); break;
        case 'restore':
          if (!saved) throw Error('No checkpoint');
          restore(saved);
          break;
        default: throw Error('Unknown operation');
      }
    } catch (e) { error = e.message; }
    draw();
    send(extra);
  }

  window.addEventListener('message', e => {
    if (e.source === parent && e.data && e.data.type === 'hydor-game') command(e.data);
  });
  document.getElementById('reset').onclick = () => {
    paused = false;
    command({ op: 'restart' });
  };

  function loop(now) {
    if (previousTime === null) previousTime = now;
    const delta = Math.min(250, Math.max(0, now - previousTime));
    previousTime = now;
    if (!paused) {
      accumulator += delta;
      while (!paused && accumulator + 1e-8 >= stepMs) {
        accumulator = Math.max(0, accumulator - stepMs);
        advance();
      }
      draw();
    }
    reportTime ??= now;
    frames++;
    if (now - reportTime >= 500) {
      fps = Math.round(1000 * frames / (now - reportTime));
      reportTime = now;
      frames = 0;
      send();
    } else if (recordingFull) send();
    requestAnimationFrame(loop);
  }

  reset();
  recording = { version: 1, initial: snapshot(), inputs: [] };
  draw();
  startView().then(result => {
    view = result;
    draw();
    send();
    new ResizeObserver(draw).observe(root);
  }).catch(e => {
    rendererError = e.message;
    draw();
    send();
  });
  requestAnimationFrame(loop);
`;

const phaserScene = `
  // Paint the textures once. A Phaser scene moves the sprites on each simulation tick.
  const width = 800, height = 620;
  const worldX = x => width / 2 + x * 39;
  const worldY = y => height / 2 - y * 39;

  function texture(w, h, paint) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    paint(ctx);
    return canvas;
  }

  function polygon(ctx, points, color) {
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function ring(ctx, x, y, r, color, line = 1) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = line;
    ctx.stroke();
  }

  function makeChart(ctx) {
    const sky = ctx.createRadialGradient(330, 240, 20, 420, 310, 520);
    sky.addColorStop(0, '#1a3547');
    sky.addColorStop(1, '#091321');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);
    // Fixed field of distant stars; independent of the level's pickup generator.
    for (let i = 1; i <= 220; i++) {
      const x = (i * i * 17 + i * 137) % width;
      const y = (i * i * 29 + i * 47) % height;
      const size = i % 7 === 0 ? 2.2 : 1.2;
      ctx.fillStyle = i % 4 === 0 ? '#8aafbb' : '#436579';
      ctx.fillRect(x, y, size, size);
    }
    ctx.strokeStyle = '#284150';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = -9; x <= 9; x++) { ctx.moveTo(worldX(x), 27); ctx.lineTo(worldX(x), height - 27); }
    for (let y = -7; y <= 7; y++) { ctx.moveTo(36, worldY(y)); ctx.lineTo(width - 36, worldY(y)); }
    ctx.stroke();
    ctx.setLineDash([4, 7]);
    for (const radius of [58, 144, 248]) ring(ctx, worldX(0), worldY(0), radius, '#426471');
    ctx.setLineDash([]);
    ctx.strokeStyle = '#73919c';
    ctx.strokeRect(25.5, 17.5, width - 51, height - 35);
    ctx.fillStyle = '#9ebbc1';
    for (let x = -8; x <= 8; x += 2) ctx.fillRect(worldX(x), 16, 2, 7);
    for (let y = -6; y <= 6; y += 2) ctx.fillRect(25, worldY(y), 7, 2);
  }

  function makeTextures() {
    return {
      chart: texture(width, height, makeChart),
      beacon: texture(56, 56, ctx => {
        ctx.translate(28, 28);
        ring(ctx, 0, 0, 20, '#ce9450', 1.5);
        polygon(ctx, [[0,-16],[5,-5],[14,0],[5,5],[0,16],[-5,5],[-14,0],[-5,-5]], '#ffce75');
        polygon(ctx, [[0,-10],[5,0],[0,10],[-5,0]], '#fff2c6');
      }),
      visited: texture(56, 56, ctx => {
        ring(ctx, 28, 28, 8, '#4d827f', 2);
        ctx.fillStyle = '#83aca3';
        ctx.fillRect(26, 26, 4, 4);
      }),
      ship: texture(72, 72, ctx => {
        ctx.translate(36, 36);
        ring(ctx, 0, 0, 25, '#408a95', 2);
        polygon(ctx, [[-7,10],[0,28],[7,10]], '#40c6cb');
        polygon(ctx, [[0,-23],[18,16],[0,10],[-18,16]], '#95f7eb');
        polygon(ctx, [[0,-23],[0,10],[18,16]], '#4ca9b7');
        polygon(ctx, [[0,-11],[5,4],[0,7],[-5,4]], '#183947');
      })
    };
  }

  async function startView() {
    const tiles = makeTextures();
    if (!window.Phaser) {
      // Keep the same chart and controls usable when the engine cannot be loaded.
      const canvas = texture(width, height, () => {});
      root.appendChild(canvas);
      document.getElementById('engine').textContent = 'Canvas · offline';
      const ctx = canvas.getContext('2d');
      const sprite = (image, x, y) => ctx.drawImage(image, worldX(x) - image.width / 2, worldY(y) - image.height / 2);
      return { canvas, draw() {
        ctx.drawImage(tiles.chart, 0, 0);
        for (const star of stars) sprite(star.collected ? tiles.visited : tiles.beacon, star.x, star.y);
        sprite(tiles.ship, player.x, player.y);
      } };
    }
    return new Promise(resolve => {
      new Phaser.Game({
        type: Phaser.CANVAS, parent: root, width, height, banner: false, autoFocus: false,
        audio: { noAudio: true }, input: { keyboard: false, mouse: false, touch: false },
        scene: { create() {
          for (const [key, image] of Object.entries(tiles)) this.textures.addCanvas(key, image);
          this.add.image(0, 0, 'chart').setOrigin(0);
          const markers = stars.map(() => this.add.image(0, 0, 'beacon'));
          const pilot = this.add.image(0, 0, 'ship');
          const game = this.game;
          resolve({ canvas: game.canvas, draw(immediate) {
            stars.forEach((star, i) => markers[i].setPosition(worldX(star.x), worldY(star.y))
                                                 .setTexture(star.collected ? 'visited' : 'beacon'));
            pilot.setPosition(worldX(player.x), worldY(player.y));
            if (immediate) {
              game.renderer.preRender();
              game.scene.render(game.renderer);
              game.renderer.postRender();
            }
          } });
        } }
      });
    });
  }
`;

const threeScene = `
  async function startView() {
    const T = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js')
      .catch(() => { throw Error('Three.js unavailable · reload to connect'); });
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
    root.appendChild(renderer.domElement);
    const scene = new T.Scene();
    scene.background = new T.Color(0x101c2b);
    const camera = new T.OrthographicCamera(-12, 12, 10, -10, 0.1, 100);
    camera.up.set(0, 0, 1);
    camera.position.set(3.5, -22, 20);
    camera.lookAt(0, 0, -0.3);
    scene.add(new T.HemisphereLight(0xe0f9ff, 0x8291bd, 2));
    const sun = new T.DirectionalLight(0xffe4ae, 2.5);
    sun.position.set(-5, -4, 10);
    scene.add(sun);

    function mesh(geometry, color, parent = scene) {
      const item = new T.Mesh(geometry, new T.MeshStandardMaterial({ color, flatShading: true }));
      parent.add(item);
      return item;
    }
    function block(w, d, h, color, x, y, z, parent = scene) {
      const item = mesh(new T.BoxGeometry(w, d, h), color, parent);
      item.position.set(x, y, z);
      return item;
    }
    // Basalt strata, survey grid and a landing pad give the board a readable plane.
    block(20, 16, 0.7, 0x354c69, 0, 0, -0.75);
    block(20.3, 16.3, 0.19, 0x6d839a, 0, 0, -0.46);
    block(20.5, 16.5, 0.42, 0x325760, 0, 0, -0.2);
    // A broken cliff face sits below the playing surface. Its broad facets catch the side light.
    const basalt = new T.CylinderGeometry(1, 0.65, 1, 5).rotateX(Math.PI / 2);
    const stone = new T.MeshStandardMaterial({ color: 0x506880, flatShading: true });
    for (let i = 0; i < 19; i++) {
      const left = i >= 13;
      const rock = new T.Mesh(basalt, stone);
      const depth = 0.9 + (i * 7 % 11) * 0.1;
      rock.scale.set(0.8 + (i % 3) * 0.28, 0.84, depth);
      rock.position.set(left ? 9.8 : -9 + 1.5 * i, left ? -6 + (i - 13) * 2.2 : -7.7, -0.85 - depth / 2);
      rock.rotation.z = i * 1.7;
      scene.add(rock);
    }
    const grid = new T.GridHelper(20, 20, 0x577483, 0x415d68);
    grid.rotation.x = Math.PI / 2;
    grid.scale.z = 0.8;
    grid.position.z = 0.025;
    scene.add(grid);
    function ring(radius, thickness, color, x, y) {
      const item = mesh(new T.RingGeometry(radius - thickness, radius, 44), color);
      item.position.set(x, y, 0.04);
      return item;
    }
    ring(1.45, 0.08, 0x96c8bf, 0, 0);
    ring(1.19, 0.04, 0x6ca39c, 0, 0);
    for (const x of [-9.6, 9.6]) for (const y of [-7.6, 7.6]) {
      block(0.44, 0.44, 0.68, 0x48667a, x, y, 0.34);
      block(0.5, 0.5, 0.13, 0xa7efe0, x, y, 0.72);
    }

    const rover = new T.Group();
    scene.add(rover);
    for (const x of [-0.41, 0.41]) {
      block(0.24, 0.95, 0.27, 0x20343d, x, 0, 0.17, rover);
      block(0.2, 0.75, 0.09, 0x73a3a7, x, 0, 0.35, rover);
    }
    block(0.76, 0.98, 0.32, 0x32afa9, 0, 0, 0.39, rover);
    block(0.62, 0.65, 0.31, 0xb6f5df, 0, 0.03, 0.65, rover);
    block(0.49, 0.1, 0.12, 0x20394d, 0, -0.31, 0.69, rover);
    block(0.07, 0.07, 0.35, 0xdcad66, -0.2, 0.21, 0.94, rover);
    const crystals = stars.map(() => {
      const gem = mesh(new T.OctahedronGeometry(0.55), 0xffb650);
      gem.scale.set(0.86, 0.86, 1.45);
      return { gem, marker: ring(0.66, 0.07, 0xc5a266, 0, 0) };
    });

    let lastW = 0, lastH = 0;
    return { canvas: renderer.domElement, draw() {
      const w = Math.max(1, root.clientWidth), h = Math.max(1, root.clientHeight);
      if (w !== lastW || h !== lastH) {
        lastW = w; lastH = h;
        const scale = Math.min(window.devicePixelRatio || 1, 1.5, 1080 / Math.max(w, h));
        renderer.setSize(Math.max(1, Math.round(w * scale)), Math.max(1, Math.round(h * scale)), false);
        const aspect = w / h, halfH = Math.max(8.5, 12.3 / aspect);
        camera.left = -halfH * aspect; camera.right = -camera.left;
        camera.top = halfH; camera.bottom = -halfH;
        camera.updateProjectionMatrix();
      }
      rover.position.set(player.x, player.y, 0.03);
      stars.forEach((star, i) => {
        const { gem, marker } = crystals[i];
        gem.visible = !star.collected;
        gem.position.set(star.x, star.y, 0.99 + 0.09 * Math.sin(frame / 18 + i));
        gem.rotation.z = frame / 54 + i;
        marker.position.set(star.x, star.y, 0.04);
        marker.scale.setScalar(star.collected ? 0.48 : 1);
      });
      renderer.render(scene, camera);
    } };
  }
`;

const style = `
  :root { color-scheme: dark; font: 14px/1.35 system-ui, sans-serif; color: #dfedf0; background: #101c2b }
  * { box-sizing: border-box }
  body { height: 100vh; height: 100dvh; margin: 0; display: grid; grid-template-rows: auto minmax(0, 1fr) auto }
  header, footer { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 14px; background: #111e2c }
  header { border-bottom: 1px solid #34505c }
  h1 { margin: 0; font-size: clamp(15px, 3vw, 21px); letter-spacing: -.03em }
  #engine, .hint { color: #afc5c9; font-size: 12px }
  #status { color: #f6d49c; text-align: right; font-weight: 650; font-variant-numeric: tabular-nums }
  #view { min-height: 0; min-width: 0; position: relative; overflow: hidden; background: #101c2b }
  #view canvas { display: block; width: 100% !important; height: 100% !important; object-fit: contain; touch-action: none }
  footer { border-top: 1px solid #34505c }
  nav { display: flex; gap: 4px }
  button { min-width: 40px; min-height: 38px; padding: 4px 8px; border: 1px solid #4b6673; border-radius: 5px;
    color: #e4f2ee; background: #233849; font: 600 15px system-ui; cursor: pointer; touch-action: none; user-select: none }
  button:focus-visible { outline: 2px solid #ffc46f; outline-offset: 1px }
  button:active, button.held { background: #83d3ce; color: #0c2834 }
  @media(max-width: 510px) { .hint { display: none } footer { padding: 6px 10px } }
  @media(max-height: 340px) { header, footer { padding-block: 3px } #engine { display: none } }
`;

export function starterHtml(kind: 'phaser' | 'three'): string {
  const flat = kind === 'phaser';
  const title = flat ? 'Beacon Run' : 'Crystal Basin';
  const engine = flat ? 'Phaser · collect six beacons' : 'Three.js · collect six crystals';
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><style>${style}</style></head>
<body>
  <header><div><h1>${title}</h1><div id="engine">${engine}</div></div><div id="status" role="status">Loading…</div></header>
  <main id="view" aria-label="${title} game board"></main>
  <footer><nav aria-label="Movement controls">
    <button data-key="left" aria-label="Move left">←</button><button data-key="up" aria-label="Move up">↑</button>
    <button data-key="down" aria-label="Move down">↓</button><button data-key="right" aria-label="Move right">→</button>
  </nav><span class="hint">Move with arrows or WASD</span><button id="reset">Reset</button></footer>
  ${flat ? '<script src="https://cdn.jsdelivr.net/npm/phaser@3.90.0/dist/phaser.min.js"></script>' : ''}
  <script>
(() => {
  'use strict';
${controls}${simulation}${flat ? phaserScene : threeScene}${protocol}
})();
  </script>
</body></html>`;
}
