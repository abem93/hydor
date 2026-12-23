// A picture's marks stay in the same coordinate system when it is turned, enlarged or fitted again.
// Use a typical screen width for the pen and numbers, even for a high-resolution original.
import type { Mark } from '@shared/markup';

export type Size = { w: number; h: number };
export type Point = { x: number; y: number };
export type View = Point & { zoom: number };

export const fitted: View = { x: 0, y: 0, zoom: 1 };

export function imageUnits(w: number, h: number): Size {
  const width = Math.max(360, Math.min(960, (w / h) * 800));
  return { w: width, h: (width * h) / w };
}

/** The image at 100%, with a small margin on each side. */
export function fitImage(image: Size, room: Size): Size {
  const k = Math.max(0, Math.min((room.w - 16) / image.w, (room.h - 16) / image.h));
  return { w: image.w * k, h: image.h * k };
}

/** Offsets from the middle of the stage. Keep the image centred on axes where it fits. */
export function constrain(v: View, fit: Size, room: Size): View {
  const limit = (x: number, extent: number) => Math.sign(x) * Math.min(Math.abs(x), Math.max(0, extent / 2)) || 0;
  return { zoom: v.zoom, x: limit(v.x, fit.w * v.zoom - room.w), y: limit(v.y, fit.h * v.zoom - room.h) };
}

/** Keep the same spot under the pointer or the midpoint of a moving pair of fingers. */
export function zoomAt(v: View, zoom: number, from: Point, to = from): View {
  const k = zoom / v.zoom;
  return { x: to.x + (v.x - from.x) * k, y: to.y + (v.y - from.y) * k, zoom };
}

/** Comments accompany the numbered copy as editable text, leaving the UI beneath them visible. */
export function imageMessage(title: string, marks: Mark[], say: string): string {
  const notes = marks.flatMap((m, i) => m.note ? [`${i + 1}. ${m.note}`] : []);
  return [title, say.trim(), ...notes].filter(Boolean).join('\n');
}
