// Generated resource fixtures and hostnames only; no Electron, browsing or cookie/storage changes.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { parse as parseSiteHost } from 'tldts';
import { siteOfHost as sharedSite, siteOfAddress } from '../../shared/browser-site.ts';
const source = fs.readFileSync('desktop/browser.cjs', 'utf8');
const start = source.indexOf('function siteOfHost(');
const end = source.indexOf('/** What a title', start);
assert(start > 0 && end > start, 'the production site-boundary helper must be present');
const siteOfHost = vm.runInNewContext(source.slice(start, end) + '\nsiteOfHost', { parseSiteHost, URL }) as (host: string) => string;
assert.equal(siteOfHost('alice.github.io'), 'alice.github.io', 'private suffix tenants must not be grouped as one deletion site');
assert.equal(siteOfHost('bob.github.io'), 'bob.github.io');
assert.equal(siteOfHost('www.example.co.uk'), 'example.co.uk');
assert.equal(siteOfHost('127.0.0.1'), '127.0.0.1');
const cases: Record<string, string> = {
  'a.alice.github.io': 'alice.github.io', 'alice.vercel.app': 'alice.vercel.app',
  'bob.vercel.app': 'bob.vercel.app', 'foo.example.com': 'example.com',
  'Example.COM.': 'example.com', 'localhost': 'localhost', '[::1]': '[::1]',
  'github.io': '', 'co.uk': '', 'com': '', 'bad host': '',
  'user@example.com': '', 'example.com/path': '', 'bücher.de': 'xn--bcher-kva.de',
};
for (const [host, expected] of Object.entries(cases)) {
  assert.equal(siteOfHost(host), expected, 'desktop scope: ' + host);
  assert.equal(sharedSite(host), expected, 'frontend/server scope: ' + host);
}
console.log('PASS matching production site boundaries, private tenants, suffix refusal and local hosts.');

const loaderStart = source.indexOf('const serverPackage =');
const loaderEnd = source.indexOf('\n', source.indexOf(" : require('tldts');", loaderStart));
assert(loaderStart > 0 && loaderEnd > loaderStart);
const loader = source.slice(loaderStart, loaderEnd) + '\n({ serverPackage, parseSiteHost })';
for (const layout of ['server', 'runtime/server']) {
  const resources = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-site-resources-'));
  try {
    const server = path.join(resources, layout), packageFile = path.join(server, 'package.json');
    fs.mkdirSync(server, { recursive: true });
    fs.writeFileSync(packageFile, '{"private":true}');
    fs.symlinkSync(path.resolve('node_modules'), path.join(server, 'node_modules'), process.platform === 'win32' ? 'junction' : 'dir');
    const loaded = vm.runInNewContext(loader, { process: { resourcesPath: resources }, fs, path, createRequire, require: createRequire(path.resolve('package.json')) });
    assert.equal(loaded.serverPackage, packageFile, 'uses the actual staged resource layout');
    assert.equal(loaded.parseSiteHost('alice.github.io', { allowPrivateDomains: true }).domain, 'alice.github.io');
  } finally { fs.rmSync(resources, { recursive: true, force: true }); }
}
console.log('PASS standard parser resolution in direct and runtime server resources.');

for(const [address,expected] of Object.entries({'http://localhost:64347/site-fixture':'localhost','http://127.0.0.1:64347/a':'127.0.0.1','http://[::1]:64347/a':'[::1]','https://alice.github.io:8443/path':'alice.github.io','https://github.io/':'','file:///generated':''}))assert.equal(siteOfAddress(address),expected,'Site info accepts an address and scopes only its hostname');
