import assert from 'node:assert/strict';
import {createFilterPartition,isFilterPartition} from './owned-filter-partition.ts';
const first=createFilterPartition(),second=createFilterPartition();assert(Object.isFrozen(first));assert.deepEqual(Object.keys(first),[]);assert.notEqual(first,second);assert(isFilterPartition(first));assert(isFilterPartition(second));
for(const value of [null,undefined,{},Object.freeze({}),JSON.parse(JSON.stringify(first)),'normal',1])assert(!isFilterPartition(value));
console.log('PASS filter partition identity: distinct process-local capabilities cannot be forged or restored from serialized data.');
