// The browser's steps in the conversation: what the agent did in a line, with a small picture of the
// page after it (its answer starts "Browser step N"), opening to the picture, marked where the step
// clicked and typed, and the full answer.
import { memo } from 'react';
import { Globe, Hand } from 'lucide-react';
import type { ToolItem } from '@shared/types';
import { ActionStep, completedActions } from '../../components/ActionStep';
import { nagetTool } from '../registry';
import { hostOf } from './store';

type Args = Record<string, any>;

const name = (e: Args) => (e.text ? `“${String(e.text).slice(0, 40)}”` : e.id !== undefined ? `[${e.id}]` : '');

function stepsLine(steps: unknown): string {
  const list = Array.isArray(steps) ? (steps as Args[]) : [];
  if (!list.length) return 'Acted on the page';
  const verbs = list.map((s) => {
    const a = String(s.action ?? Object.keys(s)[0] ?? '');
    const id = s.id ?? (typeof s[a] === 'number' ? s[a] : undefined);
    switch (a) {
      case 'click':
      case 'double_click':
        return `click [${id}]`;
      case 'type':
        return `type in [${id}]`;
      case 'select':
        return `choose “${String(s.option ?? '').slice(0, 24)}”`;
      case 'scroll':
        return `scroll ${s.direction ?? s.scroll ?? 'down'}`;
      case 'keys':
        return `press ${s.keys ?? s.text ?? ''}`;
      case 'hover':
        return `point at [${id}]`;
      case 'back':
        return 'go back';
      case 'wait':
        return 'wait';
      default:
        return a;
    }
  });
  const text = verbs.join(', ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** The step in a line: what it did when its answer says, else what the agent asked for. */
function summary(tool: string, a: Args, running: boolean): string {
  switch (tool) {
    case 'browser_open':
      return `${running ? 'Opening' : 'Opened'} ${hostOf(normal(String(a.url ?? ''))) || String(a.url ?? '')}`;
    case 'browser_act':
      return stepsLine(a.steps ?? (a.action ? [a] : []));
    case 'browser_read': {
      const k = String(a.kind ?? 'state');
      if (k === 'screenshot') return running ? 'Looking at the page' : 'Looked at the page';
      if (k === 'extract') return `Read the page for ${a.question ? `“${String(a.question).slice(0, 60)}”` : 'an answer'}`;
      if (k === 'find') return `Looked for ${name({ text: a.text ?? a.query })} on the page`;
      if (k === 'text') return `Read the page’s text${a.part > 1 ? `, part ${a.part}` : ''}`;
      return running ? 'Reading the page' : 'Read the page';
    }
    case 'browser_tabs':
      return a.action === 'switch' ? `Switched to tab ${a.tab}` : a.action === 'close' ? 'Closed a tab' : 'Listed the tabs';
    case 'browser_upload':
      return `Attached ${String(a.path ?? (Array.isArray(a.paths) ? a.paths.join(', ') : 'a file'))}`;
    case 'browser_ask_user':
      return `Asked you: ${String(a.reason ?? '')}`;
    default:
      return tool;
  }
}

const normal = (u: string) => (/^[a-z]+:/i.test(u) ? u : `https://${u}`);

export const BrowserStep = memo(function BrowserStep({ item, sessionKey }: { item: ToolItem; sessionKey: string }) {
  const t = item.tool;
  const tool = nagetTool(t.name) ?? t.name;
  const running = t.status === 'running' || t.status === 'pending';
  const n = /Browser step (\d+)/.exec((t.output ?? '').slice(0, 400))?.[1];
  const failed = t.status === 'error' || /^(Not opened|That is not|Could not)/m.test((t.output ?? '').slice(0, 200));
  const Icon = tool === 'browser_ask_user' ? Hand : Globe;
  const actions = !running && tool === 'browser_act' ? completedActions(t.output) : [];
  const label = actions.join(' · ') || summary(tool, (t.input ?? {}) as Args, running);
  return <ActionStep item={item} sessionKey={sessionKey} kind="browser" icon={Icon} label={label} actions={actions} failed={failed} picture={n} />;
});
