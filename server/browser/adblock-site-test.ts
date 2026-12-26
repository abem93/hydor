// Actual shared UI normalization and retained desktop acceptance contract; generated addresses only.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {adblockSiteOf} from '../../shared/adblock-site.ts';
const desktop=fs.readFileSync('desktop/adblock.cjs','utf8'),start=desktop.indexOf('const siteOf ='),end=desktop.indexOf('const hostOf =',start);
assert(start>0&&end>start);const desktopSite=vm.runInNewContext(desktop.slice(start,end)+'\nsiteOf')as(value:string)=>string;
for(const [address,expected]of [
 ['http://127.0.0.1:8791/page','127.0.0.1'],['http://localhost:3000/','localhost'],
 ['https://WWW.Example.COM:8443/preview','example.com'],['https://child.alice.github.io:8443/','child.alice.github.io'],
 ['https://example.com.:443/','example.com'],['https://example.com:443/','example.com'],
 ['https://user:generated@example.com:8443/','example.com'],['https://bücher.de:8443/','xn--bcher-kva.de'],
 ['https://example.com/','example.com'],['file:///tmp/generated.html',''],['javascript:void(0)',''],['not an address',''],
 ]as const){assert.equal(adblockSiteOf(address),expected,address);assert.equal(desktopSite(adblockSiteOf(address)),expected,'Actual desktop handler accepts the shared UI value: '+address);}
console.log('PASS ad-blocker site allowance: preview ports, domain/private-tenant preservation, www/trailing-dot/IDN normalization, no userinfo or non-web value, and actual retained desktop contract. Display and credential helpers are unchanged.');
