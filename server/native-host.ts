// A protected headless backend must be launched over the native host's private fork channel.
import net from 'node:net';
import { desktop, nativeVaultHost } from './desktop.ts';
const inDesktop = () => !!desktop && !!process.send && !!process.connected;

export async function checkHeadlessPort(host: string, port: number): Promise<void> {
  if (inDesktop()) return;
  await new Promise<void>((resolve,reject) => {
    const probe=net.createServer(socket=>socket.destroy());
    probe.once('error',()=>reject(new Error('The server address is already in use or unavailable. No database was opened.')));
    probe.listen(port,host,()=>probe.close(error=>error?reject(error):resolve()));
  });
}

export function requireNativeBackendHost(): void {
  if (process.env.HYDOR_VAULT_PROVIDER === 'tauri' && !inDesktop() && !nativeVaultHost)
    throw new Error('Start this protected backend through its verified native host. No database was opened.');
}
