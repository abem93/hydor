// Error-classification unit contract; genuine native retirement is exercised separately.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {missingFilterDocument, OwnedFilterDocuments, stopFilterPageRuntime} from './owned-filter-documents.ts';
import {createFilterPartition} from './owned-filter-partition.ts';
import type {ResourceTarget} from './owned-resource-request.ts';
const target={tabId:4,frameId:19,documentId:'10000000000040008000000000000001'};
const expected=['No document with id '+target.documentId+' in tab with id 4','No tab with id: 4','No frame with ID: 19','Frame with ID 19 was removed.'];
for(const message of expected){
 assert.equal(missingFilterDocument(message,target),true);
 assert.equal(vm.runInNewContext('('+missingFilterDocument.toString()+')(message,target)',{message,target}),true,'Serialized helper keeps the same exact error contract');
}
for(const message of [undefined,null,{},true,19,'No frame with ID: 20','Frame with ID 19 is not ready','Frame with ID 19 is showing error page','Frame with ID 20 was removed.','Frame with ID 019 was removed.','Frame with ID 19 was removed','Frame with ID 19 was removed.\n','No frame with ID: 019','No frame with ID: 19.','No frame with ID: 19\n','Error: No frame with ID: 19','No tab with id: 5','No document with id other in tab with id 4','No document with id '+target.documentId+' in tab with id 5','Cannot access contents of the page','Unexpected retired filter document']){
 assert.equal(missingFilterDocument(message,target),false,'Unknown, mismatched and malformed errors remain unconfirmed');
 assert.equal(vm.runInNewContext('('+missingFilterDocument.toString()+')(message,target)',{message,target}),false);
}
console.log('PASS retirement error contract: exact native tab/document/frame absence only, serialized helper parity, wrong identity and unknown errors refused. No native browser acceptance is claimed here.');

// Protocol-unit replies model a native misroute; they are not native browser acceptance.
for (const mode of ['gone', 'original', 'repeat', 'unknown', 'same-document', 'wrong-nonce', 'extra', 'error', 'wrong-success', 'installation', 'native-error', 'native-error-field', 'outside-native-error']) {
  const previousIsolation = process.env.HYDOR_ISOLATED;
  if (mode === 'outside-native-error') process.env.HYDOR_ISOLATED = '0';
  const id = 'a'.repeat(32), nonce = '20000000-0000-4000-8000-000000000001';
  const row = {...target, nonce}, calls: any[] = [], deadlines: number[] = [];
  let wrongEffects = 0, originalEffects = 0;
  const world = (value: string, stop: () => boolean) => {
    const context = vm.createContext({});
    Object.defineProperty(context, '__hydorFilterFrame', {value: Object.freeze({nonce: value})});
    vm.runInContext('globalThis.runtimeKey = Symbol.for("hydor.filter-page-runtime.v1")', context);
    Object.defineProperty(context, context.runtimeKey, {value: Object.freeze({stop})});
    return context;
  };
  const replacement = world('30000000-0000-4000-8000-000000000001', () => {wrongEffects++;return true;});
  const original = world(nonce, () => {originalEffects++;return true;});
  const helperWorld = {location: {href: 'chrome-extension://' + id + '/helper.html'}, chrome: {
    runtime: {id}, extension: {inIncognitoContext: false}, scripting: {
      executeScript(options: any) {
        calls.push(JSON.parse(JSON.stringify({target: options.target, world: options.world, args: options.args})));
        assert.equal(options.args[1], nonce);
        if (calls.length > 1 && mode === 'gone') throw Error('No document with id ' + target.documentId + ' in tab with id 4');
        if (calls.length > 1 && mode === 'unknown') throw Error('Generated transport uncertainty');
        const correct = calls.length > 1 && mode === 'original';
        const result = vm.runInContext('(' + options.func.toString() + ')("generated-token",' + JSON.stringify(nonce) + ')', correct ? original : replacement);
        const answer: any = {documentId: correct || mode === 'same-document' ? target.documentId : '40000000000040008000000000000001', frameId: target.frameId, result};
        if (mode === 'wrong-nonce') answer.result.nonce = 'wrong';
        if (mode === 'extra') answer.result.extra = true;
        if (mode === 'error') answer.error = {};
        if (mode === 'wrong-success') answer.result = true;
        if (mode === 'native-error' || mode === 'outside-native-error') answer.result = Error('Generated native refusal at https://generated.invalid/private\nHidden next line');
        if (mode === 'native-error-field') answer.error = Error('Generated native error field');
        return [answer];
      },
    },
  }};
  const helper: ResourceTarget = {
    async send(method, params: any, timeout) {
      assert.equal(method, 'Runtime.evaluate');deadlines.push(timeout!);
      try {const value=await vm.runInNewContext(params.expression, helperWorld);if(mode==='outside-native-error')assert.equal(Object.hasOwn(value,'diagnostics'),false,'Production helper reply has no diagnostic field');return {result: {value: JSON.parse(JSON.stringify(value))}};}
      catch (error) {return {exceptionDetails: {text: String(error)}, result: {type: 'object'}};}
    },
    on: () => () => {}, onClose: () => () => {}, close: async () => {},
  };
  const controller = new OwnedFilterDocuments(id, false, helper, () => assert.fail('No lifecycle work is started in this unit fixture'), createFilterPartition());
  const work = Reflect.apply(Reflect.get(OwnedFilterDocuments.prototype, 'runtimeExecution'), controller, [row, stopFilterPageRuntime.toString(), ['generated-token', nonce], mode !== 'installation']) as Promise<void>;
  if (mode === 'gone' || mode === 'original') await work;
  else await assert.rejects(work, (error: Error) => {
    assert.match(error.message,/runtime effect was not confirmed|helper did not finish/);
    const cause=error.cause as {attempt:number;helperDiagnostics?:{resultKeys:string[];resultName?:string;resultMessage?:string;errorMessage?:string;guardRefusal:boolean;nonceMatches:boolean}[]}|undefined;
    if(mode==='outside-native-error')assert.equal(cause,undefined);
    if(mode==='native-error'){
      assert.equal(cause?.attempt,1);const diagnostic=cause?.helperDiagnostics?.[0];assert(diagnostic);
      assert.deepEqual(diagnostic.resultKeys,[],'Native Error fields would disappear in by-value JSON');
      assert.equal(diagnostic.resultName,'Error');assert.equal(diagnostic.resultMessage,'Generated native refusal at <url>');
      assert.equal(diagnostic.guardRefusal,false);assert.equal(diagnostic.nonceMatches,false);
    }
    if(mode==='native-error-field')assert.equal(cause?.helperDiagnostics?.[0].errorMessage,'Generated native error field');
    if(mode==='repeat'){assert.equal(cause?.attempt,3);assert.equal(cause.helperDiagnostics?.[0].guardRefusal,true);assert.equal(cause.helperDiagnostics?.[0].nonceMatches,true);}
    return true;
  });
  assert.equal(calls.length, mode === 'repeat' ? 3 : ['gone', 'original', 'unknown'].includes(mode) ? 2 : 1, mode);
  assert.equal(wrongEffects, 0, 'The replacement runtime is never stopped');
  assert.equal(originalEffects, mode === 'original' ? 1 : 0);
  assert(calls.every(call => JSON.stringify(call) === JSON.stringify(calls[0])), 'Retries preserve target, world and arguments');
  assert(deadlines.every((value, i) => value > 0 && value <= 5000 && (!i || value <= deadlines[i - 1])), 'Retries share the original deadline');
  await controller.close();
  if(previousIsolation===undefined)delete process.env.HYDOR_ISOLATED;else process.env.HYDOR_ISOLATED=previousIsolation;
}
console.log('PASS bounded retirement retry contract: explicit no-effect refusal only, original target/deadline retained, installation and unknown replies fail, replacement runtime untouched. Unit protocol fixture only.');
