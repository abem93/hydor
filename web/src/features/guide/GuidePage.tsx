// Help: the same guide, search field and Ask panel on the home page and inside every topic.
// Narrow layouts replace the grouped column with a topic picker.
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'wouter';
import { BookOpen, Signpost, Sparkles } from 'lucide-react';
import { Button, cx, Empty, IconButton, Throbber, useIsMobile, useMediaQuery } from '../../components/ui';
import { go, goApp } from '../../lib/nav';
import { isAdminNow, toastError, useUI } from '../../lib/store';
import { ColumnScroll } from '../layout/ColumnScroll';
import { PageHeader } from '../layout/PageHeader';
import { RAIL_WIDTH } from '../layout/Rail';
import { SideColumn } from '../layout/SideColumn';
import { startTour } from '../tour/Tour';
import { closeAsk, openAsk, reopenAsk, useAsk } from './ask';
import { useGuideSearch } from './AskBox';
import { AskPanel } from './AskPanel';
import { HelpPlaces, TopicPicker } from './HelpColumn';
import { HelpHome } from './HelpHome';
import { examplesOf } from './search';
import { loadGuide, useGuide } from './state';
import { TopicPage } from './TopicPage';

/** The topic a path shows: /guide/<topic>. */
const topicOf = (loc: string) => (loc.startsWith('/guide/') ? decodeURIComponent(loc.slice(7).split('/')[0]) : null);

/** Sections renamed since links to them were made, by topic (connected apps became connected accounts, 2 November 2026). */
const RENAMED: Record<string, Record<string, string>> = {
  connections: {
    'find-an-app-in-the-marketplace': 'find-a-service-in-the-marketplace',
    'connect-an-app': 'connect-a-service',
    'apps-with-nothing-to-enter': 'services-with-nothing-to-enter',
    'apps-that-take-a-key': 'services-that-take-a-key',
    'apps-you-sign-in-to-in-the-browser': 'services-you-sign-in-to-in-the-browser',
    'apps-that-run-on-this-computer': 'services-that-run-on-this-computer',
    'check-that-an-app-works': 'check-that-a-connected-account-works',
    'turn-an-app-or-some-of-its-tools-off': 'turn-an-account-or-some-of-its-tools-off',
    'disconnect-an-app': 'disconnect-an-account',
    'choose-the-apps-one-session-uses': 'choose-the-accounts-one-session-uses',
    'how-agents-use-connected-apps': 'how-agents-use-connected-accounts',
    'add-an-app-to-the-marketplace': 'add-a-service-to-the-marketplace',
    'fill-in-a-form-a-connected-app-asks-for': 'fill-in-a-form-a-service-asks-for',
  },
  sessions: {
    'fill-in-forms-from-connected-apps': 'fill-in-forms-a-service-asks-for',
  },
  api: {
    'connections-connected-apps': 'connections-connected-accounts',
  },
};

/** Topics renamed since links to them were made: an old address opens the new one, at the same section. */
const MOVED: Record<string, { to: string; sections: Record<string, string> }> = {
  // Pages became this topic (2 November 2026), with the images and videos kept there; its sections kept their names.
  pages: { to: 'library', sections: {} },
  // Projects were called spaces in their addresses until 5 November 2026; the sections kept their names.
  spaces: { to: 'projects', sections: {} },
  // Templates became Apps (2 November 2026).
  templates: {
    to: 'apps',
    sections: {
      'what-a-template-is': 'what-an-app-is',
      'find-your-way-around-the-templates-page': 'find-your-way-around-the-apps-page',
      'use-a-ready-made-template': 'use-a-ready-made-app',
      'run-a-template': 'run-an-app',
      'see-all-runs-of-a-template': 'see-all-runs-of-an-app',
      'make-your-own-template': 'make-your-own-app',
      'change-copy-or-delete-a-template': 'change-copy-or-delete-an-app',
      'call-a-template-from-your-own-programs': 'call-an-app-from-your-own-programs',
      'let-other-agents-run-a-template-as-a-tool': 'let-other-agents-run-an-app-as-a-tool',
      'run-a-template-once-for-each-row-of-a-csv': 'run-an-app-once-for-each-row-of-a-csv',
      'run-a-template-by-itself': 'run-an-app-by-itself',
      'templates-with-steps': 'apps-with-steps',
      'what-a-template-keeps': 'what-an-app-keeps',
      'a-template-that-remembers': 'an-app-that-remembers',
      'what-a-template-needs-on-this-computer': 'what-an-app-needs-on-this-computer',
      'give-a-template-a-screen': 'give-an-app-a-screen',
      'share-a-template-as-a-file': 'share-an-app-as-a-file',
    },
  },
};

export function GuidePage() {
  const [loc] = useLocation();
  const mobile = useIsMobile();
  const column = useMediaQuery('(min-width: 1024px)');
  const topics = useGuide((s) => s.topics);
  const ask = useAsk();
  const sideOpen = useUI((s) => s.sideOpen);
  // A widened column can leave too little room to read alongside the 420px answer panel.
  const navWidth = useUI((s) => (s.sideOpen ? s.navigationWidth : 0));
  const wide = useMediaQuery(`(min-width: ${Math.max(1280, RAIL_WIDTH + navWidth + 420 + 440)}px)`);
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    loadGuide().catch(toastError);
  }, []);
  const id = topicOf(loc);
  const topic = topics?.find((t) => t.id === id) ?? null;

  // A renamed topic's (or section's) old address: the new one, in its place in the history.
  useEffect(() => {
    const m = MOVED[id ?? ''];
    const h = decodeURIComponent(location.hash.slice(1));
    const to = m ? `/guide/${m.to}${h ? `#${m.sections[h] ?? h}` : ''}` : id && RENAMED[id]?.[h] ? `/guide/${id}#${RENAMED[id][h]}` : null;
    if (!to) return;
    go(to, true);
    window.dispatchEvent(new Event('hydor:hash'));
  }, [id]);

  // Another page opens at its top; one with a section in its address scrolls to it by itself.
  useLayoutEffect(() => {
    if (!location.hash && scroller.current) scroller.current.scrollTop = 0;
  }, [loc, !!topics]); // eslint-disable-line react-hooks/exhaustive-deps

  // On a phone the answer covers the guide: a link followed from it shows the guide again.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) first.current = false;
    else if (mobile) closeAsk();
  }, [loc]); // eslint-disable-line react-hooks/exhaustive-deps

  const open = (t: string, s?: string) => goApp(`/guide/${encodeURIComponent(t)}${s ? `#${encodeURIComponent(s)}` : ''}`);
  const search = useGuideSearch(topics, topic?.id, open);
  const home = () => {
    search.clear();
    go('/guide');
    if (scroller.current) scroller.current.scrollTop = 0;
  };
  const places = { topics, current: topic?.id ?? null, onHome: home, onOpen: open };
  const examples = useMemo(() => {
    const t = topics?.find((x) => x.id === ask.topic);
    return t ? examplesOf(t) : [];
  }, [topics, ask.topic]);
  const showAsk = () => {
    if (search.results) search.ask();
    else if (ask.key || ask.pending) reopenAsk();
    else openAsk({ topic: topic?.id });
  };

  const content = !topics ? (
    <div className="flex justify-center py-16 text-fg-3">
      <Throbber />
    </div>
  ) : !topics.length ? (
    <Empty icon={<BookOpen size={22} />} title="No guide in this copy">
      The guide comes with the app, in its docs/guide folder.
    </Empty>
  ) : topic ? (
    <TopicPage key={topic.id} topic={topic} topics={topics} onOpen={open} />
  ) : id ? (
    <Empty icon={<BookOpen size={22} />} title="No such topic">
      <Button size="sm" onClick={home}>
        See all topics
      </Button>
    </Empty>
  ) : (
    <HelpHome topics={topics} onOpen={open} onQuestion={search.suggest} />
  );

  const picker = (!column || !sideOpen) && <TopicPicker {...places} />;
  const header = (
    <PageHeader
      title="Help"
      back={id && (!column || !sideOpen) ? { label: 'Help home', onClick: home } : undefined}
      actions={
        <>
          {!mobile && (
            <div className={cx('flex items-center gap-2', picker ? 'w-[min(53cqw,400px)]' : 'w-[clamp(140px,40cqw,300px)]')}>
              {picker}
              {search.field}
            </div>
          )}
          {!id && isAdminNow() && (
            <IconButton label="Take the tour" onClick={() => startTour()}>
              <Signpost size={17} />
            </IconButton>
          )}
          {!ask.open && (
            <button
              aria-label="Ask an agent"
              title="Ask an agent"
              onClick={showAsk}
              className="flex h-8.5 min-w-8.5 items-center justify-center gap-1.5 rounded-lg text-[13px] font-medium text-accent hover:bg-accent-soft @2xl:px-2"
            >
              <Sparkles size={17} />
              <span className="hidden max-w-36 truncate @3xl:block">Ask an agent</span>
            </button>
          )}
        </>
      }
    >
      {mobile && (
        <div className="flex items-center gap-2 px-1 pb-2.5">
          {picker}
          {search.field}
        </div>
      )}
    </PageHeader>
  );
  const sideColumn = column && (
    <SideColumn label="Help">
      <ColumnScroll className="px-3 pt-1 pb-4">
        <HelpPlaces {...places} />
      </ColumnScroll>
    </SideColumn>
  );

  const panel = ask.open && <AskPanel examples={examples} />;
  return (
    <div className="flex h-full min-h-0">
      {sideColumn}
      <div className="@container flex min-w-0 flex-1 flex-col">
        {header}
        {search.results}
        <div ref={scroller} hidden={!!search.results} className="min-h-0 flex-1 overflow-y-auto">
          {content}
        </div>
      </div>
      {panel && wide && !mobile && <aside className="w-[420px] shrink-0 border-l border-line">{panel}</aside>}
      {panel &&
        !(wide && !mobile) &&
        // Over the whole app, so the sidebar's group headings stay behind it.
        createPortal(
          <div className={cx('fixed z-40 bg-bg', mobile ? 'inset-0 pt-[var(--safe-top)]' : 'top-0 right-0 bottom-0 w-[min(440px,100vw)] border-l border-line shadow-[var(--shadow-lg)]')}>{panel}</div>,
          document.body,
        )}
    </div>
  );
}
