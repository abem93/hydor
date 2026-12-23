"""Restricted MCP client. This one-call worker shares its process group with its stdio bridge."""
import http.client
import ipaddress
import json
import os
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import urlsplit

from mcp_server import SUPPORTED, ToolError

CONFIG = 'HYDOR_GAME_BRIDGES'
MAX_MESSAGE = 262144
GUIDES = {
    'godot': 'For the Godot MCP Toolkit enable its add-on, run the Node server over stdio and query scene_get_tree. '
             'For Coding-Solo/godot-mcp use the installed Node server (stdio). '
             'get_project_info takes the absolute projectPath of a trusted Godot project.',
    'unity': 'For CoplayDev/unity-mcp open the Unity MCP window and start its HTTP server. '
             'Copy the MCP endpoint shown there, including its /mcp path.',
    'unreal': 'For Epic Unreal MCP enable its editor plugins and configure the local MCP URL. '
              'For chongdashu/unreal-mcp enable the Unreal plugin and run the installed '
              'Python MCP server as stdio. The editor socket itself does not speak MCP.',
    'blender': 'Enable the Blender add-on, connect from the sidebar and run mcp-for-blender '
               '(older versions: blender-mcp) as stdio. The add-on socket itself does not speak MCP.'
}
# A dispatch tool on a bridge may also expose deletion or execution. Restrict its operation too.
QUERIES = {
    'unity': ('manage_scene', 'get_hierarchy', 'get_editor_state', 'get_scene_info', 'read_console'),
    'godot': ('scene_get_tree', 'editor_get_console', 'project_get_settings',
              'get_godot_version', 'get_project_info', 'get_scene_info'),
    'unreal': ('list_toolsets', 'get_actors_in_level', 'get_editor_state', 'get_scene_info'),
    'blender': ('get_scene_info', 'get_object_info')
}
ACTIONS = ('select_object', 'focus_object')


def describe(editor):
    if editor not in GUIDES:
        raise ToolError('Choose godot, unity, unreal or blender')
    return {'setup': GUIDES[editor], 'configuration': CONFIG + ' in the plugin server environment (see README)',
            'queries': QUERIES[editor], 'actions_if_advertised': ACTIONS}


def endpoint(url):
    if not isinstance(url, str) or len(url) > 1024 or not url.isascii() or re.search(r'[\s\\?#]', url):
        raise ToolError('Use a loopback http MCP endpoint with a port and plain path')
    try:
        u = urlsplit(url)
        if u.scheme != 'http' or u.hostname not in ('127.0.0.1', '::1', 'localhost') or not u.port or '@' in u.netloc:
            raise ValueError()
        host = '127.0.0.1' if u.hostname == 'localhost' else u.hostname
        return str(ipaddress.ip_address(host)), u.port, u.path or '/'
    except ValueError:
        raise ToolError('Use http://127.0.0.1, http://localhost or http://[::1] with an explicit port')


def profile(editor):
    try:
        profiles = json.loads(os.environ.get(CONFIG, '{}'))
        settings = profiles[editor]
    except (ValueError, KeyError, TypeError):
        raise ToolError(f'Set a trusted {editor} bridge profile in {CONFIG} (see README)')
    if not isinstance(settings, dict):
        raise ToolError('Expected a bridge profile object')
    if set(settings) == {'url'}:
        endpoint(settings['url'])
    elif set(settings) <= {'command', 'args', 'cwd'} and 'command' in settings:
        command = settings['command']
        args = settings.get('args', [])
        if not isinstance(command, str) or not Path(command).is_absolute():
            raise ToolError('Set an absolute preinstalled stdio executable in the bridge profile')
        if not isinstance(args, list) or not all(isinstance(a, str) for a in args):
            raise ToolError('Bridge profile args must be a list of fixed strings')
        if 'cwd' in settings and (not isinstance(settings['cwd'], str) or not Path(settings['cwd']).is_absolute()):
            raise ToolError('Bridge profile cwd must be absolute')
    else:
        raise ToolError('Configure either a local url or a fixed command with optional args and cwd')
    return settings


def validate_call(editor, operation, url, tool, arguments):
    if operation not in ('test', 'query', 'action'):
        raise ToolError('Choose discover, test, query or action')
    if arguments is None:
        arguments = {}
    if not isinstance(arguments, dict):
        raise ToolError('arguments must be an object')
    if operation == 'test':
        if tool or arguments:
            raise ToolError('test only lists tools')
    else:
        allowed = QUERIES[editor] if operation == 'query' else ACTIONS
        if tool not in allowed:
            raise ToolError('Bridge tool is outside the allowlist')
        if tool == 'manage_scene':
            if arguments != {'action': 'get_hierarchy'}:
                raise ToolError('manage_scene supports only {"action":"get_hierarchy"}')
        elif tool in ('get_object_info', *ACTIONS):
            if set(arguments) != {'name'} or not isinstance(arguments['name'], str) or not re.fullmatch(r'[\w .:-]{1,128}', arguments['name']):
                raise ToolError('Supply an object name of up to 128 letters, digits, spaces, dots, colons, underscores or dashes')
        elif editor == 'godot' and tool == 'get_project_info':
            path = arguments.get('projectPath')
            if set(arguments) != {'projectPath'} or not isinstance(path, str) or len(path) > 4096 or not re.fullmatch(r'[\w ./:-]+', path):
                raise ToolError('Supply a local projectPath')
            if not Path(path).is_absolute() or not (Path(path) / 'project.godot').is_file():
                raise ToolError('projectPath must be an absolute Godot project directory')
        elif arguments:
            raise ToolError(f'{tool} takes no arguments here')
    settings = profile(editor)
    if url and ('url' not in settings or endpoint(url) != endpoint(settings['url'])):
        raise ToolError('URL does not match the configured bridge')
    return {'editor': editor, 'operation': operation, 'tool': tool, 'arguments': arguments}


def message(raw):
    if len(raw) > MAX_MESSAGE:
        raise ToolError('MCP message exceeds 256 KiB')
    value = json.loads(raw)
    if not isinstance(value, dict) or value.get('jsonrpc') != '2.0':
        raise ToolError('Expected an MCP JSON-RPC 2.0 message')
    return value


def result(reply, request_id):
    if type(reply.get('id')) is not int or reply['id'] != request_id or 'method' in reply:
        raise ToolError('MCP response ID did not match the request')
    if 'error' in reply:
        error = reply['error']
        raise ToolError('Bridge error: ' + str(error.get('message', '') if isinstance(error, dict) else error)[:512])
    if not isinstance(reply.get('result'), dict):
        raise ToolError('Expected an MCP result object')
    return reply['result']


class Stdio:
    def __init__(self, settings):
        self.proc = subprocess.Popen([settings['command'], *settings.get('args', [])], cwd=settings.get('cwd'),
                                     stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
        self.version = None

    def send(self, item):
        self.proc.stdin.write(json.dumps(item).encode() + b'\n')
        self.proc.stdin.flush()

    def exchange(self, item):
        self.send(item)
        if 'id' not in item:
            return
        for _ in range(128):
            line = self.proc.stdout.readline(MAX_MESSAGE + 1)
            if not line:
                raise ToolError('Bridge closed stdout before replying')
            reply = message(line)
            if 'method' in reply:
                if 'id' in reply:
                    response = {'jsonrpc': '2.0', 'id': reply['id']}
                    if reply['method'] == 'ping':
                        response['result'] = {}
                    else:
                        response['error'] = {'code': -32601, 'message': 'Unsupported client method'}
                    self.send(response)
                continue
            return result(reply, item['id'])
        raise ToolError('Too many MCP messages before response')

    def close(self):
        self.proc.stdin.close()
        try:
            self.proc.wait(timeout=0.3)
        except subprocess.TimeoutExpired:
            self.proc.kill()
            self.proc.wait()
        self.proc.stdout.close()


class Http:
    def __init__(self, settings):
        self.host, self.port, self.path = endpoint(settings['url'])
        self.session = None
        self.version = None

    def headers(self):
        headers = {'Accept': 'application/json, text/event-stream', 'Content-Type': 'application/json'}
        if self.session:
            headers['Mcp-Session-Id'] = self.session
        if self.version:
            headers['MCP-Protocol-Version'] = self.version
        return headers

    def exchange(self, item):
        connection = http.client.HTTPConnection(self.host, self.port, timeout=5)
        try:
            connection.request('POST', self.path, body=json.dumps(item).encode(), headers=self.headers())
            response = connection.getresponse()
            if not 200 <= response.status < 300:
                raise ToolError(f'Bridge returned HTTP {response.status}')
            if item['method'] == 'initialize':
                session = response.getheader('Mcp-Session-Id')
                if session is not None and not re.fullmatch(r'[!-~]{1,512}', session):
                    raise ToolError('Invalid MCP session header')
                self.session = session
            if 'id' not in item:
                return
            media_type = response.headers.get_content_type()
            if media_type == 'application/json':
                return result(message(response.read(MAX_MESSAGE + 1)), item['id'])
            if media_type != 'text/event-stream':
                raise ToolError('Expected application/json or text/event-stream from the MCP endpoint')
            return self.sse(response, item['id'])
        finally:
            connection.close()

    @staticmethod
    def sse(response, request_id):
        data = []
        used = 0
        while used <= MAX_MESSAGE:
            raw = response.readline(MAX_MESSAGE - used + 1)
            if not raw:
                raise ToolError('MCP event stream ended before the response')
            used += len(raw)
            line = raw.rstrip(b'\r\n')
            if line.startswith(b'data:'):
                data.append(line[5:].lstrip(b' '))
            elif not line and data:
                payload = b'\n'.join(data)
                data.clear()
                if not payload:
                    continue  # A Streamable HTTP server may open SSE with an empty priming event.
                reply = message(payload)
                if 'method' not in reply:
                    return result(reply, request_id)
                if 'id' in reply:
                    raise ToolError('Server-initiated HTTP requests are unsupported')
        raise ToolError('MCP event stream exceeds 256 KiB')

    def close(self):
        # Release the negotiated MCP session. Servers may decline session termination.
        if self.session:
            connection = http.client.HTTPConnection(self.host, self.port, timeout=1)
            try:
                connection.request('DELETE', self.path, headers=self.headers())
                connection.getresponse().close()
            except (OSError, http.client.HTTPException):
                pass
            finally:
                connection.close()


def exchange(call):
    settings = profile(call['editor'])
    transport = Http(settings) if 'url' in settings else Stdio(settings)
    request_id = 0

    def request(method, params):
        nonlocal request_id
        request_id += 1
        return transport.exchange({'jsonrpc': '2.0', 'id': request_id, 'method': method, 'params': params})

    try:
        init = request('initialize', {'protocolVersion': SUPPORTED[0], 'capabilities': {},
                                     'clientInfo': {'name': 'game-dev', 'version': '1.0.0'}})
        version = init.get('protocolVersion')
        if version not in SUPPORTED or 'tools' not in init.get('capabilities', {}):
            raise ToolError('Bridge must negotiate a supported MCP version and advertise tools')
        transport.version = version
        transport.exchange({'jsonrpc': '2.0', 'method': 'notifications/initialized'})
        names = []
        params = {}
        for _ in range(12):
            page = request('tools/list', params)
            entries = page.get('tools')
            if not isinstance(entries, list):
                raise ToolError('Bridge supplied an invalid tool list')
            for tool in entries:
                name = tool.get('name') if isinstance(tool, dict) else None
                if not isinstance(name, str) or not 0 < len(name) <= 256 or len(names) >= 1024:
                    raise ToolError('Bridge tool list exceeds limits or has invalid names')
                names.append(name)
            if not page.get('nextCursor'):
                break
            cursor = page['nextCursor']
            if not isinstance(cursor, str) or len(cursor) > 4096:
                raise ToolError('Invalid tool list cursor')
            params = {'cursor': cursor}
        else:
            raise ToolError('Too many tool list pages')
        if call['operation'] == 'test':
            allowed = {*QUERIES[call['editor']], *ACTIONS}
            return {'protocolVersion': version, 'tools': names, 'callable': [n for n in names if n in allowed]}
        if call['tool'] not in names:
            raise ToolError('The configured bridge did not advertise that tool')
        answer = request('tools/call', {'name': call['tool'], 'arguments': call['arguments']})
        if answer.get('isError'):
            raise ToolError('Bridge tool failed: ' + str(answer.get('content', []))[:1024])
        return answer
    finally:
        transport.close()


if __name__ == '__main__':
    try:
        print(json.dumps({'result': exchange(json.loads(sys.argv[1]))}, ensure_ascii=False))
    except (OSError, ValueError, ToolError, http.client.HTTPException) as error:
        print(json.dumps({'error': str(error)[:2048]}))
