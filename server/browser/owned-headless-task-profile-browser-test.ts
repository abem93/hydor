// Real profile workflow; this unit boundary mocks the canonical private headless-host identity before imports.
const connected=Object.getOwnPropertyDescriptor(process,'connected'),send=Object.getOwnPropertyDescriptor(process,'send');
const keys=['HYDOR_NATIVE_HOST','HYDOR_VAULT_PROVIDER','HYDOR_TEST_HEADLESS_EXTENSIONS'] as const;
const saved=Object.fromEntries(keys.map(key=>[key,process.env[key]]));
process.env.HYDOR_NATIVE_HOST='tauri';process.env.HYDOR_VAULT_PROVIDER='tauri';process.env.HYDOR_TEST_HEADLESS_EXTENSIONS='1';
Object.defineProperty(process,'connected',{configurable:true,value:true});Object.defineProperty(process,'send',{configurable:true,value:()=>true});
try{await import('./owned-task-profile-browser-test.ts');}finally{
 for(const [key,value]of Object.entries(saved)){if(value===undefined)delete process.env[key];else process.env[key]=value;}
 if(connected)Object.defineProperty(process,'connected',connected);else Reflect.deleteProperty(process,'connected');
 if(send)Object.defineProperty(process,'send',send);else Reflect.deleteProperty(process,'send');
}
export {};
