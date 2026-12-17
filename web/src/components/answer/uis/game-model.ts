// Numeric limits also apply to cards drawn before the reply has finished streaming.
export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function finite(value: unknown, fallback: number): number {
  if (typeof value !== 'number' && !(typeof value === 'string' && value.trim())) return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export function sheetLayout(columns: unknown, rows: unknown, count: unknown) {
  const across = clamp(Math.trunc(finite(columns, 1)), 1, 512);
  const down = clamp(Math.trunc(finite(rows, 1)), 1, 512);
  return { columns: across, rows: down, count: clamp(Math.trunc(finite(count, across * down)), 0, Math.min(across * down, 512)) };
}

export function sheetCell(index: number, columns: number, rows: number, width: number, height: number) {
  const w = Math.floor(width / columns);
  const h = Math.floor(height / rows);
  return { x: (index % columns) * w, y: Math.floor(index / columns) * h, w, h };
}

export function encounter(level: number, health: number, attack: number, defense: number, growth: number) {
  const damage = Math.max(0, attack + (Math.max(1, Math.trunc(level)) - 1) * growth - defense);
  return { damage, turns: health <= 0 ? 0 : damage > 0 ? Math.ceil(health / damage) : null };
}

export function frameStats(times: number[], budget: number) {
  if (!times.length) return null;
  const sorted = [...times].sort((a, b) => a - b);
  return {
    worst: times.indexOf(sorted[sorted.length - 1]),
    p95: sorted[Math.ceil(times.length * 0.95) - 1],
    over: times.filter((t) => t > budget).length,
  };
}

export function levelRows(input: unknown, fill: string): string[][] {
  if (!Array.isArray(input)) return [];
  const rows = input.slice(0, 32).map((row) => (typeof row === 'string' ? Array.from(row.slice(0, 64)).slice(0, 32) : []));
  const width = Math.max(0, ...rows.map((row) => row.length));
  return width ? rows.map((row) => [...row, ...Array<string>(width - row.length).fill(fill)]) : [];
}

/** Cells intersected by a brush moving between two sampled pointer positions. */
export function strokeCells(from: number, to: number, width: number) {
  const x = from % width;
  const y = Math.floor(from / width);
  const dx = (to % width) - x;
  const dy = Math.floor(to / width) - y;
  const steps = Math.max(Math.abs(dx), Math.abs(dy));
  if (!steps) return [from];
  return Array.from({ length: steps + 1 }, (_, i) => Math.round(y + (dy * i) / steps) * width + Math.round(x + (dx * i) / steps));
}
