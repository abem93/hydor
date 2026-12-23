"""Run a process group with a wall-clock deadline and a bounded output tail."""
import os
import selectors
import signal
import subprocess
import time

from mcp_server import ToolError


def check_timeout(seconds):
    if type(seconds) is not int or not 1 <= seconds <= 1200:
        raise ToolError('timeout must be a whole number from 1 to 1200 seconds')


def run(argv, cwd, timeout, limit=32768):
    check_timeout(timeout)
    if os.name != 'posix':
        raise ToolError('The bounded process runner requires Linux or macOS')
    env = dict(os.environ, CUDA_VISIBLE_DEVICES='', QT_QPA_PLATFORM='offscreen',
               PYTHONDONTWRITEBYTECODE='1',
               PATH=os.pathsep.join(p for p in os.get_exec_path() if os.path.isabs(p)))
    try:
        process = subprocess.Popen(argv, cwd=cwd, env=env, stdin=subprocess.DEVNULL,
                                   stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                                   start_new_session=True)
    except OSError as error:
        raise ToolError(f'Could not start the command: {error}') from error

    tail = bytearray()
    size = 0
    deadline = time.monotonic() + timeout
    timed_out = False
    try:
        with selectors.DefaultSelector() as selector:
            selector.register(process.stdout, selectors.EVENT_READ)
            while True:
                remaining = deadline - time.monotonic()
                if remaining <= 0 or not selector.select(remaining):
                    timed_out = True
                    break
                chunk = os.read(process.stdout.fileno(), 32768)
                if not chunk:
                    try:
                        process.wait(timeout=max(0, deadline - time.monotonic()))
                    except subprocess.TimeoutExpired:
                        timed_out = True
                    break
                size += len(chunk)
                tail.extend(chunk)
                del tail[:-limit]
    finally:
        # Even a successful editor may leave a helper holding inherited pipes.
        try:
            os.killpg(process.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass
        process.stdout.close()
        process.wait()
    return {'exit_code': process.returncode, 'timed_out': timed_out,
            'log': tail.decode('utf-8', 'replace'), 'truncated': size > limit}
