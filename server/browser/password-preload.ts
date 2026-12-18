// The exact upstream DOM form logic is a checksummed resource in the standalone Tauri runtime.
import fs from 'node:fs';
let source: string | undefined;
export function personalPasswordPreload(): string {
  return source ??= fs.readFileSync(new URL('../../desktop/passwords-preload.cjs', import.meta.url), 'utf8');
}
