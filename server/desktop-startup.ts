// A fork owns its login item; changing it must leave the original app's rollback entry intact.
export function desktopStartupIdentity(flavor: string | undefined) {
  return flavor === 'tauri'
    ? { label: 'com.abraham.hydor-tauri', entry: 'hydor-tauri.desktop', name: 'Hydor Tauri' }
    : { label: 'com.hydor.app', entry: 'hydor.desktop', name: 'Hydor' };
}
