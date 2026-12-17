// The Hydor in a terminal topic's pictures (docs/guide/27-terminal.md): the real `hydor` command, run against the demo app inside
// the demo's own Terminal page: a session's conversation printed by `hydor show`, the picker `hydor resume` opens, `hydor sessions`, and
// the browser `hydor settings` opens. Nothing is faked: the page's shell gets a `hydor` that runs this build's command
// against the demo app, and a prompt of Alex's.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

/** A `hydor` for the demo's shell: the built command of this worktree (the demo's bin folder is first on the shell's PATH). */
function installCommand(ctx) {
  const bin = path.resolve(ctx.home, '..', 'bin');
  fs.mkdirSync(bin, { recursive: true });
  const quote = value => "'" + value.replace(/'/g, "'\\''") + "'";
  fs.writeFileSync(path.join(bin, 'hydor'), `#!/bin/sh
exec ${quote(process.execPath)} ${quote(path.join(ROOT, 'dist/server/cli.js'))} "$@"
`, { mode: 0o755 });
  return bin;
}

export default ({ sleep }) => {
  const SPECIAL = { Enter: ['Enter', 'Enter', 13], Down: ['ArrowDown', 'ArrowDown', 40], Escape: ['Escape', 'Escape', 27], Tab: ['Tab', 'Tab', 9] };
  const press = async (p, name) => p.key(...SPECIAL[name]);

  // `steps` may be a function of the demo's context (a session's key is only known once it is seeded).
  const shot = (id, { height = 640, steps, clipHeight }) => ({
    id,
    width: 1180,
    height,
    async setup(ctx) {
      installCommand(ctx);
      return {};
    },
    async take(p, ctx) {
      const bin = installCommand(ctx);
      await ctx.go('/terminal', { settle: 3500 });
      await p.click('.xterm, [class*="xterm"]', { wait: 400 });
      // The prompt is Alex's, the command is this build's, and its address is the demo app's (never the usual one).
      await p.type(`export LANG=en_US.UTF-8 PATH=${bin}:$PATH HYDOR_URL=${ctx.base} && cd ${ctx.home}/code/shop-api && PS1='alex@laptop:~/code/shop-api$ ' && clear`);
      await press(p, 'Enter');
      await sleep(900);
      for (const s of typeof steps === 'function' ? steps(ctx) : steps) {
        if (s.type) await p.type(s.type);
        if (s.press) for (const k of [].concat(s.press)) await press(p, k);
        await sleep(s.wait ?? 1500);
      }
      await p.park();
      // Only the terminal itself, from its top down to `clipHeight`.
      const b = await p.box('.xterm');
      const size = await p.shot(ctx.file, { clip: { x: b.x + 5, y: b.y + 6, width: b.width - 10, height: Math.min(clipHeight ?? b.height, b.height) - 6 } });
      // The page's shell outlives the shot: leave the picker or the chat (Ctrl+C three times), so the next picture starts at the prompt.
      for (let i = 0; i < 3; i++) {
        await p.key('c', 'KeyC', 67, 2);
        await sleep(700);
      }
      return size;
    },
  });

  return [
    shot('terminal', { steps: [{ type: 'hydor', press: 'Enter', wait: 3500 }, { type: '/', wait: 1000 }], clipHeight: 580 }),
    shot('terminal-chat', { steps: (ctx) => [{ type: `hydor show ${ctx.sessions.invoices.key.split(':').pop().slice(0, 8)}`, wait: 300 }, { press: 'Enter', wait: 3000 }], clipHeight: 310 }),
    shot('terminal-resume', { steps: [{ type: 'hydor resume', wait: 300 }, { press: 'Enter', wait: 4500 }], clipHeight: 382 }),
    shot('terminal-sessions', { steps: [{ type: 'hydor sessions', wait: 300 }, { press: 'Enter', wait: 3500 }], clipHeight: 395 }),
    shot('terminal-settings', { steps: [{ type: 'hydor settings', wait: 300 }, { press: 'Enter', wait: 3500 }, { press: 'Enter', wait: 1500 }, ...Array(5).fill({ press: 'Down', wait: 150 }), { press: 'Down', wait: 1000 }], clipHeight: 330 }),
  ];
};
