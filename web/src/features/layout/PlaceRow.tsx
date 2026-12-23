import type { ReactNode } from 'react';
import { LOCALE } from '../../i18n/locale';

/** A destination in the Apps or Projects column. User-supplied and already localized names stay verbatim. */
export function PlaceRow({ active, icon, label, title, count, onClick, literal }: {
  active?: boolean;
  icon: ReactNode;
  label: string;
  title?: string;
  count?: number;
  onClick: () => void;
  literal?: boolean;
}) {
  return (
    <button
      type="button"
      data-nav-row
      title={title}
      aria-current={active ? 'page' : undefined}
      onClick={onClick}
      className="flex min-w-0 items-center text-left"
    >
      <span data-nav-icon>{icon}</span>
      <span translate={literal ? 'no' : undefined} className="min-w-0 flex-1 truncate">{label}</span>
      {count != null && <span data-nav-count>{count.toLocaleString(LOCALE)}</span>}
    </button>
  );
}
