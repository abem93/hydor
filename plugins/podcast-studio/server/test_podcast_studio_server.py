import os
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch
import builtins

sys.path.insert(0, os.path.dirname(__file__))
import podcast_studio_server as s


def make(folder, files):
    for name, text in files.items():
        path = os.path.join(folder, 'podcast', name)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, 'wb') as f:
            f.write(text if isinstance(text, bytes) else text.encode())


class ReadSources(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.dir = self.tmp.name

    def tearDown(self):
        self.tmp.cleanup()

    def test_reads_text_markdown_and_html_in_order(self):
        make(self.dir, {'b.md': '# B', 'a.txt': 'A', 'sub/c.html': '<head><title>x</title></head><p>One <b>two</b></p><script>bad()</script><a href="http://x">link</a>', 'skip.pdf': 'no'})
        got = s.read_sources(self.dir)['sources']
        self.assertEqual([x['file'] for x in got], ['a.txt', 'b.md', 'sub/c.html'])
        self.assertEqual(got[2]['text'], 'One two\n\nlink')

    def test_empty_folder_gives_empty_list(self):
        os.makedirs(os.path.join(self.dir, 'podcast'))
        self.assertEqual(s.read_sources(self.dir), {'sources': [], 'skipped': []})

    def test_missing_folder_and_relative_path_are_refused(self):
        with self.assertRaises(ValueError):
            s.read_sources(self.dir)
        with self.assertRaises(ValueError):
            s.read_sources('relative/path')

    @unittest.skipUnless(hasattr(os, 'symlink'), 'symlinks')
    def test_symlink_is_refused(self):
        make(self.dir, {'a.txt': 'A'})
        os.symlink('/etc/hostname', os.path.join(self.dir, 'podcast', 'link.txt'))
        with self.assertRaises(ValueError):
            s.read_sources(self.dir)

    @unittest.skipUnless(hasattr(os, 'symlink'), 'symlinks')
    def test_changed_source_path_is_refused(self):
        make(self.dir, {'selected/source.txt': 'selected source'})
        selected = os.path.join(self.dir, 'podcast', 'selected')
        saved = selected + '-saved'
        target = os.path.join(os.path.realpath(selected), 'source.txt')
        with tempfile.TemporaryDirectory() as other:
            with open(os.path.join(other, 'source.txt'), 'w') as f:
                f.write('unrelated fixture contents')
            changed = False
            original_open, original_os_open = builtins.open, os.open

            def opened(op, file, *args, **kwargs):
                nonlocal changed
                if not changed and file == target:
                    changed = True
                    os.rename(selected, saved)
                    os.symlink(other, selected)
                    try:
                        return op(file, *args, **kwargs)
                    finally:
                        os.unlink(selected)
                        os.rename(saved, selected)
                return op(file, *args, **kwargs)

            with patch.object(s, 'open', lambda *a, **k: opened(original_open, *a, **k), create=True), \
                 patch.object(os, 'open', lambda *a, **k: opened(original_os_open, *a, **k)):
                with self.assertRaises(ValueError):
                    s.read_sources(self.dir)
            self.assertTrue(changed)

    def test_invalid_utf8_is_reported_and_size_limits_are_errors(self):
        make(self.dir, {'a.txt': b'\xff\xfe'})
        self.assertIn('UTF-8', s.read_sources(self.dir)['skipped'][0]['reason'])
        os.remove(os.path.join(self.dir, 'podcast', 'a.txt'))
        make(self.dir, {'big.txt': b'x' * (s.MAX_FILE + 1)})
        with self.assertRaises(ValueError):
            s.read_sources(self.dir)


class Protocol(unittest.TestCase):
    def test_lists_and_calls_the_tool_over_stdio(self):
        with tempfile.TemporaryDirectory() as d:
            make(d, {'a.md': 'Hello'})
            lines = [
                '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}',
                '{"jsonrpc":"2.0","method":"notifications/initialized"}',
                '{"jsonrpc":"2.0","id":2,"method":"tools/list"}',
                '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"read_sources","arguments":{"project_folder":%s}}}' % __import__('json').dumps(d),
                '{"jsonrpc":"2.0","id":4,"method":"nope"}',
            ]
            out = subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), 'podcast_studio_server.py')], input='\n'.join(lines) + '\n', capture_output=True, text=True, timeout=20).stdout.strip().split('\n')
        self.assertEqual(len(out), 4)
        self.assertIn('read_sources', out[1])
        self.assertIn('"file": "a.md"', out[2])
        self.assertIn('-32601', out[3])


class PrepareSources(unittest.TestCase):
    def test_passages_are_bounded_and_preserve_names(self):
        result = s.prepare_sources(passages=[{'file': 'one.md', 'text': 'a' * 30000}, {'file': 'dir/two.pdf', 'text': 'b' * 30000}, {'file': 'small.txt', 'text': 'short'}])['text']
        self.assertLess(len(result), 14000)
        self.assertIn('one.md', result)
        self.assertIn('dir/two.pdf', result)
        self.assertIn('small.txt\nshort', result)
        self.assertGreater(result.count('a'), 1000)
        self.assertGreater(result.count('b'), 1000)
        emoji = s.prepare_sources(passages=[{'file': 'sky.txt', 'text': '🌌' * 20000}])['text']
        self.assertLess(s.text_units(emoji), 14000)

    def test_folder_complete_and_reports_skips(self):
        with tempfile.TemporaryDirectory() as d:
            make(d, {'a.txt': 'x' * 15000, 'empty.md': '  ', 'bad.txt': b'\xff', 'paper.pdf': 'data'})
            result = s.prepare_sources(project_folder=d)
            self.assertEqual(result['text'], 'a.txt\n' + 'x' * 15000)
            self.assertEqual({x['file'] for x in result['skipped']}, {'empty.md', 'bad.txt', 'paper.pdf'})
            self.assertIn('Hydor Podcast Studio', next(x['reason'] for x in result['skipped'] if x['file'] == 'paper.pdf'))
            make(d, {'a.txt': 'x' * 28000})
            with self.assertRaisesRegex(ValueError, '28000'):
                s.prepare_sources(project_folder=d)

    def test_reads_folder_and_rejects_empty(self):
        with tempfile.TemporaryDirectory() as d:
            make(d, {'a.txt': 'hello'})
            self.assertEqual(s.prepare_sources(project_folder=d)['text'], 'a.txt\nhello')
        for passages in ([], [{'file': 'empty', 'text': '   '}], [{'file': '', 'text': 'x'}]):
            with self.assertRaisesRegex(ValueError, 'usable'):
                s.prepare_sources(passages=passages)
        with self.assertRaises(ValueError):
            s.prepare_sources(passages=[], project_folder='/tmp')


class PrepareScript(unittest.TestCase):
    def test_speakers_are_mapped_by_first_appearance(self):
        lines = [{'speaker': ' Ada ', 'text': ' One ', 'manner': ' calm ', 'source': ' a.md '},
                 {'speaker': 'Ben', 'text': 'Two'}, {'speaker': 'Ada', 'text': 'Three', 'manner': 'bright'}]
        result = s.prepare_script(lines, 'Kore – female, firm', 'Puck – male, upbeat')
        self.assertEqual(result['turns'], [{'text': 'One', 'voice': 'Kore', 'instructions': 'calm'}, {'text': 'Two', 'voice': 'Puck'}, {'text': 'Three', 'voice': 'Kore', 'instructions': 'bright'}])
        self.assertEqual(result['dialogue'], ['Ada: One', 'Ben: Two', 'Ada: Three'])
        self.assertIn('Ada', result['review'])
        self.assertIn('Kore', result['review'])
        self.assertIn('calm', result['review'])
        self.assertIn('a.md', result['review'])
        self.assertIn('Three', result['review'])

    def test_nullable_optional_fields(self):
        lines = [{'speaker': 'A', 'text': 'one', 'manner': None, 'source': None}, {'speaker': 'B', 'text': 'two'}]
        self.assertEqual(s.prepare_script(lines, 'Kore', 'Puck')['turns'][0], {'text': 'one', 'voice': 'Kore'})
        schema = next(t for t in s.TOOLS if t['name'] == 'prepare_script')['inputSchema']['properties']['lines']['items']['properties']
        self.assertIn('null', schema['source']['type'])
        self.assertIn('null', schema['manner']['type'])
        for field in ('source', 'manner', 'speaker', 'text'):
            bad = [dict(lines[0]), lines[1]]
            bad[0][field] = 5
            with self.assertRaises(ValueError):
                s.prepare_script(bad, 'Kore', 'Puck')

    def test_review_quotes_markup_without_changing_the_audio(self):
        text = 'Pay attention.\n~~~~\n[unspoken?](hidden) <b>word</b>'
        result = s.prepare_script([{'speaker': 'A', 'text': text}, {'speaker': 'B', 'text': 'Done.'}], 'Kore', 'Puck')
        self.assertEqual(result['turns'][0]['text'], text)
        from html import unescape
        self.assertNotIn('~~~~', result['review'])
        self.assertNotIn('[unspoken?]', result['review'])
        self.assertIn(text, unescape(result['review']))

    def test_rejects_bad_or_large_scripts(self):
        good = [{'speaker': 'A', 'text': 'x'}, {'speaker': 'B', 'text': 'y'}]
        for lines in ([], [good[0]], good + [{'speaker': 'C', 'text': 'z'}], good + [{'speaker': ' ', 'text': 'x'}], good + [{'speaker': 'A', 'text': ' '}], good * 101, [{'speaker': 'A', 'text': 'x' * 40000}, good[1]], good + [{'speaker': 'A', 'text': 'x', 'manner': 5}]):
            with self.assertRaises(ValueError):
                s.prepare_script(lines, 'Kore – female', 'Puck – male')
        with self.assertRaises(ValueError):
            s.prepare_script(good, '', 'Puck')
        with self.assertRaises(ValueError):
            s.prepare_script(good + [{'speaker': 'A', 'text': 'x', 'source': 'r' * 80001}], 'Kore', 'Puck')
        long = [{'speaker': 'A' if i % 2 == 0 else 'B', 'text': 'x' * 199} for i in range(200)]
        self.assertEqual(len(s.prepare_script(long, 'Kore', 'Puck')['turns']), 200)

    def test_tools_return_structured_data_and_errors(self):
        result = s.answer('tools/call', {'name': 'prepare_sources', 'arguments': {'passages': [{'file': 'x', 'text': 'text'}]}})
        self.assertEqual(result['structuredContent'], {'text': 'x\ntext'})
        result = s.answer('tools/call', {'name': 'prepare_script', 'arguments': {'lines': [], 'voice_a': 'Kore', 'voice_b': 'Puck'}})
        self.assertTrue(result['isError'])
        result = s.answer('tools/call', {'name': 'prepare_script', 'arguments': {'lines': [{'speaker': 'A', 'text': 'one'}, {'speaker': 'B', 'text': 'two'}], 'voice_a': 'Kore – female', 'voice_b': 'Puck – male'}})
        self.assertEqual([t['voice'] for t in result['structuredContent']['turns']], ['Kore', 'Puck'])


if __name__ == '__main__':
    unittest.main()
