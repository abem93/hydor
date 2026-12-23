import { useRef, useState } from 'react';
import { FileText, Folder, MonitorUp, Paperclip, Plus, X } from 'lucide-react';
import type { Attachment } from '../lib/attachments';
import { bytes } from '../lib/format';
import { cx, MenuItem, Popover } from './ui';
import { openLightbox } from './Lightbox';

/** Attach files, or a screenshot where the browser can take one: one + button, its menu only when there are two. */
export function AddButton({ onFiles, onScreen, disabled }: { onFiles: () => void; onScreen?: () => void; disabled?: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const cls = 'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-fg-2 transition-colors hover:bg-bg-2 hover:text-fg disabled:opacity-50';
  if (!onScreen)
    return (
      <button type="button" className={cls} onClick={onFiles} disabled={disabled} title="Attach files" aria-label="Attach files">
        <Paperclip size={16} />
      </button>
    );
  return (
    <>
      <button ref={ref} type="button" className={cx(cls, open && 'bg-bg-2 text-fg')} onClick={() => setOpen((o) => !o)} disabled={disabled} title="Attach files or a screenshot" aria-label="Attach" aria-expanded={open}>
        <Plus size={18} className={cx('transition-transform duration-150', open && 'rotate-45')} />
      </button>
      <Popover anchor={ref} open={open} onClose={() => setOpen(false)} width={220} prefer="above" sheet>
        <MenuItem icon={<Paperclip size={15} />} onClick={() => (setOpen(false), onFiles())}>
          Attach files
        </MenuItem>
        <MenuItem icon={<MonitorUp size={15} />} onClick={() => (setOpen(false), onScreen())}>
          Attach a screenshot
        </MenuItem>
      </Popover>
    </>
  );
}

function Remove({ name, onClick }: { name: string; onClick: () => void }) {
  return (
    <button className="absolute -top-1.5 -right-1.5 rounded-full bg-fg p-0.5 text-bg" onClick={onClick} aria-label={`Remove ${name}`}>
      <X size={10} />
    </button>
  );
}

/** Thumbnails for images, name and size chips for other files, each removable. */
export function AttachmentList({ items, onRemove, className, sessionKey }: { items: Attachment[]; sessionKey?: string; onRemove: (a: Attachment) => void; className?: string }) {
  if (!items.length) return null;
  return (
    <div className={cx('flex flex-wrap gap-2', className)}>
      {items.map((a) =>
        a.image ? (
          <div key={a.id} className="relative" title={`${a.name} · ${bytes(a.size)}`}>
            <button
              type="button"
              onClick={() => {
                const imgs = items.filter((x) => x.image);
                openLightbox(
                  imgs.map((x) => ({ src: x.url!, name: x.name })),
                  imgs.indexOf(a),
                  { sessionKey },
                );
              }}
              className="block cursor-zoom-in"
              aria-label={`Show ${a.name} large`}
            >
              <img src={a.url} className="h-14 w-14 rounded-lg border border-line object-cover" alt={a.name} />
            </button>
            <Remove name={a.name} onClick={() => onRemove(a)} />
          </div>
        ) : (
          // A file on the host says so: it goes by its path, nothing is uploaded.
          <div key={a.id} className="relative flex h-14 max-w-[220px] items-center gap-2 rounded-lg border border-line bg-bg-1 pr-3 pl-2.5" title={a.path ?? a.name}>
            {a.dir ? <Folder size={18} className="shrink-0 text-accent/80" /> : <FileText size={18} className="shrink-0 text-fg-3" />}
            <span className="min-w-0">
              <span translate="no" className="block truncate text-[12.5px] font-medium">
                {a.name}
              </span>
              <span className="block truncate text-[11px] text-fg-3">{a.path ? (a.dir ? 'Folder on this computer' : a.size ? `${bytes(a.size)} · on this computer` : 'On this computer') : bytes(a.size)}</span>
            </span>
            <Remove name={a.name} onClick={() => onRemove(a)} />
          </div>
        ),
      )}
    </div>
  );
}
