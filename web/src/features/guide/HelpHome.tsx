// Help opens on a selection of working shortcuts. Each row leads to the matching section in the installed guide.
import type { GuideTopic } from '@shared/guide';
import { ChevronRight, FileSearch, Keyboard, ListChecks, MessagesSquare, PanelLeft, Search, ShieldCheck, Smartphone, SquarePen, SquareTerminal } from 'lucide-react';
import { tr } from '../../i18n/runtime';
import { MOD } from '../../lib/format';
import { isAdminNow } from '../../lib/store';
import { Highlights } from './Highlights';
import { POPULAR } from './topics';

const shortcuts = [
  { icon: Search, label: 'Search Hydor', where: 'Anywhere', keys: MOD + 'K', topic: 'start', section: 'search-everything-with-ctrlk' },
  { icon: FileSearch, label: 'Find a file by name', where: 'Anywhere', keys: MOD + 'P', topic: 'files-git', section: 'find-a-file-by-name' },
  { icon: PanelLeft, label: 'Show or hide the sidebar', where: 'Desktop', keys: MOD + 'B', topic: 'start', section: 'which-pages-have-a-column' },
  { icon: SquareTerminal, label: 'Show or hide the terminal panel', where: 'Desktop', keys: 'Ctrl+`', topic: 'files-git', section: 'the-terminal-panel', admin: true },
  { icon: MessagesSquare, label: 'Find in this session', where: 'In a session', keys: MOD + 'F', topic: 'sessions', section: 'find-text-in-a-session' },
  { icon: ShieldCheck, label: 'Change permissions', where: 'In your message box', keys: 'Shift+Tab', topic: 'sessions', section: 'what-each-permissions-mode-means' },
];

const related = [
  { icon: ListChecks, section: 'keyboard-shortcuts' },
  { icon: SquarePen, section: 'start-your-first-session' },
  { icon: Smartphone, section: 'use-the-app-on-a-phone' },
];

const panel = 'mt-3 divide-y divide-line overflow-hidden rounded-xl border border-line bg-sidebar';
const row = 'flex min-h-[50px] w-full items-center gap-3 px-3 py-2.5 text-left text-[13.5px] leading-snug [overflow-wrap:anywhere] transition-colors hover:bg-bg-2 focus-visible:bg-bg-2 @lg:px-4';
const heading = 'mt-6 text-[15px] font-semibold tracking-tight';

export function HelpHome({ topics, onOpen, onQuestion }: { topics: GuideTopic[]; onOpen: (t: string, s?: string) => void; onQuestion: (q: string) => void }) {
  const start = topics.find((t) => t.id === 'start');
  return (
    <article className="@container mx-auto max-w-[820px] px-4 pt-5 pb-16 sm:px-6 sm:pt-7">
      <header>
        <div className="flex items-center gap-1.5 text-[12.5px] text-fg-3">
          <Keyboard size={15} />
          <span translate="no">{start?.title}</span>
        </div>
        <h2 className="mt-2 text-[21px] leading-tight font-semibold tracking-tight [overflow-wrap:anywhere]">Keyboard shortcuts</h2>
        <p className="mt-1.5 mb-5 text-[14px] leading-relaxed text-fg-2">Select a shortcut to open its guide.</p>
      </header>
      <div className={panel}>
        {shortcuts.map(({ icon: Icon, label, where, keys, topic, section, admin }) =>
          (!admin || isAdminNow()) && topics.some((t) => t.id === topic && t.anchors.includes(section)) && (
            <button key={section} className={row} onClick={() => onOpen(topic, section)}>
              <Icon size={17} className="shrink-0 text-accent" />
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{label}</span>
                <span className="mt-0.5 block text-[12.5px] text-fg-3">{where}</span>
              </span>
              <kbd className="shrink-0 rounded-md border border-line-2 bg-panel px-2 py-0.5 font-sans text-[12px] font-medium text-fg-2">{keys}</kbd>
            </button>
          ),
        )}
      </div>

      <h3 className={heading}>Related guides</h3>
      <div className={panel}>
        {related.map(({ icon: Icon, section }) => {
          const s = start?.sections.find((x) => x.id === section);
          return s && (
            <button key={section} className={row} onClick={() => onOpen('start', section)}>
              <Icon size={17} className="shrink-0 text-accent" />
              <span className="min-w-0 flex-1" translate={section === 'keyboard-shortcuts' ? undefined : 'no'}>{section === 'keyboard-shortcuts' ? 'All keyboard shortcuts' : s.title}</span>
              <ChevronRight size={15} className="shrink-0 text-fg-3" />
            </button>
          );
        })}
      </div>

      <h3 className={heading}>People often ask</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {POPULAR.map((p) => (
          <button key={p} onClick={() => onQuestion(tr(p))} className="min-h-9 rounded-lg border border-line bg-sidebar px-3 py-2 text-left text-[13px] text-fg-2 transition-colors hover:bg-bg-2 hover:text-fg">
            {p}
          </button>
        ))}
      </div>
      <Highlights className="mt-6" />
    </article>
  );
}
