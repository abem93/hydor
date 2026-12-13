// Reading a shell command for the SLURM jobs it submits (slurm.ts follows them): whether sbatch is run as a program,
// where (the ssh destination it runs through, or this computer), and which job ids its output prints. The reading is of
// the shell's own shape: words and quotes, ; && || | and new lines, $( ) and backticks, here-documents fed to a shell,
// and the commands handed to ssh, bash -c, eval, sudo, xargs and the like. A file's name (cat eval.sbatch), a search
// for the word (grep sbatch) and a dry run (sbatch --test-only) are no submissions.

/** One sbatch the command runs. */
export interface Submission {
  /** Where it runs: the ssh destination, '' for this computer, null when the destination is a variable. */
  host: string | null;
  /** `--parsable`: it prints the id alone ("12345" or "12345;cluster"). */
  parsable: boolean;
  array: boolean;
}

export interface CommandRead {
  submissions: Submission[];
  /** Every ssh destination the command names, in order, once each. */
  sshHosts: string[];
}

// ---- the shell's shape ---------------------------------------------------------------------------------------------

interface Simple {
  words: string[];
  /** The here-documents and here-strings it reads. */
  stdin: string[];
  /** The files it reads (`< file`) and writes (`> file`, `>> file`). */
  reads?: string[];
  writes?: string[];
  /** It writes into the next one (a pipe). */
  piped?: boolean;
}

const MAX_COMMAND = 100_000;
const MAX_DEPTH = 8;

/** The simple commands of a script, those of its $( ) and backticks included. */
function simpleCommands(source: string, depth = 0): Simple[] {
  const src = source.slice(0, MAX_COMMAND);
  const out: Simple[] = [];
  let i = 0;

  /** Reads commands up to the end, or to the ")" that closes a $( (`inside`). */
  function list(inside: boolean) {
    let cmd: Simple = { words: [], stdin: [] };
    let word: string | null = null;
    /** What the next word is, when it is no word of the command. */
    let next: 'redirect' | 'read' | 'write' | 'here-string' | 'delimiter' | 'delimiter-tabs' | null = null;
    let parens = 0;
    const heredocs: { end: string; tabs: boolean; into: Simple }[] = [];

    const add = (s: string) => {
      word = (word ?? '') + s;
    };
    const endWord = () => {
      if (word === null) return;
      if (next === 'delimiter' || next === 'delimiter-tabs') heredocs.push({ end: word, tabs: next === 'delimiter-tabs', into: cmd });
      else if (next === 'here-string') cmd.stdin.push(word);
      else if (next === 'read') (cmd.reads ??= []).push(word);
      else if (next === 'write') (cmd.writes ??= []).push(word);
      else if (next !== 'redirect') cmd.words.push(word);
      next = null;
      word = null;
    };
    const endCommand = (piped = false) => {
      endWord();
      next = null;
      if (cmd.words.length || cmd.stdin.length || heredocs.some((h) => h.into === cmd)) {
        cmd.piped = piped || undefined;
        out.push(cmd);
      }
      cmd = { words: [], stdin: [] };
    };
    const bodies = () => {
      for (const h of heredocs.splice(0)) {
        const lines: string[] = [];
        while (i < src.length) {
          const nl = src.indexOf('\n', i);
          const line = src.slice(i, nl < 0 ? src.length : nl);
          i = nl < 0 ? src.length : nl + 1;
          if ((h.tabs ? line.replace(/^\t+/, '') : line) === h.end) break;
          lines.push(line);
        }
        h.into.stdin.push(lines.join('\n'));
      }
    };
    const backticks = () => {
      let inner = '';
      for (i++; i < src.length && src[i] !== '`'; i++) {
        if (src[i] === '\\' && '`\\$'.includes(src[i + 1] ?? '')) i++;
        inner += src[i];
      }
      i++;
      if (depth < MAX_DEPTH) out.push(...simpleCommands(inner, depth + 1));
      add('$()');
    };
    /** At "$(": a command's substitution is read as commands; arithmetic is skipped. */
    const substitution = () => {
      if (src[i + 2] === '(') {
        let open = 0;
        for (i++; i < src.length; i++) {
          if (src[i] === '(') open++;
          else if (src[i] === ')' && --open === 0) break;
        }
        i++;
      } else {
        i += 2;
        list(true);
      }
      add('$()');
    };

    while (i < src.length) {
      const c = src[i];
      const after = src[i + 1];
      if (c === '\\') {
        if (after !== '\n') add(after ?? '');
        i += 2;
      } else if (c === "'") {
        const close = src.indexOf("'", i + 1);
        add(src.slice(i + 1, close < 0 ? src.length : close));
        i = close < 0 ? src.length : close + 1;
      } else if (c === '"') {
        add('');
        for (i++; i < src.length && src[i] !== '"'; ) {
          if (src[i] === '\\' && '"\\$`\n'.includes(src[i + 1] ?? '')) {
            if (src[i + 1] !== '\n') add(src[i + 1]);
            i += 2;
          } else if (src[i] === '$' && src[i + 1] === '(') substitution();
          else if (src[i] === '`') backticks();
          else add(src[i++]);
        }
        i++;
      } else if (c === '$' && after === '(') substitution();
      else if (c === '$' && after === "'") {
        // $'…': as it stands, its escapes left.
        add('');
        i++;
      } else if (c === '`') backticks();
      else if (c === '#' && word === null) {
        const nl = src.indexOf('\n', i);
        i = nl < 0 ? src.length : nl;
      } else if (c === ' ' || c === '\t' || c === '\r') {
        endWord();
        i++;
      } else if (c === '\n') {
        // A line that ends in a pipe or in && goes on.
        endCommand();
        i++;
        bodies();
      } else if (c === '<' || c === '>' || (c === '&' && after === '>')) {
        // A file descriptor's number before it is no word.
        if (word !== null && /^\d+$/.test(word)) word = null;
        endWord();
        const op = /^(<<<|<<-|<<|<>|<&|<\(|<|&>>|&>|>>|>&|>\||>\(|>)/.exec(src.slice(i, i + 3))![0];
        i += op.length;
        if (op === '<(' || op === '>(') {
          // A process substitution: its commands are commands.
          list(true);
          add('$()');
        } else
          next =
            op === '<<'
              ? 'delimiter'
              : op === '<<-'
                ? 'delimiter-tabs'
                : op === '<<<'
                  ? 'here-string'
                  : op === '<'
                    ? 'read'
                    : ['>', '>>', '>|', '&>', '&>>'].includes(op)
                      ? 'write'
                      : 'redirect';
      } else if (c === ';' || c === '&' || c === '|') {
        const pipe = c === '|' && after !== '|';
        endCommand(pipe);
        i += (c === after && c !== ';') || (c === '|' && after === '&') || (c === ';' && after === ';') ? 2 : 1;
        // "|" at a line's end: the pipe goes on below.
        if (pipe) while (src[i] === ' ' || src[i] === '\t') i++;
        if (pipe && src[i] === '\n' && !heredocs.length) i++;
      } else if (c === '(') {
        endCommand();
        parens++;
        i++;
      } else if (c === ')') {
        endCommand();
        i++;
        if (parens) parens--;
        else if (inside) return;
      } else {
        add(c);
        i++;
      }
    }
    endCommand();
    bodies();
  }

  list(false);
  return out;
}

// ---- ssh -----------------------------------------------------------------------------------------------------------

/** ssh's options that take a value of their own. */
const SSH_VALUE = new Set('bcDEeFIiJLlmOopQRSWw'.split(''));
const HOST_OK = /^[\w.@%:[\]/+-]{1,200}$/;

export interface SshCall {
  /** The destination as ssh takes it ("hpc", "me@login.example.edu", with -p: "ssh://me@host:2222"), or null when a variable names it. */
  host: string | null;
  /** The words after it: the command to run there. */
  rest: string[];
  /** Options given that a destination cannot carry (-i, -J, -F, -o…): following the job uses ssh's own configuration. */
  dropped: string[];
}

/** Reads the words after `ssh`; null when there is no destination (ssh -V, ssh -Q cipher). */
export function sshCall(words: string[]): SshCall | null {
  let user = '';
  let port = '';
  let dest: string | undefined;
  const dropped: string[] = [];
  let k = 0;
  for (; k < words.length; k++) {
    const w = words[k];
    if (w === '--') {
      if (dest === undefined) dest = words[++k];
      k++;
      break;
    }
    if (w.length > 1 && w.startsWith('-')) {
      // Flags may be written together (-tt, -qp 22): the first that takes a value takes the rest, or the next word.
      for (let n = 1; n < w.length; n++) {
        if (!SSH_VALUE.has(w[n])) continue;
        const value = w.slice(n + 1) || words[++k] || '';
        if (w[n] === 'l') user = value;
        else if (w[n] === 'p') port = value;
        else if ('iJFo'.includes(w[n])) dropped.push(`-${w[n]}`);
        break;
      }
      continue;
    }
    // Options may follow the destination too; the first word after it that is none begins the command.
    if (dest !== undefined) break;
    dest = w;
  }
  if (!dest) return null;
  const rest = words.slice(k);
  if (/[$`]/.test(dest)) return { host: null, rest, dropped };
  let host = dest.replace(/\/+$/, '');
  if (user && !host.includes('@') && !/[$`]/.test(user)) host = `${user}@${host}`;
  if (/^\d+$/.test(port) && !host.startsWith('ssh://')) host = `ssh://${host}:${port}`;
  return { host: HOST_OK.test(host) && !host.startsWith('-') ? host : null, rest, dropped };
}

/** A host as people read it. */
export const hostSaid = (host: string) => host.replace(/^ssh:\/\//, '');

/** Which computer a destination is, whoever signs in there and on which port. */
export const hostKey = (host: string) =>
  host
    .replace(/^ssh:\/\//, '')
    .replace(/^.*@/, '')
    .replace(/:\d+$/, '')
    .toLowerCase();

/** A whole `--via` prefix, as `waitfor --slurm` takes it ("ssh -p 2222 me@host"): its destination, or why not. */
export function parseVia(via: string): { host: string; dropped: string[] } | { error: string } {
  const [cmd, ...others] = simpleCommands(via);
  const name = cmd && !others.length ? base(cmd.words[0] ?? '') : '';
  const call = name === 'ssh' ? sshCall(cmd.words.slice(1)) : null;
  if (!call?.host || call.rest.length) return { error: '--via is an ssh command up to its host, like \'ssh login.example.org\'' };
  return { host: call.host, dropped: call.dropped };
}

/** A destination given alone (`--host`), when it is one. */
export const validHost = (host: string): boolean => HOST_OK.test(host) && !host.startsWith('-');

// ---- finding sbatch ----------------------------------------------------------------------------------------------

const base = (word: string) => word.slice(word.lastIndexOf('/') + 1);

const SHELLS = new Set(['bash', 'sh', 'zsh', 'dash', 'ksh']);
/** Words of the shell's own that a command may follow. */
const KEYWORDS = new Set(['if', 'then', 'else', 'elif', 'do', 'while', 'until', '!', '{', '}', 'coproc']);
/** Programs that run the command after them: their options that take a value of their own. */
const WRAPPERS: Record<string, string[]> = {
  sudo: ['-u', '-g', '-C', '-p', '-U', '-r', '-t', '-h', '--user', '--group'],
  doas: ['-u', '-C'],
  nohup: [],
  exec: ['-a'],
  time: ['-o', '-f', '--output', '--format'],
  command: [],
  builtin: [],
  setsid: [],
  stdbuf: ['-i', '-o', '-e'],
  env: ['-u', '-C', '--unset', '--chdir'],
  nice: ['-n', '--adjustment'],
  ionice: ['-c', '-n', '-p'],
  timeout: ['-s', '-k', '--signal', '--kill-after'],
  xargs: ['-I', '-n', '-P', '-d', '-E', '-L', '-s', '-a', '--max-args', '--max-procs', '--arg-file', '--delimiter'],
};
const ASSIGNMENT = /^[A-Za-z_]\w*(\[[^\]]*\])?\+?=/;

/** The program a simple command runs, past assignments, keywords and wrappers, and its arguments. */
function program(words: string[]): { name: string; args: string[] } {
  let k = 0;
  while (k < words.length) {
    const w = words[k];
    if (ASSIGNMENT.test(w) || KEYWORDS.has(w)) {
      k++;
      continue;
    }
    const takes = Object.hasOwn(WRAPPERS, base(w)) ? WRAPPERS[base(w)] : null;
    if (!takes) break;
    const wrapper = base(w);
    k++;
    // `command -v sbatch` only asks where it is.
    if (wrapper === 'command' && /^-[vV]/.test(words[k] ?? '')) return { name: 'command', args: [] };
    while (k < words.length && ((words[k].startsWith('-') && words[k].length > 1) || ASSIGNMENT.test(words[k]))) k += takes.includes(words[k]) ? 2 : 1;
    // timeout's first other word is how long.
    if (wrapper === 'timeout') k++;
  }
  return { name: base(words[k] ?? ''), args: words.slice(k + 1) };
}

const SBATCH_SHORT = new Set('aAbBcCdDeFGiJLmMnNopqtwx'.split(''));
const SBATCH_LONG = new Set(
  'account array begin chdir clusters comment constraint cpus-per-gpu cpus-per-task deadline dependency distribution error exclude export gpus gpus-per-node gpus-per-task gres input job-name licenses mail-type mail-user mem mem-per-cpu mem-per-gpu mincpus nodelist nodes ntasks ntasks-per-node open-mode output partition qos reservation signal time time-min tmp wrap wckey'
    .split(' ')
    .map((o) => `--${o}`),
);

/** What the options of one sbatch say; null when it makes no job (a test, its help or version). */
function sbatchOptions(args: string[]): { parsable: boolean; array: boolean } | null {
  let parsable = false;
  let array = false;
  for (let k = 0; k < args.length; k++) {
    const a = args[k];
    // A variable may hold options: what follows it is still read.
    if (a.startsWith('$')) continue;
    // The batch script, whose own arguments follow.
    if (a === '--' || a === '-' || !a.startsWith('-')) break;
    if (/^(--test-only|--help|--usage|--version|-h|-V)$/.test(a)) return null;
    if (a === '--parsable') parsable = true;
    if (/^(--array(=|$)|-a)/.test(a)) array = true;
    if (SBATCH_LONG.has(a) || (a.length === 2 && SBATCH_SHORT.has(a[1]))) k++;
  }
  return { parsable, array };
}

/** Whether a shell, given these arguments, reads its script from what it is fed. */
const readsStdin = (args: string[]) => args.some((a) => /^-\w*s/.test(a)) || args.every((a) => a.startsWith('-') || a.startsWith('+'));
/** A shell's -c script, when it has one. */
function dashC(args: string[]): string | null {
  for (let k = 0; k < args.length; k++) {
    if (!args[k].startsWith('-')) return null;
    if (/^-\w*c$/.test(args[k])) return args[k + 1] ?? null;
  }
  return null;
}

/** Where what a command is fed runs as a shell script: the host there ('' as here), or undefined when it does not. */
function scriptHost(cmd: Simple, host: string | null): { host: string | null } | undefined {
  const { name, args } = program(cmd.words);
  if (name === 'ssh') {
    const call = sshCall(args);
    if (!call) return undefined;
    if (!call.rest.length) return { host: call.host };
    // `ssh host 'cd runs && bash -s'`: the first of its commands that is a shell reading what it is fed.
    for (const there of simpleCommands(call.rest.join(' '))) {
      const into = scriptHost(there, call.host);
      if (into) return into;
    }
    return undefined;
  }
  if (SHELLS.has(name)) return dashC(args) === null && readsStdin(args) ? { host } : undefined;
  // `docker exec -i box bash`, `su - me`: a shell somewhere among its words, or one that is one.
  if (name === 'su') return dashC(args) === null ? { host } : undefined;
  if (name === 'sbatch' || name === 'cat' || name === 'tee') return undefined;
  const at = args.findIndex((a) => SHELLS.has(base(a)));
  return at >= 0 && dashC(args.slice(at + 1)) === null && readsStdin(args.slice(at + 1)) ? { host } : undefined;
}

const quoted = (word: string) => `'${word.replace(/'/g, `'\\''`)}'`;

/** scp's and rsync's options that take a value of their own. */
const COPY_VALUE = new Set(['-P', '-i', '-o', '-F', '-J', '-c', '-l', '-S', '-e', '--rsh', '--port']);

/**
 * Scripts the command writes from a here-document (`cat > run.sh <<EOF`, `tee run.sh <<EOF`), by the path they are
 * written to and those they are copied to (`scp run.sh hpc:/tmp/run.sh`): a script written first and run after
 * (`bash run.sh`, `ssh hpc bash -s < run.sh`, `ssh hpc 'bash /tmp/run.sh'`) is read where it runs. A copy is known by
 * its path alone, whichever computer it is on.
 */
type Files = Map<string, string>;
/** A path as the files are known by: `./run.sh` is `run.sh`. */
const pathKey = (path: string) => path.replace(/^(\.\/)+/, '');

function remember(cmd: Simple, name: string, args: string[], files: Files) {
  if (cmd.stdin.length && (name === 'cat' || name === 'tee')) {
    const body = cmd.stdin.join('\n');
    for (const f of [...(cmd.writes ?? []), ...(name === 'tee' ? args.filter((a) => !a.startsWith('-')) : [])]) files.set(pathKey(f), body);
  }
  if (name === 'scp' || name === 'rsync') {
    const paths: string[] = [];
    for (let k = 0; k < args.length; k++) {
      if (args[k].startsWith('-')) {
        if (COPY_VALUE.has(args[k])) k++;
        continue;
      }
      paths.push(args[k]);
    }
    const dest = paths.pop();
    if (!dest) return;
    const to = dest.replace(/^[^/:]*:/, '');
    for (const from of paths) {
      const body = files.get(pathKey(from));
      if (body === undefined) continue;
      files.set(pathKey(!to || to.endsWith('/') || paths.length > 1 ? `${to}${to && !to.endsWith('/') ? '/' : ''}${base(from)}` : to), body);
    }
  }
}

/** The script a command runs from a file the command wrote: `bash run.sh`, `source run.sh`, `./run.sh`. */
function scriptFile(words: string[], name: string, args: string[], files: Files): string | undefined {
  if (SHELLS.has(name) || name === 'source' || name === '.') {
    if (dashC(args) !== null) return undefined;
    const file = args.find((a) => !a.startsWith('-') && !a.startsWith('+'));
    return file === undefined ? undefined : files.get(pathKey(file));
  }
  const run = words.find((w) => base(w) === name);
  return run && run.includes('/') ? files.get(pathKey(run)) : undefined;
}

function walk(script: string, host: string | null, out: CommandRead, depth: number, files: Files = new Map()) {
  if (depth > MAX_DEPTH) return;
  const commands = simpleCommands(script);
  commands.forEach((cmd, n) => {
    const { name, args } = program(cmd.words);
    remember(cmd, name, args, files);
    const ran = scriptFile(cmd.words, name, args, files);
    if (ran !== undefined) walk(ran, host, out, depth + 1, files);
    if (name === 'sbatch') {
      const o = sbatchOptions(args);
      if (o) out.submissions.push({ host, ...o });
      // What it is fed is the job's script, which runs later.
      return;
    }
    if (name === 'ssh') {
      const call = sshCall(args);
      if (call) {
        if (call.host && !out.sshHosts.includes(call.host)) out.sshHosts.push(call.host);
        if (call.rest.length) walk(call.rest.join(' '), call.host, out, depth + 1, files);
      }
    } else if (SHELLS.has(name) || name === 'su') {
      const c = dashC(args);
      if (c !== null) walk(c, host, out, depth + 1, files);
    } else if (name === 'eval') walk(args.join(' '), host, out, depth + 1, files);
    else if ((name === 'job' || name === 'waitfor') && args.includes('--')) {
      // The app's own tools run the command after "--" (one word with shell syntax in it is a shell line).
      const run = args.slice(args.indexOf('--') + 1);
      walk(run.length === 1 ? run[0] : run.map(quoted).join(' '), host, out, depth + 1, files);
    }
    // What it is fed: its here-documents, a script it wrote read back (`< run.sh`, `cat run.sh |`).
    const fed = [...cmd.stdin];
    for (const f of [...(cmd.reads ?? []), ...(name === 'cat' ? args : [])]) {
      const body = files.get(pathKey(f));
      if (body !== undefined) fed.push(body);
    }
    if (!fed.length) return;
    // It runs where it is fed to a shell: this command's, or the one it is piped into.
    let into = scriptHost(cmd, host);
    for (let m = n; !into && commands[m]?.piped && commands[m + 1]; m++) into = scriptHost(commands[m + 1], host);
    if (into) for (const body of fed) walk(body, into.host, out, depth + 1, files);
  });
}

/** What a command submits, and which hosts it reaches over ssh. */
export function readCommand(command: string): CommandRead {
  const out: CommandRead = { submissions: [], sshHosts: [] };
  walk(command, '', out, 0);
  return out;
}

// ---- ids ----------------------------------------------------------------------------------------------------------

const MAX_IDS = 200;

/** The job ids an output prints: SLURM's own words for it, and with `--parsable` the lines that are an id alone. */
export function printedIds(output: string, parsable: boolean): { said: string[]; bare: string[] } {
  const said = [...new Set([...output.matchAll(/Submitted batch job (\d{1,12})\b/g)].map((m) => m[1]))].slice(0, MAX_IDS);
  const bare = parsable ? [...new Set([...output.matchAll(/^[ \t]*(\d{1,12})(?:;[\w.-]+)?[ \t\r]*$/gm)].map((m) => m[1]))].filter((id) => !said.includes(id)).slice(0, MAX_IDS) : [];
  return { said, bare };
}

/** A job id's own number: of "123_4" (an array's task), "123_[5-9]" and "123+1" (a part of a mixed job), 123. */
export const baseId = (id: string): string => /^\d+/.exec(id.trim())?.[0] ?? '';

/** How many tasks a line of an array stands for: "123_4" one, "123_[5-9,12%2]" six. */
export function taskCount(id: string): number {
  const range = /_\[([^\]]*)\]/.exec(id)?.[1];
  if (range === undefined) return 1;
  return range
    .replace(/%\d+$/, '')
    .split(',')
    .reduce((n, part) => {
      const m = /^(\d+)(?:-(\d+)(?::(\d+))?)?$/.exec(part.trim());
      return n + (m?.[2] ? Math.max(1, Math.floor((Number(m[2]) - Number(m[1])) / Number(m[3] ?? 1)) + 1) : 1);
    }, 0);
}

// ---- when a call ran ---------------------------------------------------------------------------------------------

/** How far outside a tool call's own time a job's submit time may lie: the clocks of two computers differ. */
export const SLACK_MS = 120_000;

/** When a tool call ran, widened by the slack: from its item's time, when it really started, and how long it took. */
export function callWindow(item: { ts?: number; tool: { startedAt?: number; durationMs?: number } }, now: number): { from: number; to: number } {
  const { startedAt, durationMs } = item.tool;
  const start = item.ts ?? startedAt ?? now - (durationMs ?? 0);
  // Without how long it took, it ran until now: it is read as it ends.
  const end = durationMs === undefined ? now : Math.max(item.ts ?? start, startedAt ?? start) + durationMs;
  return { from: start - SLACK_MS, to: Math.max(start, end) + SLACK_MS };
}
