// In-app only. Leave the system clipboard alone (Copy path and text editors still use it).
// The page reloads on a change of machine, so paths never carry between computers.
import { create } from 'zustand';
import { dirname, inside } from '../../lib/format';
import { toast } from '../../lib/store';
import { copyInto, moveInto, type Item } from './actions';
import { transferRoots } from './folderNavigation';
import { useFiles } from './unsaved';

interface Clip {
  items: Item[];
  cut: boolean;
}

export const useFileClipboard = create<{ clip: Clip | null; busy: boolean }>(() => ({ clip: null, busy: false }));

export function holdFiles(items: Item[], cut: boolean) {
  const roots = transferRoots(items);
  useFileClipboard.setState({ clip: roots.length ? { items: roots, cut } : null });
}

export async function pasteFiles(dir: string, refresh: () => void) {
  const { clip, busy } = useFileClipboard.getState();
  if (!clip || busy) return;
  useFileClipboard.setState({ busy: true });
  try {
    if (!clip.cut) return await copyInto(clip.items, dir, refresh);
    const dirty = Object.keys(useFiles.getState().dirty);
    if (clip.items.some((item) => dirty.some((p) => inside(p, item.path)))) {
      toast('Save your changes before moving these files', 'error');
      return;
    }
    const moved = await moveInto(clip.items, dir, refresh);
    // A collision can leave some paths behind. Only those remain available to paste.
    if (useFileClipboard.getState().clip !== clip) return;
    const done = new Set(moved.map((m) => m.from));
    holdFiles(clip.items.filter((i) => dirname(i.path) !== dir && !done.has(i.path)), true);
  } finally {
    useFileClipboard.setState({ busy: false });
  }
}
