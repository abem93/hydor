import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { ClaudeDesktopParents } from './claude-desktop.ts';

const support = await mkdtemp(path.join(os.tmpdir(), 'hydor-claude-desktop-'));
try {
  const profile = path.join(support, 'Claude', 'claude-code-sessions', 'account', 'profile');
  const other = path.join(support, 'Claude-profiles', 'other', 'claude-code-sessions', 'account', 'profile');
  await Promise.all([mkdir(profile, { recursive: true }), mkdir(other, { recursive: true })]);
  const uuid = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
  const key = (n: number) => `claude:${uuid(n)}`;
  const save = (dir: string, n: number, parent?: number, sideSession = true) => writeFile(path.join(dir, `local_${n}.json`), JSON.stringify({
    sessionId: `local_${n}`,
    cliSessionId: uuid(n),
    ...(parent && { spawnedFrom: { sessionId: `local_${parent}`, sideSession } }),
    title: 'never returned',
  }));
  await Promise.all([
    save(profile, 1),
    save(profile, 2, 1),
    save(profile, 3, 2),
    save(profile, 4, 5),
    save(other, 5),
    save(other, 6, 5),
    save(profile, 7, 1, false),
    writeFile(path.join(profile, 'local_8.json'), '{truncated'),
    writeFile(path.join(profile, 'local_9.json'), ' '.repeat(4 * 1024 * 1024 + 1)),
    symlink(path.join(other, 'local_5.json'), path.join(profile, 'local_5.json')),
  ]);
  const notifications: string[][] = [];
  const reader = new ClaudeDesktopParents(support, (keys) => notifications.push(keys));
  const first = reader.refresh();
  assert.equal(reader.refresh(), first, 'concurrent refreshes share one scan');
  await first;
  assert.equal(reader.parentOf(key(1)), undefined);
  assert.equal(reader.parentOf(key(2)), key(1));
  assert.equal(reader.parentOf(key(3)), key(2));
  assert.equal(reader.parentOf(key(4)), undefined, 'an ID cannot cross a profile or symlink');
  assert.equal(reader.parentOf(key(6)), key(5));
  assert.equal(reader.parentOf(key(7)), undefined, 'only side sessions are linked');
  assert.equal(reader.parentOf(key(8)), undefined, 'incomplete writes are skipped');
  assert.equal(reader.parentOf(key(9)), undefined, 'oversized metadata is never loaded');
  assert.equal(notifications.length, 0);

  await rm(path.join(profile, 'local_2.json'));
  await save(profile, 8, 1);
  await reader.refresh();
  assert.equal(reader.parentOf(key(2)), undefined);
  assert.equal(reader.parentOf(key(3)), undefined);
  assert.equal(reader.parentOf(key(8)), key(1), 'a later scan picks up a completed write');
  assert.deepEqual(notifications[0].sort(), [key(2), key(3), key(8)]);
  console.log('Claude Desktop side-session metadata checks passed');
} finally {
  await rm(support, { recursive: true, force: true });
}
