// The inspector and Space preview use the same thumbnails as the grid. Quick Look is read-only:
// no second editor or draft for a file that might already be open in a tab.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Folder, Maximize2, MessageSquare, SquarePen, X } from 'lucide-react';
import { docKind, kindLabel } from '@shared/documents';
import { Button, cx, Dialog, IconButton, Sheet, Throbber } from '../../components/ui';
import { LOCALE } from '../../i18n/locale';
import { api } from '../../lib/api';
import { basename, bytes, dirname, tildify } from '../../lib/format';
import { mu } from '../../lib/machine';
import { openSession } from '../../lib/nav';
import { useApp, useCanUseAgents, useSessions, useUI } from '../../lib/store';
import { FileIcon } from '../documents/fileTypes';
import { usePagesStore } from '../pages/state';
import { goFolder, newSessionIn, startSession, type Item } from './actions';
import { FileThumb } from './FileThumb';
import type { FsEntry } from './FolderView';

const date = new Intl.DateTimeFormat(LOCALE, { dateStyle: 'medium', timeStyle: 'short' });
const folder = (e: FsEntry) => e.type === 'dir' || e.dirLink;
const title = (e: FsEntry) => folder(e) ? 'Folder' : kindLabel(e.name);
const asItem = (e: FsEntry): Item => ({ path: e.path, name: e.name, dir: !!folder(e), size: folder(e) ? undefined : e.size });

/** Folder art scales from list to inspector, with the current theme's colours. */
export function FolderArt({ size }: { size: number }) {
  return <span className="files-folder" aria-hidden style={{ width: size, height: size * .79 }} />;
}

export function UseSelection({ items, dir, compact }: { items: Item[]; dir: string; compact?: boolean }) {
  const canUseAgents = useCanUseAgents();
  if (!canUseAgents) return null;
  const label = items.length ? 'New session' : 'Use folder';
  return (
    <button type="button" className={cx('files-use', compact && 'files-compact')} aria-label={label}
      title={items.length ? 'Start a session with them' : 'New session in this folder'}
      onClick={() => items.length ? startSession(items) : newSessionIn(dir)}>
      <SquarePen size={15} /><span>{label}</span>
    </button>
  );
}

/** Compact extension badge for a list row. Photos use their actual thumbnails instead. */
export function DocumentArt({ name }: { name: string }) {
  const ext = /\.([a-z0-9]{1,5})$/i.exec(name)?.[1].toUpperCase();
  if (!ext) return <FileIcon path={name} size={20} />;
  const kind = docKind(name);
  const ink = kind === 'pdf' ? 'text-err' : kind === 'sheet' ? 'text-ok'
    : kind === 'code' || kind === 'slides' || kind === 'notebook' || ext === 'TEX' ? 'text-claude'
    : kind === 'archive' ? 'text-warn' : 'text-accent';
  const tag = ext === 'IPYNB' ? 'NB' : /^(DOCX|XLSX|PPTX)$/.test(ext) ? ext.slice(0, 3) : ext.slice(0, 4);
  return (
    <span aria-hidden translate="no" className={cx('size-5 shrink-0', ink)}>
      <svg viewBox="0 0 20 20" width="20" height="20">
        <path d="M3 3Q3 1 5 1H12L18 7V17Q18 19 16 19H5Q3 19 3 17Z" fill="white" stroke="var(--line-2)" />
        <path d="M12 1V5Q12 7 14 7H18Z" fill="currentColor" />
        <path d="M5 5H10M5 7H11" stroke="var(--fg-3)" strokeWidth=".8" />
        <rect x="1" y="9" width="16" height="8" rx="1.5" fill="color-mix(in srgb,currentColor 68%,black)" />
        <text x="9" y="15" fontWeight="700" fontSize={tag.length > 3 ? 4.8 : 5.8} textAnchor="middle" fill="white">{tag}</text>
      </svg>
    </span>
  );
}

function Picture({ entry, small }: { entry: FsEntry; small?: boolean }) {
  if (folder(entry)) return <FolderArt size={small ? 78 : 156} />;
  const portrait = ['pdf', 'text', 'code', 'word', 'notebook', 'book'].includes(docKind(entry.name));
  return (
    <div className={cx('files-picture', small ? 'w-full' : 'max-w-full', portrait ? 'aspect-[7/9]' : 'aspect-[4/3]')}>
      <FileThumb key={entry.path + entry.mtime} {...entry} large={!small} />
    </div>
  );
}

function Info({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex w-full items-start justify-between gap-3 py-1.5 text-right text-[12px] font-medium [overflow-wrap:anywhere]">
      <span className="shrink-0 font-normal text-fg-3">{label}</span>
      {children}
    </div>
  );
}

function Source({ id }: { id: string }) {
  const key = usePagesStore((s) => s.pages?.find((p) => p.id === id)?.sessionKey);
  const session = useSessions((s) => key ? s.byKey[key] : undefined);
  if (!key || !session) return null;
  return (
    <button className="mb-4 flex w-full items-center gap-2 rounded-lg border border-line bg-panel p-2 text-[12px] hover:bg-bg-2"
      onClick={() => openSession(key)} title="Open source session">
      <MessageSquare size={15} className="shrink-0 text-accent" />
      <span translate="no" className="truncate">{session.title}</span>
      <ArrowUpRight size={14} className="ml-auto shrink-0" />
    </button>
  );
}

export function FileInspector({ dir, selection, summary, overlay, close, look, select }: {
  dir: string;
  selection: FsEntry[];
  summary: ReactNode;
  overlay: boolean;
  close: () => void;
  look: (entry: FsEntry) => void;
  select: (entry: FsEntry) => void;
}) {
  const home = useApp((s) => s.boot?.home);
  const multi = selection.length > 1;
  const [limit, setLimit] = useState(100);
  const entry: FsEntry = selection[0] ?? { name: basename(dir) || dir, path: dir, type: 'dir', size: 0, mtime: 0 };
  const parent = dirname(entry.path);
  const preview = () => { if (overlay) close(); look(entry); };
  const panel = (
    <aside className={cx('files-inspector', !overlay && 'border-l border-line')} aria-label="Preview" key={entry.path}>
      {overlay && (
        <div className="mb-2 flex items-center justify-between text-[13px] font-semibold">
          <span>Preview</span>
          <IconButton autoFocus label="Hide inspector" onClick={close}><X size={16} /></IconButton>
        </div>
      )}
      {multi ? (
        <div className="files-art grid grid-cols-2 place-items-center gap-3">
          {selection.slice(0, 4).map((e) => <Picture key={e.path} entry={e} small />)}
        </div>
      ) : (
        <button type="button" className="files-art group grid w-full cursor-zoom-in place-items-center" aria-label="Quick Look (Space)" onClick={preview}>
          <Picture entry={entry} />
        </button>
      )}
      <div className="mt-[18px] mb-4 flex items-center justify-between gap-1">
        <div className="min-w-0 text-[12px] text-fg-3 [overflow-wrap:anywhere]">
          <h2 className="mb-1 text-[17px] font-semibold tracking-[-.03em] text-fg" translate={multi ? undefined : 'no'}>
            {multi ? `${selection.length} picked` : entry.name}
          </h2>
          {!multi && (selection.length ? <><span>{title(entry)}</span>{!folder(entry) && ` · ${bytes(entry.size)}`}</> : summary)}
        </div>
        <IconButton size="sm" label="Quick Look" title="Quick Look (Space)" onClick={preview}><Maximize2 size={15} /></IconButton>
      </div>
      <UseSelection items={selection.map(asItem)} dir={dir} />
      {!multi && entry.kept?.type === 'page' && <Source id={entry.kept.id} />}
      {multi ? (
        <>
          {selection.slice(0, limit).map((e) => (
            <button type="button" className="flex w-full items-center gap-2 rounded-md p-1.5 text-[12px] text-fg-2 hover:bg-bg-2"
              key={e.path} onClick={() => select(e)} title={e.path}>
              {folder(e) ? <Folder size={16} className="shrink-0 text-accent" /> : <FileIcon path={e.path} size={18} />}
              <span translate="no" className="truncate">{e.name}</span>
            </button>
          ))}
          {selection.length > limit && <Button size="sm" onClick={() => setLimit(limit + 100)}>Show more</Button>}
        </>
      ) : (
        <div className="border-t border-line pt-2.5">
          {!!entry.mtime && <Info label="Modified"><span>{date.format(entry.mtime)}</span></Info>}
          {entry.kept && <Info label="Title"><span translate="no">{entry.kept.title}</span></Info>}
          {parent !== entry.path && (
            <button type="button" title="Show in its folder" onClick={() => goFolder(parent, entry.path)} className="w-full rounded-md hover:bg-bg-2">
              <Info label="Where"><span translate="no" className="text-accent">{tildify(parent, home)} <ArrowUpRight size={13} className="inline" /></span></Info>
            </button>
          )}
        </div>
      )}
    </aside>
  );
  return overlay ? <Sheet open label="Preview" width={300} onClose={close}>{panel}</Sheet> : panel;
}

function QuickContents({ entry }: { entry: FsEntry }) {
  const hidden = useUI((s) => s.showHidden);
  const [children, setChildren] = useState<FsEntry[]>();
  const [text, setText] = useState<string | null>();
  const [error, setError] = useState('');
  const kind = docKind(entry.name);
  const readText = entry.type === 'file' && entry.size < 1_000_000 &&
    (kind === 'code' || kind === 'text' || /\.(csv|tsv|tex|jsonl|rst|bib|ini|sql)$/i.test(entry.name));
  const path = encodeURIComponent(entry.path);
  const raw = mu(`/api/fs/raw?path=${path}&t=${entry.mtime}`);
  useEffect(() => {
    const ctrl = new AbortController();
    const fail = (e: Error) => { if (!ctrl.signal.aborted) setError(e.message); };
    if (folder(entry)) {
      api<{ entries: FsEntry[] }>(`/api/fs/list?path=${path}${hidden ? '&hidden=1' : ''}`, { signal: ctrl.signal }).then((r) => setChildren(r.entries), fail);
    } else if (readText) {
      api<{ content: string | null }>(`/api/fs/read?path=${path}`, { signal: ctrl.signal }).then((r) => setText(r.content), fail);
    }
    return () => ctrl.abort();
  }, [path, hidden, readText, entry.type, entry.dirLink]);
  if (error) return <div role="alert" className="p-5 text-err">{error}</div>;
  if ((folder(entry) && !children) || (readText && text === undefined)) return <Throbber size={32} />;
  if (children) return children.length ? (
    <div className="w-full self-start px-3 py-2">
      {children.slice(0, 400).map((child) => (
        <div key={child.path} className="flex items-center gap-2 rounded-md p-2 even:bg-bg-1">
          {folder(child) ? <FolderArt size={20} /> : <FileIcon path={child.path} size={20} />}
          <span translate="no" className="truncate">{child.name}</span>
        </div>
      ))}
      {children.length > 400 && <span>{`${children.length - 400} more`}</span>}
    </div>
  ) : <span>Empty</span>;
  if (text != null) return <pre translate="no" className="w-full self-start p-5 break-words whitespace-pre-wrap">{text}</pre>;
  if (kind === 'audio') return <audio controls src={raw} />;
  if (kind === 'video') return <video controls playsInline src={raw} className="max-h-full max-w-full" />;
  return <FileThumb {...entry} large />;
}

export function QuickLook({ entry, previous, next, close, open }: {
  entry: FsEntry;
  previous?: () => void;
  next?: () => void;
  close: () => void;
  open?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.focus(); }, []);
  return (
    <Dialog open onClose={close} bare width={680} label="Quick Look">
      <div ref={ref} tabIndex={-1} className="flex min-h-0 flex-col text-[13px] outline-none"
        onKeyDown={(e) => {
          if (e.key === 'Tab') {
            const controls = [...e.currentTarget.querySelectorAll<HTMLElement>('button:enabled,audio,video')];
            if (e.shiftKey && (e.target === controls[0] || e.target === e.currentTarget)) { e.preventDefault(); controls.at(-1)?.focus(); }
            else if (!e.shiftKey && e.target === controls.at(-1)) { e.preventDefault(); controls[0]?.focus(); }
            return;
          }
          if (e.target instanceof HTMLMediaElement) return;
          if (e.key === ' ' && e.target === e.currentTarget) close();
          else if (e.key === 'Enter' && e.target === e.currentTarget) open?.();
          else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') previous?.();
          else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next?.();
          else return;
          e.preventDefault();
        }}>
        <div className="flex shrink-0 items-center gap-2 border-b border-line px-3 py-2">
          <IconButton size="sm" label="Close Quick Look" onClick={close}><X size={16} /></IconButton>
          <span className="min-w-0 flex-1 truncate font-semibold" translate="no" title={entry.path}>{entry.name}</span>
          <IconButton size="sm" label="Previous" disabled={!previous} onClick={previous}><ChevronLeft size={16} /></IconButton>
          <IconButton size="sm" label="Next" disabled={!next} onClick={next}><ChevronRight size={16} /></IconButton>
        </div>
        <div className="relative grid h-[min(65vh,680px)] min-h-0 place-items-center overflow-auto bg-bg">
          <QuickContents key={entry.path + entry.mtime} entry={entry} />
        </div>
        <div className="flex shrink-0 items-center justify-between gap-2 border-t border-line px-4 py-2">
          <div className="truncate text-fg-2"><span>{title(entry)}</span>{!folder(entry) && ` · ${bytes(entry.size)}`}</div>
          {open && <Button size="sm" onClick={open}>{folder(entry) ? 'Open folder' : 'Open'}</Button>}
          <UseSelection compact items={open ? [asItem(entry)] : []} dir={entry.path} />
        </div>
      </div>
    </Dialog>
  );
}
