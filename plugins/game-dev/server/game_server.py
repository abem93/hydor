"""MCP tools for trusted local game projects. All native command lines are fixed here."""
import itertools
import json
import os
from pathlib import Path
import shutil
import signal
import sys
import tempfile

from editor_bridge import describe, validate_call
from mcp_server import Server, ToolError
from processes import check_timeout, run
import playtest


server = Server('game-dev', '1.0.0')
ENGINES = {
    'godot': ('godot4', 'godot'), 'unity': ('Unity', 'unity-editor'),
    'unreal': ('UnrealEditor-Cmd', 'UnrealEditor'), 'unreal_packager': ('RunUAT.sh',),
    'blender': ('blender',), 'aseprite': ('aseprite',), 'tiled': ('tiled',)
}
S = {'type': 'string'}
TIMEOUT = {'type': 'integer', 'minimum': 1, 'maximum': 1200, 'default': 60}


def schema(properties, required):
    return {'type': 'object', 'properties': properties, 'required': required,
            'additionalProperties': False}


def root(path):
    if not isinstance(path, str) or not Path(path).is_absolute() or not Path(path).is_dir():
        raise ToolError('project must be an absolute existing directory')
    return Path(path).resolve()


def inside(base, path, must_exist=True):
    if not isinstance(path, str) or not path or '\x00' in path:
        raise ToolError('Supply a local file path')
    candidate = base / path
    resolved = candidate.resolve()
    if not resolved.is_relative_to(base) or resolved == base:
        raise ToolError('Path must stay inside the project')
    if must_exist and not resolved.is_file():
        raise ToolError(f'Missing project file: {path}')
    if not must_exist and (candidate.is_symlink() or resolved.exists() or not resolved.parent.is_dir()):
        raise ToolError('Choose a new destination in an existing project directory')
    return resolved


def find_executable(engine):
    # A relative or empty PATH entry could resolve against an untrusted project directory.
    path = os.pathsep.join(p for p in os.get_exec_path() if os.path.isabs(p))
    for name in ENGINES[engine]:
        executable = shutil.which(name, path=path)
        if executable:
            return executable
    return None


def exe(engine):
    executable = find_executable(engine)
    if not executable:
        raise ToolError('Add ' + ' or '.join(ENGINES[engine]) + ' to PATH')
    return executable


def project_file(project, file, extension):
    source = inside(project, file)
    if source.suffix.lower() != extension:
        raise ToolError(f'file must be a {extension} file in the project')
    return str(source)


@server.tool('game_inspect', 'List top-level project markers and installed native commands.',
             schema({'project': S}, ['project']), read_only=True)
def inspect(project):
    p = root(project)
    extensions = {'unreal': '.uproject', 'blender': '.blend', 'aseprite': ('.ase', '.aseprite'),
                  'tiled': ('.tmx', '.tmj')}
    markers = {'godot': (p / 'project.godot').is_file(),
               'unity': (p / 'ProjectSettings/ProjectVersion.txt').is_file()}
    for engine, suffix in extensions.items():
        names = (f.name for f in p.iterdir() if f.name.lower().endswith(suffix) and f.is_file())
        markers[engine] = sorted(itertools.islice(names, 50))
    return {'project': str(p), 'markers': markers,
            'executables': {engine: find_executable(engine) for engine in ENGINES}}


def fresh_dir(project, output):
    if not output:
        return Path(tempfile.mkdtemp(prefix='game-output-', dir=project))
    p = inside(project, output, False)
    p.mkdir()
    return p


@server.tool('game_run', 'Run a native headless check, test or build on a trusted project. '
             'Unreal needs its .uproject file and Blender its .blend file. Godot build needs a preset. '
             'Build and Unity test output goes into a fresh directory. See the plugin README for semantics.',
             schema({'project': S, 'engine': {'enum': ['godot', 'unity', 'unreal', 'blender']},
                     'operation': {'enum': ['check', 'test', 'build']}, 'file': S,
                     'preset': S, 'output': S, 'timeout': TIMEOUT},
                    ['project', 'engine', 'operation']), destructive=True)
def game_run(project, engine, operation, file='', preset='', output='', timeout=60):
    p = root(project)
    check_timeout(timeout)
    if operation not in ('check', 'test', 'build'):
        raise ToolError('Choose check, test or build')
    build = operation == 'build'
    test = operation == 'test'
    if file and engine not in ('unreal', 'blender'):
        raise ToolError('Only Unreal and Blender use file')
    if preset and not (engine == 'godot' and build):
        raise ToolError('Only Godot build uses preset')
    if output and not (build or (engine == 'unity' and test)):
        raise ToolError('This operation does not take an output directory')
    artifact = None
    if engine == 'godot':
        inside(p, 'project.godot')
        args = [exe(engine), '--headless', '--path', str(p)]
        if build:
            inside(p, 'export_presets.cfg')
            if not isinstance(preset, str) or not preset.strip() or preset.startswith('-') or len(preset) > 128:
                raise ToolError('Supply an existing export preset name (up to 128 characters)')
            artifact = fresh_dir(p, output) / 'game.pck'
            args += ['--export-pack', preset, str(artifact)]
        elif test:
            args += ['--quit-after', '2']
        else:
            args += ['--import']
    elif engine == 'unity':
        inside(p, 'ProjectSettings/ProjectVersion.txt')
        args = [exe(engine), '-batchmode', '-nographics', '-projectPath', str(p), '-logFile', '-']
        if test:
            artifact = fresh_dir(p, output) / 'TestResults.xml'
            args += ['-runTests', '-testPlatform', 'EditMode', '-testResults', str(artifact)]
        elif build:
            artifact = fresh_dir(p, output) / 'Player'
            args += ['-buildLinux64Player', str(artifact), '-quit']
        else:
            args += ['-quit']
    elif engine == 'unreal':
        source = project_file(p, file, '.uproject')
        if build:
            program = exe('unreal_packager')
            out = fresh_dir(p, output)
            artifact = out / 'archive'
            args = [program, 'BuildCookRun', '-project=' + source, '-platform=Linux',
                    '-clientconfig=Development', '-unattended', '-nop4', '-nullrhi',
                    '-build', '-cook', '-AdditionalCookerOptions=-nullrhi', '-stage', '-pak', '-archive',
                    '-stagingdirectory=' + str(out / 'stage'), '-archivedirectory=' + str(artifact)]
        else:
            args = [exe(engine), source, '-unattended', '-nop4', '-NullRHI', '-nosound',
                    '-stdout', '-FullStdOutLogOutput']
            if test:
                args += ['-ExecCmds=Automation RunTests Project', '-TestExit=Automation Test Queue Empty']
            else:
                args += ['-run=DataValidation']
    elif engine == 'blender':
        source = project_file(p, file, '.blend')
        args = [exe(engine), '--background', '--factory-startup', '--disable-autoexec', source]
        if test:
            # A fixed, read-only inspection of dependencies. The expression has no
            # caller data and automatic execution of embedded scripts stays off.
            args += ['--python-exit-code', '1', '--python-expr',
                     'import bpy, os\n'
                     'paths = bpy.utils.blend_paths(absolute=True, packed=False)\n'
                     'missing = [p for p in paths if p and not os.path.exists(p)]\n'
                     'print("Objects:", len(bpy.context.scene.objects), "External paths:", len(paths))\n'
                     'if missing: raise RuntimeError("Missing dependencies: " + str(missing[:30]))']
        if build:
            out = fresh_dir(p, output)
            artifact = out / 'frame-0001.png'
            args += ['--engine', 'CYCLES', '--render-output', str(out / 'frame-####'),
                     '--render-format', 'PNG', '--use-extension', '1', '--render-frame', '1',
                     '--', '--cycles-device', 'CPU']
    else:
        raise ToolError('Unknown engine')
    return run_with_artifact(args, p, timeout, artifact)


def run_with_artifact(args, project, timeout, artifact):
    result = run(args, project, timeout)
    if artifact is not None:
        if artifact.is_dir():
            present = any(artifact.iterdir())
        else:
            present = artifact.is_file() and artifact.stat().st_size > 0
        result.update(artifact=str(artifact), artifact_created=present)
        if not present:
            result['error'] = 'The expected output is missing or empty'
    if result['timed_out'] or result['exit_code'] != 0 or 'error' in result:
        raise ToolError(json.dumps(result, ensure_ascii=False))
    return result


@server.tool('game_export', 'Export a trusted Aseprite sprite sheet to PNG or a Tiled map to JSON '
             'using the native CLI. The destination must be a new file in the project.',
             schema({'project': S, 'engine': {'enum': ['aseprite', 'tiled']}, 'source': S,
                     'destination': S, 'timeout': TIMEOUT},
                    ['project', 'engine', 'source', 'destination']), destructive=True)
def export(project, engine, source, destination, timeout=60):
    p = root(project)
    check_timeout(timeout)
    src = inside(p, source)
    dst = inside(p, destination, False)
    if engine == 'aseprite' and src.suffix.lower() in ('.ase', '.aseprite') and dst.suffix.lower() == '.png':
        args = [exe(engine), '-b', str(src), '--sheet', str(dst)]
    elif engine == 'tiled' and src.suffix.lower() in ('.tmx', '.tmj') and dst.suffix.lower() in ('.json', '.tmj'):
        args = [exe(engine), '--export-map', 'json', str(src), str(dst)]
    else:
        raise ToolError('Supported exports are Aseprite to PNG and Tiled map to JSON')
    # Reserve the name exclusively before handing it to the native single-file writer.
    try:
        with dst.open('xb'):
            pass
    except FileExistsError:
        raise ToolError('Choose a new destination in an existing project directory')
    return run_with_artifact(args, p, timeout, dst)


SEGMENT = schema({'keys': {'type': 'array', 'items': S, 'maxItems': 4},
                  'frames': {'type': 'integer', 'minimum': 1, 'maximum': 600}}, ['keys', 'frames'])


@server.tool('game_playtest', 'Run a trusted instrumented single-file HTML build. Supply exactly one of '
             'replay (.playtest.json) or inputs (1–64 segments of held WASD or direction keys, up to '
             '600 total frames). Optionally write a fresh PNG screenshot inside the project. '
             'A replay must stop at its recorded frame and match its ordered scene objects.',
             schema({'project': S, 'build': S, 'replay': S,
                     'inputs': {'type': 'array', 'minItems': 1, 'maxItems': 64, 'items': SEGMENT},
                     'screenshot': S, 'timeout': TIMEOUT}, ['project', 'build']), destructive=True)
def game_playtest(project, build, replay=None, inputs=None, screenshot=None, timeout=60):
    base = root(project)
    check_timeout(timeout)
    game = inside(base, build)
    if game.suffix.lower() not in ('.html', '.htm'):
        raise ToolError('Choose a single HTML build inside the project')
    if (replay is None) == (inputs is None):
        raise ToolError('Supply exactly one of replay or inputs')
    case = inside(base, replay) if replay is not None else None
    if case and not case.name.lower().endswith('.playtest.json'):
        raise ToolError('Choose a .playtest.json replay file')
    segments = playtest.inputs(inputs) if inputs is not None else None
    dst = inside(base, screenshot, False) if screenshot is not None else None
    if dst and dst.suffix.lower() != '.png':
        raise ToolError('Choose a new .png screenshot')
    worker = Path(playtest.__file__).resolve()
    with tempfile.TemporaryDirectory(prefix='game-playtest-') as scratch:
        work = Path(scratch)
        config = {'game': str(game), 'build': game.relative_to(base).as_posix(),
                  'replay': str(case) if case else None, 'inputs': segments,
                  'screenshot': bool(dst), 'timeout': timeout}
        (work / 'request.json').write_text(json.dumps(config))
        proc = run([sys.executable, '-B', str(worker)], work, timeout, limit=65536)
        if proc['timed_out']:
            raise ToolError(f'Playtest timed out after {timeout} seconds')
        if proc['truncated'] or proc['exit_code']:
            raise ToolError('Playtest process failed: ' + proc['log'][-1024:])
        result = json.loads(proc['log'])
        shot = work / 'frame.png'
        if dst and shot.is_file():
            dst = inside(base, screenshot, False)
            with dst.open('xb') as output, shot.open('rb') as image:
                shutil.copyfileobj(image, output)
            result['screenshot'] = str(dst)
        elif dst and not result['errors']:
            result['errors'].append('Screenshot was not produced')
    if result['errors']:
        raise ToolError(json.dumps(result, ensure_ascii=False))
    return result


@server.tool('game_editor_bridge', 'Discover setup, list tools, or use a restricted query or action '
             'on a trusted, operator-configured HTTP or stdio MCP bridge.',
             schema({'editor': {'enum': ['unity', 'godot', 'unreal', 'blender']},
                     'operation': {'enum': ['discover', 'test', 'query', 'action']},
                     'url': S, 'tool': S, 'arguments': {'type': 'object'}},
                    ['editor', 'operation']), destructive=True)
def bridge(editor, operation, url='', tool='', arguments=None):
    info = describe(editor)
    if operation == 'discover':
        return info
    call = validate_call(editor, operation, url, tool, arguments)
    worker = Path(__file__).with_name('editor_bridge.py').resolve()
    result = run([sys.executable, str(worker), json.dumps(call)], worker.parent, 15, limit=524288)
    if result['timed_out']:
        raise ToolError('Bridge did not complete the MCP exchange in 15 seconds')
    if result['truncated'] or result['exit_code']:
        raise ToolError('Bridge worker failed: ' + result['log'][-1024:])
    response = json.loads(result['log'])
    if 'error' in response:
        raise ToolError(response['error'])
    return response['result']


def stop(signum, frame):
    # Unwind the active runner so the launcher's shutdown also stops editor helpers.
    raise SystemExit(128 + signum)


if __name__ == '__main__':
    signal.signal(signal.SIGTERM, stop)
    if hasattr(signal, 'SIGHUP'):
        signal.signal(signal.SIGHUP, stop)
    server.run()
