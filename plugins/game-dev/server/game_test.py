"""End-to-end protocol tests and native command fixtures. No game editor is needed."""
import http.server
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import threading
import time
import unittest
from unittest.mock import patch

import game_server as g
from editor_bridge import CONFIG, endpoint


SERVER = Path(g.__file__).resolve()


def json_line(value):
    return json.dumps(value) + '\n'


def request(i, method, params=None):
    item = {'jsonrpc': '2.0', 'method': method}
    if i is not None:
        item['id'] = i
    if params is not None:
        item['params'] = params
    return item


class Client:
    def __init__(self, env):
        self.p = subprocess.Popen([sys.executable, str(SERVER)], stdin=subprocess.PIPE,
                                  stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, env=env)
        self.counter = 0
        init = self.rpc('initialize', {'protocolVersion': '2025-06-18', 'capabilities': {},
                                       'clientInfo': {'name': 'fixture', 'version': '1'}})
        assert init['protocolVersion'] == '2025-06-18'
        self.p.stdin.write(json_line(request(None, 'notifications/initialized')))
        self.p.stdin.flush()

    def rpc(self, method, params=None):
        self.counter += 1
        self.p.stdin.write(json_line(request(self.counter, method, params)))
        self.p.stdin.flush()
        response = json.loads(self.p.stdout.readline())
        assert response['id'] == self.counter, response
        return response['result']

    def call(self, name, **arguments):
        reply = self.rpc('tools/call', {'name': name, 'arguments': arguments})
        if reply.get('isError'):
            raise g.ToolError(reply['content'][0]['text'])
        return json.loads(reply['content'][0]['text'])

    def close(self):
        self.p.stdin.close()
        self.p.wait(timeout=3)
        self.p.stdout.close()
        stderr = self.p.stderr.read()
        self.p.stderr.close()
        assert self.p.returncode == 0 and not stderr, stderr


# This downstream server insists on initialization, a notification and pagination before tools/call.
def fixture_bridge():
    methods = []
    for line in sys.stdin:
        item = json.loads(line)
        method = item['method']
        methods.append(method)
        if method == 'initialize':
            assert len(methods) == 1
            reply = {'protocolVersion': '2025-03-26', 'capabilities': {'tools': {}},
                     'serverInfo': {'name': 'fixture', 'version': '1'}}
        elif method == 'notifications/initialized':
            assert 'id' not in item
            continue
        elif method == 'tools/list':
            assert methods[:2] == ['initialize', 'notifications/initialized']
            print(json_line(request(None, 'notifications/tools/list_changed')).strip(), flush=True)
            if item['params'].get('cursor') == 'more':
                reply = {'tools': [{'name': 'get_object_info'}, {'name': 'select_object'}]}
            else:
                reply = {'tools': [{'name': 'execute_code'}], 'nextCursor': 'more'}
        elif method == 'tools/call':
            assert methods.count('tools/list') == 2
            params = item['params']
            reply = {'content': [{'type': 'text', 'text': params['arguments']['name']}]}
        else:
            raise AssertionError(item)
        print(json.dumps({'jsonrpc': '2.0', 'id': item['id'], 'result': reply}), flush=True)


# Each stand-in records its received argv and emits the artifact that command promises.
NATIVE = '''import json, os, sys
from pathlib import Path
argv = sys.argv[1:]
print(json.dumps({"args": argv, "cuda": os.environ["CUDA_VISIBLE_DEVICES"]}))
artifact = None
for flag in ["-testResults", "-buildLinux64Player", "--sheet", "--render-output"]:
    if flag in argv:
        artifact = Path(argv[argv.index(flag) + 1].replace("####", "0001.png"))
if "--export-pack" in argv or "--export-map" in argv:
    artifact = Path(argv[-1])
for arg in argv:
    if arg.startswith("-archivedirectory="):
        folder = Path(arg.split("=", 1)[1])
        folder.mkdir()
        artifact = folder / "Player"
if artifact:
    artifact.write_bytes(b"fixture")
'''


class NativeTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.project = Path(temp.name).resolve() / 'project with spaces'
        self.project.mkdir()
        bin_dir = Path(temp.name) / 'bin'
        bin_dir.mkdir()
        for names in g.ENGINES.values():
            binary = bin_dir / names[0]
            binary.write_text('#!' + sys.executable + '\n' + NATIVE)
            binary.chmod(0o755)
        files = ['project.godot', 'export_presets.cfg', 'ProjectSettings/ProjectVersion.txt',
                 'My Game.uproject', 'model.blend', 'actor.aseprite', 'map.tmx']
        for file in files:
            p = self.project / file
            p.parent.mkdir(exist_ok=True)
            p.touch()
        env = dict(os.environ, PATH=str(bin_dir), PYTHONDONTWRITEBYTECODE='1', CUDA_VISIBLE_DEVICES='')
        self.client = Client(env)
        self.addCleanup(self.client.close)

    def test_stdio_catalog_inspect_and_every_engine_command(self):
        tools = self.client.rpc('tools/list')['tools']
        self.assertEqual({t['name'] for t in tools}, set(g.server.tools))
        inspected = self.client.call('game_inspect', project=str(self.project))
        self.assertEqual(inspected['markers']['blender'], ['model.blend'])
        self.assertTrue(all(inspected['executables'].values()))
        for engine, operation, flag, extra in [
            ('godot', 'check', '--import', {}), ('godot', 'test', '--quit-after', {}),
            ('godot', 'build', '--export-pack', {'preset': 'My Linux preset'}),
            ('unity', 'check', '-quit', {}), ('unity', 'test', '-runTests', {}),
            ('unity', 'build', '-buildLinux64Player', {}),
            ('unreal', 'check', '-run=DataValidation', {'file': 'My Game.uproject'}),
            ('unreal', 'test', '-ExecCmds=Automation RunTests Project', {'file': 'My Game.uproject'}),
            ('unreal', 'build', 'BuildCookRun', {'file': 'My Game.uproject'}),
            ('blender', 'check', '--disable-autoexec', {'file': 'model.blend'}),
            ('blender', 'test', '--python-exit-code', {'file': 'model.blend'}),
            ('blender', 'build', '--cycles-device', {'file': 'model.blend', 'output': 'frames'})
        ]:
            with self.subTest(engine=engine, operation=operation):
                result = self.client.call('game_run', project=str(self.project), engine=engine,
                                          operation=operation, **extra)
                self.assertEqual(result['exit_code'], 0, result)
                log = json.loads(result['log'])
                self.assertIn(flag, log['args'])
                self.assertEqual(log['cuda'], '')
                if operation == 'build' or (engine, operation) == ('unity', 'test'):
                    self.assertTrue(result['artifact_created'], result)
                    self.assertTrue(Path(result['artifact']).is_relative_to(self.project))

    def test_asset_exports_and_project_boundaries(self):
        for engine, source, destination, flag in [('aseprite', 'actor.aseprite', 'actor.png', '--sheet'),
                                                 ('tiled', 'map.tmx', 'map.json', '--export-map')]:
            args = dict(project=str(self.project), engine=engine, source=source, destination=destination)
            result = self.client.call('game_export', **args)
            self.assertIn(flag, json.loads(result['log'])['args'])
            self.assertTrue(result['artifact_created'])
            with self.assertRaisesRegex(g.ToolError, 'new destination'):
                self.client.call('game_export', **args)
        (self.project / 'escape').symlink_to(self.project.parent, target_is_directory=True)
        with self.assertRaisesRegex(g.ToolError, 'inside'):
            self.client.call('game_export', project=str(self.project), engine='tiled', source='map.tmx',
                             destination='escape/outside.json')
        with self.assertRaisesRegex(g.ToolError, 'timeout'):
            self.client.call('game_run', project=str(self.project), engine='godot', operation='build',
                             preset='Linux', output='unused', timeout=False)
        self.assertFalse((self.project / 'unused').exists())

    def test_native_failure_and_missing_artifact(self):
        binary = Path(self.project.parent, 'bin', 'godot4')
        for program, code in [('print("export failed")', 0), ('raise SystemExit(7)', 7)]:
            binary.write_text('#!' + sys.executable + '\n' + program + '\n')
            with self.assertRaises(g.ToolError) as error:
                self.client.call('game_run', project=str(self.project), engine='godot',
                                 operation='build', preset='Linux')
            detail = json.loads(str(error.exception))
            self.assertEqual(detail['exit_code'], code)
            self.assertFalse(detail['artifact_created'])
            self.assertIn('missing or empty', detail['error'])

    def test_logs_exit_code_deadline_and_descendants(self):
        log = g.run([sys.executable, '-c', 'import sys;print("A"*100000+"TAIL");sys.exit(7)'], self.project, 2)
        self.assertEqual(log['exit_code'], 7)
        self.assertTrue(log['truncated'])
        self.assertEqual(len(log['log']), 32768)
        self.assertTrue(log['log'].endswith('TAIL\n'))
        marker = self.project / 'descendant'
        child = 'import pathlib,time,sys;time.sleep(1.5);pathlib.Path(sys.argv[1]).touch()'
        parent = 'import subprocess,sys;subprocess.Popen([sys.executable,"-c",sys.argv[1],sys.argv[2]])'
        result = g.run([sys.executable, '-c', parent, child, str(marker)], self.project, 1)
        self.assertTrue(result['timed_out'])
        time.sleep(.65)
        self.assertFalse(marker.exists())


class BridgeTests(unittest.TestCase):
    def test_nested_stdio_protocol(self):
        config = {'blender': {'command': sys.executable, 'args': [str(Path(__file__).resolve()), '--fixture']}}
        client = Client(dict(os.environ, **{CONFIG: json.dumps(config)}))
        self.addCleanup(client.close)
        args = {'editor': 'blender'}
        catalog = client.call('game_editor_bridge', **args, operation='test')
        self.assertEqual(catalog['protocolVersion'], '2025-03-26')
        self.assertIn('execute_code', catalog['tools'])
        self.assertNotIn('execute_code', catalog['callable'])
        for operation, tool in [('query', 'get_object_info'), ('action', 'select_object')]:
            result = client.call('game_editor_bridge', **args, operation=operation, tool=tool, arguments={'name': 'Cube'})
            self.assertEqual(result['content'][0]['text'], 'Cube')
        with self.assertRaisesRegex(g.ToolError, 'advertise'):
            client.call('game_editor_bridge', **args, operation='query', tool='get_scene_info')
        with self.assertRaisesRegex(g.ToolError, 'allowlist'):
            client.call('game_editor_bridge', **args, operation='action', tool='execute_code')
        with self.assertRaisesRegex(g.ToolError, 'get_hierarchy'):
            client.call('game_editor_bridge', editor='unity', operation='query', tool='manage_scene',
                        arguments={'action': 'delete_scene'})

    def test_bad_ids_and_oversize_stdio_responses(self):
        for expression, reason in [
            ("import json;print(json.dumps(dict(jsonrpc='2.0', id=99, result={})), flush=True)", 'ID'),
            ('print("X"*262145, flush=True)', '256 KiB')
        ]:
            config = {'blender': {'command': sys.executable, 'args': ['-c', 'input();' + expression]}}
            with self.subTest(reason=reason), patch.dict(os.environ, {CONFIG: json.dumps(config)}):
                with self.assertRaisesRegex(g.ToolError, reason):
                    g.bridge('blender', 'test')

    def test_loopback_url_and_profile_validation(self):
        for url in ['https://127.0.0.1:1', 'http://example.com:1', 'http://user@localhost:9',
                    'http://127.0.0.1', 'http://localhost:9/path?q=x', 'http://127.0.0.1:1/#x']:
            with self.subTest(url=url), self.assertRaises(g.ToolError):
                endpoint(url)
        self.assertEqual(endpoint('http://[::1]:1234/mcp'), ('::1', 1234, '/mcp'))
        with patch.dict(os.environ, {CONFIG: '{"unity":{"url":"http://localhost:9/mcp"}}'}):
            with self.assertRaisesRegex(g.ToolError, 'match'):
                g.bridge('unity', 'test', 'http://127.0.0.1:8/mcp')

    def test_http_session_sse_and_redirect(self):
        requests = []

        class Handler(http.server.BaseHTTPRequestHandler):
            def log_message(self, *args):
                pass

            def do_POST(self):
                item = json.loads(self.rfile.read(int(self.headers['Content-Length'])))
                method = item['method']
                requests.append((self.path, method, self.headers.get('Mcp-Session-Id'),
                                 self.headers.get('MCP-Protocol-Version')))
                if self.path == '/redirect':
                    self.send_response(307)
                    self.send_header('Location', '/untrusted')
                    self.end_headers()
                    return
                if method == 'notifications/initialized':
                    self.send_response(202)
                    self.end_headers()
                    return
                self.send_response(200)
                if method == 'initialize':
                    payload = {'capabilities': {'tools': {}}, 'protocolVersion': '2025-06-18'}
                    self.send_header('Mcp-Session-Id', 'fixture-session')
                    self.send_header('Content-Type', 'application/json')
                elif method == 'tools/list':
                    payload = {'tools': [{'name': 'manage_scene'}]}
                    self.send_header('Content-Type', 'text/event-stream')
                else:
                    payload = {'content': [{'type': 'text', 'text': 'Sample Scene'}]}
                    self.send_header('Content-Type', 'application/json')
                self.end_headers()
                data = json.dumps({'jsonrpc': '2.0', 'id': item['id'], 'result': payload}).encode()
                if method == 'tools/list':
                    data = b'id: start\ndata:\n\n: ping\n\nevent: message\ndata: ' + data + b'\n\n'
                self.wfile.write(data)

            def do_DELETE(self):
                requests.append((self.path, 'session end', self.headers.get('Mcp-Session-Id'),
                                 self.headers.get('MCP-Protocol-Version')))
                self.send_response(204)
                self.end_headers()

        with http.server.HTTPServer(('127.0.0.1', 0), Handler) as httpd:
            thread = threading.Thread(target=httpd.serve_forever, daemon=True)
            thread.start()
            try:
                url = f'http://127.0.0.1:{httpd.server_port}'
                with patch.dict(os.environ, {CONFIG: json.dumps({'unity': {'url': url + '/mcp'}})}):
                    data = g.bridge('unity', 'query', url + '/mcp', 'manage_scene', {'action': 'get_hierarchy'})
                self.assertEqual(data['content'][0]['text'], 'Sample Scene')
                self.assertEqual([r[1] for r in requests], ['initialize', 'notifications/initialized',
                                                            'tools/list', 'tools/call', 'session end'])
                self.assertTrue(all(r[2:] == ('fixture-session', '2025-06-18') for r in requests[1:]))
                with patch.dict(os.environ, {CONFIG: json.dumps({'unity': {'url': url + '/redirect'}})}):
                    with self.assertRaisesRegex(g.ToolError, '307'):
                        g.bridge('unity', 'test')
                self.assertNotIn('/untrusted', [r[0] for r in requests])
            finally:
                httpd.shutdown()
                thread.join(2)


if __name__ == '__main__':
    if sys.argv[1:] == ['--fixture']:
        fixture_bridge()
    else:
        unittest.main()
