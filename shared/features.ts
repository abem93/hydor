// What the app's capabilities (search, browser, memory, assistants…) share between server and pages:
// the settings a session keeps beyond its agent's own, and the notes the app adds to a conversation.
import type { ArenaStart } from './arena.ts';
import type { MakeExtra } from './content-asks.ts';
import type { GoalSettings } from './goals.ts';
import type { NotifySetting } from './notify-level.ts';
import type { ResearchSettings } from './research.ts';
import type { DependencyRef } from './session-dependencies.ts';
import type { WebKindPick } from './webapps.ts';

/** Settings a session keeps beyond its agent's own. Each capability reads and writes its own fields. */
export interface SessionExtra {
  /** Memory: false turns it off for this session. */
  memory?: boolean;
  /** The assistant it started as (Researcher, Writer…). */
  assistant?: string;
  /** Most this session may spend, in US dollars (API prices); none when unset. */
  capUsd?: number;
  /** The session that started this one, for a child session. */
  parent?: string;
  /** Server reference to the connected-tool restriction shared by a child and retries of its brief. */
  connectionDelegation?: string;
  /** Work this session explicitly needs before continuing. */
  dependencyWait?: DependencyRef[];
  dependencyWaitAt?: number;
  /** Started by `hydor run` (or `hydor`) run inside its parent's session: the command prints its first reply, which is not sent to the parent again. */
  command?: boolean;
  /** Swarm: this session leads a team of agents that attack its task from different angles (true), or a campaign that makes one big change part by part ("campaign"). */
  swarm?: boolean | 'campaign';
  /** Deep research: this session leads a research, with these settings (shared/research.ts). */
  research?: ResearchSettings;
  /** The arena: on the start page, the other models to run the same prompt on; on a session, its match's id. */
  arena?: ArenaStart | string;
  /** The space it belongs to (shared/spaces.ts), by its id. */
  space?: string;
  /** Archived together with this session (its key): set on a Hydor subagent session when its lead was archived, so that restoring the lead restores it too; one archived on its own has none. */
  archivedWith?: string;
  /** The folder of the sidebar it was put in (shared/sidebar.ts SessionFolder), by its id. */
  folder?: string;
  /** Agent Guidelines for this session alone (shared/guidelines.ts). */
  guidelines?: string;
  /** Confidential: models on this computer only, nothing sent out, commands without network (shared/confidential.ts). Set when it starts, never removed. */
  confidential?: true;
  /** It started on Automatic (shared/tiers.ts): the tiers picked its model, and its agent may move it to the Max tier's when a problem proves hard. Not set when a model was picked for it by name. */
  auto?: true;
  /** Pages: what it was asked to make from the gallery or Turn it into (shared/content-asks.ts, checked by makeOf), told to its agent in full. */
  make?: MakeExtra;
  /**
   * Do this here (the Browser page): the tab of your own browsing, by its id, this session is given as it starts. It
   * then works in that tab alone, kept to its site, with your sign-ins there, and uses nothing but the browser.
   */
  browserHandoff?: { tab: string };
  /** The session may use the browser and nothing else: no commands, files, other network or other tools. Set when it starts, never removed. */
  browserOnly?: true;
  /**
   * Goal: the session was started to work towards a goal (the start page's Goal option): its first message is the goal, and the
   * app's goal loop takes it from there (shared/goals.ts) with these settings. start is set until the loop has taken it.
   */
  goal?: Partial<GoalSettings> & { start?: boolean };
  /** Web apps: the kind of app chosen on the Apps page's "What do you want to make?" (and the name and words typed there), told to the App builder as it starts. */
  webKind?: WebKindPick;
  /** Started from Quick ask (the desktop's floating window): nobody watches it start, so its Finished notice goes out however short the turn is. */
  quick?: true;
  /** Notifications for this session: Only when it needs me or None, for a time or until changed (shared/notify-level.ts). A scheduled task's runs start with the task's. Absent: its project's, else All. */
  notify?: NotifySetting;
  /**
   * Its first message was vague (server/titles.ts vagueRequest), so it is named again once after the agent's first reply (server/titles.ts):
   * `title` is the one it got from the first message, if any. The mark goes after that, and a session whose title was changed meanwhile keeps its own.
   */
  retitle?: { title?: string };
  /** Any other capability's settings, under its own name. */
  [field: string]: unknown;
}

/**
 * Something the app adds to a conversation beside what the agent wrote: a memory update, a second
 * opinion, a spending cap reached. It shows with the turn of its anchor, or at the end without one.
 */
export interface SessionNote {
  id: string;
  key: string;
  /** Which capability shows it: "memory", "opinion", "budget"… */
  kind: string;
  at: number;
  /** The timeline item it follows (usually the reply it is about). */
  anchor?: string;
  data: unknown;
}
