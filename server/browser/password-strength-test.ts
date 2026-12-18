import assert from 'node:assert/strict';
import {strongPersonalPassword} from './password-strength.ts';
const password=await strongPersonalPassword({minlength:20,maxlength:24,pattern:'[A-Za-z0-9]+'});assert(password.length>=20&&password.length<=24);assert.match(password,/^[A-Za-z0-9]+$/);assert(/[a-z]/.test(password)&&/[A-Z]/.test(password)&&/[0-9]/.test(password));
await assert.rejects(strongPersonalPassword({minlength:20,maxlength:2}),/could not be satisfied/);
console.log('PASS isolated canonical password generation: field rules, required character sets and unsatisfiable-length refusal; no renderer or vault values.');
