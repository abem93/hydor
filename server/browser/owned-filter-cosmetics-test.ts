// Real engine calculations only: no browser authority, injection or external resources.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import {createRequire} from 'node:module';
import {FiltersEngine, Request} from '@ghostery/adblocker';
import {cosmeticsFor} from '../../desktop/adblock-cosmetics.cjs';
import type {AdblockBuildInput, AdblockBuildResult} from '../../desktop/adblock-build.cjs';

const require = createRequire(import.meta.url);
const lib = require('@ghostery/adblocker') as typeof import('@ghostery/adblocker');
const {buildEngine, ENV, CONFIG} = require('../../desktop/adblock-build.cjs') as {
  buildEngine(lib: typeof import('@ghostery/adblocker'), input: AdblockBuildInput): AdblockBuildResult;
  ENV: AdblockBuildInput['env']; CONFIG: AdblockBuildInput['config'];
};
assert(process.env.HYDOR_ISOLATED === '1' && process.env.DATA_DIR?.startsWith('/tmp/'));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-cosmetic-calculation-'));
try {
  const write = (name: string, value: string) => {const file = path.join(dir, name);fs.writeFileSync(file, value);return file;};
  const trusted = write('trusted.txt', [
    'site.generated.invalid##.specific-bait',
    'site.generated.invalid##.excepted-bait',
    'site.generated.invalid#@#.excepted-bait',
    'site.generated.invalid##div:has-text(Sponsored)',
    'site.generated.invalid##+js(generated-mark, 50%)',
    'site.generated.invalid##+js(generated-mark, %20)',
    'site.generated.invalid##+js(generated-mark, $&)',
    'site.generated.invalid##+js(generated-mark, café)',
    'site.generated.invalid##+js(generated-mark, blocked)',
    'site.generated.invalid#@#+js(generated-mark, blocked)',
    'site.generated.invalid##+js(trusted-generated)',
    '##.generic-bait',
    '##.excepted-bait',
  ].join('\n'));
  const untrusted = write('untrusted.txt', 'site.generated.invalid##+js(trusted-untrusted)\n');
  const resources = write('resources.json', JSON.stringify({scriptlets: [
    {name: 'generated-dependency.fn', aliases: [], dependencies: [], body: 'class GeneratedDependency {}'},
    {name: 'generated-mark.js', aliases: [], dependencies: ['generated-dependency.fn'], body: 'function generatedMark(value) { globalThis.generatedValues.push(value); }'},
    {name: 'trusted-generated.js', aliases: [], dependencies: [], requiresTrust: true, body: 'function trustedGenerated() { globalThis.generatedTrusted = true; }'},
    {name: 'trusted-untrusted.js', aliases: [], dependencies: [], requiresTrust: true, body: 'function trustedUntrusted() { globalThis.generatedUntrusted = true; }'},
  ], redirects: []}));
  const built = buildEngine(lib, {lists: [
    {id: 'ublock-generated', file: trusted, trusted: true, privacy: false},
    {id: 'other-generated', file: untrusted, trusted: false, privacy: false},
  ], resources, env: ENV, config: CONFIG});
  const engine = FiltersEngine.deserialize(built.bytes);
  const raw = Request.fromRawDetails({url: 'https://site.generated.invalid/', type: 'main_frame'});
  const page = {url: raw.url, hostname: raw.hostname, domain: raw.domain};
  const initial = {...page, getBaseRules: true, getInjectionRules: true, getRulesFromHostname: true, getRulesFromDOM: false};
  const result = cosmeticsFor(engine, initial);
  assert.equal(result.active, true);
  assert.match(result.styles, /specific-bait/);
  assert.doesNotMatch(result.styles, /excepted-bait/, 'Cosmetic exceptions survive shared calculation');
  assert(result.extended.some(rule => rule.ast), 'Procedural selector ASTs are retained for the existing evaluator');
  assert.equal(result.scripts.length, 5, 'Four arguments and one trusted rule; the exception and untrusted rule do not inject');
  const context = vm.createContext({generatedValues: [] as string[]});
  vm.runInContext(result.scripts.join('\n'), context, {timeout: 1000});
  assert.deepEqual([...context.generatedValues].sort(), ['50%', '%20', '$&', 'café'].sort(), 'Arguments decode exactly once, retaining percent and replacement-pattern literals');
  assert.equal(context.generatedTrusted, true);
  assert.equal(context.generatedUntrusted, undefined);
  assert.equal(context.GeneratedDependency, undefined, 'Repeated dependency classes remain block scoped');
  const inherited = cosmeticsFor(engine, {...initial, url: 'https://sub.site.generated.invalid/', hostname: 'sub.site.generated.invalid', ancestors: [{hostname: 'site.generated.invalid', domain: 'generated.invalid'}]});
  assert.deepEqual(inherited.scripts.toSorted(), result.scripts.toSorted(), 'A rule matching both the frame and its ancestor must emit one script');
  const inheritedContext = vm.createContext({generatedValues: [] as string[]});vm.runInContext(inherited.scripts.join('\n'), inheritedContext, {timeout: 1000});assert.deepEqual([...inheritedContext.generatedValues].sort(), ['50%', '%20', '$&', 'café'].sort());
  const crossEngine=FiltersEngine.parse('127.0.0.1,localhost##+js(generated-mark, once%)',CONFIG);crossEngine.updateResources(fs.readFileSync(resources,'utf8'),'cross-generated');
  const cross=cosmeticsFor(crossEngine,{...initial,url:'http://localhost/generated',hostname:'localhost',domain:'localhost',ancestors:[{hostname:'127.0.0.1',domain:'127.0.0.1'}]});
  assert.equal(cross.scripts.length,1,'The same rule returned for different ancestor domains emits once');
  const later = cosmeticsFor(engine, {...page, classes: ['generic-bait', 'excepted-bait'], getBaseRules: false, getInjectionRules: false, getRulesFromHostname: false, getRulesFromDOM: true});
  assert.match(later.styles, /generic-bait/);
  assert.doesNotMatch(later.styles, /excepted-bait/);
  assert.deepEqual(later.scripts, [], 'DOM feature replies cannot repeat scriptlets');
  const foreign = cosmeticsFor(engine, {...initial, url: 'https://other.invalid/', hostname: 'other.invalid', domain: 'other.invalid'});
  assert.deepEqual(foreign.scripts, []);
  assert.doesNotMatch(foreign.styles, /specific-bait/);
  assert.deepEqual(cosmeticsFor(FiltersEngine.deserialize(engine.serialize()), initial), result, 'The persisted portable engine retains exact calculated effects');
  const disabled = FiltersEngine.parse('site.generated.invalid##.specific-bait', {...CONFIG, loadCosmeticFilters: false});
  assert.deepEqual(cosmeticsFor(disabled, initial), {active: false, scripts: [], styles: '', extended: []});
  console.log('PASS shared desktop cosmetics: real engine, specific/generic/procedural rules, exceptions, trusted-list boundary, percent arguments, block-scoped dependencies and serialized reuse. Browser injection remains separate.');
} finally {fs.rmSync(dir, {recursive: true, force: true});}
