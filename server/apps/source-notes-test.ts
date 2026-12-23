import assert from 'node:assert/strict';
import { sourceNotes } from './source-notes.ts';

function sourceBody(prompt: string): string {
  const separator = prompt.indexOf('\n\n');
  assert.ok(separator >= 0, 'the prompt separates its header from the source text');
  return prompt.slice(separator + 2);
}

{
  const fitting = '  unchanged 😀\r\n';
  const result = await sourceNotes('file.txt', fitting, 'topic', fitting.length, async () => {
    assert.fail('ask must not be called when the source fits exactly');
  });
  assert.equal(result, fitting, 'return fitting text with its whitespace intact');
}

{
  // The high surrogate would be the last code unit of the first chunk at the
  // 16,000-code-unit limit. The next two cuts have a newline and a space available.
  const beforeEmoji = '\t  ' + 'a'.repeat(15_996);
  const throughNewline = '😀\t' + 'b'.repeat(9_000) + ' \t\r\n';
  const throughSpace = '\t  ' + 'c'.repeat(9_000) + ' ';
  const tail = '\t' + 'd'.repeat(8_000) + '\r\n\nlast \t  ';
  const expected = [beforeEmoji, throughNewline, throughSpace, tail];
  const input = expected.join('');
  const seen: string[] = [];
  const result = await sourceNotes('boundaries.txt', input, 'topic', 100, async (_system, prompt) => {
    seen.push(sourceBody(prompt));
    return 'note';
  });
  assert.deepEqual(seen, expected, 'each prompt contains the whole emoji and whitespace on the expected side of each cut');
  assert.equal(seen.join(''), input, 'the prompt bodies reproduce the source code unit for code unit');
  assert.equal(result, 'note\nnote\nnote\nnote');
}

{
  const room = 100;
  const firstNotes = Array.from({ length: 27 }, (_, index) => `Note ${index + 1}. `.padEnd(599, 'n') + '!');
  const secondNotes = ['Left notes. '.padEnd(120, 'l'), 'Right notes. '.padEnd(120, 'r')];
  const finalNote = 'Final notes from both groups.';
  // The first notes fill more than one chunk. The second notes fill one chunk
  // and still exceed the room, so they must go through another pass.
  const replies = [...firstNotes, ...secondNotes, finalNote];
  const seen: string[] = [];
  const result = await sourceNotes('large.txt', 'z'.repeat(firstNotes.length * 16_000), '', room, async (_system, prompt) => {
    const reply = replies[seen.length];
    assert.ok(reply, 'reduction stops after the final note fits');
    seen.push(sourceBody(prompt));
    return reply;
  });
  assert.deepEqual(seen.slice(firstNotes.length), [
    firstNotes.slice(0, -1).join('\n') + '\n',
    firstNotes[firstNotes.length - 1],
    secondNotes.join('\n'),
  ], 'each reduction pass sees all the previous notes in order');
  assert.ok(result !== null && result.length <= room, 'the final notes fit the room');
  assert.equal(result, finalNote);
}

{
  const room = 80;
  const input = '  ' + 'q'.repeat(100) + '\nEnd of the source.\t ';
  const oversized = 'o'.repeat(room + 1) + ' End of oversized note.';
  const revised = 'Short note with its final sentence.';
  const attempts: { system: string; prompt: string }[] = [];
  const result = await sourceNotes('retry.txt', input, 'topic', room, async (system, prompt) => {
    attempts.push({ system, prompt });
    return attempts.length === 1 ? oversized : revised;
  });
  assert.equal(attempts.length, 2, 'an oversized response is retried once');
  assert.equal(sourceBody(attempts[0].prompt), input);
  assert.equal(attempts[1].prompt, attempts[0].prompt, 'the retry sees the same full source text');
  assert.match(attempts[1].system, /at most 40 characters/);
  assert.equal(result, revised, 'return the complete revised note instead of a clipped oversized reply');
}

{
  const firstPart = 'q'.repeat(16_000);
  const lastPart = 'tail';
  const seen: string[] = [];
  const result = await sourceNotes('excess.txt', firstPart + lastPart, 'topic', 100, async (_system, prompt) => {
    seen.push(sourceBody(prompt));
    return seen.length === 1 ? 'first part succeeded' : 'e'.repeat(601);
  });
  assert.deepEqual(seen, [firstPart, lastPart, lastPart], 'the oversized second answer gets one retry with its full input');
  assert.equal(result, null, 'persistent excess rejects the whole source even after an earlier part succeeded');
}

{
  let calls = 0;
  const result = await sourceNotes('blank.txt', 'source text', 'topic', 1, async () => {
    calls++;
    return ' \t\r\n ';
  });
  assert.equal(result, null, 'a whitespace-only answer yields no notes');
  assert.equal(calls, 1);
}

console.log('Source notes tests passed');
