import type { DependencyIssue, PersonWait, SessionDependency, SessionState } from '@shared/session-dependencies';
import { cx } from '../../components/ui';
import { tr } from '../../i18n/runtime';
import { goApp } from '../../lib/nav';
import { machineBase } from '../../lib/machine';

const ISSUE = {
  cycle: () => tr('Dependency cycle'),
  missing: () => tr('Missing dependency'),
  stale: () => tr('Stale dependency'),
  failed: () => tr('Failed dependency'),
} satisfies Record<DependencyIssue, () => string>;

const PERSON = {
  approve: () => tr('Needs approval'),
  answer: () => tr('Needs an answer'),
  plan: () => tr('Needs plan approval'),
  form: () => tr('Needs a form filled in'),
  'sign-in': () => tr('Needs sign-in'),
  spending: () => tr('Needs a spending decision'),
  memory: () => tr('Needs a memory decision'),
  queue: () => tr('Needs the queue resumed'),
  external: () => tr('Needs you in the other app'),
  unknown: () => tr('Needs you'),
} satisfies Record<PersonWait['kind'], () => string>;

const mainIssue = (issues: DependencyIssue[]) => issues.includes('cycle') ? 'cycle' : issues[0];

export function waitLabel(state: SessionState) {
  if (state.kind === 'waiting-person') return PERSON[state.person?.kind ?? 'unknown']();
  if (state.kind !== 'waiting-dependency') return null;
  const issue = mainIssue(state.issues);
  return issue ? ISSUE[issue]() : tr('Waiting on dependencies');
}

function ReasonLink({ href, children, literal = false }: { href?: string; children: string; literal?: boolean }) {
  if (!href) return <span translate={literal ? 'no' : undefined} className="min-w-0 truncate" title={children}>{children}</span>;
  return (
    <a
      href={machineBase + href}
      translate={literal ? 'no' : undefined}
      title={children}
      onPointerDown={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        goApp(href);
      }}
      className="min-w-0 truncate text-accent underline-offset-2 hover:underline"
    >
      {children}
    </a>
  );
}

function Dependency({ d }: { d: SessionDependency }) {
  const issue = d.condition === 'failed' || d.condition === 'missing' || d.condition === 'stale' ? ISSUE[d.condition]() : undefined;
  return (
    <span className="inline-flex min-w-0 max-w-full items-baseline gap-1">
      <ReasonLink href={d.href} literal>{d.title ?? d.id}</ReasonLink>
      {(issue || d.needsPerson) && <span className="shrink-0 text-fg-3">· {issue ?? tr('Needs you')}</span>}
    </span>
  );
}

/** With a compact label in the sidebar, or the full set of links in the work tray. */
export function WaitReasons({ state, compact, className, personLink = true }: { state?: SessionState; compact?: boolean; className?: string; personLink?: boolean }) {
  if (!state || (state.kind !== 'waiting-dependency' && (state.kind !== 'waiting-person' || !personLink))) return null;
  if (state.kind === 'waiting-person') return (
    <span className={cx('min-w-0 text-[12px] text-warn', className)}>
      <ReasonLink href={state.person?.href}>{waitLabel(state) ?? tr('Needs you')}</ReasonLink>
    </span>
  );
  if (compact) return (
    <span className={cx('min-w-0 text-[12px] leading-4', className)}>
      <span className={cx('block truncate', state.issues.length ? 'text-warn' : 'text-fg-2')}>{waitLabel(state)}</span>
      <span className="flex min-w-0 items-baseline gap-1.5 text-fg-3">
        {state.dependencies.slice(0, 1).map((d) => <ReasonLink key={d.id} href={d.href} literal>{d.title ?? d.id}</ReasonLink>)}
        {state.dependencies.length > 1 && <span className="shrink-0 tnum">+{state.dependencies.length - 1}</span>}
      </span>
    </span>
  );
  return (
    <span className={cx('flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1 text-[12px] leading-5 text-fg-2', className)}>
      {state.dependencies.map((d) => <Dependency key={`${d.kind}:${d.id}`} d={d} />)}
      {state.issues.filter((issue) => issue !== mainIssue(state.issues) && !state.dependencies.some((d) => d.condition === issue)).map((issue) => (
        <span key={issue} className="text-warn">{ISSUE[issue]()}</span>
      ))}
    </span>
  );
}
