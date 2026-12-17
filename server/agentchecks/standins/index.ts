// The stand-in programs, for the tests of the checks and for `npm run bench:agents -- --demo`: small scripts that speak each
// program's protocol and answer the checks as brain.mjs says, so the whole bench can run with no program installed, no
// account and no model call. makeStandins writes a launcher for each program into a folder and says how the scratch app
// finds them (CLAUDE_BIN, CODEX_BIN, the agents' commands, Custom's model endpoint).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHECK_PROGRAMS, type CheckProgram } from '../../../shared/agent-checks.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
/** Where the scripts are (a folder of the source tree; a build copies them beside the server). */
export const STANDIN_DIR = [here, path.join(here, 'standins'), path.resolve(here, '../../server/agentchecks/standins'), path.resolve(here, '../../../server/agentchecks/standins')].find((d) => fs.existsSync(path.join(d, 'acp.mjs'))) ?? here;

export interface Scenario {
  /** Checks it does wrongly. */
  fail?: string[];
  /** Things it says it cannot do ('image', 'resume', 'effort'). */
  lack?: string[];
  /** It never answers: the start, or the first message. */
  hang?: 'start' | 'turn';
  /** Milliseconds between the words of a long answer. */
  slow?: number;
  /** Milliseconds it takes to end when asked to, writing its history once more before it goes. */
  late?: number;
}

export type Scenarios = Partial<Record<CheckProgram, Scenario | 'missing'>>;

export interface Standins {
  /** The folder with the launchers and state. */
  dir: string;
  /** Added to the scratch app's environment. */
  env: Record<string, string>;
  /** The command of each stand-in program that is "installed". */
  commands: Partial<Record<CheckProgram, { command: string; args: string[] }>>;
  /** Where Custom’s stand-in model answers (when the models script was started). */
  models?: { url: string };
}

/** Launchers for every program in `scenarios` (one for each program: `all` when no program is named), in `dir`. */
export function makeStandins(dir: string, scenarios: Scenarios | Scenario = {}, only?: CheckProgram[]): Standins {
  fs.mkdirSync(path.join(dir, 'bin'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'state'), { recursive: true });
  const named = Object.keys(scenarios).some((k) => CHECK_PROGRAMS.some((p) => p.id === k));
  const scenarioOf = (id: CheckProgram): Scenario | 'missing' => (named ? ((scenarios as Scenarios)[id] ?? {}) : (scenarios as Scenario));
  const env: Record<string, string> = {
    STANDIN_STATE: path.join(dir, 'state'), CLAUDE_CONFIG_DIR: path.join(dir, 'claude-config'), CODEX_HOME: path.join(dir, 'codex-home'),
    // A partial fixture must not let account probes fall through to an installed real provider.
    CLAUDE_BIN: path.join(dir, 'bin', 'claude-not-installed'), CODEX_BIN: path.join(dir, 'bin', 'codex-not-installed'),
  };
  const commands: Standins['commands'] = {};
  for (const p of CHECK_PROGRAMS) {
    if (only && !only.includes(p.id)) continue;
    const sc = scenarioOf(p.id);
    const bin = path.join(dir, 'bin', p.id === 'antigravity' ? 'agy' : p.id);
    if (sc === 'missing') {
      if (p.agent === 'acp' && p.id !== 'custom') commands[p.id] = { command: path.join(dir, 'bin', `${p.id}-not-installed`), args: [] };
      if (p.id === 'claude') env.CLAUDE_BIN = path.join(dir, 'bin', 'claude-not-installed');
      if (p.id === 'codex') env.CODEX_BIN = path.join(dir, 'bin', 'codex-not-installed');
      continue;
    }
    const file = path.join(dir, `scenario-${p.id}.json`);
    fs.writeFileSync(file, JSON.stringify(sc));
    const script = p.id === 'claude' ? 'claude.mjs' : p.id === 'codex' ? 'codex.mjs' : 'acp.mjs';
    if (p.id === 'custom') continue;
    const extra = p.id === 'claude' || p.id === 'codex' ? '' : ` --name ${p.id}`;
    const home = `CLAUDE_CONFIG_DIR='${path.join(dir, 'claude-config')}' CODEX_HOME='${path.join(dir, 'codex-home')}' `;
    fs.writeFileSync(bin, `#!/bin/sh\n${home}STANDIN_STATE='${path.join(dir, 'state')}' STANDIN_SCENARIO='${file}' exec '${process.execPath}' '${path.join(STANDIN_DIR, script)}'${extra} "$@"\n`, { mode: 0o755 });
    if (p.id === 'claude') env.CLAUDE_BIN = bin;
    else if (p.id === 'codex') env.CODEX_BIN = bin;
    else commands[p.id] = { command: bin, args: [] };
  }
  return { dir, env, commands };
}

/** The model behind Custom, as a server of its own. `prepare` puts it among the scratch app's models (call it with the data folder). */
export interface ModelStandin {
  url: string;
  prepare(dataDir: string): void;
  stop(): void;
}

/** Starts the stand-in model for Custom with `scenario` (how it misbehaves), in `dir`; resolves once it listens. */
export async function startModels(dir: string, scenario: Scenario = {}): Promise<ModelStandin> {
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, 'scenario-custom.json');
  fs.writeFileSync(file, JSON.stringify(scenario));
  const child = spawn(process.execPath, [path.join(STANDIN_DIR, 'models.mjs')], { env: { ...process.env, STANDIN_SCENARIO: file }, stdio: ['ignore', 'pipe', 'inherit'] });
  const port = await new Promise<number>((resolve, reject) => {
    let out = '';
    const t = setTimeout(() => reject(new Error('The stand-in model did not start')), 15_000);
    child.stdout.on('data', (b: Buffer) => {
      out += b.toString();
      const m = /listening (\d+)/.exec(out);
      if (m) {
        clearTimeout(t);
        resolve(Number(m[1]));
      }
    });
    child.once('exit', () => reject(new Error('The stand-in model stopped at its start')));
  });
  const url = `http://127.0.0.1:${port}/v1`;
  return {
    url,
    prepare(dataDir) {
      const set = { vision: !scenario.lack?.includes('image'), reasoning: true, efforts: ['low', 'medium', 'high'] };
      const models = fs.mkdirSync(path.join(dataDir, 'models'), { recursive: true, mode: 0o700 }) ?? path.join(dataDir, 'models');
      fs.writeFileSync(
        path.join(models, 'config.json'),
        JSON.stringify({ openrouter: { pinned: [] }, ollama: { url: 'http://127.0.0.1:1' }, vllm: {}, endpoints: [{ id: 'standin', name: 'Stand-in', baseUrl: url, models: { 'standin-pro': set, 'standin-mini': set } }] }, null, 2),
        { mode: 0o600 },
      );
    },
    stop: () => void child.kill('SIGTERM'),
  };
}

/**
 * The scenarios of `npm run bench:agents -- --demo` and of the tests: how each stand-in program behaves. `pass`: all of them
 * do everything. `mixed`: some check fails, one program says it cannot, one hangs, one is not installed.
 */
export const DEMO_SCENARIOS: Record<'pass' | 'mixed', Scenarios> = {
  pass: {},
  mixed: {
    claude: {},
    codex: { fail: ['usage'] },
    gemini: { lack: ['image'] },
    opencode: { fail: ['tool', 'resume'] },
    grok: {},
    antigravity: { hang: 'turn' },
    qwen: 'missing',
    goose: { fail: ['model'] },
    kimi: {},
    auggie: { fail: ['stop'] },
    custom: {},
  },
};
