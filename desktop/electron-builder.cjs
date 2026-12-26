// How the desktop apps are packed (scripts/dist.sh runs it once scripts/stage.sh has put the server, Node.js and tmux in
// build/), each on its own system:
//   macOS    Hydor-<version>-<arch>-mac.dmg (what people download) and .zip (what the app's updater downloads). With a
//            Developer ID certificate (CSC_LINK, CSC_KEY_PASSWORD) it is signed with the hardened runtime, and with
//            Apple's notary credentials (APPLE_ID, APPLE_APP_SPECIFIC_PASSWORD, APPLE_TEAM_ID) notarized; without them it
//            is signed with Hydor's own certificate (scripts/sign.cjs), the same for every version, so macOS keeps the
//            permissions people give it from one version to the next; without that either, ad hoc. Apple silicon needs
//            a signature to run it at all.
//   Windows  Hydor-<version>-<arch>-win.exe, an installer for your own account (no administrator needed), which the
//            app's updater also runs, without its window. It is not signed: Windows SmartScreen asks the first time.
//   Linux    Hydor-<version>-<arch>.AppImage (one file that runs on most systems and replaces itself to update) and
//            Hydor-<version>-<arch>.deb (Debian and Ubuntu; it updates with your password).
const signed = !!process.env.CSC_LINK;

module.exports = {
  appId: 'com.hydor.app',
  productName: 'Hydor',
  copyright: 'Copyright © Hydor Devs',
  directories: { output: 'dist', buildResources: 'resources' },
  files: ['main.cjs', 'glow.cjs', 'notices.cjs', 'badge.cjs', 'cli-link.cjs', 'awake.cjs', 'links.cjs', 'browser.cjs', 'grab.cjs', 'grab-page.cjs', 'reveal.cjs', 'quick.cjs', 'quick-window.cjs', 'adblock.cjs', 'adblock-lists.cjs', 'adblock-build.cjs', 'adblock-cosmetics.cjs', 'adblock-frame-runtime.cjs', 'adblock-preload.cjs', 'adblock-stats.cjs', 'tweaks.cjs', 'tweaks-preload.cjs', 'tweaks-live.cjs', 'tweaks-page.cjs', 'markup-page.cjs', 'pick-preload.cjs', 'serp-core.cjs', 'request-hub.cjs', 'preload.cjs', 'extensions.cjs', 'extension-preload.cjs', 'vault-key.cjs', 'passwords.cjs', 'passwords-preload.cjs', 'package.json'],
  // Electron's switches, set in the packed program (before it is signed). Off: the extra rights Electron gives file:// pages,
  // with which a page opened from your disk (Hydor opens .html files: a mail's attachment, a download) could read any other
  // file of yours with fetch() or through a frame, and send it away. As in Chrome, it then reads only itself. Hydor's own
  // pages are never file:// ones. scripts/fuse-check.mjs shows the difference.
  electronFuses: { grantFileProtocolExtraPrivileges: false },
  extraResources: [
    // build/ as a whole, not build/server: electron-builder always leaves out a node_modules at the top of
    // a folder it copies, and the server's packages are in server/node_modules. (Word suggestions' engine program, node_modules/
    // @algoprog/grayling-<platform>-<arch>/bin/grayling, goes with them: a resource, never inside the asar, signed with the other programs.)
    { from: 'build', to: '.', filter: ['server/**/*', 'node/**/*', 'bin/**/*', 'BUILD'] },
    { from: 'resources', to: '.', filter: ['trayTemplate*.png', 'tray.ico', 'tray-linux.png', 'icon-256.png'] },
  ],
  publish: null,
  mac: {
    icon: 'resources/icon.png',
    category: 'public.app-category.developer-tools',
    target: ['zip', 'dmg'],
    artifactName: 'Hydor-${version}-${arch}-mac.${ext}',
    electronLanguages: ['en', 'de', 'es', 'fr', 'pt_BR', 'pt_PT', 'el', 'ja', 'zh_CN'],
    minimumSystemVersion: '12.0',
    identity: signed ? undefined : null,
    hardenedRuntime: signed,
    gatekeeperAssess: false,
    entitlements: 'resources/entitlements.plist',
    entitlementsInherit: 'resources/entitlements.plist',
    notarize: signed && !!process.env.APPLE_TEAM_ID,
    extendInfo: {
      NSMicrophoneUsageDescription: 'Hydor uses the microphone when you talk to it, or when a site in your own browsing asks for it and you allow it.',
      NSCameraUsageDescription: 'Hydor uses the camera when a site in your own browsing asks for it and you allow it.',
      LSMultipleInstancesProhibited: true,
      // Hydor can be the default browser (Settings → Desktop & Dock → Default web browser, or its own Make default, which
      // app.setAsDefaultProtocolClient does only for schemes written here): it takes http and https links, and opens HTML
      // files (as an alternate, so Safari and Chrome keep the ones people already opened with them).
      CFBundleURLTypes: [{ CFBundleURLName: 'Web site URL', CFBundleTypeRole: 'Viewer', CFBundleURLSchemes: ['http', 'https'] }],
      CFBundleDocumentTypes: [
        {
          CFBundleTypeName: 'HTML document',
          CFBundleTypeRole: 'Viewer',
          LSHandlerRank: 'Alternate',
          CFBundleTypeExtensions: ['html', 'htm'],
          LSItemContentTypes: ['public.html'],
        },
        {
          CFBundleTypeName: 'XHTML document',
          CFBundleTypeRole: 'Viewer',
          LSHandlerRank: 'Alternate',
          CFBundleTypeExtensions: ['xhtml'],
          LSItemContentTypes: ['public.xhtml'],
        },
      ],
    },
  },
  dmg: { title: 'Hydor ${version}' },
  afterSign: signed ? undefined : 'scripts/sign.cjs',
  win: {
    icon: 'resources/icon.ico',
    target: ['nsis'],
    electronLanguages: ['en-US', 'de', 'es', 'es-419', 'fr', 'pt-BR', 'pt-PT', 'el', 'ja', 'zh-CN'],
  },
  nsis: {
    // One click, for your account only: it installs in your local programs folder, which the app may update by itself.
    oneClick: true,
    perMachine: false,
    runAfterFinish: true,
    createDesktopShortcut: true,
    createStartMenuShortcut: true,
    shortcutName: 'Hydor',
    deleteAppDataOnUninstall: false,
    artifactName: 'Hydor-${version}-${arch}-win.${ext}',
    // Hydor in Windows' list of browsers (Settings → Apps → Default apps): the registry entries a browser makes
    // (resources/installer.nsh). Not electron-builder's `protocols` or `fileAssociations`: they write a scheme's own class
    // key or take a file type's default, instead of offering the app to choose.
    include: 'resources/installer.nsh',
  },
  linux: {
    icon: 'resources/icon-square.png',
    target: ['AppImage', 'deb'],
    // Also a web browser to the menus and the settings of desktops that list browsers by their category (KDE's default applications).
    category: 'Development;Network;WebBrowser',
    executableName: 'hydor',
    // The .desktop entry's MimeType (its Exec ends in %U): Hydor is offered for http and https links and HTML files, and
    // `xdg-settings set default-web-browser hydor.desktop` can choose it.
    mimeTypes: ['x-scheme-handler/http', 'x-scheme-handler/https', 'text/html', 'application/xhtml+xml'],
    synopsis: 'Claude Code, Codex and any model on your own computer, from any device',
    description:
      'Hydor runs Claude Code, Codex and other agents, with any model, on your own computer: follow their work, approve what they ask, and carry on from your phone.',
    maintainer: 'Hydor <5434641+algoprog@users.noreply.github.com>',
    // The window's app id is the .desktop entry's (hydor.desktop), so the dock and the task switcher show its icon.
    syncDesktopName: true,
    electronLanguages: ['en-US', 'de', 'es', 'es-419', 'fr', 'pt-BR', 'pt-PT', 'el', 'ja', 'zh-CN'],
  },
  appImage: { artifactName: 'Hydor-${version}-${arch}.${ext}' },
  // git for projects and their history, python3 for computer use on X11 (with libxtst6, in electron-builder's own list
  // of what Electron needs).
  deb: { artifactName: 'Hydor-${version}-${arch}.${ext}', recommends: ['git', 'python3'] },
};
