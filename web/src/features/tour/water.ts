/** Draw a hollow glass Ω in 640-unit coordinates. Cache its lighting and geometry,
 * then update only the liquid, refracted highlights and bubbles on each frame. */
export function makeWater(ctx: CanvasRenderingContext2D, state: { impulse: number; kicked: number }) {
  const canvas = ctx.canvas;
  const w = window.innerWidth <= 720 ? 352 : 464,
    h = w,
    s = w / 640;
  canvas.width = w;
  canvas.height = h;
  const shape = new Path2D(
    'M65 550 Q65 538 77 538 H135 C102 477 20 387 20 295 C20 138 150 20 320 20 C490 20 620 138 620 295 C620 387 538 477 505 538 H563 Q575 538 575 550 V606 Q575 618 563 618 H395 Q382 618 382 605 C382 495 540 392 540 295 C540 183 441 100 320 100 C199 100 100 183 100 295 C100 392 258 495 258 605 Q258 618 245 618 H77 Q65 618 65 606 Z',
  );
  ctx.scale(s, s);
  ctx.fillStyle = 'white';
  ctx.fill(shape);
  const field = ctx.getImageData(0, 0, w, h),
    buf = field.data,
    dist = new Float32Array(w * h);
  const { sin, cos, exp, sqrt, abs, min, max, PI } = Math,
    clamp = (x: number) => min(1, max(0, x)),
    gauss = (x: number, k: number) => exp(-k * x * x);
  // Two distance-transform passes measure how far each pixel is inside the rim.
  for (let k = 0; k < w * h; k++) dist[k] = buf[4 * k + 3] < 255 ? buf[4 * k + 3] / 255 : 999;
  const k2 = Math.SQRT2,
    k5 = sqrt(5);
  for (const d of [1, -1]) {
    const b = d * w;
    for (let i = d === 1 ? 2 * w : w * h - 2 * w - 1; i >= 2 * w && i < w * h - 2 * w; i += d) {
      if (!dist[i]) continue;
      dist[i] = min(
        dist[i],
        dist[i - d] + 1,
        dist[i - b] + 1,
        dist[i - b - d] + k2,
        dist[i - b + d] + k2,
        dist[i - 2 * b + d] + k5,
        dist[i - 2 * b - d] + k5,
        dist[i - b + 2 * d] + k5,
        dist[i - b - 2 * d] + k5,
      );
    }
  }
  // Precompute the normal, thickness of the glass, and fixed studio reflections at each point.
  const idx: number[] = [];
  for (let i = 0; i < w * h; i++) if (buf[4 * i + 3]) idx.push(i);
  const ids = Uint32Array.from(idx);
  const stride = 10;
  const map = new Float32Array(ids.length * stride);
  for (let k = 0; k < ids.length; k++) {
    const i = ids[k];
    const d = dist[i] / s,
      z = clamp(1 - d / 41);
    const x = (i % w) / s,
      y = Math.floor(i / w) / s;
    const nx = (dist[i - 4] - dist[i + 4]) * 0.125,
      ny = (dist[i - 4 * w] - dist[i + 4 * w]) * 0.125;
    const a = nx * z,
      b = ny * z;
    const S = x / 640 + (0.46 * y) / 640 + 0.2 * a + 0.12 * b;
    const light = -a * 0.61 - b * 0.79,
      sky = 0.5 + 0.5 * cos(16 * S - 1.2);
    const lip = gauss(d - 2.4, 0.43),
      wall = gauss(d - 7.5, 0.125),
      edge = gauss(d - 12, 0.055);
    const key = gauss(light - 0.51, 86),
      softbox = gauss(light + 0.41, 117);
    const strip = gauss(S - 0.231, 512) + gauss(S - 0.67, 300) + 0.8 * gauss(S - 1.15, 300);
    const rim = 0.44 + 0.42 * sky + 0.19 * light;
    const glint =
      lip * rim + 0.44 * wall * rim + 0.52 * key * sky + 0.36 * softbox * (1 - sky) + strip * (0.13 + 0.42 * z) + 0.14 * gauss(b + 0.3, 20) * sky;
    const depth = clamp((d - 5) / 5),
      thickness = sqrt(max(0, 1 - (1 - min(1, (d - 6) / 36)) ** 2));
    const causticX = x - 18 * a + 11 * b;
    const f = k * stride;
    map[f] = y + 5 * b - 4 * a;
    map[f + 1] = thickness;
    map[f + 2] = clamp(glint + 0.07 * edge);
    map[f + 3] = 9 + sky * 13 + 22 * z + 60 * wall + 14 * strip;
    map[f + 4] = 0.92 + 0.12 * sky + 0.34 * key - 0.27 * edge + 0.2 * wall + 0.12 * light;
    map[f + 5] = depth;
    map[f + 6] = causticX;
    map[f + 7] = y - 23 * b + 10 * a;
    map[f + 8] = 0.9 * sky + 0.35 * light;
    map[f + 9] = clamp(z - 0.35);
  }
  const lut = Float32Array.from({ length: 4096 }, (_, i) => sin((i * PI) / 2048));
  const trig = (x: number) => lut[(x * (2048 / PI) + 1048576) & 4095];
  const surface = new Float32Array(w),
    behind = new Float32Array(w);
  // Side, phase, lateral offset, radius and time to rise along the tube.
  const bubbles = [
    [0, 0, 0.56, 6.3, 4.9],
    [1, 0.21, -0.24, 5.9, 5.3],
    [0, 0.56, -0.46, 4.9, 4.1],
    [1, 0.72, 0.45, 5.1, 6.3],
    [0, 0.67, 0.23, 3.6, 5.6],
    [1, 0.06, -0.41, 2.9, 5.1],
    [0, 0.28, -0.16, 3, 6.4],
    [1, 0.23, 0.12, 2.1, 5.3],
    [0, 0.92, 0.35, 2.1, 4.3],
    [1, 0.49, 0.38, 3.1, 4.2],
    [0, 0.36, 0.51, 2.15, 4.5],
    [1, 0.26, -0.7, 2.2, 5.3],
  ];
  const surfaces = (t: number, level: number) => {
    const kick = state.impulse * exp(-1.5 * (t - state.kicked)) * sin(5.7 * (t - state.kicked));
    for (let px = 0; px < w; px++) {
      const x = px / s,
        j = (x - 320) / 260;
      const swell = (16 * sin(t * 1.95) + 7 * sin(t * 3.21 + 0.62) + kick * 91) * j;
      const wave = 7.8 * sin(x * 0.03 + t * 3.15) + 3.7 * sin(x * 0.055 - t * 4.1 + 1.3) + 1.35 * cos(0.092 * x + t * 4.8);
      surface[px] = level + swell + wave;
      behind[px] = level + swell + 5.4 * sin(x * 0.031 + t * 3.15 + 0.86) + 3 * cos(x * 0.068 - t * 3.4) - 13;
    }
  };
  function bubble(x: number, y: number, r: number, opacity: number) {
    ctx.globalAlpha = opacity;
    const fill = ctx.createRadialGradient(x - r * 0.12, y - r * 0.16, r * 0.11, x, y, r);
    fill.addColorStop(0, '#c0f6ff70');
    fill.addColorStop(0.55, '#189aea50');
    fill.addColorStop(0.76, '#003969b0');
    fill.addColorStop(0.94, '#c4f9ffc0');
    fill.addColorStop(1, '#63e6ff55');
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, r * 0.78, 0.48, 2.28);
    ctx.strokeStyle = '#c3fbff';
    ctx.lineWidth = r * 0.19;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x - r * 0.28, y - r * 0.54, r * 0.32, r * 0.18, -0.48, 0, PI * 2);
    ctx.fillStyle = 'white';
    ctx.fill();
  }
  const paint = (t: number) => {
    // A short fill on arrival, then two interacting ripples and a damped slosh.
    const level = 97 + 270 * exp(-1.4 * t) * (1 + 0.48 * sin(t * 2.1)) - 23 * exp(-0.94 * (t - 2.48) ** 2) + 9.3 * sin(t * 1.09 + 0.33);
    surfaces(t, level);
    const t1 = 1.61 * t,
      t2 = 1.13 * t;
    for (let k = 0; k < ids.length; k++) {
      const i = ids[k],
        f = k * stride,
        px = i % w;
      const y = map[f],
        th = map[f + 1],
        glass = map[f + 2],
        base = map[f + 3],
        lit = map[f + 4],
        shell = map[f + 5],
        u = map[f + 6],
        v = map[f + 7],
        sun = map[f + 8],
        slope = map[f + 9];
      // The two waterlines separate near the rim, where the liquid curves up the glass.
      const meniscus = 9.5 * (1 - th) ** 2;
      const front = y - surface[px] + meniscus;
      const back = y - behind[px] + meniscus * 0.62 - (1 - th) * 10;
      let r = base * 0.64,
        g = base * 0.98,
        b = base * 1.57 + 9;
      if (back > -4 && shell > 0) {
        const through = clamp((back + 3) / 4) * shell;
        const fill = clamp(front * 0.21 + 0.46),
          alt = clamp(front * 0.003);
        const p = trig(u * 0.028 + v * 0.039 + t1 + 1.6 * trig(v * 0.032 - t2));
        const q = trig(0.046 * v - 0.038 * u - t2 + 1.33 * trig(0.034 * u + 0.025 * v + t1 + PI / 2));
        const focus = 1 / (1 + 13 * (p + q) ** 2);
        const light = (0.77 + 0.13 * p + 0.12 * q + 0.23 * focus + 0.13 * sun + 0.35 * slope) * lit;
        const near = 1 / (1 + 0.00052 * front * front);
        const sky = clamp(0.42 + 0.28 * p - 0.26 * q);
        const lines = clamp(1 - abs(front) / 3.9) * 0.93 + clamp(1 - abs(back) / 3.0) * 0.72;
        const under = clamp(1 - abs(front - 7) / 5.6);
        const density = 0.66 + 0.36 * th;
        const R = light * (7 + 29 * focus + 19 * near) * density + (0.9 - fill * 0.9) * (41 + 90 * sky);
        const G = light * (195 - 93 * alt + 59 * near) * density + (0.95 - fill * 0.95) * 83 - 29 * under;
        const B = light * (248 - 19 * alt + 40 * near) * density + (0.95 - fill * 0.95) * 79;
        const water = shell * min(1, lines);
        r += (R - r) * through + water * 190;
        g += (G - g) * through + water * 97;
        b += (B - b) * through + water * 76;
      }
      buf[i * 4] = r + (255 - r) * glass;
      buf[i * 4 + 1] = g + (255 - g) * glass;
      buf[i * 4 + 2] = b + (255 - b) * glass;
    }
    ctx.putImageData(field, 0, 0);
    ctx.save();
    ctx.clip(shape);
    for (const [right, offset, dx, r, period] of bubbles) {
      const a = (t / period + offset) % 1;
      const y = 580 - a * 490;
      const side = right ? 1 : -1;
      let x = 320 + side * (y < 295 ? 260 * sqrt(max(0, 1 - ((y - 295) / 235) ** 2)) : 260 - (106 * (1 - cos(PI * ((y - 295) / 303) ** 0.93))) / 2);
      x += dx * 25 + sin(5 * t + offset * 71) * 3.8 + sin(12 * a + offset * 54) * 4;
      const opacity = clamp((y - surface[Math.round(x * s)] - 8) / 27) * clamp(a * 20) * clamp((1 - a) * 13) * 0.98;
      if (opacity > 0) bubble(x, y, r * (1.05 + 0.37 * a), opacity);
    }
    ctx.restore();
  };
  return paint;
}
