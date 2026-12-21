// Mark up: the picture of the page with the marks drawn on it, as the agent gets it: each mark in its outline or line, its number in a
// badge, and its note beside the number, so that the picture says what the message says. Drawn on a canvas in the page's own pixels.
import type { Mark, MarkPoint } from '@shared/markup';
import { markAnchor, markRect } from '@shared/markup';
import { arrowHead, BADGE_R, MARK_COLOR, MARK_EDGE, noteLines, notePlace } from './geometry';

/** The widest a picture is made, in pixels. */
const WIDE = 2600;

function line(ctx: CanvasRenderingContext2D, pts: MarkPoint[], width: number) {
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.lineWidth = width;
  ctx.stroke();
}

/** Draws the marks on a canvas whose own pixels are the page's (scale it first). */
export function drawMarks(ctx: CanvasRenderingContext2D, marks: Mark[], page: { w: number; h: number }) {
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  marks.forEach((m, i) => {
    for (const pass of [0, 1]) {
      ctx.strokeStyle = pass ? MARK_COLOR : MARK_EDGE;
      ctx.fillStyle = pass ? MARK_COLOR : MARK_EDGE;
      const extra = pass ? 0 : 3;
      if (m.kind === 'pick' || m.kind === 'box') {
        const r = markRect(m);
        if (pass && m.kind === 'pick') {
          ctx.save();
          ctx.globalAlpha = 0.14;
          ctx.fillRect(r.x, r.y, r.w, r.h);
          ctx.restore();
        }
        ctx.lineWidth = 2.5 + extra;
        ctx.strokeRect(r.x, r.y, r.w, r.h);
      } else if (m.kind === 'arrow') {
        line(ctx, [m.from, m.to], 3 + extra);
        const h = arrowHead(m.from, m.to);
        ctx.beginPath();
        ctx.moveTo(h[0].x, h[0].y);
        ctx.lineTo(h[1].x, h[1].y);
        ctx.lineTo(h[2].x, h[2].y);
        ctx.closePath();
        ctx.lineWidth = extra;
        if (extra) ctx.stroke();
        ctx.fill();
      } else line(ctx, m.points, 3.5 + extra);
    }
    const anchor = markAnchor(m);
    const edge = BADGE_R + 1;
    const a = { x: Math.max(edge, Math.min(page.w - edge, anchor.x)), y: Math.max(edge, Math.min(page.h - edge, anchor.y)) };
    ctx.beginPath();
    ctx.arc(a.x, a.y, BADGE_R, 0, Math.PI * 2);
    ctx.fillStyle = MARK_COLOR;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = MARK_EDGE;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1), a.x, a.y + 0.5);
    if (m.note) {
      const lines = noteLines(m.note);
      ctx.font = '600 13px system-ui, sans-serif';
      const w = Math.ceil(Math.max(...lines.map((l) => ctx.measureText(l).width))) + 16;
      const h = lines.length * 17 + 8;
      const at = notePlace(m, page, w, h);
      ctx.fillStyle = 'rgba(18,21,29,.92)';
      ctx.beginPath();
      ctx.roundRect(at.x, at.y, w, h, 7);
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = MARK_COLOR;
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      lines.forEach((l, k) => ctx.fillText(l, at.x + 8, at.y + 5 + k * 17));
    }
  });
}

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('The picture of the page could not be read.'));
    img.src = src;
  });

/** The picture of the page (a data URL) with the marks drawn on it: a PNG, base64. `page` is the size its marks are in. */
export async function composeMarked(picture: string, page: { w: number; h: number }, marks: Mark[]): Promise<string> {
  const img = await load(picture);
  return markedCanvas(img, page, marks).toDataURL('image/png').replace(/^data:[^,]*,/, '');
}

/** Render the decoded original, independent of the editor's zoom, device pixel ratio or visible crop.
 * Bound the height and area too for long full-page captures on phones. */
export function markedCanvas(img: HTMLImageElement, page: { w: number; h: number }, marks: Mark[]) {
  const k = Math.min(1, WIDE / img.naturalWidth, 8192 / img.naturalHeight, Math.sqrt(12_000_000 / (img.naturalWidth * img.naturalHeight)));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(img.naturalWidth * k));
  canvas.height = Math.max(1, Math.round(img.naturalHeight * k));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('A picture could not be made here.');
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.scale(canvas.width / Math.max(1, page.w), canvas.height / Math.max(1, page.h));
  drawMarks(ctx, marks, page);
  ctx.restore();
  return canvas;
}
