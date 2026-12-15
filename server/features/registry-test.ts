import assert from 'node:assert/strict';
import { featureContext, messageNotes, registerFeatures } from './registry.ts';
import type { Deps } from './types.ts';

// Hold the first lookup until both have started. Results must stay in registration order.
for (const custom of [false, true]) {
  const started: string[] = [];
  let finish!: (value: string) => void;
  const slow = new Promise<string>((resolve) => { finish = resolve; });
  const features = ['slow', 'fast'].map((id) => {
    const note = () => {
      started.push(id);
      return id === 'slow' ? slow : id;
    };
    return { id, beforeMessage: () => 'before ' + id, aboutMessage: note, turnNotes: note };
  });
  registerFeatures(features, {} as Deps);
  const result = custom ? featureContext({ key: 'k', cwd: '/tmp', runId: 'r', extra: {}, query: 'hello' }) : messageNotes('k', 'hello');
  await new Promise<void>((resolve) => setImmediate(resolve));
  assert.deepEqual(started, ['slow', 'fast']);
  finish('slow');
  const notes = await result;
  if (custom) {
    assert.deepEqual(typeof notes !== 'string' && notes.turn, [{ id: 'slow', text: 'slow' }, { id: 'fast', text: 'fast' }]);
  } else {
    assert.equal(notes, 'before slow\n\nslow\n\nbefore fast\n\nfast');
  }
}
console.log('Message notes run concurrently and retain their order.');
