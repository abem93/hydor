// Tab order follows the server. Closing the selected shell prefers its next surviving
// neighbour, then the previous one. A fresh visit defaults to the newest shell.
type Tab = { id: string };

export function selectedTerminal(before: Tab[], after: Tab[], active: string | null): string | null {
  const live = new Set(after.map((t) => t.id));
  if (active && live.has(active)) return active;
  const i = before.findIndex((t) => t.id === active);
  if (i >= 0) {
    const next = before.slice(i + 1).find((t) => live.has(t.id)) ?? before.slice(0, i).findLast((t) => live.has(t.id));
    if (next) return next.id;
  }
  return after.at(-1)?.id ?? null;
}

export function tabDestination(key: string, index: number, count: number): number | undefined {
  if (!count) return;
  switch (key) {
    case 'ArrowLeft': return (index + count - 1) % count;
    case 'ArrowRight': return (index + 1) % count;
    case 'Home': return 0;
    case 'End': return count - 1;
  }
}
