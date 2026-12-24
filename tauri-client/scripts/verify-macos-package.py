#!/usr/bin/env python3
"""Check a locally built macOS package against its clean source checkout, without launching it."""
import argparse
import ast
import hashlib
import json
from pathlib import Path, PurePosixPath
import plistlib
import re
import subprocess
import sys
import tarfile


def require(value, message):
    if not value:
        raise ValueError(message)


def digest(file):
    value = hashlib.sha256()
    with file.open('rb') as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b''):
            value.update(block)
    return value.hexdigest()


def contained(root, name):
    relative = PurePosixPath(name)
    require(not relative.is_absolute() and '..' not in relative.parts and '\\' not in name, 'Invalid package-relative path')
    file = root.joinpath(*relative.parts)
    require(not file.is_symlink(), 'Package file must not be a symbolic link: ' + name)
    require(file.resolve().is_relative_to(root.resolve()) and file.is_file(), 'Package file escapes its root or is missing: ' + name)
    return file


def command(args, cwd=None):
    env = {'PATH': '/usr/bin:/bin:/usr/sbin:/sbin', 'GIT_OPTIONAL_LOCKS': '0', 'GIT_CONFIG_GLOBAL': '/dev/null', 'GIT_CONFIG_SYSTEM': '/dev/null'}
    result = subprocess.run(args, cwd=cwd, env=env, text=True, capture_output=True, timeout=60)
    require(result.returncode == 0, 'Verification command failed: ' + args[0])
    return result.stdout


def verify(repo, app):
    require(sys.platform == 'darwin', 'Run macOS package verification on macOS')
    repo, app = repo.resolve(), app.resolve()
    require(app.suffix == '.app' and app.is_dir(), 'A built macOS app is required')
    runtime = app / 'Contents/Resources/runtime'
    require(runtime.resolve().is_relative_to(app), 'Runtime escapes the application bundle')
    manifest = json.loads(contained(runtime, 'runtime.json').read_text())
    git = ['git', '-c', 'core.fsmonitor=false', '-c', 'core.hooksPath=/dev/null']
    head = command(git + ['rev-parse', 'HEAD'], repo).strip()
    require(not command(git + ['status', '--porcelain'], repo).strip(), 'Build and verify from a clean committed checkout')
    require(manifest['source']['base'] == head and manifest['source']['modified'] is False, 'Package source does not match the clean checkout')
    package = json.loads((repo / 'package.json').read_text())
    require(manifest['version'] == package['version'], 'Package version differs from the source release')
    policy = json.loads((repo / 'tauri-client/upstream-policy.json').read_text())
    require(manifest['fork']['repository'] == policy['forkRepository'], 'Package fork identity differs from the reviewed policy')
    require(manifest['fork']['upstreamBase'] == policy['upstreamBase'] and manifest['fork']['channel'] == policy['channel'] and policy['allowUpstreamDesktopArtifacts'] is False, 'Package update policy differs')
    text = (repo / 'tauri-client/scripts/stage-runtime.mjs').read_text()
    match = re.search(r'^const required=(\[[^\n]+\]);$', text, re.M)
    require(match is not None, 'Review the staging checksum contract before verifying this build')
    required = ast.literal_eval(match.group(1))
    require(isinstance(required, list) and required and all(isinstance(name, str) for name in required), 'Invalid staging checksum contract')
    require(set(manifest['critical']) == set(required), 'Critical resource list differs from staging')
    for name, expected in manifest['critical'].items():
        require(digest(contained(runtime, name)) == expected, 'Critical resource checksum differs: ' + name)
    source = manifest['source']
    archive_file = contained(runtime, source['archive'])
    require(archive_file.stat().st_size <= 256 * 1024 * 1024, 'Source archive is unexpectedly large')
    require(digest(archive_file) == source['sha256'], 'Source archive checksum differs')
    expected = {name for name in command(git + ['ls-files', '-z'], repo).split('\0') if name and not name.startswith('docs/audits/')}
    seen, metadata, total, hashes = set(), 0, 0, {}
    with tarfile.open(archive_file, 'r|gz') as archive:
        for count, member in enumerate(archive, 1):
            require(count <= 50000 and 0 <= member.size <= 128 * 1024 * 1024, 'Source archive member limits exceeded')
            total += member.size
            require(total <= 1024 * 1024 * 1024, 'Source archive expanded size exceeded')
            name = member.name
            if member.isdir():
                continue
            if member.issym():
                file = repo / name
                require(name in expected and file.is_symlink() and str(file.readlink()) == member.linkname, 'Source symbolic link differs')
                seen.add(name)
                continue
            require(member.isfile() or member.islnk(), 'Unexpected source archive member')
            if member.islnk():
                require(member.linkname in hashes, 'Source hard link must refer to an earlier regular file')
                value = hashes[member.linkname]
            else:
                stream = archive.extractfile(member)
                require(stream is not None, 'Source archive member cannot be read')
                data = stream.read(member.size + 1)
                require(len(data) == member.size, 'Source archive member size differs')
                if Path(name).name.startswith('._') and name not in expected:
                    paired = str(Path(name).with_name(Path(name).name[2:]))
                    require(data[:4] == bytes.fromhex('00051607') and paired in expected, 'Unpaired macOS source metadata')
                    metadata += 1
                    continue
                value = hashlib.sha256(data).hexdigest()
                hashes[name] = value
            require(name in expected and value == digest(contained(repo, name)), 'Corresponding source differs: ' + name)
            seen.add(name)
    require(seen == expected, 'Corresponding source files are missing')
    for name in ['index.js', 'terminal-socket.js']:
        require(digest(contained(runtime, 'server/dist/server/' + name)) == digest(contained(repo, 'dist/server/' + name)), 'Compiled server differs: ' + name)

    def compare_tree(packaged, built):
        packaged, built = packaged.resolve(), built.resolve()
        require(packaged.is_relative_to(runtime.resolve()) and built.is_relative_to(repo), 'Build tree escapes its source or runtime root')
        names = lambda root: {str(file.relative_to(root)) for file in root.rglob('*') if file.is_file()}
        files = names(packaged)
        require(files == names(built), 'Packaged file set differs from the current build')
        for name in files:
            require(digest(contained(packaged, name)) == digest(contained(built, name)), 'Packaged file differs: ' + name)
        return len(files)

    web = runtime / 'server/dist/web'
    web_count = compare_tree(web, repo / 'dist/web')
    tools = sum(compare_tree(runtime / 'server/scripts/agent-tools' / part, repo / 'scripts/agent-tools' / part) for part in ['bin', 'lib'])
    vendors = list((web / 'assets').glob('vendor-*.js'))
    require(len(vendors) == 1, 'Expected a single production React vendor chunk')
    vendor = contained(web, str(vendors[0].relative_to(web))).read_text()
    require('Minified React error' in vendor and 'Each child in a list should have a unique' not in vendor, 'Frontend React must be compiled for production')
    notices = json.loads(contained(runtime, 'THIRD_PARTY_NOTICES/native/INDEX.json').read_text())
    require(isinstance(notices['records'], list) and notices['records'] and notices['missingLicenseTexts'] == [], 'Native license texts require review')
    parsers = {}
    for name in ['parse5', 'domutils']:
        pin = package['overrides'][name]
        version = package['dependencies'][pin[1:]] if isinstance(pin, str) and pin.startswith('$') else pin
        require(re.fullmatch(r'\d+\.\d+\.\d+', version), 'Review the resolved parser pin before verification')
        copies = list((runtime / 'server/node_modules').glob('**/' + name + '/package.json'))
        require(copies, 'Missing packaged parser: ' + name)
        for file in copies:
            value = json.loads(contained(runtime, str(file.relative_to(runtime))).read_text())
            require(value['version'] == version, 'Packaged parser differs from the reviewed pin: ' + name)
        parsers[name] = {'version': version, 'copies': len(copies)}
    info = plistlib.loads(contained(app, 'Contents/Info.plist').read_bytes())
    require(info['CFBundleShortVersionString'] == package['version'], 'Native bundle version differs')
    registrations = plistlib.loads((repo / 'tauri-client/src-tauri/Info.plist').read_bytes())
    for key in ['CFBundleURLTypes', 'CFBundleDocumentTypes']:
        require(info.get(key) == registrations[key], 'Native browser registration differs: ' + key)
    architecture = command(['/usr/bin/lipo', '-archs', str(contained(app, 'Contents/MacOS/hydor-tauri'))]).strip()
    require(architecture == {'arm64': 'arm64', 'x64': 'x86_64'}.get(manifest['arch']), 'Native and backend architectures differ')
    command(['/usr/bin/codesign', '--verify', '--deep', '--strict', str(app)])
    return {'sourceCommit': head, 'sourceArchiveSha256': source['sha256'], 'criticalHashes': len(required), 'sourceFilesMatched': len(seen), 'macMetadataFiles': metadata, 'compiledServerMatched': True, 'webAssetsMatched': web_count, 'agentToolFilesMatched': tools, 'productionReact': True, 'strictSignature': True, 'browserRegistrationMatched': True, 'architecture': architecture, 'nativeLicenseEntries': len(notices['records']), 'missingLicenseTexts': 0, 'fixedParsers': parsers, 'packageLaunched': False, 'liveHandoffPerformed': False}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo', type=Path, default=Path(__file__).resolve().parents[2])
    parser.add_argument('--app', type=Path)
    args = parser.parse_args()
    app = args.app or args.repo / 'tauri-client/src-tauri/target/release/bundle/macos/Hydor Tauri.app'
    try:
        print(json.dumps(verify(args.repo, app), indent=2))
    except (OSError, ValueError, KeyError, tarfile.TarError, subprocess.SubprocessError) as error:
        print('Package verification failed: ' + str(error), file=sys.stderr)
        sys.exit(1)
