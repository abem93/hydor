// Packaging dependency upgrades must preserve archive/filter and native universal APIs.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {APP_ROOT} from './config.ts';
if(!fs.existsSync(path.join(APP_ROOT,'desktop/node_modules/app-builder-lib/package.json'))){
 console.log('SKIP packaging dependency compatibility: install desktop build dependencies with npm ci --ignore-scripts first. Release packaging must run the direct script.');
}else{
 const output=execFileSync(process.execPath,[path.join(APP_ROOT,'desktop/scripts/packaging-deps-test.mjs')],{encoding:'utf8',timeout:60000,env:{...process.env,CUDA_VISIBLE_DEVICES:''}});
 console.log(output.trim());
}
