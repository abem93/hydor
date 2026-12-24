import importlib.util
import json
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import game_server
from mcp_server import ToolError
import playtest


def actor(x):
    return [{'name': 'player', 'properties': {'x': x}}]


def replay():
    return {'build': 'level.html', 'frame': 5, 'expected': actor(2),
            'recording': {'initial': {'frame': 3}, 'inputs': [1, 1]}}


class PlaytestTests(unittest.TestCase):
    def setUp(self):
        scratch = tempfile.TemporaryDirectory()
        self.addCleanup(scratch.cleanup)
        self.project = Path(scratch.name).resolve()
        self.game = self.project / 'level.html'
        self.game.touch()
        self.case = self.project / 'level.playtest.json'
        self.case.write_text(json.dumps(replay()))

    def tool(self, **kwargs):
        return game_server.game_playtest(str(self.project), 'level.html', **kwargs)

    def test_tool_validates_modes_and_destinations_before_launch(self):
        self.assertTrue(game_server.server.tools['game_playtest']['spec']['annotations']['destructiveHint'])
        segments = [{'keys': ['W', 'left'], 'frames': 2}]
        self.assertEqual(playtest.inputs(segments)[0]['keys'], ['w', 'ArrowLeft'])
        self.assertEqual(playtest.inputs([{'keys': [], 'frames': 1}])[0]['keys'], [])
        with patch.object(game_server, 'run') as worker:
            for args in [{}, {'inputs': []}, {'inputs': segments, 'replay': self.case.name},
                         {'replay': '../run.playtest.json'}, {'replay': self.game.name},
                         {'inputs': segments, 'screenshot': self.game.name},
                         {'inputs': segments, 'screenshot': 'new.jpg'},
                         {'inputs': segments, 'screenshot': '../new.png'},
                         {'inputs': segments * 65}, {'inputs': [{'keys': [], 'frames': 601}]},
                         {'inputs': [{'keys': ['-f'], 'frames': 1}]},
                         {'inputs': [{'keys': [], 'frames': True}]}]:
                with self.subTest(args=args), self.assertRaises(ToolError):
                    self.tool(**args)
            worker.assert_not_called()

    def test_replay_validates_build_frame_and_scene(self):
        for changes in [{'build': '../level.html'}, {'frame': True}, {'frame': 0},
                        {'expected': [{'name': 'x', 'properties': {'hp': True}}]},
                        {'expected': ['player']}, {'recording': {'inputs': []}}]:
            self.case.write_text(json.dumps(dict(replay(), **changes)))
            with self.subTest(changes=changes), self.assertRaises(ToolError):
                playtest.read_replay(self.case, self.game.name)

    def test_only_exact_engine_downloads(self):
        with patch.object(playtest, 'build_opener') as opener:
            for url in ['file:///level.html', 'http://localhost/',
                        playtest.ENGINE_ROOT + 'phaser@latest/dist/phaser.min.js',
                        sorted(playtest.ENGINES)[0] + '?v=1']:
                with self.assertRaisesRegex(ToolError, 'Unsupported engine'):
                    playtest.download_engine(url)
            opener.assert_not_called()

    def test_worker_failure_and_timeout(self):
        for changes in [{'exit_code': 1}, {'timed_out': True}, {'truncated': True}]:
            proc = dict({'exit_code': 0, 'timed_out': False, 'truncated': False, 'log': ''}, **changes)
            with patch.object(game_server, 'run', return_value=proc), self.assertRaises(ToolError):
                self.tool(replay=self.case.name)

    @unittest.skipIf(importlib.util.find_spec('playwright'), 'Playwright present')
    def test_missing_dependency_reports_setup(self):
        with self.assertRaisesRegex(ToolError, 'python3 -m playwright install chromium'):
            self.tool(replay=self.case.name)


# Browser fixtures have no external resources. Periodic states exercise command/heartbeat races.
GAME = """<!doctype html><canvas></canvas><script>
let frame = 5, x = 2, paused = true;
const held = new Set();
onkeydown = e => held.add(e.key);
onkeyup = e => held.delete(e.key);
function send(error) {
  parent.postMessage({type:'hydor-game-state', state:{paused,frame,fps:60,params:[],error,
    objects:[{name:'player',properties:{x}}]}}, '*');
}
addEventListener('message', ({data:d}) => {
  if (d.type !== 'hydor-game') return;
  if (d.op === 'pause') paused = true;
  if (d.op === 'step') { frame++; if (held.has('d')) x++; if (held.has('ArrowLeft')) x--; }
  if (d.op === 'replay') {
    paused = false; frame = d.recording.initial.frame; x = 0;
    setTimeout(() => { frame += d.recording.inputs.length; x = 2; paused = true; send() }, 30);
  }
  send();
});
setInterval(send, 100);
send();
</script>"""


@unittest.skipUnless(os.environ.get('HYDOR_PLAYTEST_BROWSER_TEST') == '1',
                     'Set HYDOR_PLAYTEST_BROWSER_TEST=1 with Playwright and Chromium installed')
class BrowserTests(unittest.TestCase):
    def setUp(self):
        scratch = tempfile.TemporaryDirectory()
        self.addCleanup(scratch.cleanup)
        self.project = Path(scratch.name).resolve()
        self.game = self.project / 'level.html'
        self.game.write_text(GAME)
        self.case = self.project / 'level.playtest.json'
        self.case.write_text(json.dumps(replay()))

    def tool(self, **kwargs):
        return game_server.game_playtest(str(self.project), self.game.name, **kwargs)

    def test_keyboard_steps_and_png(self):
        segments = [{'keys': ['D'], 'frames': 4}, {'keys': ['left'], 'frames': 2},
                    {'keys': [], 'frames': 1}]
        result = self.tool(inputs=segments, screenshot='run.png')
        self.assertEqual(result['frame'], 12)
        self.assertEqual(result['fps'], 60)
        self.assertEqual(result['objects'], actor(4))
        self.assertTrue(Path(result['screenshot']).read_bytes().startswith(b'\x89PNG'))
        with self.assertRaises(ToolError):
            self.tool(inputs=segments, screenshot='run.png')

    def test_replay_and_mismatches(self):
        self.assertTrue(self.tool(replay=self.case.name)['scene_match'])
        self.case.write_text(json.dumps(dict(replay(), expected=actor(3))))
        with self.assertRaisesRegex(ToolError, 'differs from'):
            self.tool(replay=self.case.name)
        self.game.write_text(GAME.replace('frame += d.recording.inputs.length', 'frame++'))
        with self.assertRaisesRegex(ToolError, 'stopped on frame 4'):
            self.tool(replay=self.case.name)

    def test_property_order_matches_hydor_comparison(self):
        self.game.write_text(GAME.replace('properties:{x}', 'properties:{x,health:10}'))
        case = replay()
        case['expected'][0]['properties'] = {'health': 10, 'x': 2}
        self.case.write_text(json.dumps(case))
        with self.assertRaisesRegex(ToolError, 'differs from'):
            self.tool(replay=self.case.name)

    def test_blocked_project_asset_is_reported(self):
        self.game.write_text(GAME + '<img src="texture.png">')
        with self.assertRaisesRegex(ToolError, 'security policy|Security Policy|Blocked game resource'):
            self.tool(replay=self.case.name)

    def test_stale_matching_state_cannot_pass(self):
        self.game.write_text(GAME.replace("if (d.op === 'replay') {", "if (d.op === 'unused') {"))
        with self.assertRaisesRegex(ToolError, 'timed out|Timed out'):
            self.tool(replay=self.case.name, timeout=3)

    def test_game_reported_error_is_sticky(self):
        self.game.write_text(GAME.replace("if (d.op === 'pause') paused = true;",
                                          "if (d.op === 'pause') { send('renderer failed'); paused = true; }"))
        with self.assertRaisesRegex(ToolError, 'renderer failed'):
            self.tool(replay=self.case.name)


if __name__ == '__main__':
    unittest.main()
