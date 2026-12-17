"""Run a trusted single-file game in a private, offline Chromium context."""
import json
import math
import os
from pathlib import Path
import time
from urllib.request import HTTPRedirectHandler, ProxyHandler, build_opener

from mcp_server import ToolError

GAME_URL = 'https://game.invalid/build.html'
ENGINE_ROOT = 'https://cdn.jsdelivr.net/npm/'
ENGINES = {ENGINE_ROOT + name for name in (
    'phaser@3.90.0/dist/phaser.min.js',
    'three@0.170.0/build/three.module.min.js',
)}
CSP = ("sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline' " +
       ' '.join(sorted(ENGINES)) +
       "; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; "
       "base-uri 'none'; form-action 'none'; worker-src 'none'; frame-src 'none'")
KEYS = {'left': 'ArrowLeft', 'right': 'ArrowRight', 'up': 'ArrowUp', 'down': 'ArrowDown',
        **{k: k for k in 'wasd'}}
SETUP = ('Install Playwright for the plugin Python with python3 -m pip install playwright '
         'and python3 -m playwright install chromium.')


def inputs(value):
    if not isinstance(value, list) or not 1 <= len(value) <= 64:
        raise ToolError('Supply 1–64 input segments')
    total = 0
    result = []
    for segment in value:
        if not isinstance(segment, dict) or set(segment) != {'keys', 'frames'}:
            raise ToolError('Each segment needs keys and frames')
        keys, frames = segment['keys'], segment['frames']
        if (not isinstance(keys, list) or len(keys) > 4
                or any(not isinstance(k, str) or k.lower() not in KEYS for k in keys)):
            raise ToolError('Use up to four WASD or direction keys per segment')
        keys = [KEYS[k.lower()] for k in keys]
        if len(keys) != len(set(keys)):
            raise ToolError('Each held key may appear only once per segment')
        if type(frames) is not int or frames < 1:
            raise ToolError('Segment frames must be positive whole numbers')
        total += frames
        if total > 600:
            raise ToolError('Input sequences may cover up to 600 frames')
        result.append({'keys': keys, 'frames': frames})
    return result


def read_file(path, limit):
    with Path(path).open('rb') as stream:
        data = stream.read(limit + 1)
    if len(data) > limit:
        raise ToolError(f'{Path(path).name} exceeds the {limit} byte size limit')
    return data.decode('utf-8-sig')


def scene(objects):
    def label(v):
        return isinstance(v, str) and len(v) <= 120

    if not isinstance(objects, list) or len(objects) > 150:
        raise ToolError('Invalid scene object list')
    for obj in objects:
        if not isinstance(obj, dict) or set(obj) != {'name', 'properties'} or not label(obj['name']):
            raise ToolError('Invalid scene object')
        props = obj['properties']
        if (not isinstance(props, dict) or len(props) > 32 or
                any(not label(k) or not (label(v) or type(v) in (float, int) and math.isfinite(v))
                    for k, v in props.items())):
            raise ToolError('Invalid scene properties')
    # runtimeState constructs these two fields in this order before comparing JSON.
    return [{'name': obj['name'], 'properties': obj['properties']} for obj in objects]


def read_replay(path, build):
    case = json.loads(read_file(path, 4 * 1024 * 1024))
    if not isinstance(case, dict) or case.get('build') != build:
        raise ToolError('Replay build must match the project-relative HTML file')
    recording = case.get('recording')
    if not isinstance(recording, dict) or not isinstance(recording.get('inputs'), list):
        raise ToolError('Missing recording inputs')
    count = len(recording['inputs'])
    if not 1 <= count <= 36000:
        raise ToolError('Replay needs 1–36000 recorded inputs')
    target = case.get('frame')
    if type(target) is not int or not count <= target <= 2**53 - 1:
        raise ToolError('Invalid recorded final frame')
    return {'recording': recording, 'frame': target, 'expected': scene(case.get('expected'))}


# Only the parent holds this listener. The opaque-origin iframe has no host bindings.
# Arm the listener before posting a command; a heartbeat may race any command.
HOST = r"""
<style>*{margin:0}iframe{display:block;border:0;width:100vw;height:100vh}</style>
<iframe sandbox="allow-scripts" allow="focus-without-user-activation *" referrerpolicy="no-referrer" title="Game"></iframe>
<script>
const game = document.querySelector('iframe');
let latest, waiting, failure;
addEventListener('message', e => {
  if (e.source !== game.contentWindow || e.origin !== 'null' || e.data?.type !== 'hydor-game-state') return;
  const s = e.data.state;
  if (!s || typeof s.paused !== 'boolean' || !Number.isSafeInteger(s.frame) || s.frame < 0 ||
      !Array.isArray(s.objects) || !Array.isArray(s.params)) failure = 'Invalid game state';
  else {
    latest = {paused:s.paused, frame:s.frame, fps:Number.isFinite(s.fps) ? s.fps : null, objects:s.objects};
    if (s.error) failure = String(s.error).slice(0,512);
  }
  waiting?.();
});
window.command = ({op, recording, target, timeout}) => new Promise((resolve,reject) => {
  let started = false;
  function finish(error) {
    clearTimeout(timer);
    waiting = null;
    if (error) reject(Error(error)); else resolve(latest);
  }
  const timer = setTimeout(() => finish('Timed out waiting for ' + op + ' state'), timeout);
  waiting = () => {
    if (failure) return finish(failure);
    if (!latest) return;
    if (op === 'ready') return finish();
    if (op === 'replay') {
      if (!started) {
        if (!latest.paused && latest.frame === target - recording.inputs.length) started = true;
        return;
      }
      if (latest.paused) return finish();
    } else if (latest.paused && (op === 'pause' || latest.frame === target)) finish();
  };
  if (op === 'ready' || failure) waiting();
  else game.contentWindow.postMessage({type:'hydor-game', op, recording}, '*');
});
</script>
"""


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def download_engine(url):
    if url not in ENGINES:
        raise ToolError('Unsupported engine URL')
    # Fetch the fixed resource without browser cookies, request headers or redirects.
    with build_opener(ProxyHandler({}), NoRedirect()).open(url, timeout=10) as response:
        data = response.read(4 * 1024 * 1024 + 1)
    if len(data) > 4 * 1024 * 1024:
        raise ToolError('Engine file exceeds size limit')
    return data


def drive(page, case, segments, deadline):
    def command(op, **kwargs):
        remaining = int((deadline - time.monotonic()) * 1000)
        if remaining <= 0:
            raise ToolError('Playtest timed out')
        wait = remaining if op == 'replay' else min(remaining, 10000)
        return page.evaluate('arg => window.command(arg)', {'op': op, 'timeout': wait, **kwargs})

    command('ready')
    state = command('pause')
    if case:
        return command('replay', recording=case['recording'], target=case['frame'])
    page.locator('iframe').focus()
    held = set()
    for segment in segments:
        keys = set(segment['keys'])
        for key in sorted(held - keys):
            page.keyboard.up(key)
        for key in sorted(keys - held):
            page.keyboard.down(key)
        held = keys
        for _ in range(segment['frames']):
            state = command('step', target=state['frame'] + 1)
    for key in sorted(held):
        page.keyboard.up(key)
    return state


def play(config):
    deadline = time.monotonic() + config['timeout'] - 0.5
    html = read_file(config['game'], 8 * 1024 * 1024)
    case = read_replay(config['replay'], config['build']) if config['replay'] else None
    from playwright.sync_api import sync_playwright

    result = {'frame': None, 'fps': None, 'errors': [], 'scene_match': None}

    def error(message):
        message = str(message)[:512]
        if len(result['errors']) < 12 and message not in result['errors']:
            result['errors'].append(message)

    loaded = False
    cache = {}

    def route_request(route):
        nonlocal loaded
        request = route.request
        if request.method == 'GET' and request.url == GAME_URL and request.is_navigation_request() and not loaded:
            loaded = True
            route.fulfill(body=html, headers={'Content-Type': 'text/html; charset=utf-8',
                                              'Content-Security-Policy': CSP, 'Referrer-Policy': 'no-referrer'})
        elif request.method == 'GET' and request.resource_type == 'script' and request.url in ENGINES:
            try:
                if request.url not in cache:
                    cache[request.url] = download_engine(request.url)
            except Exception as exc:
                error('Engine download failed: ' + str(exc))
                route.abort()
                return
            route.fulfill(body=cache[request.url], headers={'Content-Type': 'text/javascript',
                                                            'Access-Control-Allow-Origin': '*'})
        else:
            error('Blocked game resource: ' + request.url)
            route.abort()

    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, args=[
            '--disable-gpu', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
            '--force-webrtc-ip-handling-policy=disable_non_proxied_udp',
            '--host-resolver-rules=MAP * ~NOTFOUND', '--proxy-server=http://offline.invalid:9',
            '--proxy-bypass-list=<-loopback>'])
        try:
            context = browser.new_context(offline=True, accept_downloads=False, service_workers='block',
                                          viewport={'width': 800, 'height': 600})
            context.route('**/*', route_request)
            page = context.new_page()
            page.on('pageerror', error)
            page.on('console', lambda msg: error(msg.text) if msg.type == 'error' else None)
            page.set_content(HOST)
            page.evaluate('url => document.querySelector("iframe").src = url', GAME_URL)
            try:
                state = drive(page, case, config['inputs'], deadline)
                objects = scene(state['objects'])
                result.update(frame=state['frame'], fps=state['fps'], object_count=len(objects))
                if len(json.dumps(objects)) <= 16384:
                    result['objects'] = objects
                if case:
                    result['scene_match'] = page.evaluate(
                        '([a,b]) => JSON.stringify(a) === JSON.stringify(b)', [objects, case['expected']])
                    if state['frame'] != case['frame']:
                        error(f"Replay stopped on frame {state['frame']}, expected {case['frame']}")
                    if not result['scene_match']:
                        error('Replay scene differs from the recording')
            except Exception as exc:
                error(exc)
                latest = page.evaluate('() => latest && ({frame: latest.frame, fps: latest.fps})')
                if latest:
                    result.update(latest)
            if config['screenshot']:
                page.screenshot(path='frame.png', timeout=5000)
            failure = page.evaluate('() => failure')
            if failure:
                error(failure)
        finally:
            browser.close()
    return result


if __name__ == '__main__':
    # processes.run owns the wall-clock deadline. Keep browser profiles and driver
    # scratch files inside the caller's disposable working directory, also on timeout.
    os.environ['TMPDIR'] = os.getcwd()
    try:
        result = play(json.loads(Path('request.json').read_text()))
    except ModuleNotFoundError as exc:
        result = {'errors': [SETUP if exc.name == 'playwright' else str(exc)]}
    except Exception as exc:
        message = str(exc)
        result = {'errors': [SETUP if "Executable doesn't exist" in message else message[:1024]]}
    print(json.dumps(result, ensure_ascii=False, allow_nan=False))
