// Projects: a project's sessions, files, memory, guidelines and assistant together. The Projects page (/projects,
// ProjectsPage.tsx) keeps its switcher beside the summaries or the selected project. In the Projects section a
// project's details are its own page in the workspace (/projects/<id>[/<tab>], below), with an arrow back
// to all projects; from anywhere else (the sessions sidebar, the search box, a link) they open in a window over the page
// (ProjectDialog.tsx), so a session stays where it is. Picked by name in the start page's folder chip
// (assistants/start.tsx), filtered by in the sidebar's session list.
import { lazy, Suspense, useEffect, useMemo, useRef } from 'react';
import { useLocation, useSearch } from 'wouter';
import { Boxes } from 'lucide-react';
import { Throbber } from '../../components/ui';
import { go, projectAddress } from '../../lib/nav';
import type { WebFeature } from '../registry';
import { ProjectsPage } from './ProjectsPage';

const SpacePage = lazy(() => import('./SpacePage').then((m) => ({ default: m.SpacePage })));

/** A project's own page (`/projects/<id>[/<tab>][?part=…&share=1&dir=…]`): its details in the workspace. */
function ProjectPage() {
  const [loc] = useLocation();
  const search = useSearch();
  const at = projectAddress(`${loc}${search ? `?${search}` : ''}`);
  // Canonicalise a trailing slash or an invalid project path without redirecting the index itself.
  useEffect(() => {
    if (loc !== '/projects' && !at?.id) go('/projects', true);
  }, [loc, at?.id]);
  // Each new address is an ask for what it names (another tab, a folder of its Files), which the page then shows.
  const asks = useRef(0);
  const req = useMemo(() => ++asks.current, [loc, search]);
  if (!at?.id) return <ProjectsPage />;
  const sessions = at.tab === 'overview' && new URLSearchParams(search).get('view') === 'sessions';
  return (
    <ProjectsPage selected={at.id}>
      <Suspense
        fallback={
          <div className="flex h-full items-center justify-center text-fg-3">
            <Throbber size={28} />
          </div>
        }
      >
        <SpacePage key={at.id} id={at.id} tab={sessions ? 'sessions' : at.tab} part={at.part} share={at.share} dir={at.dir} note={at.note} req={req} page />
      </Suspense>
    </ProjectsPage>
  );
}

export const spacesFeature: WebFeature = {
  id: 'spaces',
  routes: [
    { match: (p) => p === '/projects' || p.startsWith('/projects/'), Page: ProjectPage },
  ],
  nav: [{ id: 'spaces', path: '/projects', label: 'Projects', icon: <Boxes size={17} />, match: (p) => p === '/projects' || p.startsWith('/projects/') }],
};
