// A location in one folder tab. Keep view state here only while the app is open, so going back
// or switching tabs doesn't lose a selection. Editor tabs and drafts have their own storage.
import { dirname, inside, isWinPath, joinPath, pathParts, sepOf } from '../../lib/format';

export interface Visit {
  url: string;
  view?: { filter: string; picked: string[]; focus: string | null; scroll: number; limit: number };
}

export interface FolderTab {
  id: number;
  past: Visit[];
  here: Visit;
  future: Visit[];
}

export const newTab = (id: number, url: string): FolderTab => ({ id, past: [], here: { url }, future: [] });

export function step(tab: FolderTab, way: 'past' | 'future'): FolderTab {
  const here = tab[way].at(-1);
  if (!here) return tab;
  const other = way === 'past' ? 'future' : 'past';
  return { ...tab, here, [way]: tab[way].slice(0, -1), [other]: [...tab[other], tab.here] };
}

/** The URL remains authoritative, including a browser Back or a link into a folder from elsewhere. */
export function visit(tab: FolderTab, url: string): FolderTab {
  if (tab.here.url === url) return tab;
  if (tab.past.at(-1)?.url === url) return step(tab, 'past');
  if (tab.future.at(-1)?.url === url) return step(tab, 'future');
  // Changing the search term in a single search shouldn't make a history entry per keystroke.
  const typing = tab.here.url.startsWith('/search?') && url.startsWith('/search?');
  return { ...tab, here: { url }, past: typing ? tab.past : [...tab.past, tab.here].slice(-80), future: [] };
}

/** An address typed above a folder. Relative to that folder, with ~, . and .., stopping at the root. */
export function resolveAddress(input: string, dir: string, home: string): string {
  const s = input.trim();
  const win = isWinPath(dir);
  const p = s === '~' || s.startsWith('~/') || (win && s.startsWith('~\\')) ? joinPath(home, s.slice(2)) : joinPath(dir, s);
  const parts = pathParts(p);
  const sep = sepOf(p);
  const root = p.startsWith('\\\\') ? '\\\\' + parts.splice(0, 2).join(sep) : isWinPath(p) ? parts.shift() + sep : '/';
  const stack: string[] = [];
  for (const part of parts) {
    if (part === '..') stack.pop();
    else if (part !== '.') stack.push(part);
  }
  return stack.length ? joinPath(root, stack.join(sep)) : root;
}

/** Moving or copying a selected folder already includes any selected descendants in the expanded tree. */
export function transferRoots<T extends { path: string; dir: boolean }>(items: T[]): T[] {
  const dirs = new Set(items.filter((item) => item.dir).map((item) => item.path));
  if (!dirs.size) return items;
  return items.filter(({ path }) => {
    let at = dirname(path);
    while (at !== path && inside(path, at)) {
      if (dirs.has(at)) return false;
      path = at;
      at = dirname(at);
    }
    return true;
  });
}
