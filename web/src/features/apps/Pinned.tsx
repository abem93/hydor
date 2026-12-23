// Favorites use the existing pin order. A long press or a drag moves a card, and More offers the same moves by keyboard.
import { useEffect, type ReactNode } from 'react';
import { closestCenter, DndContext, MouseSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { arrayMove, rectSortingStrategy, SortableContext, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ArrowLeft, ArrowRight, Pin, PinOff } from 'lucide-react';
import { AreaTouchSensor, MOUSE_DRAG, TOUCH_DRAG, touchDragArea } from '../../lib/dragTouch';
import { cx, MenuItem } from '../../components/ui';
import { loadPins, movePin, savePins, togglePin, usePins } from './pins';

/** Pin to the top, or Unpin: in an app's card menu and its own page's menu. */
export function PinMenuItem({ id, onDone }: { id: string; onDone: () => void }) {
  const ids = usePins((s) => s.ids);
  useEffect(loadPins, []);
  const pinned = !!ids?.includes(id);
  return (
    <MenuItem icon={pinned ? <PinOff size={15} /> : <Pin size={15} />} onClick={() => (onDone(), togglePin(id))}>
      {pinned ? 'Unpin' : 'Pin to the top'}
    </MenuItem>
  );
}

export function PinButton({ id, nameId }: { id: string; nameId: string }) {
  const pinned = usePins((s) => !!s.ids?.includes(id));
  return (
    <button
      type="button"
      aria-label="Pin"
      aria-describedby={nameId}
      aria-pressed={pinned}
      title={pinned ? 'Unpin' : 'Pin to the top'}
      onClick={() => togglePin(id)}
      className={cx('grid size-9 shrink-0 place-items-center rounded-lg transition-colors hover:bg-bg-2 focus-visible:outline-2 focus-visible:outline-accent sm:size-8', pinned ? 'bg-accent/15 text-accent' : 'text-fg-3 hover:text-fg')}
    >
      <Pin size={16} aria-hidden className={pinned ? 'fill-accent/30' : undefined} />
    </button>
  );
}

export function MovePinItems({ id, onDone }: { id: string; onDone: () => void }) {
  const ids = usePins((s) => s.ids);
  if (!ids || ids.length < 2) return null;
  return (
    <>
      <MenuItem icon={<ArrowLeft size={15} />} disabled={id === ids[0]} onClick={() => (onDone(), movePin(id, -1))}>
        Move left
      </MenuItem>
      <MenuItem icon={<ArrowRight size={15} />} disabled={id === ids.at(-1)} onClick={() => (onDone(), movePin(id, 1))}>
        Move right
      </MenuItem>
    </>
  );
}

/** When a drag last ended: the click that ends one opens nothing. */
let dragEnded = 0;

function PinTile({ id, children }: { id: string; children: ReactNode }) {
  const { listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  return (
    <div
      ref={setNodeRef}
      {...listeners}
      onClickCapture={(e) => {
        if (Date.now() - dragEnded < 300) e.stopPropagation();
      }}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cx('relative min-w-0 touch-manipulation select-none [-webkit-touch-callout:none]', isDragging && 'z-10 rounded-xl shadow-lg')}
    >
      {children}
    </div>
  );
}

export function PinnedRow({ ids, className, children }: { ids: string[]; className: string; children: (id: string) => ReactNode }) {
  const sensors = useSensors(useSensor(MouseSensor, MOUSE_DRAG), useSensor(AreaTouchSensor, TOUCH_DRAG));
  const end = ({ active, over }: DragEndEvent) => {
    dragEnded = Date.now();
    if (!over || active.id === over.id) return;
    const all = usePins.getState().ids ?? [];
    const a = all.indexOf(String(active.id));
    const b = all.indexOf(String(over.id));
    if (a >= 0 && b >= 0) void savePins(arrayMove(all, a, b));
  };
  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={end} onDragCancel={() => (dragEnded = Date.now())}>
      <SortableContext items={ids} strategy={rectSortingStrategy}>
        <div ref={touchDragArea} className={className}>
          {ids.map((id) => (
            <PinTile key={id} id={id}>{children(id)}</PinTile>
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
