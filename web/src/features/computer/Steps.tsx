// Computer steps in the conversation: what the agent did on the computer in a line, with a small picture of the screen
// after it (its answer starts "Computer step N"), marked where the step clicked, dragged or scrolled; the picture opens
// large, the line opens the full answer.
import { memo } from 'react';
import { Monitor, MousePointerClick } from 'lucide-react';
import type { ToolItem } from '@shared/types';
import { ActionStep, completedActions } from '../../components/ActionStep';
import { nagetTool } from '../registry';

type Args = Record<string, any>;
const pt = (c: unknown) => (Array.isArray(c) && c.length === 2 ? ` at ${Math.round(Number(c[0]))}, ${Math.round(Number(c[1]))}` : '');
const clip = (s: unknown, n = 32) => {
  const t = String(s ?? '').replace(/\s+/g, ' ');
  return t.length > n ? `${t.slice(0, n)}…` : t;
};

/** One action as asked, in a few words. */
function actionLine(a: Args): string {
  switch (String(a.action ?? '')) {
    case 'left_click':
    case 'click':
      return `Click${pt(a.coordinate)}`;
    case 'double_click':
      return `Double-click${pt(a.coordinate)}`;
    case 'triple_click':
      return `Triple-click${pt(a.coordinate)}`;
    case 'right_click':
      return `Right-click${pt(a.coordinate)}`;
    case 'middle_click':
      return `Middle-click${pt(a.coordinate)}`;
    case 'mouse_move':
      return `Point${pt(a.coordinate)}`;
    case 'left_click_drag':
      return 'Drag';
    case 'scroll':
      return `Scroll ${a.scroll_direction ?? 'down'}`;
    case 'type':
      return `Type “${clip(a.text)}”`;
    case 'key':
      return `Press ${clip(a.text, 24)}`;
    case 'hold_key':
      return `Hold ${clip(a.text, 24)}`;
    case 'wait':
      return 'Wait';
    case 'cursor_position':
      return 'Find the pointer';
    case 'open_app':
      return `Open ${clip(a.app ?? a.text, 40)}`;
    default:
      return String(a.action ?? 'Act');
  }
}

/** What the agent asked for while its step is running. */
function summary(tool: string, a: Args, running: boolean): string {
  if (tool === 'computer_screenshot') return running ? 'Looking at the screen' : 'Looked at the screen';
  const steps: Args[] = Array.isArray(a.steps) ? a.steps : [a];
  return steps.map(actionLine).join(', ');
}

export const ComputerStep = memo(function ComputerStep({ item, sessionKey }: { item: ToolItem; sessionKey: string }) {
  const t = item.tool;
  const tool = nagetTool(t.name) ?? t.name;
  const running = t.status === 'running' || t.status === 'pending';
  const n = /Computer step (\d+)/.exec((t.output ?? '').slice(0, 200))?.[1];
  const failed = t.status === 'error' || (!n && !running && !!t.output);
  const picture = /\nNo screenshot after it \(screenshot: false\)\.$/.test(t.output ?? '') ? undefined : n;
  const Icon = tool === 'computer_screenshot' ? Monitor : MousePointerClick;
  const actions = !running && tool === 'computer_act' ? completedActions(t.output) : [];
  const label = actions.join(' · ') || summary(tool, (t.input ?? {}) as Args, running);
  return <ActionStep item={item} sessionKey={sessionKey} kind="computer" icon={Icon} label={label} actions={actions} failed={failed} picture={picture} />;
});
