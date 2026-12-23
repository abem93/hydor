import { useId, type CSSProperties } from 'react';
import { cx } from '../../components/ui';

/** What someone may use: the tour sets up those picked. */
export type Use = 'claude' | 'codex' | 'grok' | 'google' | 'openrouter' | 'local' | 'agents';

// ---- the sea -----------------------------------------------------------------------------------------------

/** One wave's surface along y = 0, 1600 wide, and the water below. Its length divides 800, so moving it by its
 * length loops without a seam. */
const sea = (amp: number, len: number) => {
  let d = 'M0 0';
  for (let i = 0; i < Math.round(1600 / len); i++) d += ` q${+(len / 4).toFixed(2)} ${-amp} ${+(len / 2).toFixed(2)} 0 t${+(len / 2).toFixed(2)} 0`;
  return `${d} V400 H0 Z`;
};
const SEA_WAVES = [sea(22, 400), sea(15, 800 / 3), sea(10, 200)];

/** Water behind sign-in and updates. */
export function Sea({ level = 0, className }: { level?: number; className?: string }) {
  const id = useId();
  return (
    <div className={cx('tour-sea', className)} style={{ '--level': Math.max(0, Math.min(1, level)) } as CSSProperties} aria-hidden>
      <div className="tour-sea-glow" />
      <svg className="tour-sea-waves" viewBox="0 0 800 400" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--water-2)' }} />
            <stop offset="1" style={{ stopColor: 'var(--water-3)' }} />
          </linearGradient>
        </defs>
        {SEA_WAVES.map((d, i) => (
          <g key={i} transform={`translate(0 ${[96, 150, 204][i]})`}>
            <g className={`tour-wave tour-wave-${i + 1}`}>
              <path d={d} fill={`url(#${id}s)`} />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}

// ---- where the tour stands ---------------------------------------------------------------------------------

/** Where the tour stands: a small dot for each step, the one now drawn out a little longer. */
export function TourProgress({ at, total, className }: { at: number; total: number; className?: string }) {
  return (
    <div className={cx('tour-progress flex items-center gap-[5px]', className)} role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={at + 1} aria-label={`Step ${at + 1} of ${total}`}>
      {Array.from({ length: total }, (_, n) => (
        <span key={n} className={cx('tour-dot', n < at && 'tour-dot-past', n === at && 'tour-dot-now')} />
      ))}
    </div>
  );
}
