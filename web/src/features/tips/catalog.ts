// What each tip says (shared/tips.ts lists them and where the guide says more). A tip is about the part of the
// app marked data-tip="<id>", seen for the first time: say what it is and what it is for, in a sentence or two,
// with the app's own words for its buttons. Translated by the dictionaries like the rest of the app.
import type { TipId } from '@shared/tips';
import { MOD } from '../../lib/format';

export const TIP_TEXT: Record<TipId, { title: string; body: string }> = {
  search: {
    title: 'Search everything',
    body: `Search finds your sessions, files, settings, apps, notes and answers in the guide. Open it here, or with ${MOD}K.`,
  },
  inbox: {
    title: 'Everything waiting on you',
    body: 'The inbox gathers approvals, questions, forms and spending checkpoints from every session and machine. Answer them right there, without opening each session.',
  },
  suggestions: {
    title: 'Suggestions',
    body: 'Review the source, answer questions and delegate. Follow the task here until you or a check confirms it is done.',
  },
  'session-menu': {
    title: 'More for this session',
    body: 'Fork it, continue in another agent, add a goal or a plan, move it to another project, share a read-only link, mute, snooze, pin or archive it, and more.',
  },
  details: {
    title: 'What the session did',
    body: 'Details lists every file it changed with the diff, every command it ran with the output, and its model, tokens and cost.',
  },
  queue: {
    title: 'Messages waiting their turn',
    body: 'They go out one at a time as each turn ends. Drag one to change the order, edit it, or send it now, into the turn that is running.',
  },
  plan: {
    title: 'The session’s plan',
    body: 'The steps of the work, ticked off as the agent goes. Click it to see them: add, reword, reorder or remove a step, and the agent works from your version with your next message.',
  },
  tray: {
    title: 'Work going on for this session',
    body: 'Subagents, background tasks and jobs the agent started, with what needs you first. Open it to follow each one, see its output or stop it.',
  },
  limit: {
    title: 'When a usage limit stops a session',
    body: 'Resume at reset continues it by itself once the limit resets. Settings → General can do that for every session.',
  },
  'memory-note': {
    title: 'What the agent remembered',
    body: 'Agents keep notes for later sessions as they work. Open this to see what changed in this turn, and correct or undo it.',
  },
  sources: {
    title: 'Where the answer came from',
    body: 'Sources lists the pages this reply cites. The small site names in its text link to them too.',
  },
  'files-made': {
    title: 'Files the agent made',
    body: 'Open one in the app to read or change it, or download it.',
  },
  page: {
    title: 'A page from the agent',
    body: 'Agents can answer with a page: a report, a chart, a small tool. Keep saves it in the project’s files (or with the conversation), where you can change it and open it on your phone.',
  },
  beside: {
    title: 'The page, beside the conversation',
    body: 'Pages and documents open here as an agent writes them. Edit it right here, open it full screen, or close it; the card in the conversation opens it again.',
  },
  'answer-card': {
    title: 'A card, not a wall of text',
    body: 'Agents answer with cards when that is clearer: tables, charts, maps, quizzes and small tools. Point at one for its buttons: open it full screen, save it as a picture, or pin it to a board, where an agent can keep it current.',
  },
  'app-run': {
    title: 'An app ran for you',
    body: 'An agent ran one of your apps for this request. Ask for a change in your next message, such as “shorter” or “add a column”, and the card updates. Open shows it on the app’s own page.',
  },
  browser: {
    title: 'The agent’s browser',
    body: 'Watch it work, live. Take over to sign in, solve a check or pay yourself; the agent carries on after.',
  },
  skill: {
    title: 'A skill to keep',
    body: 'The agent offers to keep how it did this, for every agent to follow next time. Nothing is saved until you approve, and you can edit it first.',
  },
  goal: {
    title: 'A goal for the session',
    body: 'The agent works round after round until the checks you agreed hold, and the app runs them itself. Steer, pause or stop it here.',
  },
  children: {
    title: 'A subagent',
    body: 'Hydor started this session to do part of another session’s work. It runs alongside, and its replies go back to the session that started it.',
  },
  peer: {
    title: 'A message from another session',
    body: 'One of your other sessions wrote this, not you: to tell this one about a change, or to ask it something. Click it to read it; Open it goes to that session.',
  },
  rules: {
    title: 'Rules for every agent',
    body: 'Say in your own words what agents may do, whatever their mode: allow it, ask you first, or never, such as “ask before sending any email”. Hydor checks each step against your rules before it runs.',
  },
  research: {
    title: 'Deep research',
    body: 'Researchers search and read in rounds, side by side, and hand back one report with its sources.',
  },
  budget: {
    title: 'A spending cap',
    body: 'What this session and its subagents spent, at API prices. It asks you at checkpoints on the way (50% and 80% at first), and at the cap the agent stops until you raise it. Settings → Usage has daily and monthly budgets for every session.',
  },
  context: {
    title: 'How full the context is',
    body: 'How much of the model’s context the conversation fills. Click it to compact the conversation into a summary and free room.',
  },
  zoom: {
    title: 'This conversation is zoomed',
    body: 'Only the conversation grows or shrinks; the rest of the app stays as it is. − and + change it, and the percentage goes back to 100%.',
  },
  pane: {
    title: 'The result, and the work behind it',
    body: 'An app’s run opens on its result. Conversation shows the agent’s work, where you can ask for changes.',
  },
  groups: {
    title: 'Sessions by project',
    body: 'Sessions in the same project or folder gather under its name. A project’s name opens its details and the arrow before it folds the group; a folder’s name folds it. The pen starts a new session there, and the + makes folders of your own to sort sessions into. Ctrl+click (⌘+click on a Mac) or Shift+click sessions to act on several at once, or drag one onto a heading to move it.',
  },
  dictate: {
    title: 'Dictate',
    body: 'Speak your message instead of typing it.',
  },
  suggest: {
    title: 'The grey words are a guess',
    body: 'A guess at how you will go on, made on this computer. Tab takes the word, → takes both, and typing on ignores it.',
  },
  handsfree: {
    title: 'Hands-free',
    body: 'Talk to the app and hear what it did: start a session, ask how your sessions are doing, approve or stop the work, out loud.',
  },
  machines: {
    title: 'Your other machines',
    body: 'Switch to another computer that runs the app to work with its sessions, files and terminals from here.',
  },
  files: {
    title: 'The files on this computer',
    body: `Browse, upload and edit them, Word, Excel and LaTeX files too. ${MOD}P finds a file by name from any page.`,
  },
  data: {
    title: 'Data files as tables',
    body: 'Even a big file opens at once, a page of rows at a time. Click a column’s name to sort it, filter with the search box or Filter, and Columns describes each column. Ask about this data starts a session with the file.',
  },
  git: {
    title: 'Git',
    body: 'The repositories your sessions work in: commit, pull and push, branches, stashes and history.',
  },
  terminal: {
    title: 'Terminals that keep running',
    body: 'They go on when you leave the page or reload. Ctrl+` opens them in a panel under any page.',
  },
  preview: {
    title: 'Preview',
    body: 'Look at the web apps running on this computer from any device, your phone too.',
  },
  experiments: {
    title: 'Experiments',
    body: 'Training and evaluation runs that wait for a free GPU, with live charts, sweeps and results tables. Agents can start and watch them for you.',
  },
  jobs: {
    title: 'Long work, in one place',
    body: 'Everything your agents left running: background commands, experiment runs, cluster jobs and subagents, with their progress, time left and output.',
  },
  'own-browser': {
    title: 'Your own browser',
    body: 'Browse as in any browser, with agents a click away: the box at the top searches, opens a site, or asks an agent about the page or to do something in it. Answers open in a column at the right.',
  },
  review: {
    title: 'Review a branch',
    body: 'Everything the session’s branch changed since it left its base. Tick Viewed on each file as you go.',
  },
  library: {
    title: 'Kept things',
    body: 'Pages, slides, documents, pictures and videos agents made for you to keep show in their project’s Files; the search box finds the rest.',
  },
  apps: {
    title: 'Apps',
    body: 'Small tools that find things out and show them clearly. Open one here, or just ask for what it does in any chat.',
  },
  'make-app': {
    title: 'Make your own app',
    body: 'Describe a job you do often, and an agent builds the app: a form, the work and a view for its answer. Then run it, schedule it or share it.',
  },
  spaces: {
    title: 'Projects',
    body: 'A project keeps its sessions, folder, files, documents, memory and the guidelines its agents follow together. Click one here to see them, or its name in the sidebar.',
  },
  knowledge: {
    title: 'Shared knowledge',
    body: 'Add documents and folders once, and every session can search them and cite the file and page it read.',
  },
  'project-research': {
    title: 'Research in this project',
    body: 'A morning brief of what agents ran and found here: what waits for you first, then runs, findings and evaluations.',
  },
  usage: {
    title: 'Usage',
    body: 'How much of each plan is used, when it resets and what each project costs. Activity shows what agents did over time, and Arena compares models.',
  },
  ask: {
    title: 'Ask about the app',
    body: 'Type a question: an agent answers from this guide, and can change a setting or set something up for you once you confirm.',
  },
  tasks: {
    title: 'Work that starts by itself',
    body: 'A scheduled task starts an agent at a time you set, on a webhook, or when something changes. Any agent can set one up for you too.',
  },
  memory: {
    title: 'What agents remember',
    body: 'The notes agents keep about you and your projects. Correct one, add your own, or turn memory off.',
  },
  guidelines: {
    title: 'Guidelines for every agent',
    body: 'Write once how you like to work, and every agent here follows it. A project, or a single session, can have its own.',
  },
  assistants: {
    title: 'Your agents',
    body: 'Agents a session works as, such as Researcher, Writer or Coder, and your own: where and when each works, what it thinks with, and whom it asks. New makes one, or brings in agent files.',
  },
  connections: {
    title: 'Connect your services',
    body: 'Connect Gmail, GitHub, Notion and more once, and every agent can work with them. Keys go in a vault agents use without seeing.',
  },
  skills: {
    title: 'Every skill in one place',
    body: 'Methods agents load when a task calls for one: those that come with the app, yours, your plugins’ and the agents’ own. Switch any off, or write your own.',
  },
};
