// A private pipe loads Linux seccomp rules; no writable policy file or extra Node helper survives.
import {endianness} from 'node:os';
const DENY=0x00050001,ALLOW=0x7fff0000;
const ABIS={
 x64:{audit:0xc000003e,socket:41,connect:42,bind:49,listen:50,accept:43,accept4:288,pair:53},
 arm64:{audit:0xc00000b7,socket:198,connect:203,bind:200,listen:201,accept:202,accept4:242,pair:199},
};
type Instruction=[number,number,number,number];
export function networkCutFilter(arch:string=process.arch):Buffer{
 const abi=ABIS[arch as keyof typeof ABIS];
 if(!abi||endianness()!=='LE')throw new Error('Secure network isolation is not available on this architecture');
 // seccomp_data: nr at 0, audit arch at 4, arguments at 16. Refuse compat/x32 ABIs.
 const code:Instruction[]=[[0x20,0,0,4],[0x15,1,0,abi.audit],[0x06,0,0,DENY],[0x20,0,0,0],[0x45,0,1,0x40000000],[0x06,0,0,DENY]];
 for(const syscall of [abi.socket,abi.connect,abi.bind,abi.listen,abi.accept,abi.accept4,425,426,427]){
  // io_uring's socket/connect operations must not reopen the broker path.
  code.push([0x15,0,1,syscall],[0x06,0,0,DENY]);
 }
 // Connected private Unix stream/seqpacket pairs keep child pipes and fd passing working.
 // Datagram pairs can address unrelated filesystem sockets, so they are not allowed.
 code.push([0x15,0,11,abi.pair],[0x20,0,0,16],[0x15,1,0,1],[0x06,0,0,DENY],
  [0x20,0,0,32],[0x15,1,0,0],[0x06,0,0,DENY],[0x20,0,0,24],
  [0x54,0,0,(~(0x80000|0x800))>>>0],[0x15,2,0,1],[0x15,1,0,5],[0x06,0,0,DENY],[0x06,0,0,ALLOW]);
 const bytes=Buffer.alloc(code.length*8);
 code.forEach(([op,jt,jf,value],i)=>{bytes.writeUInt16LE(op,i*8);bytes[i*8+2]=jt;bytes[i*8+3]=jf;bytes.writeUInt32LE(value>>>0,i*8+4);});
 return bytes;
}
// Callers reserve fd 8/9; stdio and the code-step RPC on fd 3 stay untouched.
const LOAD='hydor_filter=$1; shift\nexec 8<&0\n/usr/bin/printf \'%b\' "$hydor_filter" | (exec 9<&0; exec 0<&8; exec 8<&-; exec "$@")';
export function networkCutCommand(bin:string,args:readonly string[],arch:string=process.arch):{cmd:string;args:string[]}{
 const policy=[...networkCutFilter(arch)].map(byte=>'\\0'+byte.toString(8).padStart(3,'0')).join('');
 return {cmd:'/bin/sh',args:['-c',LOAD,'hydor-network-cut',policy,bin,'--seccomp','9','--unshare-pid',...args]};
}
