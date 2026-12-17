import { useEffect, useRef, useState } from 'react';
import { Logo } from '../../components/Logo';
import { motionOn } from '../../lib/motion';
import { makeWater } from './water';

/** Keep a pause through Back and the closing screen. A new tour follows the device again. */
export function useTourWater(open: boolean) {
  const [playing, setPlaying] = useState(motionOn);
  useEffect(() => {
    if (!open) return;
    const sync = () => setPlaying(motionOn());
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] });
    return () => observer.disconnect();
  }, [open]);
  return <WaterMark playing={playing} toggle={() => setPlaying((value) => !value)} />;
}

function WaterMark({ playing, toggle }: { playing: boolean; toggle: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const paint = useRef<ReturnType<typeof makeWater> | null>(null);
  const state = useRef({ elapsed: playing ? 0 : 6.2, impulse: 0, kicked: -6 });
  const [visible, setVisible] = useState(false);
  const [fallback, setFallback] = useState(false);

  // Compute the glass once. Even with motion off, draw one frame with settled water.
  useEffect(() => {
    const node = canvas.current;
    const ctx = node?.getContext('2d', { willReadFrequently: true });
    if (!node || !ctx) {
      setFallback(true);
      return;
    }
    paint.current = makeWater(ctx, state.current);
    paint.current(state.current.elapsed);
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(node);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      paint.current = null;
    };
  }, []);

  useEffect(() => {
    const draw = paint.current;
    if (!visible || !playing || !draw) return;
    let last = performance.now();
    const animate = (now: number) => {
      if (now - last >= 1000 / 30 - 1) {
        state.current.elapsed += Math.min(0.09, (now - last) / 1000);
        last = now;
        draw(state.current.elapsed);
      }
      frame = requestAnimationFrame(animate);
    };
    let frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [visible, playing]);

  if (fallback)
    return (
      <span className="tour-water">
        <Logo size={156} />
      </span>
    );
  return (
    <button
      type="button"
      className="tour-water"
      aria-label={playing ? 'Pause water animation' : 'Play water animation'}
      onClick={toggle}
      onPointerEnter={(event) => {
        const current = state.current;
        if (!playing || event.pointerType !== 'mouse' || current.elapsed - current.kicked < 1.15) return;
        const box = event.currentTarget.getBoundingClientRect();
        current.impulse = event.clientX < box.left + box.width / 2 ? 1 : -1;
        current.kicked = current.elapsed;
      }}
    >
      <canvas ref={canvas} aria-hidden />
    </button>
  );
}
