// Error-classification unit contract; genuine native retirement is exercised separately.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {missingFilterDocument} from './owned-filter-documents.ts';
const target={tabId:4,frameId:19,documentId:'10000000000040008000000000000001'};
const expected=['No document with id '+target.documentId+' in tab with id 4','No tab with id: 4','No frame with ID: 19'];
for(const message of expected){
 assert.equal(missingFilterDocument(message,target),true);
 assert.equal(vm.runInNewContext('('+missingFilterDocument.toString()+')(message,target)',{message,target}),true,'Serialized helper keeps the same exact error contract');
}
for(const message of [undefined,null,{},true,19,'No frame with ID: 20','No frame with ID: 019','No frame with ID: 19.','No frame with ID: 19\n','Error: No frame with ID: 19','No tab with id: 5','No document with id other in tab with id 4','No document with id '+target.documentId+' in tab with id 5','Cannot access contents of the page','Unexpected retired filter document']){
 assert.equal(missingFilterDocument(message,target),false,'Unknown, mismatched and malformed errors remain unconfirmed');
 assert.equal(vm.runInNewContext('('+missingFilterDocument.toString()+')(message,target)',{message,target}),false);
}
console.log('PASS retirement error contract: exact native tab/document/frame absence only, serialized helper parity, wrong identity and unknown errors refused. No native browser acceptance is claimed here.');
