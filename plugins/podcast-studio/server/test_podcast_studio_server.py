import os
import subprocess
import sys
import tempfile
import unittest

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
        self.assertEqual(s.read_sources(self.dir), {'sources': []})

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

    def test_invalid_utf8_and_size_limits_are_errors(self):
        make(self.dir, {'a.txt': b'\xff\xfe'})
        with self.assertRaises(ValueError):
            s.read_sources(self.dir)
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


if __name__ == '__main__':
    unittest.main()
