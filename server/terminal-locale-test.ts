import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createTerminal, killTerminal, listTerminals, paneContext } from './terminals.ts';

assert.equal(process.env.HYDOR_ISOLATED, '1', 'Use private test data and profiles');
if (process.platform === 'win32') {
  console.log('Terminal locale: tmux is not used on Windows');
} else {
  // Finder and minimal Linux hosts need not inherit a UTF-8 locale.
  process.env.LANG = 'C';
  process.env.LC_ALL = 'C';
  process.env.LC_CTYPE = 'C';
  const scratch = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-terminal-locale-')));
  const cwd = path.join(scratch, 'working café');
  fs.mkdirSync(cwd);
  let id: string | undefined;
  try {
    const terminal = await createTerminal({ cwd, name: 'QA · naïve 東京' });
    id = terminal.id;
    const listed = (await listTerminals()).find(t => t.id === id);
    assert.ok(listed, 'C-locale terminal remains in the list');
    assert.equal(listed.cwd, cwd, 'Unicode working folder survives the listing');
    assert.equal(listed.name, 'QA · naïve 東京', 'Unicode tab name survives the listing');
    assert.ok(listed.command, 'Foreground command is available for close confirmation');
    const context = await paneContext(id);
    assert.equal(context.cwd, cwd, 'Command-context fields remain separate');
    assert.ok(context.program, 'Command-context program is available');
  } finally {
    if (id) await killTerminal(id);
    fs.rmSync(scratch, { recursive: true });
  }
  console.log('Terminal C-locale listing and command context passed');
}
