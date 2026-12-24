import {StreamContextMenu,type StreamMenuPoint} from './StreamContextMenu';
import {FilePicker} from './FilePicker';
import {isMenuKey} from '../pages/common/menus';
// The live view of a browser: its screencast with the agent's pointer over it, and while the user drives
// (the agent's pointer gone), their mouse, touch, wheel and keys sent to the page. A phone's own keyboard
// types through a hidden field.
import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import type { BrowserView } from '@shared/browser';
import { MOD } from '@shared/browser';
import { cx, Throbber } from '../../components/ui';
import { post } from '../../lib/api';
import { AgentPointer } from './AgentPointer';
import { browserCall, frameFor, InputRelay, onFrame, bpath } from './store';

export interface LiveViewApi {
  /** Opens the phone's keyboard (call it from a tap). */
  keyboard(): void;
  /** Presses a key, like "Enter" or "ArrowDown". */
  press(key: string): void;
  /** Types text into the page, as the person (a paste from the clipboard). */
  type(text: string): void;
}

export const KEYCODES: Record<string, number> = { Enter: 13, Tab: 9, Escape: 27, Backspace: 8, Delete: 46, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, Home: 36, End: 35, PageUp: 33, PageDown: 34, ' ': 32 };
export const mods = (e: { altKey: boolean; ctrlKey: boolean; metaKey: boolean; shiftKey: boolean }) => (e.altKey ? MOD.alt : 0) | (e.ctrlKey ? MOD.ctrl : 0) | (e.metaKey ? MOD.meta : 0) | (e.shiftKey ? MOD.shift : 0);
/** What the phone keyboard's field holds between keys, so a backspace on "nothing" still shows up. */
const BASE = '  ';
const contextPointer=(e:{button:number;ctrlKey:boolean})=>e.button===2||(e.button===0&&e.ctrlKey&&/Mac|iPhone|iPad/.test(navigator.platform));

/** `maxH` caps its height (a CSS length): it keeps the page's shape within it. `plain`: no ring while the user drives (Preview, where they always do). */
export const LiveView = forwardRef<LiveViewApi, { k: string; view: BrowserView; driving: boolean; small?: boolean; plain?: boolean; className?: string; maxH?: string; tab?: string; fit?: 'scale' | 'fill' }>(function LiveView({ k, view, tab, fit, driving, small, plain, className, maxH }, ref) {
  const [context,setContext]=useState<(StreamMenuPoint&{owner:string})|null>(null);
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const kb = useRef<HTMLInputElement>(null);
  const target = tab ?? view.tabs.find(t => t.active)?.id ?? view.tabs[0]?.id;
  const send = useMemo(() => new InputRelay(k, target), [k, target]);
  useEffect(() => { send.open(); return () => send.close(); }, [send]);
  const identity = JSON.stringify([k, target]);
  useEffect(()=>setContext(null),[identity,driving]);
  const first = frameFor(k, target);
  const [size, setSize] = useState<{ w: number; h: number }>(() => (first ? { w: first.w, h: first.h } : { w: view.viewport.w, h: view.viewport.h }));
  const [shown, setShown] = useState<string | null>(first ? identity : null);
  const has = shown === identity;

  // Frames go straight to the image; only a change of shape re-renders.
  useEffect(() => {
    const show = (f: { data: string; w: number; h: number }) => {
      if (img.current) img.current.src = `data:image/jpeg;base64,${f.data}`;
      setShown(identity);
      setSize((s) => (Math.abs(s.w / s.h - f.w / f.h) > 0.01 ? { w: f.w, h: f.h } : s));
    };
    const f = frameFor(k, target);
    setShown(f ? identity : null);
    if (img.current && !f) img.current.removeAttribute('src');
    if (f) show(f);
    return onFrame(k, show, target);
  }, [k, target, identity]);

  // While on screen, ask for frames as large as they show (the server stops when nobody asks).
  useEffect(() => {
    let stop = false;
    const viewerId = Math.random().toString(36).slice(2, 14);
    let fitted = '';
    const ask = () => {
      if (stop || document.visibilityState !== 'visible' || !box.current) return;
      // Its laid-out size (an opening animation's transform does not count).
      const r = { width: box.current.offsetWidth, height: box.current.offsetHeight };
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (fit === 'fill' && target && driving && r.width > 0 && r.height > 0) {
        const w = Math.max(200, Math.min(4000, Math.round(r.width))), h = Math.max(200, Math.min(4000, Math.round(r.height)));
        const id = `${w}x${h}@${dpr}`;
        if (id !== fitted) {
          fitted = id;
          void post(bpath(k, '/fit'), {target, w, h, scale: dpr, mobile: false}).catch(() => { fitted = ''; });
        }
      }
      void browserCall(k, '/watch', { w: Math.max(160, r.width * dpr), h: Math.max(100, r.height * dpr), viewer: viewerId, ...(target ? { target } : {}) });
    };
    ask();
    const t = window.setInterval(ask, 20_000);
    const vis = () => document.visibilityState === 'visible' && ask();
    document.addEventListener('visibilitychange', vis);
    const ro = new ResizeObserver(() => {
      window.clearTimeout(rt);
      rt = window.setTimeout(ask, 400);
    });
    let rt = 0;
    if (box.current) ro.observe(box.current);
    return () => {
      stop = true;
      window.clearInterval(t);
      window.clearTimeout(rt);
      document.removeEventListener('visibilitychange', vis);
      ro.disconnect();
      void post(bpath(k, '/watch'), { viewer: viewerId, off: true, ...(target ? { target } : {}) }).catch(() => {});
    };
  }, [k, small, target, fit, driving]);

  const at = (e: { clientX: number; clientY: number }) => {
    const r = img.current!.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
  };
  const press = (key: string, m = 0) => {
    if (!driving || !has) return;
    const text = key === 'Enter' ? '\r' : key.length === 1 ? key : undefined;
    send.push({ t: 'key', type: 'down', key, code: key.length === 1 ? '' : key, keyCode: KEYCODES[key] ?? (key.length === 1 ? key.toUpperCase().charCodeAt(0) : 0), text, mods: m });
    send.push({ t: 'key', type: 'up', key, code: key.length === 1 ? '' : key, keyCode: KEYCODES[key] ?? 0, mods: m });
  };
  useImperativeHandle(ref, () => ({
    keyboard: () => {
      const el = kb.current;
      if (!el) return;
      el.value = BASE;
      el.focus();
    },
    press: (key) => press(key),
    type: (text) => {
      if (driving && has && text) send.push({ t: 'text', text });
    },
  }));

  // The wheel needs a listener that may stop the app's own page from scrolling.
  useEffect(() => {
    const el = img.current;
    if (!el || !driving || !has) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const p = at(e);
      const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 800 : 1;
      send.push({ t: 'wheel', x: p.x, y: p.y, dx: e.deltaX * unit, dy: e.deltaY * unit });
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, [driving, has, send]);

  // A finger: a tap clicks, a drag scrolls the page.
  const touch = useRef<{ id: number; x: number; y: number; px: number; py: number; drag: boolean } | null>(null);
  const lastMove = useRef(0);
  const down = (e: React.PointerEvent) => {
    if (!driving || !has) return;
    if(contextPointer(e)){e.preventDefault();return;}
    e.preventDefault();
    box.current?.focus({ preventScroll: true });
    const p = at(e);
    if (e.pointerType === 'touch') {
      touch.current = { id: e.pointerId, x: e.clientX, y: e.clientY, px: p.x, py: p.y, drag: false };
      return;
    }
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    send.push({ t: 'mouse', type: 'down', x: p.x, y: p.y, button: (['left', 'middle', 'right'] as const)[e.button] ?? 'left', clicks: Math.max(1, e.detail || 1), mods: mods(e) });
  };
  const move = (e: React.PointerEvent) => {
    if (!driving || !has) return;
    const t = touch.current;
    if (e.pointerType === 'touch' && t && t.id === e.pointerId) {
      const dx = e.clientX - t.x;
      const dy = e.clientY - t.y;
      if (!t.drag && Math.hypot(dx, dy) < 8) return;
      t.drag = true;
      const r = img.current!.getBoundingClientRect();
      send.push({ t: 'wheel', x: t.px, y: t.py, dx: (-dx / r.width) * size.w, dy: (-dy / r.height) * size.h });
      t.x = e.clientX;
      t.y = e.clientY;
      return;
    }
    if (e.pointerType === 'touch') return;
    const now = performance.now();
    if (now - lastMove.current < 40 && !e.buttons) return;
    lastMove.current = now;
    const p = at(e);
    send.push({ t: 'mouse', type: 'move', x: p.x, y: p.y, button: e.buttons & 1 ? 'left' : undefined, mods: mods(e) });
  };
  const up = (e: React.PointerEvent) => {
    if (!driving || !has) return;
    if(contextPointer(e)){e.preventDefault();return;}
    const t = touch.current;
    if (e.pointerType === 'touch') {
      if (t && t.id === e.pointerId && !t.drag) {
        send.push({ t: 'mouse', type: 'move', x: t.px, y: t.py });
        send.push({ t: 'mouse', type: 'down', x: t.px, y: t.py, button: 'left', clicks: 1 });
        send.push({ t: 'mouse', type: 'up', x: t.px, y: t.py, button: 'left', clicks: 1 });
      }
      touch.current = null;
      return;
    }
    const p = at(e);
    send.push({ t: 'mouse', type: 'up', x: p.x, y: p.y, button: (['left', 'middle', 'right'] as const)[e.button] ?? 'left', clicks: Math.max(1, e.detail || 1), mods: mods(e) });
  };

  // A computer's keyboard: keys go to the page as they are (the app's own shortcuts wait).
  const keyDown = (e: React.KeyboardEvent) => {
    if (e.defaultPrevented || !driving || !has || e.target === kb.current) return;
    if(isMenuKey(e)){e.preventDefault();e.stopPropagation();const r=img.current!.getBoundingClientRect();setContext({owner:identity,x:r.left+r.width/2,y:r.top+r.height/2,px:0.5,py:0.5,keyed:true});return;}
    if ((e.metaKey || e.ctrlKey) && (e.key === 'v' || e.key === 'V')) return; // paste comes as text
    e.preventDefault();
    e.stopPropagation();
    const m = mods(e);
    const text = e.key === 'Enter' ? '\r' : e.key.length === 1 && !(m & (MOD.ctrl | MOD.meta | MOD.alt)) ? e.key : undefined;
    send.push({ t: 'key', type: 'down', key: e.key, code: e.code, keyCode: e.keyCode, text, mods: m });
  };
  const keyUp = (e: React.KeyboardEvent) => {
    if (e.defaultPrevented || !driving || !has || e.target === kb.current) return;
    if(isMenuKey(e)){e.preventDefault();e.stopPropagation();return;}
    e.preventDefault();
    send.push({ t: 'key', type: 'up', key: e.key, code: e.code, keyCode: e.keyCode, mods: mods(e) });
  };
  const paste = (e: React.ClipboardEvent) => {
    if (!driving || !has) return;
    const text = e.clipboardData.getData('text');
    if (text) {
      e.preventDefault();
      send.push({ t: 'text', text });
    }
  };

  // A phone's keyboard: what lands in the hidden field goes on as text; a shorter field is backspaces.
  const composing = useRef(false);
  const kbInput = () => {
    const el = kb.current;
    if (!driving || !has) { if (el) el.value = BASE; return; }
    if (!el || composing.current) return;
    const v = el.value;
    if (v.length < BASE.length) for (let i = v.length; i < BASE.length; i++) press('Backspace');
    else if (v.startsWith(BASE) && v.length > BASE.length) send.push({ t: 'text', text: v.slice(BASE.length) });
    else if (!v.startsWith(BASE)) send.push({ t: 'text', text: v.trim() });
    el.value = BASE;
  };
  const kbKey = (e: React.KeyboardEvent) => {
    if (['Enter', 'Tab', 'Escape', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      press(e.key);
    }
  };

  const fileChoice = view.tabs.find(t=>t.id===target)?.fileChoice;
  const ratio = size.w / Math.max(1, size.h);
  return (
    <div
      ref={box}
      data-browser-live
      data-browser-key={k}
      data-browser-tab={target}
      tabIndex={driving ? 0 : -1}
      onKeyDown={keyDown}
      onKeyUp={keyUp}
      onPaste={paste}
      className={cx('relative mx-auto overflow-hidden bg-bg-2 outline-none', driving && !plain && 'ring-2 ring-accent', className)}
      style={{ aspectRatio: ratio, width: maxH ? `min(100%, calc(${maxH} * ${ratio}))` : undefined }}
    >
      <img
        ref={img}
        alt="The browser’s page"
        draggable={false}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={() => (touch.current = null)}
        onContextMenu={e=>{if(!driving||!has||!target)return;e.preventDefault();e.stopPropagation();touch.current=null;const p=at(e);setContext({owner:identity,x:e.clientX,y:e.clientY,px:p.x,py:p.y});}}
        className={cx('block h-full w-full select-none', driving ? 'cursor-default touch-none' : 'pointer-events-none', !has && 'invisible')}
      />
      {driving&&target&&fileChoice&&<FilePicker key={identity+fileChoice.id} k={k} target={target} choice={fileChoice}/>}
      {context&&context.owner===identity&&driving&&has&&target&&<StreamContextMenu key={identity+JSON.stringify(context)} k={k} target={target} point={context} onClose={()=>setContext(null)}/>}
      {has && !driving && <AgentPointer key={JSON.stringify([k,target])} k={k} tab={target} rest={view.pointerTab === target || (!view.pointerTab && view.tabs.find(t => t.active)?.id === target) ? view.pointer : undefined} small={small} />}
      {!has && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[12.5px] text-fg-3">
          <Throbber size={small ? 18 : 30} />
          {!small && <span>Connecting to the browser…</span>}
        </div>
      )}
      {driving && (
        <input
          ref={kb}
          aria-label="Type into the page"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          defaultValue={BASE}
          onInput={kbInput}
          onKeyDown={kbKey}
          onCompositionStart={() => (composing.current = true)}
          onCompositionEnd={() => {
            composing.current = false;
            kbInput();
          }}
          className="absolute bottom-0 left-0 h-px w-px opacity-0"
          style={{ fontSize: 16 }}
        />
      )}
    </div>
  );
});
